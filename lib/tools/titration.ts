// ============================================================
//  PharmaCode — Interactive Titration Simulator Engine
//  Scientifically verified stoichiometry, pH / redox potential
//  curves, meniscus rules, indicator color transitions & grading.
// ============================================================

export type TitrationId =
  | "hcl-naoh"
  | "oxalic-kmno4"
  | "na2co3-hcl"
  | "mohr-kmno4";

export type TitrationType = "acid-base" | "redox";
export type MeniscusRule = "LOWER" | "UPPER";

export interface TitrationExperiment {
  id: TitrationId;
  shortTitle: string;
  title: string;
  type: TitrationType;
  categoryLabel: string;
  pciCode: string;
  titrant: {
    name: string;
    formula: string;
    molarity: number; // M1 (mol/L)
    n: number; // n1 stoichiometric coefficient
    colorHex: string;
    meniscus: MeniscusRule;
    isColored: boolean;
  };
  analyte: {
    name: string;
    formula: string;
    volumeMl: number; // V2 (mL)
    n: number; // n2 stoichiometric coefficient
    molarMass: number; // g/mol
    molarMassNote: string;
    practiceMolarity: number; // Known M2 in Practice Mode
    examMolarityRange: [number, number, number]; // [min, max, step]
    requiresHeating?: boolean;
    tempLabel?: string;
    acidMedium?: string;
  };
  indicator: {
    name: string;
    transitionLabel: string;
    initialColor: string;
    endpointColor: string;
    overColor: string;
    endpointLabel: string;
    initialStateLabel: string;
    overStateLabel: string;
    yBand?: [number, number]; // highlight zone on curve (pH or mV)
  };
  equation: string;
  ratioLabel: string;
  meniscusNote: string;
  yAxis: {
    label: string;
    unit: string;
    min: number;
    max: number;
    endpointY: number;
  };
  tip: string;
  viva: { q: string; a: string }[];
}

export const EXPERIMENTS: TitrationExperiment[] = [
  {
    id: "hcl-naoh",
    shortTitle: "HCl vs NaOH",
    title: "Hydrochloric Acid vs. Sodium Hydroxide",
    type: "acid-base",
    categoryLabel: "Strong Acid–Strong Base",
    pciCode: "BP111P",
    titrant: {
      name: "Sodium Hydroxide",
      formula: "NaOH",
      molarity: 0.1,
      n: 1,
      colorHex: "#DCEBFF",
      meniscus: "LOWER",
      isColored: false,
    },
    analyte: {
      name: "Hydrochloric Acid",
      formula: "HCl",
      volumeMl: 20.0,
      n: 1,
      molarMass: 36.46,
      molarMassNote: "Anhydrous HCl (36.46 g/mol)",
      practiceMolarity: 0.1,
      examMolarityRange: [0.065, 0.145, 0.005],
    },
    indicator: {
      name: "Phenolphthalein",
      transitionLabel: "Colorless → Permanent Faint Pink",
      initialColor: "rgba(232, 242, 255, 0.72)",
      endpointColor: "rgba(249, 168, 212, 0.78)",
      overColor: "rgba(219, 39, 119, 0.85)",
      initialStateLabel: "Colorless (Acidic solution, pH < 8.2)",
      endpointLabel: "Permanent Faint Pink (Equivalence: pH 7.0 · Endpoint ≈ 8.3)",
      overStateLabel: "Deep Magenta (Over-titrated — Excess NaOH)",
      yBand: [8.2, 10.0],
    },
    equation: "HCl + NaOH → NaCl + H₂O",
    ratioLabel: "1 : 1",
    meniscusNote:
      "Read the LOWER edge of the colorless NaOH meniscus at eye level to prevent parallax error.",
    yAxis: {
      label: "Solution pH",
      unit: "pH",
      min: 0,
      max: 14,
      endpointY: 7.0,
    },
    tip: "Add NaOH dropwise near the equivalence point. Swirl constantly — the faint pink color must persist for at least 30 seconds.",
    viva: [
      {
        q: "Why is phenolphthalein preferred over methyl orange for HCl vs. NaOH?",
        a: "The equivalence point has a steep vertical pH jump from about 3.5 to 10.5. Phenolphthalein changes cleanly from colorless to faint pink (pH 8.2–10.0), giving a very sharp visual endpoint.",
      },
      {
        q: "Why should the conical flask never be rinsed with the analyte solution?",
        a: "Rinsing with analyte leaves extra drops inside the flask, increasing the actual moles of acid present and causing a falsely high burette reading.",
      },
    ],
  },
  {
    id: "oxalic-kmno4",
    shortTitle: "Oxalic Acid vs KMnO₄",
    title: "Oxalic Acid vs. Potassium Permanganate",
    type: "redox",
    categoryLabel: "Redox (Self-Indicator)",
    pciCode: "BP111P",
    titrant: {
      name: "Potassium Permanganate",
      formula: "KMnO₄",
      molarity: 0.02,
      n: 2,
      colorHex: "#7E22CE",
      meniscus: "UPPER",
      isColored: true,
    },
    analyte: {
      name: "Oxalic Acid Dihydrate",
      formula: "(COOH)₂·2H₂O",
      volumeMl: 20.0,
      n: 5,
      molarMass: 126.07,
      molarMassNote: "Crystalline (COOH)₂·2H₂O (126.07 g/L per mol/L)",
      practiceMolarity: 0.05,
      examMolarityRange: [0.035, 0.075, 0.005],
      requiresHeating: true,
      tempLabel: "60–70°C",
      acidMedium: "dil. H₂SO₄",
    },
    indicator: {
      name: "Self-Indicator (KMnO₄)",
      transitionLabel: "Colorless → Faint Persistent Pink",
      initialColor: "rgba(241, 245, 255, 0.72)",
      endpointColor: "rgba(244, 114, 182, 0.72)",
      overColor: "rgba(107, 33, 168, 0.88)",
      initialStateLabel: "Colorless (Warm 60°C + dil. H₂SO₄)",
      endpointLabel: "Faint Persistent Pink (Exact End Point: excess MnO₄⁻)",
      overStateLabel: "Deep Purple (Over-titrated — Excess KMnO₄)",
      yBand: [1050, 1280],
    },
    equation:
      "2KMnO₄ + 5(COOH)₂ + 3H₂SO₄ → K₂SO₄ + 2MnSO₄ + 10CO₂↑ + 8H₂O",
    ratioLabel: "2 : 5",
    meniscusNote:
      "KMnO₄ is intensely purple — always read the UPPER meniscus edge because the lower edge cannot be seen clearly.",
    yAxis: {
      label: "Redox Potential (E)",
      unit: "mV",
      min: -500,
      max: 1650,
      endpointY: 1120,
    },
    tip: "Warm the oxalic acid flask to 60–70°C before titrating because the initial redox reaction is slow until autocatalyzed by Mn²⁺ ions.",
    viva: [
      {
        q: "Why is heating to 60–70°C necessary in oxalic acid vs. KMnO₄ titration?",
        a: "At room temperature, oxidation of oxalic acid by permanganate is kinetically slow. Heating accelerates the reaction and helps generate Mn²⁺ ions that autocatalyze subsequent reduction.",
      },
      {
        q: "Why is dilute H₂SO₄ used instead of HCl or HNO₃ to acidify KMnO₄?",
        a: "HNO₃ is itself an oxidizing agent and interferes with redox stoichiometry, while HCl can be oxidized to Cl₂ gas by KMnO₄, consuming extra titrant.",
      },
    ],
  },
  {
    id: "na2co3-hcl",
    shortTitle: "Na₂CO₃ vs HCl",
    title: "Sodium Carbonate vs. Hydrochloric Acid",
    type: "acid-base",
    categoryLabel: "Weak Base–Strong Acid",
    pciCode: "BP111P",
    titrant: {
      name: "Hydrochloric Acid",
      formula: "HCl",
      molarity: 0.1,
      n: 2,
      colorHex: "#DCEBFF",
      meniscus: "LOWER",
      isColored: false,
    },
    analyte: {
      name: "Sodium Carbonate",
      formula: "Na₂CO₃",
      volumeMl: 20.0,
      n: 1,
      molarMass: 105.99,
      molarMassNote: "Anhydrous Na₂CO₃ (105.99 g/mol)",
      practiceMolarity: 0.05,
      examMolarityRange: [0.03, 0.075, 0.005],
    },
    indicator: {
      name: "Methyl Orange",
      transitionLabel: "Yellow → Golden Orange → Red",
      initialColor: "rgba(253, 224, 71, 0.80)",
      endpointColor: "rgba(249, 115, 22, 0.84)",
      overColor: "rgba(220, 38, 38, 0.88)",
      initialStateLabel: "Golden Yellow (Basic carbonate, pH > 4.4)",
      endpointLabel: "Reddish-Orange (Exact End Point: pH ≈ 3.8)",
      overStateLabel: "Bright Red (Over-titrated — Excess HCl, pH < 3.1)",
      yBand: [3.1, 4.4],
    },
    equation: "Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑",
    ratioLabel: "2 : 1",
    meniscusNote:
      "Read the LOWER meniscus of colorless HCl in the burette at exact eye level.",
    yAxis: {
      label: "Solution pH",
      unit: "pH",
      min: 0,
      max: 13,
      endpointY: 3.8,
    },
    tip: "Watch the two-step diprotic curve! The first inflection near pH 8.3 converts CO₃²⁻ to HCO₃⁻; complete neutralization occurs at pH ≈ 3.8.",
    viva: [
      {
        q: "Why is methyl orange used instead of phenolphthalein for total Na₂CO₃ titration?",
        a: "Phenolphthalein changes color at the first half-equivalence point (pH ≈ 8.3, converting CO₃²⁻ to HCO₃⁻). Methyl orange detects the final equivalence point around pH 3.8.",
      },
      {
        q: "Why is the stoichiometric ratio 2 mol HCl : 1 mol Na₂CO₃?",
        a: "Each carbonate ion (CO₃²⁻) accepts two protons (H⁺) to form carbonic acid (H₂CO₃), which decomposes into H₂O and CO₂ gas.",
      },
    ],
  },
  {
    id: "mohr-kmno4",
    shortTitle: "Mohr's Salt vs KMnO₄",
    title: "Mohr's Salt vs. Potassium Permanganate",
    type: "redox",
    categoryLabel: "Redox (Self-Indicator)",
    pciCode: "BP111P",
    titrant: {
      name: "Potassium Permanganate",
      formula: "KMnO₄",
      molarity: 0.02,
      n: 2,
      colorHex: "#7E22CE",
      meniscus: "UPPER",
      isColored: true,
    },
    analyte: {
      name: "Mohr's Salt (FAS)",
      formula: "FeSO₄·(NH₄)₂SO₄·6H₂O",
      volumeMl: 20.0,
      n: 10,
      molarMass: 392.14,
      molarMassNote: "Ferrous ammonium sulfate hexahydrate (392.14 g/mol)",
      practiceMolarity: 0.1,
      examMolarityRange: [0.06, 0.14, 0.005],
      acidMedium: "dil. H₂SO₄",
    },
    indicator: {
      name: "Self-Indicator (KMnO₄)",
      transitionLabel: "Pale Green → Faint Pink",
      initialColor: "rgba(187, 247, 208, 0.72)",
      endpointColor: "rgba(244, 114, 182, 0.76)",
      overColor: "rgba(107, 33, 168, 0.88)",
      initialStateLabel: "Very Pale Green (Fe²⁺ ions in dil. H₂SO₄)",
      endpointLabel: "Faint Persistent Pink (Exact End Point: excess MnO₄⁻)",
      overStateLabel: "Deep Purple (Over-titrated — Excess KMnO₄)",
      yBand: [1050, 1300],
    },
    equation:
      "2KMnO₄ + 10FeSO₄ + 8H₂SO₄ → K₂SO₄ + 2MnSO₄ + 5Fe₂(SO₄)₃ + 8H₂O",
    ratioLabel: "2 : 10  (1 : 5)",
    meniscusNote:
      "Always read the UPPER meniscus edge for deeply colored KMnO₄ solutions.",
    yAxis: {
      label: "Redox Potential (E)",
      unit: "mV",
      min: 550,
      max: 1650,
      endpointY: 1120,
    },
    tip: "Do NOT heat Mohr's salt! Unlike oxalic acid, Fe²⁺ reacts rapidly with KMnO₄ at room temperature; heating risks aerial oxidation to Fe³⁺.",
    viva: [
      {
        q: "Why is Mohr's salt preferred over plain FeSO₄ as a primary standard?",
        a: "Mohr's salt is a double salt that is more stable against atmospheric oxidation and efflorescence than simple ferrous sulfate crystals.",
      },
      {
        q: "Why must we NOT heat Mohr's salt during titration?",
        a: "The Fe²⁺/MnO₄⁻ reaction is already fast at room temperature. Heating would oxidize Fe²⁺ to Fe³⁺ by dissolved oxygen, causing a low burette reading.",
      },
    ],
  },
];

export function getExperiment(id: TitrationId): TitrationExperiment {
  return EXPERIMENTS.find((e) => e.id === id) ?? EXPERIMENTS[0];
}

/** Exact equivalence volume V1 (mL): (M1 * V1)/n1 = (M2 * V2)/n2 */
export function computeEquivalenceVolume(
  exp: TitrationExperiment,
  analyteMolarity: number
): number {
  const v1 =
    (analyteMolarity * exp.analyte.volumeMl * exp.titrant.n) /
    (exp.titrant.molarity * exp.analyte.n);
  return Math.round(v1 * 100) / 100;
}

/** Calculate analyte molarity M2 from a given titrant volume V1 (mL). */
export function computeMolarityFromVolume(
  exp: TitrationExperiment,
  v1Ml: number
): number {
  return (
    (exp.titrant.molarity * v1Ml * exp.analyte.n) /
    (exp.analyte.volumeMl * exp.titrant.n)
  );
}

export function computeStrengthGL(
  exp: TitrationExperiment,
  molarity: number
): number {
  return molarity * exp.analyte.molarMass;
}

/** Generate deterministic-random unknown molarity for Exam Mode. */
export function pickExamMolarity(exp: TitrationExperiment): number {
  const [min, max, step] = exp.analyte.examMolarityRange;
  const steps = Math.floor((max - min) / step + 0.0001);
  const idx = Math.floor(Math.random() * (steps + 1));
  const raw = min + idx * step;
  return Math.round(raw * 1000) / 1000;
}

/**
 * Compute physically modeled y-value (pH or Redox Potential mV)
 * at titrant volume v1 (mL) for the given experiment and true analyte molarity.
 */
export function computeCurveY(
  exp: TitrationExperiment,
  v1Ml: number,
  analyteMolarity: number
): number {
  const vEq = computeEquivalenceVolume(exp, analyteMolarity);
  const f = vEq > 0 ? v1Ml / vEq : 0; // fractional equivalence progress

  if (exp.id === "hcl-naoh") {
    const nH = analyteMolarity * (exp.analyte.volumeMl / 1000);
    const nOH = exp.titrant.molarity * (v1Ml / 1000);
    const vTot = (exp.analyte.volumeMl + v1Ml) / 1000;
    const diff = (nOH - nH) / vTot; // [OH-] - [H+]
    if (Math.abs(diff) < 1e-12) return 7.0;
    if (diff < 0) {
      const h = -diff;
      return clamp(-Math.log10(h), 0.3, 6.95);
    }
    const oh = diff;
    const pOH = -Math.log10(oh);
    return clamp(14 - pOH, 7.05, 13.7);
  }

  if (exp.id === "na2co3-hcl") {
    // Smooth, textbook diprotic carbonate titration curve
    // First equivalence at f = 0.5 (pH ~ 8.3), second equivalence at f = 1.0 (pH ~ 3.8)
    const pK1 = 6.35;
    const pK2 = 10.33;
    if (f <= 0.001) return 11.45;
    if (f < 0.48) {
      const ratio = (0.5 - f) / Math.max(f, 0.005);
      return clamp(pK2 + Math.log10(ratio), 8.8, 11.45);
    }
    if (f < 0.52) {
      // Steep drop through pH 8.3 (NaHCO3 equivalence)
      const t = (f - 0.48) / 0.04;
      return 8.8 - t * (8.8 - 7.8);
    }
    if (f < 0.985) {
      const ratio = (1.0 - f) / Math.max(f - 0.5, 0.005);
      return clamp(pK1 + Math.log10(ratio), 4.8, 7.8);
    }
    if (f <= 1.015) {
      // Sharp second equivalence drop across Methyl Orange zone
      const t = (f - 0.985) / 0.03;
      return 4.8 - t * (4.8 - 2.9);
    }
    // Excess strong acid
    const excessMol =
      exp.titrant.molarity * ((v1Ml - vEq) / 1000);
    const vTot = (exp.analyte.volumeMl + v1Ml) / 1000;
    const h = Math.max(excessMol / vTot, 1e-6);
    return clamp(-Math.log10(h), 1.1, 2.9);
  }

  if (exp.id === "oxalic-kmno4") {
    // Nernst-style redox potential (mV vs SHE)
    // E0(CO2/H2C2O4) ~ -490 mV; E0(MnO4-/Mn2+) ~ 1510 mV
    if (f < 0.005) return -380;
    if (f < 0.992) {
      const ratio = Math.max(f, 0.01) / Math.max(1 - f, 0.008);
      return clamp(-40 + 48 * Math.log10(ratio), -360, 720);
    }
    if (f <= 1.008) {
      const t = (f - 0.992) / 0.016;
      return 720 + t * (1380 - 720);
    }
    const excessRatio = Math.max(f - 1, 0.005);
    return clamp(1430 + 25 * Math.log10(excessRatio), 1380, 1525);
  }

  // mohr-kmno4: E0(Fe3+/Fe2+) = 771 mV, E0(MnO4-/Mn2+) = 1510 mV
  if (f < 0.005) return 650;
  if (f < 0.992) {
    const ratio = Math.max(f, 0.01) / Math.max(1 - f, 0.008);
    return clamp(771 + 59 * Math.log10(ratio), 640, 960);
  }
  if (f <= 1.008) {
    const t = (f - 0.992) / 0.016;
    return 960 + t * (1390 - 960);
  }
  const excessRatio = Math.max(f - 1, 0.005);
  return clamp(1435 + 25 * Math.log10(excessRatio), 1390, 1525);
}

export interface FlaskVisualState {
  phase: "initial" | "approaching" | "endpoint" | "over";
  color: string;
  label: string;
  deltaFromEq: number;
}

export function getFlaskVisualState(
  exp: TitrationExperiment,
  v1Ml: number,
  analyteMolarity: number
): FlaskVisualState {
  const vEq = computeEquivalenceVolume(exp, analyteMolarity);
  const delta = v1Ml - vEq;

  if (delta < -0.5) {
    return {
      phase: "initial",
      color: exp.indicator.initialColor,
      label: exp.indicator.initialStateLabel,
      deltaFromEq: delta,
    };
  }
  if (delta < -0.04) {
    return {
      phase: "approaching",
      color: exp.indicator.initialColor,
      label: "Near End Point — Transient flash fades on swirling (add drop by drop)",
      deltaFromEq: delta,
    };
  }
  if (delta <= 0.12) {
    return {
      phase: "endpoint",
      color: exp.indicator.endpointColor,
      label: exp.indicator.endpointLabel,
      deltaFromEq: delta,
    };
  }
  return {
    phase: "over",
    color: exp.indicator.overColor,
    label: exp.indicator.overStateLabel,
    deltaFromEq: delta,
  };
}

export interface AccuracyGrade {
  marks: number;
  outOf: 5;
  badge: string;
  tone: "emerald" | "blue" | "amber" | "rose";
  errorPct: number;
  message: string;
}

export function evaluateMolarityAnswer(
  entered: number,
  theoretical: number
): AccuracyGrade {
  const errorPct =
    theoretical > 0 ? Math.abs((entered - theoretical) / theoretical) * 100 : 100;

  if (errorPct <= 0.6) {
    return {
      marks: 5,
      outOf: 5,
      badge: "A+ · Full Marks",
      tone: "emerald",
      errorPct,
      message:
        "Spot on. Your reading is within 0.6% of the theoretical molarity, which earns full marks in a practical exam.",
    };
  }
  if (errorPct <= 3.0) {
    return {
      marks: 4,
      outOf: 5,
      badge: "Good Precision",
      tone: "blue",
      errorPct,
      message:
        "Close result. Small rounding or one extra drop near the endpoint kept the error under 3%.",
    };
  }
  if (errorPct <= 6.0) {
    return {
      marks: 3,
      outOf: 5,
      badge: "Acceptable",
      tone: "amber",
      errorPct,
      message:
        "Within a usable range. Check your meniscus line and re-read your concordant volume V₁.",
    };
  }
  return {
    marks: 1,
    outOf: 5,
    badge: "Review Calculation",
    tone: "rose",
    errorPct,
    message:
      "Your molarity is off by more than 6%. Check n₁ and n₂ from the balanced equation and plug them into (M₁V₁)/n₁ = (M₂V₂)/n₂.",
  };
}

export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}
