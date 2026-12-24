export type Pair = [number, number];
export function check(ok: boolean, message = "Check the values and units.") {
  if (!ok) throw new Error(message);
}
export function number(value: string) {
  check(
    /^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(value.trim()),
    "Fill in each numeric field.",
  );
  return valid(Number(value));
}
function valid(n: number) {
  check(Number.isFinite(n) && n >= 0, "Use finite, non-negative values.");
  return n;
}
export function average(rows: Pair[]) {
  let credits = 0,
    sum = 0;
  for (const [c, g] of rows) {
    check(
      valid(c) > 0 && valid(g) <= 10,
      "Credits must be positive and points between 0 and 10.",
    );
    credits += c;
    sum += c * g;
  }
  return valid(sum / credits);
}
export function score(right: number, wrong: number, blank: number) {
  check(
    [right, wrong, blank].every((n) => Number.isInteger(n) && n >= 0) &&
      right + wrong + blank === 125,
    "Enter whole counts totalling 125.",
  );
  const attempted = right + wrong;
  const marks = 4 * right - wrong;
  return {
    marks,
    attempted,
    accuracy: attempted ? (100 * right) / attempted : null,
    percent: marks / 5,
  };
}
export function transmission(a: number) {
  const t = 100 * 10 ** -valid(a);
  check(t > 0);
  return t;
}
export function absorbance(t: number) {
  check(t > 0 && t <= 100, "Transmittance must be above 0 and at most 100%.");
  return valid(2 - Math.log10(t));
}
export const units = ["mol/L", "mmol/L", "µmol/L", "mg/mL", "µg/mL"];
export function convert(c: number, unit: string, mass: number) {
  const i = units.indexOf(unit);
  check(i >= 0 && (i < 3 || valid(mass) > 0), "Enter a positive molar mass.");
  return valid(valid(c) * [1, 0.001, 0.000001, 1 / mass, 0.001 / mass][i]);
}
// A, epsilon, concentration, path
export function solve(target: number, values: number[]) {
  const [a, e, c, l] = values.map(valid);
  check(
    (target === 3 || l > 0) &&
      (target === 1 || e > 0) &&
      (target !== 1 && target !== 3 || c > 0),
    "Path length, concentration and absorption coefficient must be positive.",
  );
  const value = valid(
    [e * c * l, a / (c * l), a / (e * l), a / (e * c)][target],
  );
  check(value > 0 || target === 0 || target === 2);
  return value;
}
export function parsePairs(csv: string): Pair[] {
  const lines = csv
    .trim()
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  check(lines.length > 0, "Provide 1–1000 numerical rows.");
  if (/^[a-zλ][^,]*,[a-z][^,]*$/i.test(lines[0].replace(/,\s+/, ",")))
    lines.shift();
  check(
    lines.length > 0 && lines.length <= 1000,
    "Provide 1–1000 numerical rows.",
  );
  return lines.map((line) => {
    const parts = line.split(",");
    check(parts.length === 2, "Use two comma-separated columns.");
    return [number(parts[0]), number(parts[1])];
  });
}
export function fit(rows: Pair[]) {
  check(rows.length >= 2, "Enter at least two standards.");
  // Check raw readings before centering. Summing repeated decimals can create artificial variance.
  check(
    rows.some(([c]) => c !== rows[0][0]) &&
      rows.some(([, a]) => a !== rows[0][1]),
    "Vary both concentration and absorbance across standards.",
  );
  let x = 0,
    y = 0;
  for (const [a, b] of rows) {
    x += valid(a);
    y += valid(b);
  }
  x /= rows.length;
  y /= rows.length;
  let xx = 0,
    xy = 0,
    yy = 0;
  for (const [a, b] of rows) {
    xx += (a - x) ** 2;
    xy += (a - x) * (b - y);
    yy += (b - y) ** 2;
  }
  const slope = xy / xx;
  check(
    Number.isFinite(slope) && slope > 0,
    "Use distinct concentrations with a positive calibration slope.",
  );
  const rawIntercept = y - slope * x;
  check(Number.isFinite(rawIntercept));
  const intercept = Math.abs(rawIntercept) < 1e-12 ? 0 : rawIntercept;
  return { slope, intercept, r2: Math.min(1, valid(xy ** 2 / (xx * yy))) };
}
export function inverse(line: ReturnType<typeof fit>, a: number) {
  const sample = valid(a);
  check(
    sample >= line.intercept,
    "Sample absorbance is below the calibration intercept.",
  );
  return valid((sample - line.intercept) / line.slope);
}
export function peak(rows: Pair[]) {
  check(
    rows.length > 0 && rows.every(([x]) => valid(x) > 0),
    "Use positive wavelengths.",
  );
  const max = Math.max(...rows.map(([, y]) => valid(y)));
  return rows.filter(([, y]) => y === max).map(([x]) => x);
}

// Dilution calculator: C1 * V1 = C2 * V2
// target: 0 = C1, 1 = V1, 2 = C2, 3 = V2
export function solveDilution(target: number, values: number[]) {
  const [c1, v1, c2, v2] = values.map(valid);
  check(target >= 0 && target <= 3, "Select a valid variable to solve.");
  if (target === 0) {
    check(v1 > 0, "Initial volume (V₁) must be positive.");
    return valid((c2 * v2) / v1);
  }
  if (target === 1) {
    check(c1 > 0, "Stock concentration (C₁) must be positive.");
    return valid((c2 * v2) / c1);
  }
  if (target === 2) {
    check(v2 > 0, "Final volume (V₂) must be positive.");
    return valid((c1 * v1) / v2);
  }
  check(c2 > 0, "Final concentration (C₂) must be positive.");
  return valid((c1 * v1) / c2);
}

// Molarity calculator: M = mass / (molarMass * volume)
// target: 0 = mass (g), 1 = molarity (mol/L), 2 = volume (L), 3 = molarMass (g/mol)
export function solveMolarity(target: number, values: number[]) {
  const [mass, molarity, volume, molarMass] = values.map(valid);
  check(target >= 0 && target <= 3, "Select a valid variable to solve.");
  if (target !== 2) {
    check(volume > 0, "Volume must be greater than zero.");
  }
  if (target !== 3) {
    check(molarMass > 0, "Molar mass must be greater than zero.");
  }
  if (target === 0) {
    return valid(molarity * volume * molarMass);
  }
  if (target === 1) {
    return valid(mass / (molarMass * volume));
  }
  if (target === 2) {
    check(molarity > 0, "Molarity must be greater than zero.");
    return valid(mass / (molarity * molarMass));
  }
  check(molarity > 0, "Molarity must be greater than zero.");
  return valid(mass / (molarity * volume));
}
