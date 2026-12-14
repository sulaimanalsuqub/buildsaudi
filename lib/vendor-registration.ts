// Supplier registration goes to lead-build (lib/lead-build.ts); this module keeps the shared error and the static categories.
export class VendorRegistrationError extends Error {
  status: number;
  publicMessage: string;
  constructor(message: string, status = 503, publicMessage = "تعذر حفظ الطلب حالياً. حاول مرة أخرى بعد قليل.") {
    super(message);
    this.status = status;
    this.publicMessage = publicMessage;
  }
}

/** الفئات التجارية الثماني لتخصّص الموردين — ثابتة (business constants) لا تُدار من نظام خارجي */
export const VENDOR_CATEGORIES = [
  ["الأدوات الصحية", "Sanitaryware & Bath Fittings"],
  ["الكهرباء والإنارة", "Electrical & Lighting"],
  ["السباكة وأنظمة الأنابيب", "Plumbing & Piping Systems"],
  ["التكييف والتهوية", "HVAC"],
  ["الأرضيات", "Tiles & Flooring"],
  ["الجداريات", "Wall Finishes & Coverings"],
  ["الدهانات الداخلية والخارجية", "Paints & Coatings"],
  ["اللواصق والمواد المساعدة", "Adhesives, Grouts & Sealants"],
] as const;

export async function listVendorCategories(): Promise<{ id: string; nameAr: string; nameEn: string }[]> {
  return VENDOR_CATEGORIES.map(([nameAr, nameEn]) => ({ id: nameAr, nameAr, nameEn }));
}
