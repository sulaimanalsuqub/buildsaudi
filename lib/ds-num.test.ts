import { test } from "node:test";
import assert from "node:assert/strict";

import { NUM_RUN } from "./ds/num-run.ts";
const runs = (s: string) => s.split(NUM_RUN).filter((_, i) => i % 2 === 1);

test("dimensions stay one run", () => {
  assert.deepEqual(runs("بورسلين مطفي 60×120 سم، سماكة 9 مم"), ["60×120", "9"]);
});
test("grouping and decimals", () => {
  assert.deepEqual(runs("مكيف 24,000 وحدة، جالون 3.6 لتر"), ["24,000", "3.6"]);
});
test("codes and units attached to digits", () => {
  assert.deepEqual(runs("كيبل 4mm² و PN20 و C2TE"), ["4mm²", "PN20", "C2TE"]);
});
test("plain words are untouched", () => {
  assert.deepEqual(runs("أدوات صحية Sanitary"), []);
});
