import test, { afterEach } from "node:test";
import assert from "node:assert/strict";
import { listVendorCategories } from "./vendor-registration.ts";

const fetchBefore = globalThis.fetch;
afterEach(() => { globalThis.fetch = fetchBefore; });

test("serves the 8 trade categories statically with stable Arabic submission values", async () => {
  globalThis.fetch = async () => { assert.fail("listVendorCategories must not hit the network"); };
  const cats = await listVendorCategories();
  assert.equal(cats.length, 8);
  assert.ok(cats.every((c) => c.id === c.nameAr && !!c.nameEn)); // stable Arabic submission value (id === nameAr)
  assert.ok(cats.some((c) => c.id === "السباكة وأنظمة الأنابيب" && c.nameEn === "Plumbing & Piping Systems"));
});
