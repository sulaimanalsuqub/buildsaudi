import { getMarketing } from "./dictionaries/marketing.ts";

// Existing category links remain usable even for unavailable and enquiry-only ranges.
const trades = ["plumbing", "sanitaryware", "electrical", "fire"];
const enquiryIds = new Set(["walls", "adhesives"]);
export const unavailable = new Set(["hvac", "flooring", "paints"]);

export function getSupplyRange(ar: boolean) {
  const categories = getMarketing(ar).categories;
  const fire = {
    id: "fire",
    name: ar ? "مكافحة الحريق" : "Fire protection",
    products: ar
      ? "محابس، رشاشات، وصلات محزّزة"
      : "Valves, sprinklers, grooved fittings",
  };
  const items = [...categories, fire];
  return {
    trades: trades.flatMap((id) => items.filter((item) => item.id === id)),
    enquiries: categories.filter((c) => enquiryIds.has(c.id)),
    legacy: categories.filter((c) => unavailable.has(c.id)),
    items,
  };
}
