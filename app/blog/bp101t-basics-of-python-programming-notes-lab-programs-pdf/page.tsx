import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { GuideHero } from "@/components/GuideHero";
import { CopyCodeBlock } from "@/components/CopyCodeBlock";
import { PlayStoreBanner } from "@/components/PlayStoreBanner";
import {
    breadcrumbSchema,
    articleSchema,
    faqSchema,
    webPageSpeakableSchema,
} from "@/lib/schema";
import { absUrl, buildSocialMetadata } from "@/lib/site";
import {
    AlertTriangle,
    ArrowRight,
    BookOpen,
    CheckCircle2,
    Clock,
    Code2,
    FileText,
    GraduationCap,
    Layers,
    ShieldCheck,
    Terminal,
} from "lucide-react";

const PAGE_PATH =
    "/blog/bp101t-basics-of-python-programming-notes-lab-programs-pdf/";
const SYLLABUS_URL =
    "/syllabus/semester-1/bp101t-basics-of-python-programming-for-pharmaceutical-sciences/";
const MCQ_URL = "/notes/semester-1/bp101t/mcq/";
const SEM1_NOTES_URL = "/notes/semester-1/";
const BP201T_BLOG_URL =
    "/blog/bp201t-applied-biostatistics-data-analytics-guide/";

export const metadata: Metadata = {
    title: "BP101T Python Notes, Lab Programs & PDF (PCI 2026 NEP)",
    description:
        "Deep BP101T Basics of Python Programming guide (Units I–V): marks breakdown, 4 runnable pharma scripts, debugging table, expected exam questions, viva Q&A & free PDF links.",
    alternates: { canonical: absUrl(PAGE_PATH) },
    keywords: [
        "BP101T notes pdf",
        "basics of python programming for pharmaceutical sciences notes",
        "basics of python programming for pharmaceutical sciences pdf",
        "python b pharmacy notes",
        "BP101T Python programs for pharmacy",
        "PCI NEP 2020 BP101T syllabus",
        "B.Pharm 1st semester Python notes free download",
        "Pandas Matplotlib pharmaceutical dataset example",
    ],
    ...buildSocialMetadata({
        title: "BP101T Python Notes, Lab Programs & PDF (PCI 2026 NEP) | PharmaCode",
        description:
            "Unit-wise BP101T guide with runnable pharmaceutical Python programs, debugging fixes for PCB students, exam questions, viva Q&A, and free PDF links.",
        path: PAGE_PATH,
        imageAlt:
            "BP101T Basics of Python Programming for Pharmaceutical Sciences Notes and Lab Programs",
        type: "article",
    }),
};

const UNITS = [
    {
        unit: "Unit I",
        hours: "6 hrs",
        title: "Introduction to Python Programming",
        focus: "IDEs (Jupyter, PyCharm, VS Code), variables, data types, type casting, operators, I/O, strings, pip libraries.",
        examTip: "Often tested via short notes on IDE advantages over Notepad and int() vs float() casting.",
    },
    {
        unit: "Unit II",
        hours: "6 hrs",
        title: "Control Structures & Functions",
        focus: "if/elif/else, nested conditions, for/while loops, break/continue, functions, dosage & BMI calculator programs.",
        examTip: "Very high chance of a code-writing question asking for a dosage or BMI function.",
    },
    {
        unit: "Unit III",
        hours: "6 hrs",
        title: "Data Structures & File Handling",
        focus: "Lists, tuples, dictionaries, slicing, NumPy arrays, CSV read/write, structured healthcare datasets.",
        examTip: "List vs tuple mutability and dictionary key-value lookups repeat almost every semester.",
    },
    {
        unit: "Unit IV",
        hours: "6 hrs",
        title: "Data Handling with Pandas",
        focus: "Series & DataFrames, reading PK/ADR CSV & Excel files, head(), tail(), info(), describe(), missing values, filtering.",
        examTip: "Know what each inspection method prints and how fillna() differs from dropna().",
    },
    {
        unit: "Unit V",
        hours: "6 hrs",
        title: "Data Visualization with Matplotlib",
        focus: "Line, histogram, scatter & box plots, axes/legends, oral vs IV concentration-time curves, dissolution profiles.",
        examTip: "Practice drawing and labeling a neat Matplotlib oral vs IV curve in your answer sheet.",
    },
];

const MARKS_SPLIT = [
    { component: "Attendance (90–100% slab)", marks: "2 / 5", note: "Minimum 75% required to sit exams" },
    { component: "Continuous Activities / Assignments", marks: "5", note: "Lab record, quizzes, mini-scripts" },
    { component: "Internal Sessional Tests (avg of 2)", marks: "10", note: "Conducted during the semester" },
    { component: "End-Semester External Theory", marks: "30", note: "1.5-hour written exam" },
    { component: "Total & Combined Passing Rule", marks: "50 (25 to pass)", note: "50% combined under PCI 2026 NEP" },
];

const COMMON_ERRORS = [
    {
        error: "IndentationError",
        cause: "Mixing tabs and spaces inside an if block, loop, or function.",
        fix: "Use 4 spaces consistently after every colon (:) line.",
    },
    {
        error: "TypeError: unsupported operand",
        cause: "Multiplying raw input() text directly by a dose without converting it.",
        fix: "Wrap input with float(input(...)) or int(input(...)) first.",
    },
    {
        error: "KeyError",
        cause: "Typo or wrong capitalization in a dictionary key or Pandas column name.",
        fix: "Print list(df.columns) to verify exact column spelling before filtering.",
    },
    {
        error: "FileNotFoundError",
        cause: "CSV file is sitting in Downloads instead of the notebook's folder.",
        fix: "Keep the CSV next to your .ipynb file or pass the full file path.",
    },
    {
        error: "ModuleNotFoundError",
        cause: "NumPy, Pandas, or Matplotlib is not installed in the active environment.",
        fix: "Run pip install numpy pandas matplotlib inside your terminal or Colab cell.",
    },
];

const EXAM_PROGRAMS = [
    {
        title: "1. Modular Dosage & BMI Calculator (Unit II)",
        why: "Directly named in the PCI BP101T Unit II syllabus and a favorite internal sessional question.",
        code: `def calculate_dose(weight_kg: float, dose_mg_per_kg: float) -> float:
    return round(weight_kg * dose_mg_per_kg, 2)

def calculate_bmi(weight_kg: float, height_m: float) -> tuple[float, str]:
    bmi = round(weight_kg / (height_m ** 2), 2)
    if bmi < 18.5:
        category = "Underweight"
    elif bmi < 25.0:
        category = "Normal"
    elif bmi < 30.0:
        category = "Overweight"
    else:
        category = "Obese"
    return bmi, category

w = 65.0
print("Weight-based Dose (10 mg/kg):", calculate_dose(w, 10), "mg")
print("BMI Result:", calculate_bmi(w, 1.72))`,
    },
    {
        title: "2. NumPy Array for Drug Concentration Scaling (Unit III)",
        why: "Tests list-to-array conversion and vectorized math on diluted analytical samples.",
        code: `import numpy as np

# Measured plasma concentrations (mcg/mL)
conc = np.array([2.4, 5.8, 9.2, 7.1, 4.3, 1.8])
dilution_factor = 5

actual_conc = conc * dilution_factor
print("Actual Concentrations (mcg/mL):", actual_conc)
print("Cmax:", actual_conc.max(), "mcg/mL | Mean:", round(actual_conc.mean(), 2))`,
    },
    {
        title: "3. Pandas Pharmacokinetic (PK) & ADR Summary (Unit IV)",
        why: "Covers DataFrame creation, missing value handling, summary stats, and conditional filtering.",
        code: `import pandas as pd

data = {
    "Subject": ["S1", "S2", "S3", "S4", "S5"],
    "Cmax_mcg_mL": [12.4, 15.1, None, 10.8, 16.2],
    "ADR_Reported": ["None", "Nausea", "Headache", "None", "Nausea"],
}

df = pd.DataFrame(data)
df["Cmax_mcg_mL"] = df["Cmax_mcg_mL"].fillna(df["Cmax_mcg_mL"].mean())

print(df.describe())
print("\\nSubjects with ADR:")
print(df[df["ADR_Reported"] != "None"])`,
    },
    {
        title: "4. Matplotlib Oral vs IV Concentration-Time Curve (Unit V)",
        why: "Directly listed in PCI Unit V: plotting axes, labels, titles, and legends for PK profiles.",
        code: `import matplotlib.pyplot as plt

time_hr = [0, 0.5, 1, 2, 4, 6, 8]
oral_conc = [0.0, 2.5, 5.4, 7.8, 6.0, 3.8, 2.1]
iv_conc = [12.0, 9.5, 7.6, 5.0, 2.6, 1.4, 0.8]

plt.plot(time_hr, oral_conc, marker="o", label="Oral Route")
plt.plot(time_hr, iv_conc, marker="s", linestyle="--", label="IV Bolus")
plt.title("Plasma Concentration-Time Profile (Oral vs IV)")
plt.xlabel("Time (hours)")
plt.ylabel("Plasma Concentration (mcg/mL)")
plt.legend()
plt.grid(True)
plt.show()`,
    },
];

const VIVA_QA = [
    {
        q: "Why is Python preferred over C or Java for pharmaceutical data analysis?",
        a: "Python has simple, readable syntax and mature scientific libraries (NumPy for numerical arrays, Pandas for tabular PK/ADR datasets, and Matplotlib for concentration-time and dissolution plots), so pharmacy students can analyze data without writing long boilerplate code.",
    },
    {
        q: "What is the difference between a list and a tuple in Python?",
        a: "A list ([1, 2, 3]) is mutable, meaning you can add, remove, or update elements after creation. A tuple ((1, 2, 3)) is immutable, making it safer for fixed constants such as reference standard IDs or assay wavelengths.",
    },
    {
        q: "Which Pandas methods inspect a newly loaded pharmaceutical CSV dataset?",
        a: "Use df.head() to preview the first 5 rows, df.tail() for the last 5 rows, df.info() to check column data types and null counts, and df.describe() for summary statistics such as mean, standard deviation, min, max, and quartiles.",
    },
    {
        q: "How do you handle missing values in a Pandas DataFrame?",
        a: "Missing values (NaN) are detected using df.isna().sum(). Depending on study protocol, rows can be dropped with df.dropna() or imputed using df.fillna() with a constant, mean, or median value.",
    },
    {
        q: "What is the difference between a histogram and a scatter plot in Matplotlib?",
        a: "A histogram shows the frequency distribution of a single continuous variable (for example, tablet weight variation across a batch). A scatter plot shows the relationship between two continuous variables (for example, UV absorbance versus drug concentration for a calibration curve).",
    },
];

const LONG_QUESTIONS = [
    "Explain Python data types, type casting, and arithmetic vs logical operators with pharmaceutical examples. (Unit I)",
    "Write a modular Python program using functions and if-elif-else statements to calculate patient BMI and classify weight category. (Unit II)",
    "Compare lists, tuples, and dictionaries. Explain how CSV files store structured clinical datasets. (Unit III)",
    "Describe the steps to load an ADR dataset in Pandas, inspect missing values, filter severe reactions, and generate summary statistics. (Unit IV)",
    "Write a Matplotlib script to compare oral and IV plasma concentration-time profiles and explain how to interpret Cmax and Tmax from the plot. (Unit V)",
];

const FAQS = [
    {
        q: "What is BP101T in B.Pharm 1st Semester under PCI 2026 NEP-2020?",
        a: "BP101T is Basics of Python Programming for Pharmaceutical Sciences, a 2-credit (30-hour) theory subject in B.Pharm Semester I under the PCI 2026 NEP-2020 syllabus. It covers Python fundamentals, control structures, functions, NumPy, Pandas, and Matplotlib.",
    },
    {
        q: "Is BP101T difficult for biology (PCB) students with no coding background?",
        a: "No. BP101T is built for pharmacy beginners. It skips heavy software engineering and focuses on readable scripts for dosage calculation, BMI checks, CSV handling, PK/ADR summaries, and basic plots.",
    },
    {
        q: "Do I need a laptop to practice BP101T Python programs?",
        a: "A laptop helps during exams prep, but you can run every single BP101T script free on an Android phone browser using Google Colab without installing Python locally.",
    },
    {
        q: "Where can I download free BP101T Python notes PDF for all 5 units?",
        a: "All 5 unit-wise BP101T theory notes PDFs, readable HTML summaries, and practice MCQs are free without login on the PharmaCode Semester 1 Notes Hub.",
    },
    {
        q: "How many marks is BP101T worth in the PCI 2026 NEP exam pattern?",
        a: "As a 2-credit theory course under PCI 2026 NEP-2020, BP101T carries 50 total marks: 20 internal marks and 30 external marks (1.5-hour paper), with a 50% combined passing rule (25/50).",
    },
    {
        q: "Do D.Pharm lateral entry students also have to study BP101T?",
        a: "Yes. Under PCI 2026 NEP-2020 lateral entry rules, D.Pharm graduates entering Semester III must complete BP101T (2 credits) as a mandatory bridge course.",
    },
];

export default function Bp101tPythonGuidePage() {
    const breadcrumbs = [
        { name: "Home", href: "/" },
        { name: "Blog", href: "/blog/" },
        { name: "BP101T Python Notes & Lab Programs", href: PAGE_PATH },
    ];

    return (
        <div className="w-full overflow-x-hidden bg-[#F8FAFF]">
            <JsonLd data={breadcrumbSchema(breadcrumbs)} />
            <JsonLd
                data={articleSchema({
                    title: "BP101T Python Notes, Lab Programs & PDF (PCI 2026 NEP)",
                    description:
                        "Complete unit-wise BP101T guide with runnable pharma Python programs, debugging fixes, marks split, exam questions, viva Q&A, and free PDF links.",
                    url: PAGE_PATH,
                    datePublished: "2026-12-31",
                    dateModified: "2026-12-31",
                    imageUrl: "/og-image.png",
                })}
            />
            <JsonLd data={faqSchema(FAQS)} />
            <JsonLd
                data={webPageSpeakableSchema(
                    PAGE_PATH,
                    [".answer-block", ".article-summary"],
                    "2026-12-31T00:00:00+05:30",
                    "2026-12-31T00:00:00+05:30"
                )}
            />

            <GuideHero
                breadcrumbs={breadcrumbs}
                gradient="linear-gradient(135deg, #0F1D5C 0%, #1E3A8A 48%, #4C6EF5 100%)"
                orbColorA="#93C5FD"
                orbColorB="#6EE7B7"
                badgeLabel="BP101T · Semester 1 · PCI 2026 NEP-2020"
                badgeIcon={Code2}
                titleLine1="Basics of Python Programming"
                titleHighlight="Notes, Lab Programs"
                titleHighlightColor="#93C5FD"
                titleLine3="& Free Unit-Wise PDFs"
                summary="Built for B.Pharm 1st semester students coming from a PCB background. Covers all 5 official PCI units (30 hours, 2 credits), runnable pharmaceutical Python scripts, common beginner errors, expected exam questions, and direct free PDF links."
                metaLine="Written & reviewed by PharmaCode Academic Team · Updated Dec 31, 2026 · Aligned with official PCI NEP 2020 syllabus"
                features={[
                    { icon: Layers, label: "5 Official PCI Units", color: "#93C5FD" },
                    { icon: Terminal, label: "4 Runnable Scripts", color: "#6EE7B7" },
                    { icon: AlertTriangle, label: "5 Debug Fixes", color: "#FCD34D" },
                    { icon: Clock, label: "7-Day Study Plan", color: "#F9A8D4" },
                ]}
                primaryCta={{ label: "Download Free BP101T PDFs", href: SEM1_NOTES_URL }}
                secondaryCta={{ label: "Practice Rapid MCQs", href: MCQ_URL }}
                toc={[
                    { id: "overview", label: "Overview" },
                    { id: "syllabus", label: "5-Unit Breakdown" },
                    { id: "marks", label: "Marks Split" },
                    { id: "programs", label: "Python Programs" },
                    { id: "errors", label: "Common Errors" },
                    { id: "viva", label: "Viva & Exam Q&A" },
                    { id: "faq", label: "FAQs" },
                ]}
            />

            <main className="mx-auto max-w-[960px] px-4 sm:px-8 py-8 sm:py-12 space-y-12">
                <section id="overview">
                    <h2 className="font-display text-[22px] sm:text-[26px] font-black text-[#1A2B6B] mb-3">
                        What is BP101T in B.Pharm 1st Semester?
                    </h2>
                    <p className="answer-block font-sans text-[15px] text-[#334155] leading-relaxed bg-white border border-[#DDE6FF] border-l-4 border-l-[#4C6EF5] p-5 rounded-r-2xl shadow-sm">
                        BP101T (Basics of Python Programming for Pharmaceutical Sciences) is a 2-credit, 30-hour theory course in B.Pharm Semester I under PCI 2026 NEP-2020. It teaches Python basics, control structures, functions, NumPy, Pandas, and Matplotlib using practical pharma examples like dosage calculations, PK datasets, ADR reports, and concentration-time plots.
                    </p>

                    <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <Link
                            href={SYLLABUS_URL}
                            className="flex flex-col justify-between p-5 rounded-2xl border border-[#DDE6FF] bg-white shadow-sm hover:border-[#4C6EF5] transition-colors min-h-[128px]"
                        >
                            <div>
                                <BookOpen className="w-5 h-5 text-[#4C6EF5] mb-2" />
                                <p className="font-display font-bold text-[15.5px] text-[#1A2B6B]">
                                    Official BP101T Syllabus
                                </p>
                                <p className="font-sans text-[12.5px] text-[#64748B] mt-1">
                                    Check every unit topic and course outcome.
                                </p>
                            </div>
                            <span className="inline-flex items-center gap-1 text-[12.5px] font-bold text-[#4C6EF5] mt-3">
                                Open Syllabus <ArrowRight className="w-3.5 h-3.5" />
                            </span>
                        </Link>

                        <Link
                            href={SEM1_NOTES_URL}
                            className="flex flex-col justify-between p-5 rounded-2xl border border-[#DDE6FF] bg-white shadow-sm hover:border-[#10B981] transition-colors min-h-[128px]"
                        >
                            <div>
                                <FileText className="w-5 h-5 text-[#10B981] mb-2" />
                                <p className="font-display font-bold text-[15.5px] text-[#1A2B6B]">
                                    Free Unit-Wise PDFs
                                </p>
                                <p className="font-sans text-[12.5px] text-[#64748B] mt-1">
                                    Download Units I–V free without signup.
                                </p>
                            </div>
                            <span className="inline-flex items-center gap-1 text-[12.5px] font-bold text-[#059669] mt-3">
                                Download PDFs <ArrowRight className="w-3.5 h-3.5" />
                            </span>
                        </Link>

                        <Link
                            href={MCQ_URL}
                            className="flex flex-col justify-between p-5 rounded-2xl border border-[#DDE6FF] bg-white shadow-sm hover:border-[#8B5CF6] transition-colors min-h-[128px]"
                        >
                            <div>
                                <GraduationCap className="w-5 h-5 text-[#8B5CF6] mb-2" />
                                <p className="font-display font-bold text-[15.5px] text-[#1A2B6B]">
                                    BP101T Rapid MCQs
                                </p>
                                <p className="font-sans text-[12.5px] text-[#64748B] mt-1">
                                    Timed sessional MCQs with explanations.
                                </p>
                            </div>
                            <span className="inline-flex items-center gap-1 text-[12.5px] font-bold text-[#7C3AED] mt-3">
                                Start Quiz <ArrowRight className="w-3.5 h-3.5" />
                            </span>
                        </Link>
                    </div>
                </section>

                <section id="syllabus">
                    <h2 className="font-display text-[22px] sm:text-[26px] font-black text-[#1A2B6B] mb-4">
                        BP101T Unit-Wise Breakdown &amp; Exam Focus
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {UNITS.map((u) => (
                            <div
                                key={u.unit}
                                className="rounded-2xl border border-[#DDE6FF] bg-white p-5 shadow-sm"
                            >
                                <div className="flex items-center justify-between mb-2">
                                    <span className="rounded-full bg-[#EEF2FF] px-3 py-0.5 font-mono text-[12px] font-bold text-[#4C6EF5]">
                                        {u.unit}
                                    </span>
                                    <span className="font-sans text-[12px] font-semibold text-[#64748B]">
                                        {u.hours}
                                    </span>
                                </div>
                                <h3 className="font-display text-[17px] font-bold text-[#1A2B6B] mb-1.5">
                                    {u.title}
                                </h3>
                                <p className="font-sans text-[13.5px] text-[#475569] leading-relaxed mb-3">
                                    {u.focus}
                                </p>
                                <p className="font-sans text-[12.5px] text-[#1A2B6B] bg-[#F0F4FF] rounded-xl px-3 py-2">
                                    <strong>Exam tip:</strong> {u.examTip}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                <section id="marks">
                    <h2 className="font-display text-[22px] sm:text-[26px] font-black text-[#1A2B6B] mb-3">
                        What is the passing mark for BP101T under PCI 2026 NEP?
                    </h2>
                    <p className="answer-block font-sans text-[15px] text-[#334155] leading-relaxed bg-[#ECFDF5] border border-[#A7F3D0] border-l-4 border-l-[#10B981] p-4 rounded-r-2xl mb-4">
                        Because BP101T is a 2-credit theory course, it carries 50 total marks: 20 internal marks and 30 end-semester external marks (1.5-hour paper). Students need a combined 50% (25 out of 50) to pass the subject under PCI 2026 NEP-2020 rules.
                    </p>
                    <div className="sm:hidden space-y-2.5">
                        {MARKS_SPLIT.map((row) => (
                            <div key={row.component} className="rounded-2xl border border-[#DDE6FF] bg-white p-4 shadow-sm">
                                <div className="flex items-start justify-between gap-2 mb-1">
                                    <p className="font-display text-[14.5px] font-bold text-[#1A2B6B]">{row.component}</p>
                                    <span className="shrink-0 rounded-full bg-[#EEF2FF] px-2.5 py-0.5 font-mono text-[12px] font-bold text-[#4C6EF5]">{row.marks}</span>
                                </div>
                                <p className="font-sans text-[13px] text-[#475569]">{row.note}</p>
                            </div>
                        ))}
                    </div>
                    <div className="hidden sm:block rounded-2xl border border-[#DDE6FF] bg-white shadow-sm overflow-hidden">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-[#F0F4FF] text-[#1A2B6B] text-[13px] font-display">
                                    <th className="py-3 px-4 border-b border-[#DDE6FF]">Component</th>
                                    <th className="py-3 px-4 border-b border-[#DDE6FF]">Marks</th>
                                    <th className="py-3 px-4 border-b border-[#DDE6FF]">Key Rule</th>
                                </tr>
                            </thead>
                            <tbody className="text-[13.5px] text-[#334155]">
                                {MARKS_SPLIT.map((row) => (
                                    <tr key={row.component} className="border-b border-[#F1F5F9] last:border-0">
                                        <td className="py-3 px-4 font-semibold text-[#1A2B6B]">{row.component}</td>
                                        <td className="py-3 px-4 font-mono font-bold text-[#4C6EF5] whitespace-nowrap">{row.marks}</td>
                                        <td className="py-3 px-4">{row.note}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <p className="font-sans text-[13.5px] text-[#475569] mt-3">
                        Want the full 40+60 vs legacy 75+25 comparison? Read our{" "}
                        <Link
                            href="/blog/pci-bpharm-passing-marks-75-25-exam-rules/"
                            className="font-semibold text-[#4C6EF5] hover:underline"
                        >
                            PCI B.Pharm Passing Marks &amp; Exam Rules Guide
                        </Link>
                        .
                    </p>
                </section>

                <section id="programs">
                    <h2 className="font-display text-[22px] sm:text-[26px] font-black text-[#1A2B6B] mb-2">
                        4 Must-Know Python Programs for BP101T Exams
                    </h2>
                    <p className="font-sans text-[14.5px] text-[#475569] mb-5">
                        Every script runs directly in Google Colab (even on Android Chrome), Jupyter Notebook, or VS Code. Change the numbers and predict the output before you run it.
                    </p>
                    <div className="space-y-5">
                        {EXAM_PROGRAMS.map((prog) => (
                            <CopyCodeBlock
                                key={prog.title}
                                title={prog.title}
                                subtitle={prog.why}
                                code={prog.code}
                                accentColor="#4C6EF5"
                            />
                        ))}
                    </div>
                </section>

                <section id="errors">
                    <h2 className="font-display text-[22px] sm:text-[26px] font-black text-[#1A2B6B] mb-3 flex items-center gap-2">
                        <AlertTriangle className="w-5 h-5 text-[#F59E0B] shrink-0" />
                        5 Common Python Errors Beginners Hit (And Fast Fixes)
                    </h2>
                    <div className="sm:hidden space-y-2.5">
                        {COMMON_ERRORS.map((e) => (
                            <div key={e.error} className="rounded-2xl border border-[#FDE68A] bg-white p-4 shadow-sm">
                                <p className="font-mono text-[13.5px] font-bold text-[#B45309] mb-1">{e.error}</p>
                                <p className="font-sans text-[13px] text-[#475569] mb-1"><strong className="text-[#1A2B6B]">Cause:</strong> {e.cause}</p>
                                <p className="font-sans text-[13px] text-[#334155]"><strong className="text-[#059669]">Fix:</strong> {e.fix}</p>
                            </div>
                        ))}
                    </div>
                    <div className="hidden sm:block rounded-2xl border border-[#FDE68A] bg-white shadow-sm overflow-hidden">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-[#FFFBEB] text-[#1A2B6B] text-[13px] font-display">
                                    <th className="py-3 px-4 border-b border-[#FDE68A]">Error</th>
                                    <th className="py-3 px-4 border-b border-[#FDE68A]">Why It Happens</th>
                                    <th className="py-3 px-4 border-b border-[#FDE68A]">Quick Fix</th>
                                </tr>
                            </thead>
                            <tbody className="text-[13.5px] text-[#334155]">
                                {COMMON_ERRORS.map((e) => (
                                    <tr key={e.error} className="border-b border-[#FEF3C7] last:border-0">
                                        <td className="py-3 px-4 font-mono font-bold text-[#B45309] whitespace-nowrap">
                                            {e.error}
                                        </td>
                                        <td className="py-3 px-4">{e.cause}</td>
                                        <td className="py-3 px-4">{e.fix}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                <section>
                    <h2 className="font-display text-[22px] sm:text-[26px] font-black text-[#1A2B6B] mb-4">
                        How should PCB students finish BP101T in 7 days?
                    </h2>
                    <div className="rounded-2xl border border-[#DDE6FF] bg-white p-5 sm:p-6 shadow-sm">
                        <ol className="space-y-3 text-[14.5px] text-[#334155] leading-relaxed list-decimal pl-5">
                            <li><strong>Day 1 (Unit I):</strong> Open Google Colab or Jupyter Notebook; practice variables, <code>int()</code>/<code>float()</code> casting, and string slicing.</li>
                            <li><strong>Day 2 (Unit II):</strong> Type the BMI and dosage functions from scratch without copy-pasting.</li>
                            <li><strong>Day 3 (Unit III):</strong> Compare lists, tuples, and dictionaries using drug names; run basic NumPy scaling.</li>
                            <li><strong>Day 4 (Unit IV):</strong> Load a small CSV into Pandas and memorize outputs of <code>head()</code>, <code>tail()</code>, <code>info()</code>, and <code>describe()</code>.</li>
                            <li><strong>Day 5 (Unit V):</strong> Plot an oral vs IV curve and one dissolution profile in Matplotlib with title, axes, and legend.</li>
                            <li><strong>Day 6–7 (Revision):</strong> Solve all rapid MCQs and write out the 5 long-answer questions below once on paper.</li>
                        </ol>
                    </div>
                </section>

                <section id="viva">
                    <h2 className="font-display text-[22px] sm:text-[26px] font-black text-[#1A2B6B] mb-4">
                        Expected Long-Answer &amp; Viva Questions
                    </h2>
                    <div className="rounded-2xl border border-[#DDE6FF] bg-white p-5 sm:p-6 shadow-sm mb-5">
                        <h3 className="font-display text-[17px] font-bold text-[#1A2B6B] mb-3">
                            5 High-Probability University Exam Questions
                        </h3>
                        <ul className="space-y-2 text-[14px] text-[#334155] leading-relaxed list-disc pl-5">
                            {LONG_QUESTIONS.map((q) => (
                                <li key={q}>{q}</li>
                            ))}
                        </ul>
                    </div>

                    <div className="space-y-3">
                        {VIVA_QA.map((item) => (
                            <div
                                key={item.q}
                                className="p-4 sm:p-5 rounded-2xl border border-[#DDE6FF] bg-white shadow-sm"
                            >
                                <h3 className="font-display text-[15.5px] font-bold text-[#1A2B6B] mb-1.5 flex items-start gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-1" />
                                    <span>{item.q}</span>
                                </h3>
                                <p className="font-sans text-[14px] text-[#475569] leading-relaxed pl-6">
                                    {item.a}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                <section id="faq">
                    <h2 className="font-display text-[22px] sm:text-[26px] font-black text-[#1A2B6B] mb-4">
                        Frequently Asked Questions
                    </h2>
                    <div className="space-y-3">
                        {FAQS.map((faq) => (
                            <div
                                key={faq.q}
                                className="p-4 sm:p-5 rounded-2xl border border-[#DDE6FF] bg-white shadow-sm"
                            >
                                <h3 className="font-display text-[15.5px] font-bold text-[#1A2B6B] mb-1.5">
                                    {faq.q}
                                </h3>
                                <p className="font-sans text-[14px] text-[#475569] leading-relaxed">
                                    {faq.a}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="rounded-2xl border border-[#DDE6FF] bg-white p-5 sm:p-6 shadow-sm">
                    <h2 className="font-display text-[18px] font-bold text-[#1A2B6B] mb-3">
                        Continue Studying on PharmaCode
                    </h2>
                    <div className="flex flex-wrap gap-3 mb-5">
                        <Link
                            href={BP201T_BLOG_URL}
                            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] px-4 py-2 text-[13.5px] font-bold text-[#059669] hover:bg-[#D1FAE5]"
                        >
                            Next: BP201T Biostatistics Guide <ArrowRight className="w-4 h-4" />
                        </Link>
                        <Link
                            href="/blog/bpharm-1st-semester-nep-2020-notes-study-plan/"
                            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#EEF2FF] border border-[#C7D2FE] px-4 py-2 text-[13.5px] font-bold text-[#4C6EF5] hover:bg-[#E0E7FF]"
                        >
                            All Sem 1 Subjects Study Plan <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>

                    <h3 className="font-display text-[15px] font-bold text-[#1A2B6B] mb-2 flex items-center gap-1.5">
                        <ShieldCheck className="w-4 h-4 text-[#10B981]" />
                        Verified Official References
                    </h3>
                    <ul className="list-disc pl-5 space-y-1.5 font-sans text-[13.5px] text-[#475569]">
                        <li>
                            <cite>Pharmacy Council of India (PCI)</cite>:{" "}
                            <a href="https://pci.gov.in/documents/1455/B.Pharm_Syllabus_2026-_NEP2020_compressed.pdf" target="_blank" rel="noopener noreferrer" className="text-[#4C6EF5] hover:underline">
                                B.Pharm Syllabus 2026 (NEP 2020) Official PDF
                            </a>
                        </li>
                        <li>
                            <cite>Python Software Foundation</cite>:{" "}
                            <a href="https://docs.python.org/3/tutorial/" target="_blank" rel="noopener noreferrer" className="text-[#4C6EF5] hover:underline">
                                Official Python 3 Tutorial
                            </a>
                        </li>
                        <li>
                            <cite>Pandas Documentation</cite>:{" "}
                            <a href="https://pandas.pydata.org/docs/getting_started/index.html" target="_blank" rel="noopener noreferrer" className="text-[#4C6EF5] hover:underline">
                                Getting Started with Pandas DataFrames
                            </a>
                        </li>
                        <li>
                            <cite>Matplotlib Documentation</cite>:{" "}
                            <a href="https://matplotlib.org/stable/tutorials/pyplot.html" target="_blank" rel="noopener noreferrer" className="text-[#4C6EF5] hover:underline">
                                Pyplot Plotting Tutorial
                            </a>
                        </li>
                    </ul>
                </section>

                <PlayStoreBanner />
            </main>
        </div>
    );
}
