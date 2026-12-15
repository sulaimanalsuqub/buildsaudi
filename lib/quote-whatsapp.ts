import { getMarketing } from "./dictionaries/marketing.ts";

export const buildPhone = "0553771777";
export const buildWhatsApp = `https://wa.me/966${buildPhone.slice(1)}`;

/** The bot expects the same greeting for every trade and asks for details in chat. */
export function quoteWhatsAppUrl(isRtl: boolean) {
  return `${buildWhatsApp}?text=${encodeURIComponent(getMarketing(isRtl).waMessage)}`;
}
