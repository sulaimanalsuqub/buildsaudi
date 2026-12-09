import { getMarketing } from "@/lib/dictionaries/marketing";

/** Every WhatsApp link opens with a plain greeting; the WhatsApp menu bot guides the customer from there. */
export function quoteWhatsAppUrl(isRtl: boolean, _category?: string) {
  return `https://wa.me/966510190979?text=${encodeURIComponent(getMarketing(isRtl).waMessage)}`;
}
