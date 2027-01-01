import type { Tool } from "./catalog";
import { sources } from "./study";

export interface ToolFaq {
  q: string;
  a: string;
}

export interface ToolGuide {
  h1: string;
  seoTitle: string;
  badge: string;
  keywords: string[];
  summary: string; // 40–55 word AEO direct answer (.answer-block)
  stepsTitle: string;
  steps: string[];
  tableTitle: string;
  tableHeaders: string[];
  tableRows: string[][];
  noteTitle: string;
  noteBody: string;
  faqs: ToolFaq[];
  references: [string, string][];
}

const pci: [string, string] = [
  "PCI · B.Pharm Syllabus & Regulations",
  "https://pci.nic.in/pdf/Syllabus_B_Pharm.pdf#page=23",
];
const rgpv: [string, string] = [
  "RGPV · B.Pharm Ordinance §§6.5–6.6",
  "https://www.rgpv.ac.in/UC/frm_download_file.aspx?Filepath=CDN%2FPubContent%2FOrdinance%2F0rd120218013247.pdf#page=7",
];
const iupacBeer: [string, string] = [
  "IUPAC Gold Book · Beer–Lambert Law",
  sources.uv,
];
const whoSpec: [string, string] = [
  "WHO · Basic Tests & Spectrophotometry",
  "https://iris.who.int/bitstream/handle/10665/37146/9241544589.pdf#page=45",
];
const intPharm: [string, string] = [
  "International Pharmacopoeia (9th ed.) · Pyridoxine HCl UV Test",
  "https://digicollections.net/phint/pdf/b.2019/6.1.307.Pyridoxine-hydrochloride-%28Pyridoxini-hydrochloridum%29.pdf",
];

export type GuidedTool = Exclude<Tool, "knowledgeMap" | "periodicTable">;

export const guides: Record<GuidedTool, ToolGuide> = {
  hub: {
    h1: "Free Pharmacy Tools, Calculators & Study Resources",
    seoTitle: "Free Pharmacy Tools & Calculators for B.Pharm & GPAT",
    badge: "FREE · NO LOGIN REQUIRED",
    keywords: [
      "pharmacy tools",
      "pharmacy calculators",
      "B.Pharm calculators",
      "3D HPLC simulator",
      "dilution calculator",
      "serial dilution calculator",
      "GPAT score calculator",
      "UV-Vis spectrophotometer calculator",
      "Beer-Lambert law calculator",
      "pharmacy abbreviations dictionary",
      "pharmacy viva questions",
    ],
    summary:
      "Explore the B.Pharm knowledge map and compare elements in the periodic table. Run the 3D HPLC & animated titration simulators, calculate dilutions with live tube diagrams, solve UV-Vis and molarity numericals, check GPAT +4/−1 marks, compute SGPA or CGPA, search sourced abbreviations, and practise viva flashcards with no login.",
    stepsTitle: "How to choose the right pharmacy tool",
    steps: [
      "Open the 3D Virtual HPLC Simulator to practise pump priming, C18/C8 column fitting, gradient runs, and fault diagnosis.",
      "Use Dilution or Serial Dilution Calculator for C₁V₁ = C₂V₂, 1:2 to 1:100 tube ladders, PNG/SVG diagrams, and CSV plans.",
      "Pick UV-Vis Spectrophotometer or Beer–Lambert Law Calculator for calibration curves, A ↔ %T, E(1%, 1 cm), and λmax scans.",
      "Select GPAT Score Calculator after mock tests or answer-key checks to verify +4/−1 marks and accuracy.",
      "Use SGPA/CGPA Calculator for credit-weighted B.Pharm grades, or revise in Abbreviations and Viva Questions.",
    ],
    tableTitle: "Available tools at a glance",
    tableHeaders: ["Tool", "Category", "Best for"],
    tableRows: [
      ["3D Virtual HPLC Simulator", "Laboratory", "Pump priming, C18/C8, UV/PDA & faults"],
      ["Virtual Titration Simulator", "Laboratory", "Acid–base, redox, pH curves & PDF record"],
      ["UV-Vis Spectrophotometer Calculator", "Laboratory", "Curves, λmax, A ↔ %T, E1% 1cm"],
      ["Beer–Lambert Law Calculator", "Laboratory", "Solving A = εcl with 3D cuvette"],
      ["Dilution Calculator (C₁V₁ = C₂V₂)", "Laboratory", "Live tube diagram, reverse & solid prep"],
      ["Serial Dilution Calculator", "Laboratory", "1:2–1:100 tube ladder, PNG/SVG & CSV"],
      ["Molarity Calculator", "Laboratory", "Mass to weigh & solution prep"],
      ["GPAT Score Calculator", "Exam prep", "+4/−1 marks, answer key & accuracy"],
      ["SGPA & CGPA Calculators", "Grades", "NEP 2020, RGPV & AKTU grades"],
      ["Pharmacy Abbreviations", "Study", "PV, QA, QC, RA, PK terminology"],
      ["Viva Question Bank", "Study", "3D flashcards, exam & revision"],
    ],
    noteTitle: "Privacy & academic accuracy",
    noteBody:
      "Calculations run locally inside your browser. Exam scores, calibration CSVs, and grades stay on your device and are never uploaded. Viva progress is saved only in local storage.",
    faqs: [
      {
        q: "Which pharmacy tool should I use for UV-Vis lab practicals?",
        a: "Use the UV-Vis Spectrophotometer Calculator for calibration datasets, wavelength scans, % transmittance conversions, or E(1%, 1 cm). If you only need to solve one variable in A = εcl with unit conversion, open the Beer–Lambert Law Calculator.",
      },
      {
        q: "Are these B.Pharm calculators completely free without login?",
        a: "Yes. All tools on PharmaCode are free and work without an account. Calculations run directly in your browser, so they stay fast on mobile data too.",
      },
      {
        q: "Do these tools work well on Android mobile phones?",
        a: "Yes. Every calculator uses large touch-friendly inputs, horizontally scrollable mode pills and single-column result cards designed specifically for Android phones while offering a split workbench layout on desktop PCs.",
      },
      {
        q: "Where can I find the B.Pharm notes related to these tools?",
        a: "Each tool page links directly to matching PharmaCode syllabus subjects, free notes PDFs, practical files and the TCS iON style GPAT Mock Test so you can revise concepts and run calculations in one place.",
      },
    ],
    references: [pci, iupacBeer, whoSpec],
  },

  titration: {
    h1: "Interactive Virtual Titration Simulator & Curve Lab",
    seoTitle: "Virtual Titration Simulator · Acid-Base & Redox Lab",
    badge: "VOLUMETRIC ANALYSIS · BP111P VIRTUAL LAB",
    keywords: [
      "titration simulator online free",
      "virtual titration lab",
      "acid base titration simulator",
      "interactive titration simulator",
      "redox titration simulator",
      "KMnO4 oxalic acid titration simulator",
      "Mohr salt KMnO4 titration",
      "Na2CO3 HCl methyl orange titration",
      "B.Pharm titration practical",
      "BP111P virtual chemistry lab",
      "titration curve generator",
      "burette reading meniscus simulator",
    ],
    summary:
      "Free online titration lab for B.Pharm (BP111P) and Class 11–12 chemistry practicals. Run four acid–base and redox titrations with a 50 mL burette, live pH or mV curves, meniscus guides, Exam Mode unknowns, a 3-trial reading table, and printable practical record PDFs right in your browser.",
    stepsTitle: "How to run a titration in Practice or Exam Mode",
    steps: [
      "Pick one of the four practicals: HCl vs. NaOH, Oxalic Acid vs. KMnO₄, Na₂CO₃ vs. HCl, or Mohr's Salt vs. KMnO₄.",
      "Stay in Practice Mode to see the full curve while you learn, or switch to Exam Mode for a hidden unknown concentration.",
      "Add titrant with +1 Drop (0.05 mL), +0.5 mL, +1.0 mL, or Continuous Drip (1× to 4× speed) and watch the flask color shift.",
      "Stop at the first steady endpoint color and read the burette at eye level (lower meniscus for clear liquids, upper edge for purple KMnO₄).",
      "Log three concordant readings, check your molarity using (M₁V₁)/n₁ = (M₂V₂)/n₂, and print your practical record PDF.",
    ],
    tableTitle: "Four included titration practicals",
    tableHeaders: ["Experiment", "Ratio (n₁:n₂)", "Indicator & Endpoint"],
    tableRows: [
      ["HCl vs. NaOH", "1 : 1", "Phenolphthalein (Colorless to Faint Pink)"],
      ["Oxalic Acid vs. KMnO₄", "2 : 5", "Self-indicator at 60°C (Colorless to Pink)"],
      ["Na₂CO₃ vs. HCl", "2 : 1", "Methyl Orange (Yellow to Reddish-Orange)"],
      ["Mohr's Salt vs. KMnO₄", "2 : 10", "Self-indicator (Pale Green to Faint Pink)"],
    ],
    noteTitle: "How we verified the calculations",
    noteBody:
      "Every experiment uses (M₁ × V₁) / n₁ = (M₂ × V₂) / n₂ directly. For example, 20.0 mL of 0.050 M oxalic acid dihydrate (126.07 g/mol) needs 20.00 mL of 0.020 M KMnO₄ at a 2:5 ratio. Acid–base runs plot pH against volume, including the two-step diprotic curve for Na₂CO₃. Redox runs plot redox potential E in mV versus SHE instead of a fake pH line.",
    faqs: [
      {
        q: "What is the best free online titration simulator for B.Pharm and chemistry students?",
        a: "PharmaCode's Virtual Titration Simulator runs free on Android phones and PCs without login. You get four volumetric practicals, a 50 mL burette with meniscus lines, live pH and redox curves, an Exam Mode with hidden unknowns, instant grading, and a printable 3-trial practical record PDF.",
      },
      {
        q: "Why do we read the upper meniscus for KMnO₄ titration?",
        a: "Potassium permanganate is dark purple, so the bottom curve of the liquid is hard to see against the burette scale. Reading the upper edge at eye level keeps readings consistent, and any small offset cancels out when you subtract the initial reading from the final reading.",
      },
      {
        q: "How do I calculate unknown molarity from titration readings?",
        a: "Take n₁ (titrant) and n₂ (analyte) from the balanced equation and compute M₂ = (M₁ × V₁ × n₂) / (V₂ × n₁), where V₁ is your concordant mean burette volume. To get strength in g/L, multiply M₂ by the analyte's molar mass.",
      },
      {
        q: "Why is oxalic acid heated to 60–70°C before titrating with KMnO₄, while Mohr's salt is not?",
        a: "Oxalic acid reacts slowly with KMnO₄ at room temperature until enough Mn²⁺ forms to speed it up, so warming to 60–70°C gets the reaction going. Mohr's salt already reacts fast in the cold, and heating would oxidize Fe²⁺ to Fe³⁺ in air.",
      },
      {
        q: "Why is methyl orange used instead of phenolphthalein for Na₂CO₃ vs. HCl?",
        a: "Sodium carbonate neutralizes in two stages. Phenolphthalein flips near pH 8.3 at the halfway step (CO₃²⁻ to HCO₃⁻), whereas methyl orange changes between pH 3.1 and 4.4 and marks the final equivalence point near pH 3.8.",
      },
    ],
    references: [
      pci,
      [
        "IUPAC Gold Book · Titration & Equivalence Point",
        "https://goldbook.iupac.org/terms/view/T06387",
      ],
      [
        "IUPAC Gold Book · Acid–Base Indicator",
        "https://goldbook.iupac.org/terms/view/I03005",
      ],
      whoSpec,
    ],
  },

  spectro: {
    h1: "UV-Vis Spectrophotometer Calculator & Calibration Curve Tool",
    seoTitle: "UV-Vis Spectrophotometer Calculator · A to %T & Calibration Curve",
    badge: "ANALYTICAL CHEMISTRY · UV-VIS SUITE",
    keywords: [
      "UV Vis spectrophotometer calculator",
      "absorbance to transmittance calculator",
      "calibration curve generator",
      "unknown concentration calculator UV Vis",
      "specific absorbance E1% 1cm calculator",
      "lambda max finder",
      "molar absorptivity calculator",
    ],
    summary:
      "A practical UV-Vis tool for B.Pharm lab work. Convert absorbance to % transmittance (and back), solve A = εcl, calculate specific absorbance E(1%, 1 cm), fit a calibration curve with slope, intercept and R², or pick up measured λmax from a wavelength scan. Import your CSV readings, estimate unknown sample concentration, and export a clean SVG graph for your practical file.",
    stepsTitle: "How to generate a calibration curve and find unknown concentration",
    steps: [
      "Select the Calibration curve tab at the top of the tool.",
      "Enter concentration (µg/mL) and absorbance pairs manually, or upload a 2-column CSV file (up to 100 KB).",
      "Inspect the computed regression equation A = mx + c, slope, intercept and coefficient of determination (R²).",
      "Enter your unknown sample's absorbance to interpolate its concentration from the fitted standard line.",
      "Click Export graph (SVG) or Export CSV to save results for your B.Pharm practical file.",
    ],
    tableTitle: "Key UV-Vis spectrophotometry formulas",
    tableHeaders: ["Calculation", "Formula", "Typical units"],
    tableRows: [
      ["Absorbance to %T", "%T = 100 × 10⁻ᴬ", "Percent (%)"],
      ["%T to Absorbance", "A = 2 − log₁₀(%T)", "Unitless (AU)"],
      ["Beer–Lambert Law", "A = ε × c × l", "ε: L mol⁻¹ cm⁻¹"],
      ["Specific Absorbance", "E(1%, 1 cm) = A / (c × l)", "c: g/100 mL, l: cm"],
      ["Unknown Conc.", "c = (A − intercept) / slope", "Same as standards"],
    ],
    noteTitle: "Scientific note: solvent shift & identification limits",
    noteBody:
      "A measured λmax alone cannot uniquely identify a drug. Solvent polarity, pH and concentration shift maxima—for example, pyridoxine HCl (230–350 nm) shows λmax near 290 nm in 0.1 mol/L HCl (10 µg/mL), whereas in pH 6.9 phosphate buffer (0.5 mg/mL) maxima appear near 254 and 324 nm. Always use validated reference standards.",
    faqs: [
      {
        q: "How do I convert absorbance to percent transmittance (%T)?",
        a: "Use the formula %T = 100 × 10⁻ᴬ. For example, an absorbance of 0.50 corresponds to %T = 100 × 10⁻⁰·⁵ = 31.6228%. An absorbance of 1.0 corresponds to 10% transmittance, and 0.0 corresponds to 100% transmittance.",
      },
      {
        q: "How do I find an unknown drug concentration from a calibration curve?",
        a: "Measure standard solutions and your sample under identical solvent, pH and wavelength conditions. Fit absorbance (y) against concentration (x) using linear regression, then calculate c = (A_sample − intercept) / slope. Never rely on extrapolated values outside your standard range.",
      },
      {
        q: "Can λmax alone identify an unknown pharmaceutical compound?",
        a: "No. Many drugs share overlapping UV absorption maxima, and apparent λmax shifts with solvent, pH and sampling interval. A wavelength scan reports only the highest measured absorbance and must be paired with reference standards, IR/HPLC or validated pharmacopoeial tests.",
      },
      {
        q: "What is specific absorbance E(1%, 1 cm)?",
        a: "Specific absorbance E(1%, 1 cm) is the absorbance of a 1% w/v (1 g per 100 mL) solution measured in a 1 cm path-length cell at a specified wavelength and solvent. It is widely used in pharmacopoeial assays when exact molar mass is not needed.",
      },
    ],
    references: [iupacBeer, whoSpec, intPharm],
  },

  beer: {
    h1: "Free Beer–Lambert Law Calculator (A = εcl)",
    seoTitle: "Beer–Lambert Law Calculator (A = εcl) · Unit Conversion & Graph",
    badge: "ANALYTICAL CHEMISTRY · A = εcl",
    keywords: [
      "Beer Lambert law calculator",
      "A = ecl calculator",
      "molar absorptivity calculator",
      "absorbance concentration calculator",
      "path length calculator",
      "UV Vis unit converter mol/L to mg/mL",
    ],
    summary:
      "Beer-Lambert law connects absorbance (A) to molar absorptivity (ε), concentration (c) and cuvette path length (l) through A = εcl. Use the live light-beam simulator and sliders to see how changing concentration or path length dims the exiting beam, switch between mol/L, mmol/L, µmol/L, mg/mL and µg/mL, and copy the step-by-step substitution.",
    stepsTitle: "How to solve a Beer–Lambert law numerical",
    steps: [
      "Select the variable you want to solve: Absorbance (A), Molar absorptivity (ε), Concentration (c) or Path length (l).",
      "Choose your concentration unit—for mg/mL or µg/mL, enter the substance's molar mass in g/mol.",
      "Enter the three known positive values matching your cuvette path length (typically 1 cm).",
      "Review the step-by-step substitution formula and converted molarity factor.",
      "Check the live absorbance vs concentration graph and export it as SVG if needed.",
    ],
    tableTitle: "Concentration unit conversions to mol/L",
    tableHeaders: ["Input unit", "Conversion factor to mol/L", "Requires molar mass?"],
    tableRows: [
      ["mol/L (M)", "× 1", "No"],
      ["mmol/L (mM)", "× 10⁻³ (0.001)", "No"],
      ["µmol/L (µM)", "× 10⁻⁶ (0.000001)", "No"],
      ["mg/mL", "÷ Molar mass (g/mol)", "Yes"],
      ["µg/mL", "× 10⁻³ ÷ Molar mass (g/mol)", "Yes"],
    ],
    noteTitle: "Limitations & deviations from Beer–Lambert law",
    noteBody:
      "The linear relationship assumes monochromatic light, dilute clear solutions and no chemical association/dissociation. High analyte concentration, broad spectral bandwidth, stray light, fluorescence and particle scattering cause deviations—always verify linearity across your working range with standards.",
    faqs: [
      {
        q: "How do I calculate absorbance using the Beer–Lambert law?",
        a: "Multiply molar absorptivity (ε in L mol⁻¹ cm⁻¹), concentration (c in mol/L) and path length (l in cm): A = ε × c × l. For example, with ε = 500 L mol⁻¹ cm⁻¹, c = 0.001 mol/L and l = 1 cm, the absorbance equals 0.5.",
      },
      {
        q: "What happens to absorbance when cuvette path length doubles?",
        a: "At constant concentration and molar absorptivity within the linear range, absorbance is directly proportional to path length. Doubling the cuvette path length from 1 cm to 2 cm doubles the absorbance (for example, from 0.5 to 1.0).",
      },
      {
        q: "How do I convert µg/mL to mol/L for Beer–Lambert calculations?",
        a: "Divide the concentration in µg/mL by 1,000 times the molar mass (g/mol), which is identical to multiplying by 0.001 / molar mass. For a compound with molar mass 100 g/mol, 100 µg/mL equals 0.001 mol/L.",
      },
      {
        q: "When does Beer–Lambert law deviate from linearity?",
        a: "Real solutions deviate at high concentrations (intermolecular interactions), with polychromatic or broad-bandwidth light, stray light, turbidity/scattering or pH-dependent ionization equilibria. Confirm linearity experimentally using a calibration curve.",
      },
    ],
    references: [iupacBeer, whoSpec],
  },

  dilution: {
    h1: "Dilution Calculator (C₁V₁ = C₂V₂) with Live Tube Diagram",
    seoTitle: "Dilution Calculator (C1V1 = C2V2) · Live Diagram, Serial & Reverse",
    badge: "LAB PREP · 4-IN-1 DILUTION SUITE",
    keywords: [
      "dilution calculator",
      "c1v1 c2v2 calculator",
      "c1v1 = c2v2 calculator ml",
      "dilution calculator with steps",
      "dilution calculator with diagram",
      "stock solution dilution calculator",
      "how to make 70 ethanol from 95",
      "reverse dilution calculator",
      "serial dilution calculator",
      "make solution from powder calculator",
      "dilution factor calculator",
      "pharmacy lab dilution calculator",
    ],
    summary:
      "Solve C₁V₁ = C₂V₂ dilutions and see the result in a live microcentrifuge tube diagram. Switch between simple dilution, serial dilution ladders, reverse dilution, and solid-mass prep. Built for B.Pharm practicals and QC benches with mixed-unit support, pharma presets, CSV plans, and PNG/SVG diagram downloads.",
    stepsTitle: "How to prepare diluted solutions accurately in a pharma lab",
    steps: [
      "Pick a mode: Simple (C₁V₁ = C₂V₂), Serial dilution (1:2, 1:5, 1:10), Reverse dilution, or Make solution from solid.",
      "Tap a preset like 70% Ethanol (from 95%) or Paracetamol 10 µg/mL, or enter your own stock and target units.",
      "Check the stock volume (V₁) to pipette and solvent volume (V₂ − V₁) to top up, plus the live tube diagram.",
      "Transfer V₁ into a volumetric flask first and add solvent up to the calibration mark. Never just add V₂ of solvent.",
      "Download the diagram as PNG/SVG or export your serial dilution table as CSV for your lab record.",
    ],
    tableTitle: "Worked pharmacy dilution examples",
    tableHeaders: ["Scenario", "Given", "Formula", "Lab preparation"],
    tableRows: [
      ["70% Ethanol", "95% stock → 70% in 100 mL", "V₁ = (70 × 100) / 95", "73.68 mL stock + top up to 100 mL"],
      ["UV-Vis Standard", "1 mg/mL → 10 µg/mL in 10 mL", "V₁ = (0.01 × 10) / 1", "0.1 mL (100 µL) stock + 9.9 mL diluent"],
      ["Serial 1:10 (5 steps)", "1000 µg/mL, 10 mL/tube", "Transfer = 10 / 10 = 1 mL", "1 mL prev + 9 mL diluent → 0.01 µg/mL"],
      ["Reverse Dilution", "2 mL of 100 µg/mL + 8 mL", "C₂ = (100 × 2) / 10", "Final conc. = 20 µg/mL (DF = 5×)"],
    ],
    noteTitle: "Always dilute to the mark (not by adding total volume)",
    noteBody:
      "If V₁ is 20 mL and V₂ is 100 mL, transfer 20 mL of stock into a 100 mL volumetric flask and add solvent up to the 100 mL line. Volume contraction occurs with hydro-alcoholic mixtures (like ethanol + water), so making up to the calibration mark ensures accuracy.",
    faqs: [
      {
        q: "How do I find how much stock solution to take?",
        a: "Rearrange C₁V₁ = C₂V₂ to V₁ = (C₂ × V₂) / C₁. For example, to make 100 mL of a 2 mg/mL solution from a 10 mg/mL stock, V₁ = (2 × 100) / 10 = 20 mL of stock, topped up with 80 mL of solvent.",
      },
      {
        q: "How do I calculate a 1:10 serial dilution series?",
        a: "Divide your desired final tube volume by the dilution factor (10). For 10 mL per tube, put 9 mL diluent into each tube, transfer 1 mL from stock into Tube 1, mix, then transfer 1 mL from Tube 1 to Tube 2 and repeat.",
      },
      {
        q: "What is reverse dilution in this calculator?",
        a: "Reverse dilution calculates the resulting final concentration (C₂), total volume (V₂), and dilution factor when you already mixed a known volume of stock (V₁) with a known volume of solvent.",
      },
      {
        q: "Can I use C₁V₁ = C₂V₂ for ethanol % v/v dilutions?",
        a: "Yes, it gives the standard lab estimate for preparing 70% v/v ethanol from 95% v/v stock (73.68 mL stock topped up to 100 mL). For exact pharmacopoeial alcoholmetry, verify temperature and density tables.",
      },
    ],
    references: [
      pci,
      [
        "IUPAC Gold Book · Dilution",
        "https://goldbook.iupac.org/terms/view/D01730",
      ],
    ],
  },

  serialDilution: {
    h1: "Serial Dilution Calculator with Visual Tube Ladder",
    seoTitle: "Serial Dilution Calculator · Visual Diagram, 1:2 & 1:10 Table",
    badge: "LAB PREP · MULTI-STEP SERIAL DILUTION",
    keywords: [
      "serial dilution calculator",
      "serial dilution calculator with diagram",
      "1:10 serial dilution calculator",
      "2 fold serial dilution calculator",
      "serial dilution formula",
      "serial dilution factor calculator",
      "half log serial dilution calculator",
      "serial dilution table generator",
      "microbiology serial dilution calculator",
      "HPLC calibration standard dilution",
    ],
    summary:
      "Plan 2-fold, 5-fold, 10-fold, 1:100, or half-log serial dilutions with a clear tube-by-tube ladder diagram. Enter starting concentration, dilution factor, steps (1–12), and final tube volume to get pipette transfer volumes, total diluent needed, automatic unit scaling (M to mM, µg/mL to ng/mL), PNG/SVG downloads, and CSV export.",
    stepsTitle: "How to prepare a serial dilution series step by step",
    steps: [
      "Pick a preset (1:2, 1:5, 1:10, Half-log 3.16×, or 1:100) or type any dilution factor above 1.",
      "Enter starting concentration (C₀), unit, number of steps (1–12), and final volume per tube.",
      "Read the top cards for Transfer volume per step (V ÷ DF), Diluent per tube (V − Transfer), and Total diluent needed.",
      "Label every tube first, add diluent to all tubes, then transfer step by step with a fresh pipette tip each time.",
      "Download the tube ladder as PNG/SVG or export the CSV table for your B.Pharm practical file.",
    ],
    tableTitle: "Common serial dilution factors in pharmacy & QC labs",
    tableHeaders: ["Preset", "Ratio (DF)", "Typical pharmacy use", "5-step final DF"],
    tableRows: [
      ["2-fold", "1:2 (DF = 2)", "MIC / antibiotic broth dilution assays", "1:32"],
      ["Half-log", "1:3.162", "IC₅₀ / dose-response & calibration curves", "1:316"],
      ["5-fold", "1:5 (DF = 5)", "HPLC / UV-Vis linearity ranges", "1:3,125"],
      ["10-fold", "1:10 (DF = 10)", "Microbial limit test & CFU plate counting", "1:100,000"],
      ["100-fold", "1:100 (DF = 100)", "High-concentration API stock knock-down", "1:10¹⁰"],
    ],
    noteTitle: "Pipetting accuracy & tip-change rule",
    noteBody:
      "Serial dilution errors multiply exponentially across steps. Always use calibrated micropipettes within their optimal range (avoid pipetting <10% of a tip's maximum volume), wipe excess liquid from the outside of the tip, mix thoroughly, and switch to a clean tip before every transfer.",
    faqs: [
      {
        q: "How do I calculate cumulative dilution factor in a serial dilution?",
        a: "Multiply the individual step dilution factor by itself for each step (Cumulative DF = DFⁿ). In a 1:10 series, Tube 1 is 1:10, Tube 2 is 1:100, Tube 3 is 1:1,000, and Tube 5 is 1:100,000.",
      },
      {
        q: "How much diluent do I add to each tube for a 1:2 dilution in 2 mL?",
        a: "Transfer volume = 2 mL ÷ 2 = 1 mL. Diluent volume = 2 mL − 1 mL = 1 mL. Add 1 mL diluent to each tube, transfer 1 mL from the previous tube, mix, and repeat.",
      },
      {
        q: "What is leftover volume in a serial dilution tube?",
        a: "Each intermediate tube starts with V total volume, then you transfer V ÷ DF into the next tube, leaving V − (V ÷ DF) behind for assays or plating. The final tube retains the full V volume.",
      },
      {
        q: "Why should I use fresh pipette tips for every step?",
        a: "Reusing the same tip carries over concentrated droplets clinging to the outside or inside wall, causing falsely high concentrations in later tubes and ruining calibration curves or MIC results.",
      },
    ],
    references: [
      pci,
      [
        "IUPAC Gold Book · Dilution",
        "https://goldbook.iupac.org/terms/view/D01730",
      ],
    ],
  },

  hplc: {
    h1: "3D Virtual HPLC Simulator Online (Reversed-Phase Lab)",
    seoTitle: "3D Virtual HPLC Simulator Online Free · C18/C8 & Faults",
    badge: "ANALYTICAL INSTRUMENTATION · 3D WEBGL LAB",
    keywords: [
      "3D HPLC simulator",
      "virtual HPLC simulator",
      "HPLC simulator online free",
      "HPLC virtual lab",
      "reversed phase HPLC simulator",
      "HPLC troubleshooting simulator",
      "HPLC chromatogram simulator",
      "BP701T HPLC practical simulator",
      "HPLC gradient isocratic simulator",
      "chromatosim by pharmacode",
    ],
    summary:
      "Practise on a browser-based 3D reversed-phase HPLC workstation with zero install. Prime water and ACN/MeOH lines, fit C18 or C8 columns, load vials directly into the 12/24/48-slot rack, run isocratic or gradient methods, read live UV/PDA chromatograms, and troubleshoot air bubbles, leaks, high pressure, and carryover.",
    stepsTitle: "How to run your first sample in the 3D HPLC simulator",
    steps: [
      "Click Power on the 3D instrument stack, check solvent bottles A (Water) and B (ACN/MeOH), and inspect the waste line.",
      "Open the purge valve, prime both lines to remove air, then close the purge valve before connecting the column.",
      "Stop/depressurize before fitting the column inlet & outlet fittings, close the oven door, and apply your method.",
      "Start flow, turn on the UV/PDA lamp, equilibrate until pressure and baseline stabilize, and load your vials in the rack.",
      "Run Blank → Standards → Unknown, inspect peak area/RT/resolution/tailing in Results, wash, stop flow, and power down.",
    ],
    tableTitle: "Common HPLC faults you can diagnose in this simulator",
    tableHeaders: ["Fault / Problem", "Chromatogram / Pressure sign", "How to recover"],
    tableRows: [
      ["Air bubble / empty line", "Low or pulsing pressure, unstable delivery", "Restore solvent supply & prime affected line"],
      ["Leak or failing pump valve", "Persistent pressure ripple despite priming", "Stop pump, depressurize, inspect & service"],
      ["Clogged guard / column", "High backpressure, possible pressure trip", "Isolate restriction, replace part, re-verify flow"],
      ["Dirty autosampler needle", "Carryover / residual peak on blank run", "Wash needle, reinject blank & compare"],
      ["Cold lamp / wrong λ", "Baseline drift, noise or weak UV response", "Warm lamp, correct wavelength, rerun standard"],
    ],
    noteTitle: "Educational 3D simulation — not validated for QC/GMP decisions",
    noteBody:
      "This browser-based simulator uses a teaching reversed-phase UV/PDA model (C18/C8, water with acetonitrile or methanol) for B.Pharm/M.Pharm study, viva preparation, and interview practice. It does not substitute for supervised instrument training, vendor SOPs, or validated pharmacopoeial QC testing.",
    faqs: [
      {
        q: "Does this 3D HPLC simulator run on Android phones?",
        a: "Yes. On narrow screens it switches cleanly between full-size tabs (3D Bench, Controls, Results, and Handbook) without resetting your running instrument state, and includes touch-friendly buttons alongside orbit/zoom.",
      },
      {
        q: "What happens if WebGL is unavailable on my device?",
        a: "If your browser or device cannot initialize WebGL, the simulator automatically shows a clearly labeled schematic fallback notice while keeping all instrument controls, methods, and chromatogram analysis working.",
      },
      {
        q: "Which HPLC modes and detectors are supported?",
        a: "You can practise both isocratic and gradient elution on reversed-phase C18/C8 columns with water plus acetonitrile or methanol, using UV (single wavelength) or PDA (200–400 nm simulated spectra) detection.",
      },
      {
        q: "Can I use Hinglish guidance inside the HPLC simulator?",
        a: "Yes. Switch to Beginner mode and toggle the Hinglish guide button to see step-by-step operating prompts in simple Hinglish alongside highlighted 3D instrument parts.",
      },
    ],
    references: [
      pci,
      ["ICH Q2(R1) · Validation of Analytical Procedures", sources.validation],
      ["IUPAC Gold Book · Liquid Chromatography", sources.lc],
    ],
  },

  molarity: {
    h1: "Molarity Calculator & Lab Solution Prep Tool",
    seoTitle: "Molarity Calculator · Mass to Weigh & Solution Preparation",
    badge: "CHEMISTRY LAB · M = m / (MM × V)",
    keywords: [
      "molarity calculator",
      "solution preparation calculator",
      "grams to molarity calculator",
      "mass volume molarity calculator",
      "pharmacy chemistry molarity calculator",
    ],
    summary:
      "Calculate how many grams of reagent to weigh for a molar solution, or solve for molarity, volume, or molar mass using M = mass / (molar mass × volume). Includes one-tap presets for common lab reagents (NaCl, NaOH, KMnO₄, glucose) and a plain 3-step preparation recipe.",
    stepsTitle: "How to prepare a molar solution in the lab",
    steps: [
      "Pick whether you want to calculate Mass (g), Molarity (mol/L), Volume (L), or Molar mass (g/mol).",
      "Tap a common reagent preset (like NaCl or NaOH) or enter your compound's exact molar mass.",
      "Type the remaining known values (for mL, divide by 1000 — e.g., 250 mL = 0.25 L).",
      "Weigh the calculated mass carefully on an analytical balance.",
      "Dissolve in a little solvent first, transfer to the volumetric flask, and make up to the mark.",
    ],
    tableTitle: "Common B.Pharm lab reagent molar masses",
    tableHeaders: ["Reagent", "Formula", "Molar mass (g/mol)"],
    tableRows: [
      ["Sodium chloride", "NaCl", "58.44"],
      ["Sodium hydroxide", "NaOH", "40.00"],
      ["Potassium permanganate", "KMnO₄", "158.03"],
      ["Glucose (anhydrous)", "C₆H₁₂O₆", "180.16"],
      ["Oxalic acid dihydrate", "H₂C₂O₄·2H₂O", "126.07"],
    ],
    noteTitle: "Safety note for corrosive reagents & hydrates",
    noteBody:
      "Always check the bottle label for hydration state (anhydrous vs dihydrate/heptahydrate) because water changes the molar mass. When preparing acids or bases, add acid slowly to water with cooling — never pour water into concentrated acid.",
    faqs: [
      {
        q: "How many grams of NaCl are needed for 1 L of 1 M solution?",
        a: "Mass = Molarity × Volume × Molar mass = 1 × 1 × 58.44 = 58.44 g. Dissolve in distilled water and make up the final volume to 1000 mL in a volumetric flask.",
      },
      {
        q: "How do I convert mL to L for molarity calculations?",
        a: "Divide millilitres by 1000. For example, 500 mL equals 0.5 L, 250 mL equals 0.25 L, and 100 mL equals 0.1 L.",
      },
      {
        q: "What is the difference between molarity (M) and normality (N)?",
        a: "Molarity counts moles of solute per litre of solution. Normality counts gram equivalents per litre, which equals molarity multiplied by the n-factor (acidity, basicity, or electrons transferred).",
      },
      {
        q: "Why should I dissolve the solid in a beaker before topping up?",
        a: "Solids take up volume and sometimes release or absorb heat while dissolving. Dissolving completely first and then bringing the cooled solution up to the volumetric flask mark keeps the final molarity accurate.",
      },
    ],
    references: [
      pci,
      [
        "IUPAC Gold Book · Amount Concentration (Molarity)",
        "https://goldbook.iupac.org/terms/view/A00295",
      ],
    ],
  },

  exam: {
    h1: "GPAT Score Calculator 2024–2026 (Marks & Negative Marking)",
    seoTitle: "GPAT Score Calculator 2024–2026 · Marks & Negative Marking",
    badge: "EXAM PREP · +4 / −1 MARKING",
    keywords: [
      "GPAT score calculator",
      "GPAT marks calculator 2026",
      "GPAT negative marking calculator",
      "GPAT answer key score calculator",
      "GPAT 2025 cutoff marks",
      "GPAT mock test score calculator",
    ],
    summary:
      "Check your GPAT raw score out of 500 using the 2024 to 2026 marking scheme: 125 MCQs, +4 for every right answer, -1 for every wrong one, and 0 for skipped questions. Type quick totals, paste a 125-letter answer key, or break scores down subject by subject. Download your scorecard when you are done.",
    stepsTitle: "How to calculate your GPAT score from an answer key",
    steps: [
      "Select your exam year (2024, 2025 or 2026) and confirm the official final answer key notice.",
      "Choose Quick totals, Answer key (125 letters A–D with '-' for blanks) or Subject-wise totals.",
      "Review total score out of 500, negative marks deducted, attempted count and accuracy percentage.",
      "Account separately for any NBEMS dropped or full-credit questions announced in the official notice.",
      "Copy or download your scorecard and practise weak sections in the PharmaCode GPAT Mock CBT.",
    ],
    tableTitle: "Official GPAT marking scheme & reference cutoff",
    tableHeaders: ["Parameter", "Value", "Notes"],
    tableRows: [
      ["Total questions", "125 MCQs", "NBEMS 2024–2026 bulletins"],
      ["Correct answer", "+4 marks", "Maximum score: 500"],
      ["Incorrect answer", "−1 mark", "Negative marking applies"],
      ["Unattempted", "0 marks", "No penalty for skipped items"],
      ["2025 Published Cutoff", "UR: 216 · OBC: 168", "Historical reference only"],
    ],
    noteTitle: "Score percentage is NOT percentile",
    noteBody:
      "A score of 291/500 equals 58.2% of maximum marks—it is not a percentile. Official percentiles depend on the performance distribution of all candidates appearing in that shift/year. NBEMS also awarded full credit on five invalid questions in 2025.",
    faqs: [
      {
        q: "How are GPAT marks calculated with negative marking?",
        a: "Multiply correct answers by 4 and subtract 1 mark for each incorrect answer; unattempted questions score 0. For 79 correct, 25 incorrect and 21 unattempted responses, the score is (79 × 4) − 25 = 291 out of 500.",
      },
      {
        q: "Is GPAT score percentage the same as percentile?",
        a: "No. Score percentage simply divides your raw marks by 500 (e.g., 291/500 = 58.2%). Percentile indicates the percentage of candidates scoring equal to or below you, which can only be published officially by NBEMS.",
      },
      {
        q: "How does the 125-letter answer key mode work?",
        a: "Paste 125 answer-key letters (A–D) in question order in the first box and your 125 responses (A–D, using a hyphen '-' for skipped questions) in the second box. Spaces and line breaks are ignored automatically.",
      },
      {
        q: "What were the official GPAT 2025 qualifying cutoffs?",
        a: "As per the NBEMS 2025 result notice, the published UR cutoff was 216 marks and the OBC cutoff was 168 marks. Historical cutoffs cannot predict future qualification thresholds.",
      },
    ],
    references: [
      [
        "NBEMS · GPAT 2026 Information Bulletin",
        "https://nbe.edu.in/IB/Information%20bulletin%20GPAT%202026.pdf#page=27",
      ],
      [
        "NBEMS · GPAT 2025 Information Bulletin",
        "https://nbe.edu.in/IB/GPAT%202025%20ib.pdf#page=67",
      ],
      [
        "NBEMS · GPAT 2024 Information Bulletin",
        "https://natboard.edu.in/viewUpload?xyz=a201MG95cW1sdVhsZDFwRk90R3F3dz09#page=28",
      ],
      [
        "NBEMS · GPAT 2025 Result Notice",
        "https://webmail.natboard.edu.in/viewNotice.php?NBE=a3FOK1paTHRRQk81Q1FsVE1lVHlSQT09#page=5",
      ],
    ],
  },

  sgpa: {
    h1: "B.Pharm SGPA Calculator (PCI NEP 2020, RGPV & AKTU)",
    seoTitle: "B.Pharm SGPA Calculator · NEP 2020, RGPV & AKTU Grades",
    badge: "ACADEMIC GRADES · 10-POINT SCALE",
    keywords: [
      "B.Pharm SGPA calculator",
      "RGPV B.Pharm SGPA calculator",
      "AKTU B.Pharm SGPA calculator",
      "NEP 2020 SGPA calculator",
      "credit weighted SGPA calculator",
      "pharmacy semester GPA calculator",
    ],
    summary:
      "Work out your B.Pharm SGPA without doing the weighted math by hand. Enter each subject's credits and grade points, load a PCI NEP 2020 semester template straight from our syllabus, or switch to the RGPV (§6.6) or AKTU CBCS letter-grade preset. Every calculation runs in your browser and stays on your device.",
    stepsTitle: "How to calculate B.Pharm SGPA",
    steps: [
      "Pick Custom 10-point, RGPV B.Pharm (§6.6) or AKTU B.Pharm (CBCS) at the top.",
      "Load your semester template if you follow NEP 2020, or add and remove rows to match your marksheet.",
      "Check each course's credit value on your official exam scheme before you trust the result.",
      "Fill in grade points from 0 to 10, or select letter grades (O, A, B, C, D, E/P, F, AB).",
      "Copy the finished SGPA and total credits for your records.",
    ],
    tableTitle: "RGPV & AKTU B.Pharm 10-point letter grades",
    tableHeaders: ["Letter grade", "Grade point", "Remark"],
    tableRows: [
      ["O", "10", "Outstanding"],
      ["A", "9", "Excellent"],
      ["B", "8", "Very Good / Good"],
      ["C", "7", "Good / Fair"],
      ["D", "6", "Fair / Average"],
      ["E / P (AKTU old)", "5", "Pass (check batch scheme)"],
      ["F / AB", "0", "Fail / Absent (credits counted)"],
    ],
    noteTitle: "Check your own batch ordinance",
    noteBody:
      "Universities tweak elective credits and pass-grade labels between batches. If your marksheet lists a failed or absent paper under offered credits, keep it in the list with 0 grade points so the denominator matches the official sheet.",
    faqs: [
      {
        q: "How is B.Pharm SGPA calculated?",
        a: "Multiply each subject's credits by the grade point you earned, add those products together, and divide by the total credits in that semester. For example, 3 credits at 9 points plus 2 credits at 8 points gives (27 + 16) / 5 = 8.60 SGPA.",
      },
      {
        q: "Should practical subjects be entered separately from theory?",
        a: "Yes. If your marksheet gives a practical course its own code and credit count (like BP102T and BP107P), put it on its own row. Merging them throws off the weighting.",
      },
      {
        q: "Does this support both RGPV and AKTU B.Pharm grading?",
        a: "Yes. RGPV mode uses the O to AB scale from ordinance sections 6.5–6.6, and AKTU mode uses the PCI 10-point CBCS scale (including an E/P option at 5 points for older schemes). Always double-check your marksheet legend.",
      },
      {
        q: "What if I study at GTU, RGUHS, MSBTE or another university?",
        a: "Switch to Custom 10-point mode and type in your exact credits and grade points. The underlying SGPA formula is the same.",
      },
    ],
    references: [
      pci,
      rgpv,
      [
        "AKTU · Official Academic Ordinances",
        "https://aktu.ac.in/ordinances.html",
      ],
    ],
  },

  cgpa: {
    h1: "B.Pharm CGPA Calculator (Credit-Weighted 10-Point)",
    seoTitle: "B.Pharm CGPA Calculator · Credit-Weighted Semester Average",
    badge: "ACADEMIC GRADES · CUMULATIVE GPA",
    keywords: [
      "B.Pharm CGPA calculator",
      "credit weighted CGPA calculator",
      "RGPV B.Pharm CGPA calculator",
      "semester SGPA to CGPA calculator",
      "CGPA to percentage B.Pharm",
    ],
    summary:
      "Combine your completed B.Pharm semester SGPAs into a credit-weighted CGPA on the 10-point scale. Because different semesters carry different credit loads, multiplying each SGPA by its credits gives the true average. Load the NEP 2020 semester credit totals or edit them to match your own university marksheets.",
    stepsTitle: "How to calculate cumulative GPA from semester SGPAs",
    steps: [
      "Load the NEP 2020 All semesters template or enter each completed semester manually.",
      "Remove any future semesters you have not completed yet.",
      "Confirm each semester's total offered credits directly from your grade cards.",
      "Enter the SGPA obtained in each semester on the 10-point scale.",
      "Copy your credit-weighted CGPA and total cumulative credits.",
    ],
    tableTitle: "Simple average vs credit-weighted CGPA example",
    tableHeaders: ["Semester", "Credits", "SGPA", "Weighted points"],
    tableRows: [
      ["Semester A", "20", "8.00", "160"],
      ["Semester B", "25", "9.00", "225"],
      ["Total / Result", "45", "8.56 (weighted)", "385 ÷ 45 = 8.56"],
    ],
    noteTitle: "No universal CGPA-to-percentage formula",
    noteBody:
      "Do not assume CGPA × 9.5 or CGPA × 10 applies to every university. Each university publishes its own official conversion formula and rounding rule for each admission batch. Check your university ordinance before filling job or higher-study forms.",
    faqs: [
      {
        q: "How do I combine semester SGPAs into CGPA?",
        a: "Multiply each semester's SGPA by the total credits offered in that semester, sum the results across all completed semesters, and divide by the sum of all offered credits. For 20 credits at 8.0 and 25 credits at 9.0, CGPA = 385 ÷ 45 = 8.56.",
      },
      {
        q: "Why shouldn't I take a simple average of all SGPAs?",
        a: "B.Pharm semesters do not all carry the same number of credits (for instance, internship or project semesters often differ). A simple average treats unequal semesters identically and produces the wrong CGPA.",
      },
      {
        q: "Can I convert my B.Pharm CGPA to percentage automatically?",
        a: "No single multiplier is valid across all Indian pharmacy universities. Some use CGPA × 10, others use (CGPA − 0.75) × 10 or specific table mappings. Always use your own university's official conversion certificate rule.",
      },
      {
        q: "How do I calculate SGPA for a single semester first?",
        a: "Open the B.Pharm SGPA Calculator linked below, enter that semester's subject credits and grades, and then paste the resulting SGPA here along with its total credits.",
      },
    ],
    references: [pci, rgpv],
  },

  dictionary: {
    h1: "Pharmacy Abbreviations Dictionary (Sourced Terms)",
    seoTitle: "Pharmacy Abbreviations Dictionary · PV, QA, QC, RA & PK Terms",
    badge: "PHARMACY DICTIONARY · SOURCED DEFINITIONS",
    keywords: [
      "pharmacy abbreviations dictionary",
      "pharmacovigilance abbreviations",
      "QA QC abbreviations pharmacy",
      "regulatory affairs abbreviations CTD eCTD",
      "pharma interview abbreviations ADR CAPA OOS",
    ],
    summary:
      "Look up common pharmacy short forms from Pharmacovigilance, QA, QC, Regulatory Affairs, Clinical Research, Production, Pharmacology, and Pharmaceutical Analysis. Every entry gives the full form, a plain-language meaning, a real workplace or lab example, related terms, and a direct link to the EMA, FDA, ICH, or IUPAC source behind it.",
    stepsTitle: "How to use this pharmacy abbreviations dictionary",
    steps: [
      "Type an abbreviation (like ADR, CAPA, OOS or HPLC) or any keyword in its definition.",
      "Filter by domain category such as Pharmacovigilance, QA, QC or Regulatory Affairs.",
      "Use the A–Z quick-jump buttons to browse terms alphabetically.",
      "Copy any term card (code, full form, definition, example and source URL) for interview notes.",
      "Click the reference link to read the underlying ICH, FDA, EMA or IUPAC source.",
    ],
    tableTitle: "Domains covered in this starter dictionary",
    tableHeaders: ["Domain", "Example abbreviations", "Primary source"],
    tableRows: [
      ["Pharmacovigilance", "ADR, AE, ICSR, PRAC", "EMA"],
      ["Quality Assurance & QC", "QMS, CAPA, SOP, OOS", "FDA / EMA"],
      ["Regulatory Affairs", "CTD, eCTD", "ICH"],
      ["Pharmacology & PK", "ADME, PK, AUC, DDI", "EMA"],
      ["Pharmaceutical Analysis", "LOD, LOQ, HPLC, LC", "ICH Q2(R1) / IUPAC"],
    ],
    noteTitle: "Context matters for short forms",
    noteBody:
      "Identical abbreviations can have different meanings across medical, chemical and regulatory documents. Always verify the full form against the document glossary or primary guideline linked under each term.",
    faqs: [
      {
        q: "What is the difference between AE and ADR in pharmacovigilance?",
        a: "An Adverse Event (AE) is any untoward medical occurrence following exposure to a medicine, regardless of whether a causal link exists. An Adverse Drug Reaction (ADR) is a harmful, unintended response where a causal relationship to the medicine is suspected.",
      },
      {
        q: "What do CAPA and OOS stand for in pharmaceutical QA/QC?",
        a: "CAPA stands for Corrective and Preventive Action—systematic steps taken to address causes of actual or potential quality issues. OOS stands for Out of Specification—a laboratory result falling outside established acceptance criteria that triggers investigation.",
      },
      {
        q: "What is the difference between LOD and LOQ in ICH Q2(R1)?",
        a: "Limit of Detection (LOD) is the smallest amount of analyte that can be detected under specified conditions, even if not quantified precisely. Limit of Quantitation (LOQ) is the lowest amount that can be measured with suitable precision and accuracy.",
      },
      {
        q: "Are the definitions in this dictionary verified from official sources?",
        a: "Yes. Every term links directly to an official primary source such as ICH Q2(R1), ICH CTD, FDA cGMP/QC guidance, EMA pharmacovigilance/PK documents or the IUPAC Gold Book.",
      },
    ],
    references: [
      ["ICH · Common Technical Document (CTD)", sources.ich],
      ["ICH · Q2(R1) Validation Guideline", sources.validation],
      ["FDA · Pharmaceutical Quality Systems", sources.fda],
      ["IUPAC Gold Book", sources.lc],
    ],
  },

  viva: {
    h1: "B.Pharm Practical Viva Questions & Flashcards",
    seoTitle: "B.Pharm Practical Viva Questions · Flashcards & Exam Mode",
    badge: "PRACTICAL EXAM PREP · SERVER-RENDERED",
    keywords: [
      "B.Pharm viva questions",
      "pharmacy practical viva questions",
      "BP107P general pharmacy viva questions",
      "BP111P inorganic chemistry viva",
      "pharmaceutical analysis viva questions",
      "pharmacy flashcards online",
    ],
    summary:
      "Practise B.Pharm practical viva questions before lab exams without digging through scattered PDFs. Read all questions and answers straight on the page, flip interactive 3D flashcards to test yourself, hide answers in Exam mode to speak aloud, or focus on unlearned cards in Revision mode. Your progress stays saved on this device.",
    stepsTitle: "How to practise effectively for a pharmacy practical viva",
    steps: [
      "Filter by semester and practical subject code (for example, BP107P or BP609P).",
      "Start in Read mode to review all questions, answers and linked practical manuals.",
      "Switch to Flashcards or Exam mode to answer aloud before revealing the solution.",
      "Click Mark learned on questions you can explain confidently without hints.",
      "Switch to Revision mode before your exam to focus exclusively on remaining cards.",
    ],
    tableTitle: "Viva practice modes explained",
    tableHeaders: ["Mode", "Answers visible?", "Best used when"],
    tableRows: [
      ["Read", "Yes (HTML)", "First-time reading & SEO revision"],
      ["Flashcards", "Click to reveal", "Active recall practice"],
      ["Exam", "Hidden", "Mock viva aloud with friends"],
      ["Revision", "Only unlearned", "Final night before practical exam"],
    ],
    noteTitle: "Original practice prompts — not leaked university papers",
    noteBody:
      "These are original concept-based practice prompts aligned with practical fundamentals and linked to PharmaCode practical files, ICH Q2(R1), EMA PK annexes and IUPAC references. Progress stays strictly on this device in LocalStorage.",
    faqs: [
      {
        q: "How should I use Exam mode for B.Pharm practical viva prep?",
        a: "Select your subject and switch to Exam mode so all answers are hidden. Read the prompt, explain your answer aloud as you would to an examiner, then switch to Flashcards to reveal and check your explanation.",
      },
      {
        q: "Does my viva learning progress sync or require login?",
        a: "No login is required. When you click Mark learned, progress is saved locally in your browser's LocalStorage on this device and persists across page reloads until you clear site data.",
      },
      {
        q: "Are all viva questions readable without JavaScript?",
        a: "Yes. Read mode renders all questions and answers directly in server-rendered HTML so both students on slow connections and search engines can access the full content immediately.",
      },
      {
        q: "Where can I download the matching B.Pharm practical files?",
        a: "First-semester viva cards link directly to the corresponding PharmaCode practical file PDFs (BP107P General Pharmacy, BP108P Psychology, BP109P HAP-I, BP110P Pharmacognosy and BP111P Inorganic & Analytical Chemistry).",
      },
    ],
    references: [pci, iupacBeer, ["ICH Q2(R1) · Validation", sources.validation]],
  },
};
