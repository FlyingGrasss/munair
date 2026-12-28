import assert from "node:assert/strict";
import test from "node:test";
import { committeeLabels, committeeLevel, levelLabel, own, roleLabel } from "../lib/committee-display.ts";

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

test("Turkish committees get Turkish labels, English committees stay unchanged", () => {
  const tr = committeeLabels(true);
  assert.equal(tr.agenda, "Gündem Maddesi");
  assert.equal(tr.studyGuide, "Çalışma Rehberi");
  assert.equal(levelLabel(tr, "Advanced"), "İleri Seviye");
  assert.equal(levelLabel(tr, "Intermediate"), "Orta Seviye");
  assert.equal(roleLabel(tr, "Under Secretary-General"), "Komite Müsteşarı");
  assert.equal(roleLabel(tr, "Academic Assistant"), "Komite Akademik Asistanı");

  const en = committeeLabels(false);
  assert.equal(en.agenda, "Agenda");
  assert.equal(levelLabel(en, "Advanced"), "Advanced");
  assert.equal(roleLabel(en, "Under Secretary-General"), "Under Secretary-General");
});
