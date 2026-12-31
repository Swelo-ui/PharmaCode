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
    AlertCircle,
    ArrowRight,
    BarChart3,
    BookOpen,
    CheckCircle2,
    FileText,
    GraduationCap,
    Terminal,
} from "lucide-react";

const PAGE_PATH = "/blog/bp201t-applied-biostatistics-data-analytics-guide/";
const SYLLABUS_URL =
    "/syllabus/semester-2/bp201t-applied-biostatistics-and-data-analytics-for-pharmaceutical-sciences/";
const MCQ_URL = "/notes/semester-2/bp201t/mcq/";
const SEM2_NOTES_URL = "/notes/semester-2/";
const BP101T_BLOG_URL =
    "/blog/bp101t-basics-of-python-programming-notes-lab-programs-pdf/";

export const metadata: Metadata = {
    title: "BP201T Biostatistics & Data Analytics Guide (PCI 2026 NEP)",
    description:
        "Deep BP201T Applied Biostatistics & Data Analytics guide (Units I–V): p-value reality check, Normal vs Poisson, odds ratio, Python SciPy/Statsmodels code & free PDF links.",
    alternates: { canonical: absUrl(PAGE_PATH) },
    keywords: [
        "BP201T applied biostatistics and data analytics notes",
        "BP201T notes pdf free download",
        "biostatistics b pharmacy 2nd semester NEP 2020",
        "applied biostatistics and data analytics for pharmaceutical sciences",
        "p value and odds ratio pharmacy example",
        "Poisson distribution adverse drug reactions",
        "BP201T Python SciPy Statsmodels",
        "PCI NEP 2020 semester 2 BP201T syllabus",
    ],
    ...buildSocialMetadata({
        title: "BP201T Biostatistics & Data Analytics Guide (PCI 2026 NEP) | PharmaCode",
        description:
            "Unit-wise BP201T notes with real mentor explanations of skewness, p-values, Type I/II errors, odds ratio, correlation vs causation, and runnable pharma Python code.",
        path: PAGE_PATH,
        imageAlt:
            "BP201T Applied Biostatistics and Data Analytics for Pharmaceutical Sciences Guide",
        type: "article",
    }),
};

const UNITS = [
    {
        unit: "Unit I",
        hours: "6 hrs",
        title: "Descriptive Statistics",
        focus: "Nominal/ordinal/interval/ratio data, trial/PV/QC/PK sources, mean/median/mode, variance, SD, skewness, NumPy & Pandas summaries.",
    },
    {
        unit: "Unit II",
        hours: "6 hrs",
        title: "Probability & Distributions",
        focus: "Addition/multiplication rules, conditional probability, Bayes' theorem, Normal, Binomial (trials), Poisson (rare ADRs), Python plots.",
    },
    {
        unit: "Unit III",
        hours: "6 hrs",
        title: "Sampling & Inference",
        focus: "Population vs sample, bias, Central Limit Theorem, confidence intervals, H0/H1, Type I & II errors, p-value, Python tests.",
    },
    {
        unit: "Unit IV",
        hours: "6 hrs",
        title: "Correlation & Regression",
        focus: "Pearson r, positive vs negative correlation, dose-response scatter plots, simple linear regression, odds ratio in clinical risk.",
    },
    {
        unit: "Unit V",
        hours: "6 hrs",
        title: "Python Case-Based Analysis",
        focus: "SciPy, Statsmodels, and Scikit-learn on pharma datasets, reading regression summaries and p-values, writing statistical reports.",
    },
];

const DISTRIBUTIONS = [
    {
        dist: "Normal (Gaussian)",
        dataType: "Continuous",
        pharmaUse: "Tablet weights, blood glucose, serum albumin, assay results",
        quickClue: "Symmetric bell curve where mean = median = mode",
    },
    {
        dist: "Binomial",
        dataType: "Discrete (2 outcomes)",
        pharmaUse: "Patient responder vs non-responder in a clinical trial arm",
        quickClue: "Fixed number of independent patients (n) with success probability (p)",
    },
    {
        dist: "Poisson",
        dataType: "Discrete (rare counts)",
        pharmaUse: "Rare adverse drug reactions (ADRs) per 10,000 prescriptions",
        quickClue: "Low probability event occurring over a fixed time or population",
    },
];

const REALITY_CHECKS = [
    {
        title: "1. Mean looks impressive on skewed PK data, so check the median",
        body: "Suppose five plasma Cmax readings (mcg/mL) are 10, 11, 12, 12, and 45. One outlier pushes the mean to 18.0, even though four out of five volunteers sat between 10 and 12. The median (12.0) reflects the typical patient far better. Whenever you see high skewness or a big standard deviation next to the mean, slow down and ask if an outlier is pulling the average.",
    },
    {
        title: "2. p < 0.05 does NOT mean a drug is clinically important",
        body: "This is the single biggest trap students fall into during vivas and research projects. A p-value below 0.05 only tells you that the observed difference would be unlikely if the null hypothesis (no real difference) were true. With a huge sample of 20,000 patients, a blood pressure drop of 0.8 mmHg can easily give p = 0.01, yet no cardiologist will care. Always report both the p-value and the confidence interval (or actual effect size).",
    },
    {
        title: "3. High Pearson r never proves causation",
        body: "If a scatter plot gives r = 0.88, it tells you two variables move together linearly. It does not prove one causes the other. Before claiming causality in pharmacology or pharmacovigilance, you still need biological plausibility, dose-response consistency, and a controlled study design that removes confounders.",
    },
    {
        title: "4. Type I vs Type II error in drug safety terms",
        body: "Type I error (alpha, usually 0.05) is a false positive: approving an ineffective drug because random chance looked good. Type II error (beta) is a false negative: rejecting a genuinely useful drug because your trial sample was too small to detect its effect. Examiners love asking this exact clinical comparison instead of dry definitions.",
    },
];

const PYTHON_EXAMPLES = [
    {
        title: "1. Descriptive Stats & Skewness on Tablet Weight Data (Unit I)",
        code: `import pandas as pd

weights_mg = pd.Series([498, 501, 499, 502, 500, 503, 497, 520])

print("Mean:", round(weights_mg.mean(), 2))
print("Median:", round(weights_mg.median(), 2))
print("Std Dev:", round(weights_mg.std(), 2))
print("Skewness:", round(weights_mg.skew(), 2))`,
    },
    {
        title: "2. Independent t-test & p-value Interpretation (Unit III & V)",
        code: `from scipy import stats

control_bp_drop = [4.2, 5.1, 3.8, 4.9, 5.5, 4.0]
drug_bp_drop = [11.4, 12.1, 10.6, 13.0, 11.8, 12.5]

t_stat, p_val = stats.ttest_ind(drug_bp_drop, control_bp_drop)
print(f"t-statistic: {t_stat:.3f}, p-value: {p_val:.6f}")

if p_val < 0.05:
    print("Statistically significant difference at alpha = 0.05.")
else:
    print("No statistically significant difference at alpha = 0.05.")`,
    },
    {
        title: "3. Pearson Correlation & Linear Regression (Unit IV & V)",
        code: `import statsmodels.api as sm
import numpy as np

dose_mg = np.array([10, 20, 40, 60, 80, 100])
response = np.array([12.1, 21.8, 39.5, 58.2, 74.0, 89.4])

X = sm.add_constant(dose_mg)
model = sm.OLS(response, X).fit()
print(model.summary().tables[1])`,
    },
];

const FAQS = [
    {
        q: "What is BP201T in B.Pharm 2nd Semester under PCI 2026 NEP-2020?",
        a: "BP201T is Applied Biostatistics and Data Analytics for Pharmaceutical Sciences, a 2-credit (30-hour) theory subject in B.Pharm Semester II. It covers descriptive statistics, probability distributions (Normal, Binomial, Poisson), sampling and hypothesis testing, correlation/regression, odds ratio, and Python-based analysis using SciPy and Statsmodels.",
    },
    {
        q: "How many marks do you need to pass BP201T?",
        a: "As a 2-credit theory course under the PCI B.Pharm 2026 NEP-2020 scheme, BP201T carries 50 total marks: 20 internal marks and 30 end-semester external marks (1.5-hour paper). You need a combined 50% (25 out of 50) to pass.",
    },
    {
        q: "Is BP201T only math formulas or do you actually need Python?",
        a: "Both appear in exams, but the PCI 2026 NEP syllabus puts heavy focus on interpretation and Python output reading (NumPy, Pandas, SciPy, Statsmodels, Scikit-learn). Memorizing formulas without knowing what a p-value, confidence interval, or skewness number means will cost you marks in short-answer and case-based questions.",
    },
    {
        q: "What is the difference between odds ratio and correlation in BP201T?",
        a: "Pearson correlation (r) measures the strength and direction of a linear relationship between two continuous variables, such as dose and plasma concentration. Odds ratio measures how strongly a binary exposure (like taking a drug) is associated with a binary outcome (like developing an adverse event) in clinical risk analysis.",
    },
    {
        q: "Do D.Pharm lateral entry students have to clear BP201T?",
        a: "Yes. Under PCI 2026 NEP-2020 lateral entry rules, D.Pharm graduates entering Semester III complete Applied Biostatistics and Data Analytics for Pharmaceutical Sciences (2 credits) as a mandatory bridge course in Semester IV.",
    },
];

export default function Bp201tBiostatisticsGuidePage() {
    const breadcrumbs = [
        { name: "Home", href: "/" },
        { name: "Blog", href: "/blog/" },
        { name: "BP201T Biostatistics & Data Analytics", href: PAGE_PATH },
    ];

    return (
        <article className="max-w-[860px] mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-12">
            <JsonLd data={breadcrumbSchema(breadcrumbs)} />
            <JsonLd
                data={articleSchema({
                    title: "BP201T Biostatistics & Data Analytics Guide (PCI 2026 NEP)",
                    description:
                        "Complete Semester 2 BP201T guide with unit breakdown, Normal/Binomial/Poisson comparison, p-value and Type I/II error reality checks, and runnable Python SciPy/Statsmodels code.",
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
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ECFDF5] text-[#059669] text-[11px] font-bold uppercase tracking-wider">
                        <BarChart3 className="w-3.5 h-3.5" />
                        BP201T · Semester 2
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EEF2FF] text-[#4C6EF5] text-[11px] font-bold uppercase tracking-wider">
                        PCI 2026 NEP-2020
                    </span>
                </div>

                <h1 className="font-display text-[26px] sm:text-[36px] font-black text-[#1A2B6B] leading-tight mb-3">
                    BP201T Applied Biostatistics &amp; Data Analytics: Complete Study Guide &amp; Reality Checks
                </h1>

                <p className="article-summary font-sans text-[15px] text-[#475569] leading-relaxed mb-4">
                    Biostatistics is the one Semester 2 subject students either breeze through or memorize blindly and regret during M.Pharm projects and Clinical Research interviews. This guide walks through all 5 PCI 2026 NEP units, explains the four statistical traps examiners love to test, and gives you clean Python snippets using SciPy and Statsmodels.
                </p>

                <p className="font-sans text-[12px] text-[#64748B]">
                    Published: Dec 31, 2026 · Updated: Dec 31, 2026 · Written &amp; Reviewed by: PharmaCode Academic Team
                </p>
            </header>

            <section className="mb-9">
                <h2 className="font-display text-[21px] sm:text-[25px] font-black text-[#1A2B6B] mb-3">
                    What is BP201T in B.Pharm 2nd Semester?
                </h2>
                <p className="answer-block font-sans text-[15px] text-[#334155] leading-relaxed bg-[#ECFDF5] border-l-4 border-[#10B981] p-4 rounded-r-xl">
                    BP201T (Applied Biostatistics and Data Analytics for Pharmaceutical Sciences) is a 2-credit, 30-hour theory course in B.Pharm Semester II under PCI 2026 NEP-2020. It teaches descriptive statistics, probability distributions, hypothesis testing, correlation, regression, odds ratio, and practical Python analysis with NumPy, Pandas, SciPy, and Statsmodels.
                </p>
            </section>

            <section className="mb-10 grid grid-cols-1 sm:grid-cols-3 gap-3">
                <Link
                    href={SYLLABUS_URL}
                    className="flex flex-col justify-between p-4 rounded-2xl border border-[#CBD5E1] bg-white hover:border-[#10B981] transition-colors min-h-[120px]"
                >
                    <div>
                        <BookOpen className="w-5 h-5 text-[#10B981] mb-2" />
                        <p className="font-display font-bold text-[15px] text-[#1A2B6B]">
                            BP201T Full Syllabus
                        </p>
                        <p className="font-sans text-[12.5px] text-[#64748B] mt-1">
                            Official unit topics &amp; PCI book list.
                        </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[12.5px] font-bold text-[#059669] mt-3">
                        View Syllabus <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                </Link>

                <Link
                    href={SEM2_NOTES_URL}
                    className="flex flex-col justify-between p-4 rounded-2xl border border-[#CBD5E1] bg-white hover:border-[#4C6EF5] transition-colors min-h-[120px]"
                >
                    <div>
                        <FileText className="w-5 h-5 text-[#4C6EF5] mb-2" />
                        <p className="font-display font-bold text-[15px] text-[#1A2B6B]">
                            Free Sem 2 PDFs
                        </p>
                        <p className="font-sans text-[12.5px] text-[#64748B] mt-1">
                            All 5 unit PDFs free without signup.
                        </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[12.5px] font-bold text-[#4C6EF5] mt-3">
                        Open Notes Hub <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                </Link>

                <Link
                    href={MCQ_URL}
                    className="flex flex-col justify-between p-4 rounded-2xl border border-[#CBD5E1] bg-white hover:border-[#8B5CF6] transition-colors min-h-[120px]"
                >
                    <div>
                        <GraduationCap className="w-5 h-5 text-[#8B5CF6] mb-2" />
                        <p className="font-display font-bold text-[15px] text-[#1A2B6B]">
                            BP201T Rapid MCQs
                        </p>
                        <p className="font-sans text-[12.5px] text-[#64748B] mt-1">
                            Practice sessional MCQs with answers.
                        </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[12.5px] font-bold text-[#7C3AED] mt-3">
                        Start Practice <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                </Link>
            </section>

            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[25px] font-black text-[#1A2B6B] mb-3">
                    BP201T Unit-Wise Syllabus Breakdown (30 Hours, 50 Marks)
                </h2>
                <div className="overflow-x-auto rounded-2xl border border-[#E2E8F0] bg-white">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-[#ECFDF5] text-[#1A2B6B] text-[13px] font-display">
                                <th className="py-3 px-4 border-b border-[#D1FAE5]">Unit</th>
                                <th className="py-3 px-4 border-b border-[#D1FAE5]">Hours</th>
                                <th className="py-3 px-4 border-b border-[#D1FAE5]">Topic</th>
                                <th className="py-3 px-4 border-b border-[#D1FAE5]">Core Exam Focus</th>
                            </tr>
                        </thead>
                        <tbody className="text-[13.5px] text-[#334155]">
                            {UNITS.map((row) => (
                                <tr key={row.unit} className="border-b border-[#F1F5F9] last:border-0">
                                    <td className="py-3 px-4 font-mono font-bold text-[#059669] whitespace-nowrap">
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
                    When do you use Normal, Binomial, and Poisson distributions in pharmacy?
                </h2>
                <p className="answer-block font-sans text-[14.5px] text-[#334155] leading-relaxed mb-4">
                    Use the Normal distribution for continuous lab measurements like tablet weights or blood glucose, the Binomial distribution for fixed clinical trials with two outcomes (improved or not improved), and the Poisson distribution for rare event counts such as serious adverse drug reactions per 10,000 prescriptions.
                </p>
                <div className="overflow-x-auto rounded-2xl border border-[#E2E8F0] bg-white">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-[#F0F4FF] text-[#1A2B6B] text-[13px] font-display">
                                <th className="py-3 px-4 border-b border-[#E2E8F0]">Distribution</th>
                                <th className="py-3 px-4 border-b border-[#E2E8F0]">Data Type</th>
                                <th className="py-3 px-4 border-b border-[#E2E8F0]">Pharmacy Example</th>
                                <th className="py-3 px-4 border-b border-[#E2E8F0]">How to Spot It</th>
                            </tr>
                        </thead>
                        <tbody className="text-[13.5px] text-[#334155]">
                            {DISTRIBUTIONS.map((d) => (
                                <tr key={d.dist} className="border-b border-[#F1F5F9] last:border-0">
                                    <td className="py-3 px-4 font-semibold text-[#1A2B6B]">
                                        {d.dist}
                                    </td>
                                    <td className="py-3 px-4 whitespace-nowrap">{d.dataType}</td>
                                    <td className="py-3 px-4 leading-relaxed">{d.pharmaUse}</td>
                                    <td className="py-3 px-4 leading-relaxed">{d.quickClue}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[25px] font-black text-[#1A2B6B] mb-3 flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 text-[#F59E0B] shrink-0" />
                    4 Mentor Reality Checks (Where Students Lose Marks in Vivas &amp; Research)
                </h2>
                <div className="space-y-4">
                    {REALITY_CHECKS.map((item) => (
                        <div
                            key={item.title}
                            className="p-5 rounded-2xl border border-[#FDE68A] bg-[#FFFBEB]"
                        >
                            <h3 className="font-display text-[16.5px] font-bold text-[#1A2B6B] mb-1.5">
                                {item.title}
                            </h3>
                            <p className="font-sans text-[14.5px] text-[#334155] leading-relaxed">
                                {item.body}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[25px] font-black text-[#1A2B6B] mb-2">
                    Runnable Python Snippets for BP201T (Units I, III, IV &amp; V)
                </h2>
                <p className="font-sans text-[14.5px] text-[#475569] mb-4">
                    If you skipped coding in Semester 1, review our{" "}
                    <Link
                        href={BP101T_BLOG_URL}
                        className="font-semibold text-[#4C6EF5] hover:underline"
                    >
                        BP101T Python Programming Guide
                    </Link>{" "}
                    first so <code>DataFrame</code> and NumPy syntax feel familiar.
                </p>

                <div className="space-y-5">
                    {PYTHON_EXAMPLES.map((prog) => (
                        <div
                            key={prog.title}
                            className="rounded-2xl border border-[#E2E8F0] bg-white overflow-hidden"
                        >
                            <div className="p-4 border-b border-[#F1F5F9]">
                                <h3 className="font-display text-[16px] font-bold text-[#1A2B6B] flex items-center gap-2">
                                    <Terminal className="w-4 h-4 text-[#059669] shrink-0" />
                                    {prog.title}
                                </h3>
                            </div>
                            <pre className="p-4 bg-[#0F172A] text-[#E2E8F0] font-mono text-[12.5px] leading-relaxed overflow-x-auto">
                                <code>{prog.code}</code>
                            </pre>
                        </div>
                    ))}
                </div>
            </section>

            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[25px] font-black text-[#1A2B6B] mb-3">
                    How to Read an Exam Output Summary Like a Reviewer
                </h2>
                <ol className="list-decimal pl-5 space-y-2.5 font-sans text-[14.5px] text-[#334155] leading-relaxed">
                    <li>
                        <strong>Check sample size (n) first:</strong> Tiny samples (n = 4 or 5) give wide confidence intervals and hide real drug effects.
                    </li>
                    <li>
                        <strong>Look at the data shape:</strong> Compare mean and median. A wide gap signals outliers or skewness.
                    </li>
                    <li>
                        <strong>Read the effect size &amp; 95% CI:</strong> Does the confidence interval for a mean difference cross zero, or for an odds ratio cross 1.0? If it does, the result is not statistically significant at 5%.
                    </li>
                    <li>
                        <strong>Only then cite the p-value:</strong> State the alpha level (0.05) and write your conclusion in plain clinical language, not just &quot;H0 rejected.&quot;
                    </li>
                </ol>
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
                            <h3 className="font-display text-[15.5px] font-bold text-[#1A2B6B] mb-1.5 flex items-start gap-2">
                                <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-1" />
                                <span>{faq.q}</span>
                            </h3>
                            <p className="font-sans text-[14px] text-[#475569] leading-relaxed pl-6">
                                {faq.a}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="mb-10 p-5 rounded-2xl border border-[#E2E8F0] bg-white">
                <h2 className="font-display text-[17px] font-bold text-[#1A2B6B] mb-2">
                    Official PCI Reference Textbooks &amp; Sources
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
                        <cite>Lane, D.M. (Rice University)</cite>:{" "}
                        <a
                            href="https://onlinestatbook.com/2/index.html"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#4C6EF5] hover:underline"
                        >
                            Introduction to Statistics (Free Online Book)
                        </a>
                    </li>
                    <li>
                        <cite>Walters, S.J., Campbell, M.J. &amp; Machin, D.</cite>: Medical Statistics: A Textbook for the Health Sciences (Wiley-Blackwell).
                    </li>
                    <li>
                        <cite>Rowe, P.</cite>: Essential Statistics for the Pharmaceutical Sciences (Pharmaceutical Press).
                    </li>
                </ul>
            </section>

            <PlayStoreBanner />
        </article>
    );
}
