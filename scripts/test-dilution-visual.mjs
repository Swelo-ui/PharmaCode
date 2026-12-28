import assert from "node:assert/strict";
import { test } from "node:test";
import {
  dilutionParticleCount,
  formatDilutionRatio,
  formatSmartConc,
  liquidAlpha,
  simpleFillMetrics,
} from "../lib/tools/dilutionVisual.ts";

test("formatSmartConc down-steps molar and mass units cleanly", () => {
  assert.equal(formatSmartConc(0.1, "mol/L").text, "0.1 M");
  assert.equal(formatSmartConc(0.01, "mol/L").text, "10 mM");
  assert.equal(formatSmartConc(0.001, "mol/L").text, "1 mM");
  assert.equal(formatSmartConc(0.0001, "mol/L").text, "0.1 mM");
  assert.equal(formatSmartConc(0.001, "mg/mL").text, "1 µg/mL");
  assert.equal(formatSmartConc(10, "µg/mL").text, "10 µg/mL");
});

test("formatDilutionRatio emits clean superscript exponents", () => {
  assert.equal(formatDilutionRatio(10, 0, 1), "Initial");
  assert.equal(formatDilutionRatio(10, 1, 10), "1:10");
  assert.equal(formatDilutionRatio(10, 2, 100), "1:10²");
  assert.equal(formatDilutionRatio(10, 5, 100000), "1:10⁵");
  assert.equal(formatDilutionRatio(2, 3, 8), "1:2³");
});

test("liquidAlpha decreases monotonically while remaining visible", () => {
  const a0 = liquidAlpha(1);
  const a1 = liquidAlpha(0.1);
  const a2 = liquidAlpha(0.01);
  const a6 = liquidAlpha(1e-6);
  assert.ok(a0 > a1 && a1 > a2 && a2 > a6);
  assert.ok(a6 >= 0.12 && a0 <= 0.95);
});

test("simpleFillMetrics scales stock liquid proportionally and keeps bounds safe", () => {
  const m = simpleFillMetrics(2, 10, 10, 2);
  assert.ok(m.stockFillPct < m.finalFillPct);
  assert.ok(m.stockFillPct >= 16 && m.finalFillPct <= 82);
  assert.equal(Number(m.df.toFixed(2)), 5);
  assert.ok(m.finalAlpha < m.stockAlpha);
});

test("dilutionParticleCount stays bounded for extreme dilutions", () => {
  assert.equal(dilutionParticleCount(1), 10);
  assert.ok(dilutionParticleCount(0.0001) >= 2);
  assert.equal(dilutionParticleCount(0), 0);
});
