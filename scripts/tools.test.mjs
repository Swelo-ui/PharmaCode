import test from "node:test";
import assert from "node:assert/strict";
import {
  fit,
  score,
  average,
  solve,
  convert,
  transmission,
  absorbance,
  parsePairs,
  inverse,
  peak,
  solveDilution,
  solveMolarity,
} from "../lib/tools/math.ts";

test("weighted averages and invalid grades", () => {
  assert.equal(
    average([
      [3, 9],
      [2, 7],
    ]),
    8.2,
  );
  for (const pair of [
    [0, 9],
    [3, 11],
    [2, -1],
    [NaN, 4],
  ])
    assert.throws(() => average([pair]));
  assert.throws(() => average([]));
});
test("exam counts and boundary scores", () => {
  assert.equal(score(79, 25, 21).marks, 291);
  assert.equal(score(0, 125, 0).marks, -125);
  assert.equal(score(125, 0, 0).marks, 500);
  assert.equal(score(0, 0, 125).accuracy, null);
  for (const args of [
    [126, 0, 0],
    [1, 2, 3],
    [-1, 1, 125],
    [0.5, 0.5, 124],
  ])
    assert.throws(() => score(...args));
});
test("photometry and units", () => {
  assert.equal(transmission(0.5).toFixed(4), "31.6228");
  assert.equal(absorbance(10), 1);
  assert.equal(absorbance(100), 0);
  for (const t of [0, -1, 101]) assert.throws(() => absorbance(t));
  assert.equal(convert(100, "µg/mL", 100), 0.001);
  assert.equal(convert(1, "mg/mL", 100), 0.01);
  assert.throws(() => convert(1, "mg/mL", 0));
  for (const [i, v] of [1, 500, 0.002, 1].entries())
    assert.equal(solve(i, [1, 500, 0.002, 1]), v);
  assert.throws(() => solve(2, [1, 0, 0, 1]));
  assert.throws(() => transmission(-1));
});
test("curve, CSV, ties and invalid standards", () => {
  const rows = parsePairs("x,y\n2,0.1\n4,0.2\n6,0.3");
  const line = fit(rows);
  assert.equal(line.slope.toFixed(3), "0.050");
  assert.equal(line.intercept.toFixed(4), "0.0000");
  assert.equal(line.r2, 1);
  assert.ok(Math.abs(inverse(line, 0.2) - 4) < 1e-12);
  assert.deepEqual(
    peak([
      [200, 0.2],
      [220, 0.3],
      [230, 0.3],
    ]),
    [220, 230],
  );
  assert.throws(() =>
    fit([
      [1, 2],
      [1, 3],
    ]),
  );
  assert.throws(() =>
    fit([
      [1, 2],
      [2, 2],
    ]),
  );
  for (const bad of ["1,", "1,2,3", "1,2\n3,bad", "-1,2"])
    assert.throws(() => parsePairs(bad));
});
test("identical decimal readings cannot define a calibration", () => {
  assert.throws(() =>
    fit([
      [0.1, 0.1],
      [0.1, 0.1],
      [0.1, 0.1],
    ]),
  );
});
test("blank CSV lines, zero concentration, and below-intercept inverse", () => {
  assert.deepEqual(parsePairs("x,y\n\n2,0.1\n\n4,0.2\n"), [
    [2, 0.1],
    [4, 0.2],
  ]);
  assert.throws(() => solve(1, [1, 0, 0, 1]), /positive/i);
  assert.throws(() => solve(3, [1, 500, 0, 0]), /positive/i);
  assert.throws(
    () => inverse({ slope: 0.1, intercept: 0.2, r2: 1 }, 0.1),
    /intercept/i,
  );
});
test("dilution and molarity calculations", () => {
  assert.equal(solveDilution(1, [10, 0, 2, 100]), 20);
  assert.equal(solveDilution(3, [10, 20, 2, 0]), 100);
  assert.equal(solveDilution(0, [0, 20, 2, 100]), 10);
  assert.equal(solveDilution(2, [10, 20, 0, 100]), 2);
  assert.throws(() => solveDilution(1, [0, 0, 2, 100]), /positive/i);

  // 58.44 g NaCl (MM 58.44) in 1 L = 1 M
  assert.equal(solveMolarity(1, [58.44, 0, 1, 58.44]), 1);
  assert.equal(solveMolarity(0, [0, 1, 1, 58.44]), 58.44);
  assert.equal(solveMolarity(2, [58.44, 1, 0, 58.44]), 1);
  assert.equal(solveMolarity(3, [58.44, 1, 1, 0]), 58.44);
  assert.throws(() => solveMolarity(1, [10, 0, 0, 58.44]), /positive|greater than zero/i);
  assert.throws(() => solveMolarity(0, [0, 0.1, 0, 58.44]), /Volume/i);
  assert.throws(() => solveMolarity(0, [0, 0.1, 0.5, 0]), /Molar mass/i);
});
