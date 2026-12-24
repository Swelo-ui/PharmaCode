export const UV_VIS_PATH = "/tools/uv-vis-spectrophotometer-calculator/";

export const catalog = {
  hub: [
    "Pharmacy Tools & Calculators",
    "/tools/",
    "Study",
    "Free UV-Vis spectrophotometer, Beer–Lambert, dilution, molarity, GPAT score, SGPA/CGPA calculators, pharmacy abbreviations & viva questions.",
  ],
  spectro: [
    "UV-Vis Spectrophotometer Calculator",
    UV_VIS_PATH,
    "Laboratory",
    "Convert absorbance & % transmittance, build calibration curves (R², slope, intercept), find λmax and calculate specific absorbance.",
  ],
  beer: [
    "Beer–Lambert Law Calculator",
    "/tools/beer-lambert-law-calculator/",
    "Laboratory",
    "Solve A = εcl with a live 3D quartz cuvette simulator, unit conversion and step-by-step substitution.",
  ],
  dilution: [
    "Dilution Calculator (C1V1 = C2V2)",
    "/tools/dilution-calculator/",
    "Laboratory",
    "Calculate stock volume, solvent to add, or target concentration instantly using C₁V₁ = C₂V₂ with unit conversions.",
  ],
  molarity: [
    "Molarity Calculator",
    "/tools/molarity-calculator/",
    "Laboratory",
    "Find mass to weigh, molarity, final volume or molar mass with a ready-to-follow lab preparation recipe.",
  ],
  exam: [
    "GPAT Score Calculator",
    "/tools/gpat-score-calculator/",
    "Exam prep",
    "Calculate GPAT marks (+4/−1), negative marking, accuracy and subject-wise score report for 2024–2026.",
  ],
  sgpa: [
    "B.Pharm SGPA Calculator",
    "/tools/sgpa-calculator/",
    "Grades",
    "Calculate credit-weighted B.Pharm SGPA using PCI NEP 2020 templates, custom points, RGPV or AKTU grading rules.",
  ],
  cgpa: [
    "B.Pharm CGPA Calculator",
    "/tools/cgpa-calculator/",
    "Grades",
    "Combine B.Pharm semester SGPAs with credit weighting to calculate accurate cumulative GPA on a 10-point scale.",
  ],
  dictionary: [
    "Pharmacy Abbreviations",
    "/pharmacy-abbreviations/",
    "Study",
    "Search sourced pharmacy abbreviations with full forms, definitions, practical examples and interview context.",
  ],
  viva: [
    "Pharmacy Viva Questions",
    "/viva-questions/",
    "Study",
    "Practise B.Pharm practical viva questions with 3D flip flashcards, read mode, exam mode and local progress.",
  ],
} as const;

export type Tool = keyof typeof catalog;
export const entries = Object.entries(catalog) as [
  Tool,
  (typeof catalog)[Tool],
][];

export const TOOL_TAGS: Record<Exclude<Tool, "hub">, string[]> = {
  spectro: ["A ↔ %T", "Calibration Curve", "λmax", "CSV Export"],
  beer: ["A = εcl", "3D Cuvette", "Unit Converter"],
  dilution: ["C₁V₁ = C₂V₂", "Solvent Volume", "Lab Recipe"],
  molarity: ["g/mol", "Mass to Weigh", "Solution Prep"],
  exam: ["+4 / −1", "Answer Key", "Scorecard"],
  sgpa: ["NEP 2020", "RGPV", "AKTU"],
  cgpa: ["All Semesters", "10-Point Scale"],
  dictionary: ["PV · QA · QC", "RA · PK", "Sourced"],
  viva: ["3D Flashcards", "Exam Mode", "Local Progress"],
};
