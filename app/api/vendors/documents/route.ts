import { NextRequest, NextResponse } from "next/server";
import { LeadBuildError, isLeadBuildOnboardingToken, readLeadBuildOnboardingToken, sendOnboardingDocumentToLeadBuild } from "@/lib/lead-build";
import { checkRateLimit, rateLimitError, getClientIdentifier } from "@/lib/rate-limit";

const MAX_SIZE = 10 * 1024 * 1024; // 10MB
type SupplierDocumentType = "cr_certificate" | "vat_certificate" | "bank_letter" | "national_address" | "registration_certificate" | "other";
const ALLOWED_DOCUMENT_TYPES: SupplierDocumentType[] = [
  "cr_certificate",
  "vat_certificate",
  "bank_letter",
  "national_address",
  "registration_certificate",
  "other",
];

function isPdfMagic(head: Uint8Array): boolean {
  return head[0] === 0x25 && head[1] === 0x50 && head[2] === 0x44 && head[3] === 0x46;
}

export async function POST(req: NextRequest) {
  const clientId = getClientIdentifier(req);
  const { ok, resetAt } = checkRateLimit(clientId, "api");
  if (!ok) return rateLimitError(resetAt, "رفع مستند");

  const formData = await req.formData().catch(() => null);
  if (!formData) return NextResponse.json({ error: "بيانات غير صحيحة" }, { status: 400 });

  const token = String(formData.get("onboarding_token") || "");
  const documentType = String(formData.get("document_type") || "") as SupplierDocumentType;
  const file = formData.get("file") as File | null;

  if (!token || !file) {
    return NextResponse.json({ error: "الرابط والملف مطلوبان" }, { status: 400 });
  }
  if (!ALLOWED_DOCUMENT_TYPES.includes(documentType)) {
    return NextResponse.json({ error: "نوع المستند غير معروف" }, { status: 400 });
  }
  if (file.size > MAX_SIZE) {
    return NextResponse.json({ error: "حجم الملف أكبر من 10MB" }, { status: 400 });
  }

  const leadBuildReference = isLeadBuildOnboardingToken(token) ? readLeadBuildOnboardingToken(token) : null;
  if (!leadBuildReference) {
    return NextResponse.json({ error: "رابط الدعوة غير صالح أو منتهي الصلاحية" }, { status: 401 });
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const head = new Uint8Array(buffer.subarray(0, 8));
  const looksPdf = file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf") || isPdfMagic(head);
  if (!looksPdf || !isPdfMagic(head)) {
    return NextResponse.json({ error: "نوع الملف غير مسموح — ارفع ملف PDF فقط" }, { status: 400 });
  }
  if (/\/(JavaScript|JS|Launch|EmbeddedFile|OpenAction)\b/i.test(buffer.toString("latin1"))) {
    return NextResponse.json({ error: "الملف يحتوي على عناصر تنفيذية غير مسموحة" }, { status: 400 });
  }

  try {
    await sendOnboardingDocumentToLeadBuild(leadBuildReference, documentType, file.name, "application/pdf", buffer);
    return NextResponse.json({ ok: true, document_id: `${leadBuildReference}:${documentType}` });
  } catch (error) {
    if (error instanceof LeadBuildError) return NextResponse.json({ error: error.publicMessage }, { status: error.status });
    console.error("[vendors/documents] lead-build upload failed:", error instanceof Error ? error.message : error);
    return NextResponse.json({ error: "تعذر رفع المستند حالياً" }, { status: 503 });
  }
}
