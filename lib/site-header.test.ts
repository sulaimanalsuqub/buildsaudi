import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { interfacePair } from "./dictionaries/interface.ts";
import { buildPhone, buildWhatsApp, quoteWhatsAppUrl } from "./quote-whatsapp.ts";

test("sales, support and quotation links use one approved WhatsApp number", () => {
  assert.equal(buildPhone, "0553771777");
  assert.equal(buildWhatsApp, "https://wa.me/966553771777");
  for (const locale of [true, false]) {
    const url = new URL(quoteWhatsAppUrl(locale));
    assert.equal(url.origin + url.pathname, buildWhatsApp);
  }
  const header = readFileSync("components/layout/site-header.tsx", "utf8");
  const footer = readFileSync("components/layout/site-footer.tsx", "utf8");
  const warranty = readFileSync("app/ar/warranty/page.tsx", "utf8");
  assert.ok(header.includes("href={quoteWhatsAppUrl(isRtl)}"));
  assert.ok(footer.includes("href={buildWhatsApp}") && footer.includes("{buildPhone}"));
  assert.ok(warranty.includes("href={quoteWhatsAppUrl(true)}"));
});

test("both supplier registration errors display the approved phone number in each language", () => {
  for (const key of ["vendor_registration_form_035", "vendor_registration_form_043"] as const) {
    for (const message of Object.values(interfacePair(key))) {
      assert.deepEqual(message.match(/\d{10,}/g), [buildPhone]);
    }
  }
});
