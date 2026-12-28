/**
 * Pure formatting and visual scaling helpers for realistic PharmaCode
 * dilution diagrams (Simple C1V1=C2V2, Serial Ladder, Reverse, Make Solution).
 * Zero DOM dependencies so it can be unit-tested directly with Node.
 */

const SUPERSCRIPTS: Record<string, string> = {
  "0": "⁰",
  "1": "¹",
  "2": "²",
  "3": "³",
  "4": "⁴",
  "5": "⁵",
  "6": "⁶",
  "7": "⁷",
  "8": "⁸",
  "9": "⁹",
};

export function toSuperscript(n: number): string {
  return String(n)
    .split("")
    .map((ch) => SUPERSCRIPTS[ch] ?? ch)
    .join("");
}

function compactNum(n: number): string {
  if (!Number.isFinite(n) || n === 0) return "0";
  const abs = Math.abs(n);
  if (abs >= 0.001 && abs < 1e6) {
    return String(Number(n.toPrecision(4)));
  }
  return n.toExponential(2);
}

const UNIT_LADDERS: Record<string, string[]> = {
  "mol/L": ["mol/L", "mmol/L", "µmol/L", "nmol/L", "pmol/L"],
  "M": ["M", "mM", "µM", "nM", "pM"],
  "mmol/L": ["mmol/L", "µmol/L", "nmol/L", "pmol/L"],
  "µmol/L": ["µmol/L", "nmol/L", "pmol/L"],
  "mg/mL": ["mg/mL", "µg/mL", "ng/mL", "pg/mL"],
  "µg/mL": ["µg/mL", "ng/mL", "pg/mL"],
};

const SHORT_UNIT_LABEL: Record<string, string> = {
  "mol/L": "M",
  "mmol/L": "mM",
  "µmol/L": "µM",
  "nmol/L": "nM",
  "pmol/L": "pM",
};

/**
 * Down-steps concentration units for clean serial dilution tube captions
 * (e.g., 0.01 mol/L -> 10 mM, 0.001 mg/mL -> 1 µg/mL).
 */
export function formatSmartConc(
  value: number,
  unit: string,
): { value: string; unit: string; text: string } {
  const ladder = UNIT_LADDERS[unit];
  let v = value;
  let u = unit;

  if (ladder && v > 0 && Number.isFinite(v)) {
    let idx = 0;
    while (v < 0.1 && idx < ladder.length - 1) {
      v *= 1000;
      idx += 1;
      u = ladder[idx];
    }
  }

  const displayUnit = SHORT_UNIT_LABEL[u] ?? u;
  const displayVal = compactNum(v);
  return {
    value: displayVal,
    unit: displayUnit,
    text: `${displayVal} ${displayUnit}`,
  };
}

/**
 * Formats cumulative dilution factor cleanly as 1:10, 1:10², 1:10³, etc.
 */
export function formatDilutionRatio(
  stepDf: number,
  stepIndex: number,
  cumulativeDf: number,
): string {
  if (stepIndex === 0) return "Initial";
  const roundedStep = Number(stepDf.toPrecision(3));
  if (stepIndex === 1) return `1:${roundedStep}`;
  if (Math.abs(stepDf - Math.round(stepDf)) < 1e-6 && stepIndex >= 2) {
    return `1:${Math.round(stepDf)}${toSuperscript(stepIndex)}`;
  }
  return `1:${compactNum(cumulativeDf)}`;
}

/**
 * Perceptual opacity curve so dilute tubes stay visibly tinted down to 1:10^6+.
 */
export function liquidAlpha(concRatio: number, floor = 0.12): number {
  if (!Number.isFinite(concRatio) || concRatio <= 0) return floor;
  const clamped = Math.max(0, Math.min(1, concRatio));
  const perceived = Math.pow(clamped, 0.34);
  return Number(Math.max(floor, Math.min(0.92, floor + perceived * (0.92 - floor))).toFixed(3));
}

export interface SimpleFillMetrics {
  stockFillPct: number; // 0..100 inside tube body
  finalFillPct: number; // 0..100 inside tube body
  solventFillPct: number; // portion of final tube that is added solvent
  stockAlpha: number;
  finalAlpha: number;
  df: number;
}

/**
 * Normalized liquid geometry percentages for the C1V1=C2V2 two-tube diagram.
 */
export function simpleFillMetrics(
  v1Ml: number,
  v2Ml: number,
  c1Base: number,
  c2Base: number,
): SimpleFillMetrics {
  const safeV1 = Math.max(0, Number.isFinite(v1Ml) ? v1Ml : 0);
  const safeV2 = Math.max(safeV1, Number.isFinite(v2Ml) ? v2Ml : 0);
  const maxV = Math.max(safeV2, 1e-9);
  const rawStockPct = (safeV1 / maxV) * 82;
  const stockFillPct = safeV1 <= 0 ? 0 : Math.max(16, Math.min(82, rawStockPct));
  const finalFillPct = safeV2 <= 0 ? 0 : 82;
  const solventFillPct = Math.max(0, finalFillPct - stockFillPct);
  const ratio = c1Base > 0 ? c2Base / c1Base : 0;
  const df = safeV1 > 0 ? safeV2 / safeV1 : 0;

  return {
    stockFillPct: Number(stockFillPct.toFixed(2)),
    finalFillPct: Number(finalFillPct.toFixed(2)),
    solventFillPct: Number(solventFillPct.toFixed(2)),
    stockAlpha: liquidAlpha(1, 0.14),
    finalAlpha: liquidAlpha(ratio, 0.15),
    df: Number.isFinite(df) ? df : 0,
  };
}

/**
 * Computes solute particle positions for micro-visual clarity without
 * misleading students (number of dots reflects relative concentration).
 */
export function dilutionParticleCount(concRatio: number, maxDots = 10): number {
  if (!Number.isFinite(concRatio) || concRatio <= 0) return 0;
  return Math.max(2, Math.min(maxDots, Math.round(Math.pow(concRatio, 0.45) * maxDots)));
}
