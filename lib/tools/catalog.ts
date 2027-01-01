export const UV_VIS_PATH = "/tools/uv-vis-spectrophotometer-calculator/";

export const catalog = {
  hub: [
    "Pharmacy Tools & Calculators",
    "/tools/",
    "Study",
    "Free 3D HPLC simulator, UV-Vis spectrophotometer, Beer–Lambert, dilution & serial dilution, molarity, GPAT score, SGPA/CGPA calculators, abbreviations & viva.",
  ],
  hplc: [
    "3D Virtual HPLC Simulator",
    "/tools/hplc-simulator/",
    "Laboratory",
    "Interactive 3D reversed-phase HPLC lab simulator with fluid path, pump priming, C18/C8 columns, isocratic & gradient methods, UV/PDA chromatogram & faults.",
  ],
  titration: [
    "Virtual Titration Simulator",
    "/tools/titration-simulator/",
    "Laboratory",
    "Free animated acid–base and redox titration simulator with live pH/mV curves, 50 mL burette meniscus guide, 3-trial table, Exam Mode & PDF practical record.",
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
    "Free C₁V₁ = C₂V₂ dilution calculator with live microcentrifuge tube diagram, serial & reverse dilution, pharma presets, PNG/SVG export & CSV table.",
  ],
  serialDilution: [
    "Serial Dilution Calculator",
    "/tools/serial-dilution-calculator/",
    "Laboratory",
    "Build 2-fold, 5-fold, 10-fold & half-log serial dilutions with a visual tube ladder diagram (no scrollbar), smart unit scaling, PNG/SVG & CSV export.",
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
  knowledgeMap: [
    "B.Pharm Knowledge Map",
    "/tools/knowledge-map/",
    "Study",
    "Explore the syllabus by semester, find related notes and quizzes, and track your study progress on this device.",
  ],
  periodicTable: [
    "Interactive Periodic Table",
    "/tools/periodic-table/",
    "Study",
    "Find elements by symbol, name or atomic number, compare their properties and explore electron shells.",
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
  hplc: ["3D Lab", "C18 / C8", "UV / PDA", "Troubleshooting"],
  titration: ["Acid–Base", "Redox KMnO₄", "pH Curve", "Exam Mode"],
  spectro: ["A ↔ %T", "Calibration Curve", "λmax", "CSV Export"],
  beer: ["A = εcl", "3D Cuvette", "Unit Converter"],
  dilution: ["C₁V₁ = C₂V₂", "Serial", "Reverse", "Make Solution"],
  serialDilution: ["1:2 / 1:10", "Tube Table", "CSV Export"],
  molarity: ["g/mol", "Mass to Weigh", "Solution Prep"],
  exam: ["+4 / −1", "Answer Key", "Scorecard"],
  sgpa: ["NEP 2020", "RGPV", "AKTU"],
  cgpa: ["All Semesters", "10-Point Scale"],
  dictionary: ["PV · QA · QC", "RA · PK", "Sourced"],
  knowledgeMap: ["Syllabus", "Study progress"],
  periodicTable: ["118 elements", "Electron shells"],
  viva: ["3D Flashcards", "Exam Mode", "Local Progress"],
};
