import { getMarketing } from "./dictionaries/marketing.ts";

/** The bot expects the same greeting for every trade and asks for details in chat. */
export function quoteWhatsAppUrl(isRtl: boolean) {
  return `https://wa.me/966510190979?text=${encodeURIComponent(getMarketing(isRtl).waMessage)}`;
}
