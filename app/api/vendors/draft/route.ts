import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { LeadBuildError, isLeadBuildOnboardingToken, leadBuildOnboarding, readLeadBuildOnboardingToken } from "@/lib/lead-build";
import { checkRateLimit, rateLimitError, getClientIdentifier } from "@/lib/rate-limit";

const draftSchema = z.object({
  onboarding_token: z.string().min(10),
  draft: z.record(z.string(), z.unknown()),
  // بلا أثر جانبي غير الاستبدال الكامل — القيمة نفسها آمنة للتكرار (idempotent) بلا حاجة لتخزين منفصل
  idempotency_key: z.string().optional(),
});

const invalidLink = () => NextResponse.json({ error: "رابط الدعوة غير صالح أو منتهي الصلاحية" }, { status: 401 });

function leadBuildFailure(error: unknown) {
  if (error instanceof LeadBuildError) return NextResponse.json({ error: error.publicMessage }, { status: error.status });
  console.error("[lead-build onboarding]", error instanceof Error ? error.message : error);
  return NextResponse.json({ error: "تعذر الوصول لبيانات الملف حالياً" }, { status: 503 });
}

export async function PUT(req: NextRequest) {
  const clientId = getClientIdentifier(req);
  const { ok, resetAt } = checkRateLimit(clientId, "api");
  if (!ok) return rateLimitError(resetAt, "حفظ المسودة");

  const parsed = draftSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "بيانات المسودة غير صحيحة" }, { status: 400 });
  }

  const token = parsed.data.onboarding_token;
  const reference = isLeadBuildOnboardingToken(token) ? readLeadBuildOnboardingToken(token) : null;
  if (!reference) return invalidLink();
  try {
    await leadBuildOnboarding({ action: "draft", reference, draft: parsed.data.draft });
    return NextResponse.json({ ok: true });
  } catch (error) {
    return leadBuildFailure(error);
  }
}

export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get("token");
  if (!token) return NextResponse.json({ error: "رمز الدعوة مطلوب" }, { status: 400 });

  const reference = isLeadBuildOnboardingToken(token) ? readLeadBuildOnboardingToken(token) : null;
  if (!reference) return invalidLink();
  try {
    const data = await leadBuildOnboarding<{ draft?: unknown }>({ action: "read", reference });
    return NextResponse.json({ ok: true, draft: data.draft || null });
  } catch (error) {
    return leadBuildFailure(error);
  }
}
