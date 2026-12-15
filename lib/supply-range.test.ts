import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import { getSupplyRange } from "./supply-range.ts";
import { quoteWhatsAppUrl } from "./quote-whatsapp.ts";

for (const ar of [true, false]) {
  const locale = ar ? "ar" : "en";
  test(`${locale}: supply categories are unique and legacy links keep their availability`, () => {
    const { trades, enquiries, legacy, items } = getSupplyRange(ar);
    const ids = (categories: typeof items) => categories.map((c) => c.id);
    assert.deepEqual(ids(trades), [
      "plumbing",
      "sanitaryware",
      "electrical",
      "fire",
    ]);
    assert.deepEqual(ids(enquiries), ["walls", "adhesives"]);
    assert.deepEqual(ids(legacy), ["hvac", "flooring", "paints"]);
    assert.deepEqual(
      ids([...trades, ...enquiries, ...legacy]).sort(),
      ids(items).sort(),
    );
    assert.equal(new Set(ids(items)).size, 9);
    for (const trade of trades) {
      assert.ok(trade.name && trade.products);
      assert.ok(existsSync(`public/flow/${trade.id}.svg`));
    }
  });

  test(`${locale}: quote links send only the approved greeting to the WhatsApp bot`, () => {
    const url = new URL(quoteWhatsAppUrl(ar));
    assert.equal(url.origin + url.pathname, "https://wa.me/966553771777");
    assert.deepEqual(
      [...url.searchParams],
      [["text", ar ? "مرحبا 👋" : "Hello 👋"]],
    );
  });
}
