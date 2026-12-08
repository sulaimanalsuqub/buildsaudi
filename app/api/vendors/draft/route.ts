import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { OdooClientError, getOnboardingDraft, saveOnboardingDraft } from "@/lib/odoo";
import { resolveOnboardingProfile } from "@/lib/vendor-onboarding-guard";
import { LeadBuildError, isLeadBuildOnboardingToken, leadBuildOnboarding, readLeadBuildOnboardingToken } from "@/lib/lead-build";
import { checkRateLimit, rateLimitError, getClientIdentifier } from "@/lib/rate-limit";

const EDITABLE_STATUSES = new Set(["completing_profile", "more_information_required"]);

const draftSchema = z.object({
  onboarding_token: z.string().min(10),
  draft: z.record(z.string(), z.unknown()),
  // بلا أثر جانبي غير الاستبدال الكامل — القيمة نفسها آمنة للتكرار (idempotent) بلا حاجة لتخزين منفصل
  idempotency_key: z.string().optional(),
});

export async function PUT(req: NextRequest) {
  const clientId = getClientIdentifier(req);
  const { ok, resetAt } = checkRateLimit(clientId, "api");
  if (!ok) return rateLimitError(resetAt, "حفظ المسودة");

  const parsed = draftSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "بيانات المسودة غير صحيحة" }, { status: 400 });
  }

  if (isLeadBuildOnboardingToken(parsed.data.onboarding_token)) {
    const reference = readLeadBuildOnboardingToken(parsed.data.onboarding_token);
    if (!reference) return NextResponse.json({ error: "رابط الدعوة غير صالح أو منتهي الصلاحية" }, { status: 401 });
    try {
      await leadBuildOnboarding({ action: "draft", reference, draft: parsed.data.draft });
      return NextResponse.json({ ok: true });
    } catch (error) {
      if (error instanceof LeadBuildError) return NextResponse.json({ error: error.publicMessage }, { status: error.status });
      console.error("[lead-build onboarding]", error instanceof Error ? error.message : error);
      return NextResponse.json({ error: "تعذر الوصول لبيانات الملف حالياً" }, { status: 503 });
    }
  }

  const resolved = await resolveOnboardingProfile(parsed.data.onboarding_token, EDITABLE_STATUSES);
  if (!resolved.ok) {
    return NextResponse.json({ error: resolved.error }, { status: resolved.status });
  }

  try {
    await saveOnboardingDraft("supplier", resolved.profileId, parsed.data.draft);
    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error instanceof OdooClientError) {
      console.error(`[vendors/draft][${error.correlationId}] ${error.kind}: ${error.message}`);
    }
    return NextResponse.json({ error: "تعذر حفظ المسودة" }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get("token");
  if (!token) return NextResponse.json({ error: "رمز الدعوة مطلوب" }, { status: 400 });

  if (isLeadBuildOnboardingToken(token)) {
    const reference = readLeadBuildOnboardingToken(token);
    if (!reference) return NextResponse.json({ error: "رابط الدعوة غير صالح أو منتهي الصلاحية" }, { status: 401 });
    try {
      const data = await leadBuildOnboarding<{ draft?: unknown }>({ action: "read", reference });
      return NextResponse.json({ ok: true, draft: data.draft || null });
    } catch (error) {
      if (error instanceof LeadBuildError) return NextResponse.json({ error: error.publicMessage }, { status: error.status });
      console.error("[lead-build onboarding]", error instanceof Error ? error.message : error);
      return NextResponse.json({ error: "تعذر الوصول لبيانات الملف حالياً" }, { status: 503 });
    }
  }

  const resolved = await resolveOnboardingProfile(
    token,
    new Set(["completing_profile", "more_information_required", "profile_completed"])
  );
  if (!resolved.ok) {
    return NextResponse.json({ error: resolved.error }, { status: resolved.status });
  }

  try {
    const draft = await getOnboardingDraft("supplier", resolved.profileId);
    return NextResponse.json({ ok: true, draft: draft || null });
  } catch (error) {
    if (error instanceof OdooClientError) {
      console.error(`[vendors/draft][${error.correlationId}] ${error.kind}: ${error.message}`);
    }
    return NextResponse.json({ error: "تعذر جلب المسودة" }, { status: 500 });
  }
}
