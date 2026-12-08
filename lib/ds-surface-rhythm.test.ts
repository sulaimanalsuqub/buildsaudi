import { test } from "node:test";
import assert from "node:assert/strict";

import { checkSurfaceRhythm } from "./ds/surface-rhythm.ts";

test("alternating surfaces pass cleanly", () => {
  const r = checkSurfaceRhythm(["cream", "white", "cream", "dark", "white"]);
  assert.equal(r.errors.length, 0);
  assert.equal(r.warnings.length, 0);
});

test("two in a row is a warning, not an error", () => {
  const r = checkSurfaceRhythm(["white", "white", "cream"]);
  assert.equal(r.errors.length, 0);
  assert.equal(r.warnings.length, 1);
});

test("three in a row is an error", () => {
  const r = checkSurfaceRhythm(["cream", "white", "white", "white", "dark"]);
  assert.equal(r.errors.length, 1);
  assert.equal(r.errors[0].index, 3);
});
