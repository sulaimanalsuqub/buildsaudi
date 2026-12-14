import { NextRequest, NextResponse } from "next/server";
import { leadBuildRfqStatus } from "@/lib/lead-build";
import { checkRateLimit, rateLimitError, getClientIdentifier } from "@/lib/rate-limit";

// رقم التتبّع = رقم طلب التسعير في lead-build (RFQ-YYYY-NNNN). يُرجع المرحلة والتاريخ فقط.
export async function GET(req: NextRequest) {
  const clientId = getClientIdentifier(req);
  const { ok, resetAt } = checkRateLimit(clientId, "api");
  if (!ok) return rateLimitError(resetAt, "تتبع الطلب");

  const token = req.nextUrl.searchParams.get("token")?.trim();
  if (!token) {
    return NextResponse.json({ error: "رمز التتبع مطلوب" }, { status: 400 });
  }

  try {
    const view = await leadBuildRfqStatus(token);
    if (!view) {
      return NextResponse.json({ error: "رقم التتبع غير صحيح" }, { status: 404 });
    }
    return NextResponse.json({ ok: true, projectName: "", declineReason: null, ...view });
  } catch (error) {
    console.error("[quotes/track] lead-build lookup failed:", error instanceof Error ? error.message : error);
    return NextResponse.json({ error: "تعذر الوصول لبيانات الطلب حالياً" }, { status: 503 });
  }
}
