const appUrl = (
  process.env.NEXT_PUBLIC_APP_URL ??
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://www.build.sa"
).replace(/\/$/, "");

export const siteConfig = {
  seoTitleAr: "توريد مواد التأسيس والتشطيب للمشاريع في السعودية | بيلد",
  seoTitle: "Build | Building Materials Supplier for Projects",
  name: "Build",
  nameAr: "بيلد",
  /** Positioning: supplier of materials & finishes — not a marketplace/platform */
  description:
    "Get a quote for plumbing, sanitaryware, electrical and fire protection supplies in Saudi Arabia. Send your material list, specifications and delivery location.",
  descriptionAr:
    "اطلب عرض سعر لتوريد مواد السباكة والكهرباء والأدوات الصحية ومكافحة الحريق لمشروعك في السعودية. أرسل جدول الكميات أو حدّد الأصناف والمواصفات وموقع التسليم.",
  url: appUrl,
  salesEmail: "sales@build.sa",
  keywords: [
    "building materials supplier Saudi Arabia",
    "construction materials supplier KSA",
    "building materials for contractors",
    "finishing materials for developers",
    "building materials supply Riyadh",
    "building materials supply Jeddah",
    "plumbing and sanitaryware supplier Saudi Arabia",
    "electrical and fire protection supplies",
    "project site material delivery",
    "construction finishes supplier",
    "building materials wholesale contractors",
  ],
  keywordsAr: [
    "مورد مواد بناء",
    "توريد مواد بناء السعودية",
    "مواد بناء للمقاولين",
    "مواد تشطيب للمشاريع",
    "مورد مواد بناء الرياض",
    "مورد مواد بناء جدة",
    "توريد مواد السباكة والأدوات الصحية",
    "توريد مواد الكهرباء ومكافحة الحريق",
    "توريد مواد التشطيب",
    "مورد مواد بناء للمطورين العقاريين",
    "توريد مواد البناء للمشاريع الإنشائية",
    "مورد مواد بناء معتمد",
    "تسليم مواد بناء لموقع المشروع",
  ],
};
