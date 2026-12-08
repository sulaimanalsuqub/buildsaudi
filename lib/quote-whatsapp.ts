import { getMarketing } from "@/lib/dictionaries/marketing";

export function quoteWhatsAppUrl(isRtl: boolean, category?: string) {
  const copy = getMarketing(isRtl);
  const trade = copy.categories.find((item) => item.id === category);
  const message = trade
    ? isRtl
      ? `أرغب في تسعير مواد من فئة ${trade.name}.`
      : `Hello Build, I need a quote for ${trade.name}.`
    : copy.waMessage;

  const details = isRtl ? "الصنف والمواصفة:\nالكمية والوحدة:\nموقع التسليم:" : "Item and specification:\nQuantity and unit:\nDelivery location:";
  return `https://wa.me/966553771777?text=${encodeURIComponent(`${message}\n\n${details}`)}`;
}
