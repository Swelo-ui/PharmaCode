import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { JsonLd } from "@/components/JsonLd";
import { PlayStoreBanner } from "@/components/PlayStoreBanner";
import {
    breadcrumbSchema,
    articleSchema,
    faqSchema,
    webPageSpeakableSchema,
} from "@/lib/schema";
import { absUrl, buildSocialMetadata } from "@/lib/site";
import {
    ArrowRight,
    BookOpen,
    CheckCircle2,
    Code2,
    FileText,
    GraduationCap,
    Terminal,
} from "lucide-react";

const PAGE_PATH =
    "/blog/bp101t-basics-of-python-programming-notes-lab-programs-pdf/";
const SYLLABUS_URL =
    "/syllabus/semester-1/bp101t-basics-of-python-programming-for-pharmaceutical-sciences/";
const MCQ_URL = "/notes/semester-1/bp101t/mcq/";
const SEM1_NOTES_URL = "/notes/semester-1/";

export const metadata: Metadata = {
    title: "BP101T Python Notes, Lab Programs & PDF (PCI 2026 NEP)",
    description:
        "Free BP101T Basics of Python Programming for Pharmaceutical Sciences notes (Units I–V), solved pharma Python programs (dosage, BMI, Pandas, Matplotlib), MCQs & PDF links.",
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
            "Unit-wise BP101T notes, runnable pharmaceutical Python programs (dosage, BMI, PK CSV analysis, concentration-time plot), viva Q&A, and free PDF links.",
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
    },
    {
        unit: "Unit II",
        hours: "6 hrs",
        title: "Control Structures & Functions",
        focus: "if/elif/else, nested conditions, for/while loops, break/continue, functions, dosage & BMI calculator programs.",
    },
    {
        unit: "Unit III",
        hours: "6 hrs",
        title: "Data Structures & File Handling",
        focus: "Lists, tuples, dictionaries, slicing, NumPy arrays, CSV read/write, structured healthcare datasets.",
    },
    {
        unit: "Unit IV",
        hours: "6 hrs",
        title: "Data Handling with Pandas",
        focus: "Series & DataFrames, reading PK/ADR CSV & Excel files, head(), tail(), info(), describe(), missing values, filtering.",
    },
    {
        unit: "Unit V",
        hours: "6 hrs",
        title: "Data Visualization with Matplotlib",
        focus: "Line, histogram, scatter & box plots, axes/legends, oral vs IV concentration-time curves, dissolution profiles.",
    },
];

const EXAM_PROGRAMS = [
    {
        title: "1. Modular Dosage & BMI Calculator (Unit II)",
        why: "Directly mentioned in the PCI BP101T Unit II syllabus and frequently asked in internal sessional exams.",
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
print("Pediatric/Weight-based Dose (10 mg/kg):", calculate_dose(w, 10), "mg")
print("BMI Result:", calculate_bmi(w, 1.72))`,
    },
    {
        title: "2. NumPy Array for Drug Concentration Scaling (Unit III)",
        why: "Tests list-to-array conversion and vectorized arithmetic on lab sample readings.",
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
        why: "Core Unit IV exam question covering DataFrame creation, info(), describe(), and conditional filtering.",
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

const FAQS = [
    {
        q: "What is BP101T in B.Pharm 1st Semester under PCI 2026 NEP-2020?",
        a: "BP101T is Basics of Python Programming for Pharmaceutical Sciences, a 2-credit (30-hour) theory subject in B.Pharm Semester I under the PCI 2026 NEP-2020 syllabus. It covers Python fundamentals, control structures, functions, NumPy, Pandas, and Matplotlib.",
    },
    {
        q: "Is BP101T difficult for biology (PCB) students with no coding background?",
        a: "No. BP101T is designed specifically for pharmacy beginners. It avoids complex software engineering and focuses on readable Python scripts for dosage calculation, BMI checks, CSV handling, PK/ADR summaries, and basic plots.",
    },
    {
        q: "Where can I download free BP101T Python notes PDF for all 5 units?",
        a: "All 5 unit-wise BP101T theory notes PDFs, readable HTML summaries, and practice MCQs are free to access without login on the PharmaCode Semester 1 Notes Hub and the BP101T Syllabus page.",
    },
    {
        q: "How many marks is BP101T worth in the PCI 2026 NEP exam pattern?",
        a: "As a 2-credit theory course under the PCI B.Pharm 2026 NEP-2020 scheme, BP101T carries 50 total marks: 20 marks internal assessment and 30 marks end-semester external examination (1.5 hours), with a 50% combined passing rule (25/50).",
    },
    {
        q: "Do D.Pharm lateral entry students also have to study BP101T?",
        a: "Yes. Under PCI 2026 NEP-2020 lateral entry rules, D.Pharm graduates entering Semester III must complete Basics of Python Programming for Pharmaceutical Sciences (2 credits) as a mandatory bridge course.",
    },
];

export default function Bp101tPythonGuidePage() {
    const breadcrumbs = [
        { name: "Home", href: "/" },
        { name: "Blog", href: "/blog/" },
        { name: "BP101T Python Notes & Lab Programs", href: PAGE_PATH },
    ];

    return (
        <article className="max-w-[860px] mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-12">
            <JsonLd data={breadcrumbSchema(breadcrumbs)} />
            <JsonLd
                data={articleSchema({
                    title: "BP101T Python Notes, Lab Programs & PDF (PCI 2026 NEP)",
                    description:
                        "Complete unit-wise BP101T Basics of Python Programming for Pharmaceutical Sciences guide with runnable pharma Python programs, exam marks split, viva Q&A, and free PDF links.",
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

            <Breadcrumb items={breadcrumbs} />

            <header className="mt-5 mb-8">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EEF2FF] text-[#4C6EF5] text-[11px] font-bold uppercase tracking-wider">
                        <Code2 className="w-3.5 h-3.5" />
                        BP101T · Semester 1
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ECFDF5] text-[#059669] text-[11px] font-bold uppercase tracking-wider">
                        PCI 2026 NEP-2020
                    </span>
                </div>

                <h1 className="font-display text-[26px] sm:text-[36px] font-black text-[#1A2B6B] leading-tight mb-3">
                    BP101T Basics of Python Programming Notes, Lab Programs &amp; Free PDF
                </h1>

                <p className="article-summary font-sans text-[15px] text-[#475569] leading-relaxed mb-4">
                    Most B.Pharm 1st semester students come from a PCB background and see coding for the first time in BP101T. This guide breaks down all 5 official PCI units (30 hours, 2 credits), gives you the exact pharmaceutical Python programs asked in exams, and links directly to free unit-wise PDFs and rapid MCQs.
                </p>

                <p className="font-sans text-[12px] text-[#64748B]">
                    Published: Dec 31, 2026 · Updated: Dec 31, 2026 · Academic Review: PharmaCode Editorial Team
                </p>
            </header>

            <section className="mb-9">
                <h2 className="font-display text-[21px] sm:text-[25px] font-black text-[#1A2B6B] mb-3">
                    What is BP101T in B.Pharm 1st Semester?
                </h2>
                <p className="answer-block font-sans text-[15px] text-[#334155] leading-relaxed bg-[#F0F4FF] border-l-4 border-[#4C6EF5] p-4 rounded-r-xl">
                    BP101T (Basics of Python Programming for Pharmaceutical Sciences) is a 2-credit, 30-hour theory course in B.Pharm Semester I under PCI 2026 NEP-2020. It teaches Python basics, control structures, functions, NumPy, Pandas, and Matplotlib using practical pharma examples like dosage calculations, PK datasets, ADR reports, and concentration-time plots.
                </p>
            </section>

            <section className="mb-10 grid grid-cols-1 sm:grid-cols-3 gap-3">
                <Link
                    href={SYLLABUS_URL}
                    className="flex flex-col justify-between p-4 rounded-2xl border border-[#CBD5E1] bg-white hover:border-[#4C6EF5] transition-colors"
                >
                    <div>
                        <BookOpen className="w-5 h-5 text-[#4C6EF5] mb-2" />
                        <p className="font-display font-bold text-[15px] text-[#1A2B6B]">
                            BP101T Full Syllabus
                        </p>
                        <p className="font-sans text-[12.5px] text-[#64748B] mt-1">
                            Official unit topics &amp; course outcomes.
                        </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[12.5px] font-bold text-[#4C6EF5] mt-3">
                        Open Syllabus <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                </Link>

                <Link
                    href={SEM1_NOTES_URL}
                    className="flex flex-col justify-between p-4 rounded-2xl border border-[#CBD5E1] bg-white hover:border-[#10B981] transition-colors"
                >
                    <div>
                        <FileText className="w-5 h-5 text-[#10B981] mb-2" />
                        <p className="font-display font-bold text-[15px] text-[#1A2B6B]">
                            Free Unit-Wise PDFs
                        </p>
                        <p className="font-sans text-[12.5px] text-[#64748B] mt-1">
                            Download BP101T Units I–V free without login.
                        </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[12.5px] font-bold text-[#059669] mt-3">
                        Download Notes <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                </Link>

                <Link
                    href={MCQ_URL}
                    className="flex flex-col justify-between p-4 rounded-2xl border border-[#CBD5E1] bg-white hover:border-[#8B5CF6] transition-colors"
                >
                    <div>
                        <GraduationCap className="w-5 h-5 text-[#8B5CF6] mb-2" />
                        <p className="font-display font-bold text-[15px] text-[#1A2B6B]">
                            BP101T Rapid MCQs
                        </p>
                        <p className="font-sans text-[12.5px] text-[#64748B] mt-1">
                            Practice sessional MCQs with explanations.
                        </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[12.5px] font-bold text-[#7C3AED] mt-3">
                        Start Quiz <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                </Link>
            </section>

            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[25px] font-black text-[#1A2B6B] mb-3">
                    BP101T Unit-Wise Syllabus Breakdown (30 Hours, 2 Credits)
                </h2>
                <div className="overflow-x-auto rounded-2xl border border-[#E2E8F0] bg-white">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-[#F0F4FF] text-[#1A2B6B] text-[13px] font-display">
                                <th className="py-3 px-4 border-b border-[#E2E8F0]">Unit</th>
                                <th className="py-3 px-4 border-b border-[#E2E8F0]">Hours</th>
                                <th className="py-3 px-4 border-b border-[#E2E8F0]">Title</th>
                                <th className="py-3 px-4 border-b border-[#E2E8F0]">Key Exam Topics</th>
                            </tr>
                        </thead>
                        <tbody className="text-[13.5px] text-[#334155]">
                            {UNITS.map((row) => (
                                <tr key={row.unit} className="border-b border-[#F1F5F9] last:border-0">
                                    <td className="py-3 px-4 font-mono font-bold text-[#4C6EF5] whitespace-nowrap">
                                        {row.unit}
                                    </td>
                                    <td className="py-3 px-4 whitespace-nowrap">{row.hours}</td>
                                    <td className="py-3 px-4 font-semibold text-[#1A2B6B]">
                                        {row.title}
                                    </td>
                                    <td className="py-3 px-4 leading-relaxed">{row.focus}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[25px] font-black text-[#1A2B6B] mb-3">
                    What is the passing mark for BP101T under PCI 2026 NEP?
                </h2>
                <p className="answer-block font-sans text-[15px] text-[#334155] leading-relaxed bg-[#ECFDF5] border-l-4 border-[#10B981] p-4 rounded-r-xl mb-4">
                    Because BP101T is a 2-credit theory course, it carries 50 total marks: 20 internal marks (5 attendance, 5 continuous activities, 10 sessional average) and 30 external exam marks (1.5-hour paper). Students need a combined 50% (25 out of 50) to pass the subject under PCI 2026 NEP-2020 rules.
                </p>
                <p className="font-sans text-[13.5px] text-[#475569]">
                    Need the full 40+60 vs 75+25 comparison table and attendance marks slab? Read our{" "}
                    <Link
                        href="/blog/pci-bpharm-passing-marks-75-25-exam-rules/"
                        className="font-semibold text-[#4C6EF5] hover:underline"
                    >
                        PCI B.Pharm Passing Marks &amp; Exam Rules Guide
                    </Link>
                    .
                </p>
            </section>

            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[25px] font-black text-[#1A2B6B] mb-2">
                    4 Must-Know Python Programs for BP101T Exams
                </h2>
                <p className="font-sans text-[14.5px] text-[#475569] mb-5">
                    Every code snippet below runs cleanly in Jupyter Notebook, Google Colab, or VS Code. Practice modifying the sample inputs before your internal sessional.
                </p>

                <div className="space-y-6">
                    {EXAM_PROGRAMS.map((prog) => (
                        <div
                            key={prog.title}
                            className="rounded-2xl border border-[#E2E8F0] bg-white overflow-hidden"
                        >
                            <div className="p-4 sm:p-5 border-b border-[#F1F5F9]">
                                <h3 className="font-display text-[17px] font-bold text-[#1A2B6B] flex items-center gap-2">
                                    <Terminal className="w-4 h-4 text-[#4C6EF5] shrink-0" />
                                    {prog.title}
                                </h3>
                                <p className="font-sans text-[13px] text-[#64748B] mt-1">
                                    {prog.why}
                                </p>
                            </div>
                            <pre className="p-4 sm:p-5 bg-[#0F172A] text-[#E2E8F0] font-mono text-[12.5px] leading-relaxed overflow-x-auto">
                                <code>{prog.code}</code>
                            </pre>
                        </div>
                    ))}
                </div>
            </section>

            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[25px] font-black text-[#1A2B6B] mb-4">
                    How should PCB students study BP101T in 7 days?
                </h2>
                <ol className="space-y-2.5 text-[14.5px] text-[#334155] leading-relaxed list-decimal pl-5">
                    <li>
                        <strong>Day 1 (Unit I):</strong> Install Jupyter Notebook or open Google Colab; practice variables, <code>int()</code>/<code>float()</code> type casting, and string slicing.
                    </li>
                    <li>
                        <strong>Day 2 (Unit II):</strong> Write the <code>if-elif-else</code> BMI script and a reusable dosage calculator function from scratch without copying.
                    </li>
                    <li>
                        <strong>Day 3 (Unit III):</strong> Compare lists, tuples, and dictionaries using drug names and doses; run basic NumPy array arithmetic.
                    </li>
                    <li>
                        <strong>Day 4 (Unit IV):</strong> Load a small CSV into Pandas and memorize the output of <code>head()</code>, <code>tail()</code>, <code>info()</code>, and <code>describe()</code>.
                    </li>
                    <li>
                        <strong>Day 5 (Unit V):</strong> Plot one oral vs IV concentration-time curve and one dissolution profile using Matplotlib with title, axis labels, and legend.
                    </li>
                    <li>
                        <strong>Day 6–7 (Revision &amp; MCQs):</strong> Solve all rapid MCQs on PharmaCode and revise definitions of IDE, mutability, NaN handling, and plot types.
                    </li>
                </ol>
            </section>

            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[25px] font-black text-[#1A2B6B] mb-4">
                    Quick Viva &amp; Short-Answer Questions (BP101T)
                </h2>
                <div className="space-y-3">
                    {VIVA_QA.map((item) => (
                        <div
                            key={item.q}
                            className="p-4 rounded-2xl border border-[#E2E8F0] bg-white"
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

            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[25px] font-black text-[#1A2B6B] mb-4">
                    Frequently Asked Questions
                </h2>
                <div className="space-y-3">
                    {FAQS.map((faq) => (
                        <div
                            key={faq.q}
                            className="p-4 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC]"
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

            <section className="mb-10 p-5 rounded-2xl border border-[#E2E8F0] bg-white">
                <h2 className="font-display text-[17px] font-bold text-[#1A2B6B] mb-2">
                    Verified Official References
                </h2>
                <ul className="list-disc pl-5 space-y-1.5 font-sans text-[13.5px] text-[#475569]">
                    <li>
                        <cite>Pharmacy Council of India (PCI)</cite>:{" "}
                        <a
                            href="https://pci.gov.in/documents/1455/B.Pharm_Syllabus_2026-_NEP2020_compressed.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#4C6EF5] hover:underline"
                        >
                            B.Pharm Syllabus 2026 (NEP 2020) Official PDF
                        </a>
                    </li>
                    <li>
                        <cite>Python Software Foundation</cite>:{" "}
                        <a
                            href="https://docs.python.org/3/tutorial/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#4C6EF5] hover:underline"
                        >
                            Official Python 3 Tutorial
                        </a>
                    </li>
                    <li>
                        <cite>Pandas Documentation</cite>:{" "}
                        <a
                            href="https://pandas.pydata.org/docs/getting_started/index.html"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#4C6EF5] hover:underline"
                        >
                            Getting Started with Pandas DataFrames
                        </a>
                    </li>
                    <li>
                        <cite>Matplotlib Documentation</cite>:{" "}
                        <a
                            href="https://matplotlib.org/stable/tutorials/pyplot.html"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#4C6EF5] hover:underline"
                        >
                            Pyplot Plotting Tutorial
                        </a>
                    </li>
                </ul>
            </section>

            <PlayStoreBanner />
        </article>
    );
}
