import { NextRequest, NextResponse } from "next/server";
import { LeadBuildError, isLeadBuildOnboardingToken, leadBuildOnboarding, readLeadBuildOnboardingToken } from "@/lib/lead-build";

export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get("token");
  if (!token) {
    return NextResponse.json({ error: "رمز الدعوة مطلوب" }, { status: 400 });
  }

  // روابط الاستكمال تصدر من lead-build — البيانات تُقرأ وتُحفظ هناك.
  const reference = isLeadBuildOnboardingToken(token) ? readLeadBuildOnboardingToken(token) : null;
  if (!reference) return NextResponse.json({ error: "رابط الدعوة غير صالح أو منتهي الصلاحية" }, { status: 401 });
  try {
    const data = await leadBuildOnboarding({ action: "read", reference });
    return NextResponse.json({ ok: true, profile_id: 0, category_ids: [], brand_ids: [], ...data });
  } catch (error) {
    if (error instanceof LeadBuildError) return NextResponse.json({ error: error.publicMessage }, { status: error.status });
    console.error("[lead-build onboarding]", error instanceof Error ? error.message : error);
    return NextResponse.json({ error: "تعذر الوصول لبيانات الملف حالياً" }, { status: 503 });
  }
}
