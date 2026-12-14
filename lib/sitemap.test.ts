import assert from "node:assert/strict";
import { test } from "node:test";

import sitemap from "../app/sitemap.ts";
import { siteConfig } from "./site.ts";

test("the public sitemap includes both quote pages with reciprocal language links", () => {
  const pages = sitemap();
  const urls = new Set(pages.map((page) => page.url));
  assert.equal(urls.size, pages.length);
  const en = siteConfig.url + "/get-quote";
  const ar = siteConfig.url + "/ar/get-quote";
  for (const target of [en, ar]) {
    const page = pages.find(({ url }) => url === target);
    assert.ok(page, target);
    assert.deepEqual(page.alternates?.languages, { en, ar, "x-default": ar });
  }
  for (const url of urls) {
    assert.doesNotMatch(
      url,
      /\/(?:track-request|register\/complete|admin|api)(?:\/|$)/,
    );
  }
});
