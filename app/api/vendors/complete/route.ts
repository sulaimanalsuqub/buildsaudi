import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { checkRateLimit, rateLimitError, getClientIdentifier } from "@/lib/rate-limit";
import { brandRelationshipTypes, isEnglishBrandName, optionLabel, paymentTerms as paymentTermOptions, priceUpdateMethods, regions } from "@/lib/vendor-options";
import { LeadBuildError, isLeadBuildOnboardingToken, leadBuildOnboarding, readLeadBuildOnboardingToken } from "@/lib/lead-build";

const localFieldsSchema = z.object({
  legal_name: z.string().trim().min(2),
  trade_name: z.string().trim().optional().or(z.literal("")),
  entity_type: z.string().trim().min(1),
  cr_number: z.string().trim().min(5),
  cr_expiry_date: z.string().trim().optional().or(z.literal("")),
  unified_number: z.string().trim().optional().or(z.literal("")),
  vat_number: z.string().trim().optional().or(z.literal("")),
  city: z.string().trim().min(1),
  region: z.string().trim().min(1),
  national_address: z.string().trim().optional().or(z.literal("")),
  postal_code: z.string().trim().optional().or(z.literal("")),
  building_number: z.string().trim().optional().or(z.literal("")),
  additional_number: z.string().trim().optional().or(z.literal("")),
});

const internationalFieldsSchema = z.object({
  legal_company_name: z.string().trim().min(2),
  trading_name: z.string().trim().optional().or(z.literal("")),
  country_of_registration: z.string().trim().min(1),
  registration_number: z.string().trim().min(2),
  registration_doc_type: z.string().trim().optional().or(z.literal("")),
  registration_issue_date: z.string().trim().optional().or(z.literal("")),
  registration_expiry_date: z.string().trim().optional().or(z.literal("")),
  foreign_tax_id: z.string().trim().optional().or(z.literal("")),
  intl_address: z.string().trim().optional().or(z.literal("")),
  intl_city: z.string().trim().optional().or(z.literal("")),
  intl_postal_code: z.string().trim().optional().or(z.literal("")),
  manufacturing_country: z.string().trim().optional().or(z.literal("")),
  exporting_country: z.string().trim().optional().or(z.literal("")),
  countries_served: z.string().trim().optional().or(z.literal("")),
  dispatch_location: z.string().trim().optional().or(z.literal("")),
  factory_location: z.string().trim().optional().or(z.literal("")),
  port_of_loading: z.string().trim().optional().or(z.literal("")),
  incoterms: z.string().trim().optional().or(z.literal("")),
  export_lead_time_days: z.number().nonnegative().optional(),
});

const bankFieldsSchema = z.object({
  bank_name: z.string().trim().min(2),
  beneficiary_name: z.string().trim().min(2),
  iban: z
    .string()
    .trim()
    .refine((v) => /^[A-Za-z0-9]{8,40}$/.test(v.replace(/\s/g, "")), "رقم الآيبان/الحساب غير صحيح"),
  bank_account_number: z.string().trim().optional().or(z.literal("")),
  swift_bic: z.string().trim().optional().or(z.literal("")),
  account_currency: z.string().trim().optional().or(z.literal("")),
  account_country: z.string().trim().optional().or(z.literal("")),
});

const BUSINESS_TYPES = [
  "manufacturer",
  "authorized_distributor",
  "distributor",
  "importer",
  "exporter",
  "trader",
  "service_provider",
] as const;

const businessFieldsSchema = z.object({
  business_type: z.enum(BUSINESS_TYPES),
  // أسماء الفئات من القائمة الثابتة (lib/vendor-registration.ts)
  category_ids: z.array(z.string().trim().min(1)).min(1),
  other_category_suggestion: z.string().trim().max(200).optional().or(z.literal("")),
  brands: z.array(z.string().trim().min(1)).refine((brands) => brands.every(isEnglishBrandName), "اكتب أسماء العلامات التجارية بالإنجليزي فقط").optional().default([]),
  service_areas: z.array(z.string().trim().min(1)).optional().default([]),
  delivery_cities: z.string().trim().optional().or(z.literal("")),
  avg_lead_time_days: z.number().nonnegative().optional(),
  min_order_value: z.number().nonnegative().optional(),
  payment_terms: z.array(z.string().trim().min(1)).min(1),
  accepted_currencies: z.array(z.string().trim().min(1)).optional().default([]),
  offers_delivery: z.boolean().optional(),
  delivery_included: z.boolean().optional(),
  accepts_urgent: z.boolean().optional(),
  offers_samples: z.boolean().optional(),
  accepts_alternatives: z.boolean().optional(),
  working_hours: z.string().trim().optional().or(z.literal("")),
});

const contactsFieldsSchema = z.object({
  company_phone: z.string().trim().optional().or(z.literal("")),
  sales_contact_name: z.string().trim().optional().or(z.literal("")),
  sales_contact_email: z.string().trim().email().optional().or(z.literal("")),
  accounts_contact_name: z.string().trim().optional().or(z.literal("")),
  accounts_contact_email: z.string().trim().email().optional().or(z.literal("")),
  operations_contact_name: z.string().trim().optional().or(z.literal("")),
  operations_contact_email: z.string().trim().email().optional().or(z.literal("")),
});

const productsFieldsSchema = z.object({
  brand_relationship_type: z.enum(["manufacturer", "authorized_distributor", "distributor", "trader"]).optional(),
  product_scope_description: z.string().trim().optional().or(z.literal("")),
  has_product_api: z.boolean().optional(),
  has_price_api: z.boolean().optional(),
  price_update_method: z.enum(["manual", "excel", "csv", "api", "email"]).optional(),
  price_update_frequency: z.string().trim().optional().or(z.literal("")),
  price_currency: z.string().trim().optional().or(z.literal("")),
  prices_include_tax: z.boolean().optional(),
  prices_include_delivery: z.boolean().optional(),
  product_notes: z.string().trim().optional().or(z.literal("")),
});

const completeSchema = z.object({
  onboarding_token: z.string().min(10),
  local: localFieldsSchema.optional(),
  international: internationalFieldsSchema.optional(),
  bank: bankFieldsSchema,
  business: businessFieldsSchema,
  contacts: contactsFieldsSchema,
  products: productsFieldsSchema,
});

// روابط الاستكمال تصدر من lead-build؛ القيم تُرسل بأسمائها المعروضة.
async function completeInLeadBuild(raw: unknown, token: string) {
  const reference = isLeadBuildOnboardingToken(token) ? readLeadBuildOnboardingToken(token) : null;
  if (!reference) return NextResponse.json({ error: "رابط الدعوة غير صالح أو منتهي الصلاحية" }, { status: 401 });
  const parsed = completeSchema.safeParse(raw);
  if (!parsed.success) return NextResponse.json({ error: "بيانات الملف غير مكتملة أو غير صحيحة" }, { status: 400 });
  const { onboarding_token: _token, ...profile } = parsed.data;
  void _token;
  const label = (options: Parameters<typeof optionLabel>[1], value?: string) => (value ? optionLabel(true, options, value) : undefined);
  const readable = {
    ...profile,
    business: {
      ...profile.business,
      service_areas: profile.business.service_areas.map((v) => optionLabel(true, regions, v)),
      payment_terms: profile.business.payment_terms.map((v) => optionLabel(true, paymentTermOptions, v)),
    },
    products: {
      ...profile.products,
      brand_relationship_type: label(brandRelationshipTypes, profile.products.brand_relationship_type),
      price_update_method: label(priceUpdateMethods, profile.products.price_update_method),
    },
  };
  try {
    await leadBuildOnboarding({ action: "submit", reference, profile: readable });
    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error instanceof LeadBuildError) return NextResponse.json({ error: error.publicMessage }, { status: error.status });
    console.error("[vendors/complete] lead-build submit failed:", error instanceof Error ? error.message : error);
    return NextResponse.json({ error: "تعذر إرسال الملف حالياً. حاول مرة أخرى." }, { status: 503 });
  }
}

export async function POST(req: NextRequest) {
  const clientId = getClientIdentifier(req);
  const { ok, resetAt } = checkRateLimit(clientId, "forms");
  if (!ok) return rateLimitError(resetAt, "إكمال ملف المورد");

  const raw = await req.json().catch(() => null);
  const rawToken = typeof raw?.onboarding_token === "string" ? raw.onboarding_token : "";
  return completeInLeadBuild(raw, rawToken);
}
