import assert from "node:assert/strict";
import test from "node:test";
import { committeeLevel, own } from "../lib/committee-display.ts";

test("own ignores inherited object properties", () => {
  assert.equal(own({ a: 1 }, "constructor"), undefined);
  assert.equal(own({ a: 1 }, "a"), 1);
});

test("level handles Turkish labels and prefers the stored description", () => {
  assert.equal(committeeLevel("İleri Seviye · TBMM"), "Advanced");
  assert.equal(committeeLevel("x", "Ileri Seviye"), "Advanced");
  assert.equal(committeeLevel("Beginner · UNFCCC", "Advanced"), "Beginner");
  assert.equal(committeeLevel("no level here"), "To be announced");
});
