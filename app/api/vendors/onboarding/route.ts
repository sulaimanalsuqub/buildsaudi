import { NextRequest, NextResponse } from "next/server";
import { OdooClientError, getOnboardingDraft, read, write } from "@/lib/odoo";
import { resolveOnboardingProfile } from "@/lib/vendor-onboarding-guard";
import { LeadBuildError, isLeadBuildOnboardingToken, leadBuildOnboarding, readLeadBuildOnboardingToken } from "@/lib/lead-build";

const ALLOWED_ENTRY_STATUSES = new Set([
  "preliminary_approved",
  "completing_profile",
  "more_information_required",
  "profile_completed", // للعرض فقط (القراءة)
]);

type ProfileRow = {
  id: number;
  x_studio_supplier_type: string;
  x_studio_country_name: string | false;
  x_studio_short_description: string | false;
  x_studio_material_category_ids: number[];
  x_studio_brand_ids: number[];
  x_studio_partner_id: [number, string] | false;
};

export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get("token");
  if (!token) {
    return NextResponse.json({ error: "رمز الدعوة مطلوب" }, { status: 400 });
  }

  // روابط الاستكمال الصادرة من lead-build (Odoo متوقف) — البيانات تُقرأ وتُحفظ هناك.
  if (isLeadBuildOnboardingToken(token)) {
    const reference = readLeadBuildOnboardingToken(token);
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

  const resolved = await resolveOnboardingProfile(token, ALLOWED_ENTRY_STATUSES);
  if (!resolved.ok) {
    return NextResponse.json({ error: resolved.error }, { status: resolved.status });
  }
  const { profileId, status } = resolved;

  try {
    const rows = await read<ProfileRow>("x_build_supplier_profile", [profileId], [
      "x_studio_supplier_type",
      "x_studio_country_name",
      "x_studio_short_description",
      "x_studio_material_category_ids",
      "x_studio_brand_ids",
      "x_studio_partner_id",
    ]);
    const profile = rows[0];
    if (!profile) {
      return NextResponse.json({ error: "رابط الدعوة غير صالح أو منتهي الصلاحية" }, { status: 401 });
    }

    const readOnly = status === "profile_completed";

    // أول فتح: preliminary_approved -> completing_profile + تسجيل الفتح (بلا تسجيل التوكن الخام)
    let effectiveStatus = status;
    if (status === "preliminary_approved") {
      effectiveStatus = "completing_profile";
      await write("x_build_supplier_profile", [profileId], {
        x_studio_status: effectiveStatus,
        x_studio_last_onboarding_opened_at: new Date().toISOString().slice(0, 19).replace("T", " "),
        x_studio_onboarding_open_count: 1, // يُحدَّث لاحقاً بمعادلة تراكمية إن احتجنا دقة أعلى
      });
    }

    const draft = await getOnboardingDraft("supplier", profileId);

    // لا نعيد إلا ما يُسمح للمورد برؤيته — بلا تقييم داخلي/مخاطر/ملاحظات موظفين/بيانات أطراف أخرى
    return NextResponse.json({
      ok: true,
      profile_id: profileId,
      establishment_name: profile.x_studio_partner_id ? profile.x_studio_partner_id[1] : "",
      supplier_type: profile.x_studio_supplier_type,
      country: profile.x_studio_country_name || "",
      short_description: profile.x_studio_short_description || "",
      category_ids: profile.x_studio_material_category_ids || [],
      brand_ids: profile.x_studio_brand_ids || [],
      status: effectiveStatus,
      read_only: readOnly,
      draft: draft || null,
    });
  } catch (error) {
    if (error instanceof OdooClientError) {
      console.error(`[vendors/onboarding][${error.correlationId}] ${error.kind}: ${error.message}`);
      return NextResponse.json({ error: "تعذر الوصول لبيانات الملف حالياً" }, { status: 500 });
    }
    console.error("Vendor onboarding lookup failed (unexpected):", error);
    return NextResponse.json({ error: "تعذر الوصول لبيانات الملف حالياً" }, { status: 500 });
  }
}
