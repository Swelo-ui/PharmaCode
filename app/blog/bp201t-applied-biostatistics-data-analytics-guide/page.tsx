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
    AlertCircle,
    ArrowRight,
    BarChart3,
    BookOpen,
    CheckCircle2,
    FileText,
    GraduationCap,
    Layers,
    ShieldCheck,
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
        "Deep BP201T Applied Biostatistics guide (Units I–V): data scales, Bayes screening example, Normal vs Poisson, p-value reality checks, Python SciPy/Statsmodels code & free PDFs.",
    alternates: { canonical: absUrl(PAGE_PATH) },
    keywords: [
        "BP201T applied biostatistics and data analytics notes",
        "BP201T notes pdf free download",
        "biostatistics b pharmacy 2nd semester NEP 2020",
        "applied biostatistics and data analytics for pharmaceutical sciences",
        "p value and odds ratio pharmacy example",
        "Poisson distribution adverse drug reactions",
        "Bayes theorem clinical decision making example",
        "PCI NEP 2020 semester 2 BP201T syllabus",
    ],
    ...buildSocialMetadata({
        title: "BP201T Biostatistics & Data Analytics Guide (PCI 2026 NEP) | PharmaCode",
        description:
            "Unit-wise BP201T notes with data scales, Bayes theorem math, Normal/Binomial/Poisson table, mentor reality checks on p-values, and runnable pharma Python code.",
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

const DATA_SCALES = [
    { scale: "Nominal", meaning: "Named categories with no order", pharmaExample: "Blood group (A, B, AB, O), sex, ADR yes/no" },
    { scale: "Ordinal", meaning: "Ordered categories, unequal gaps", pharmaExample: "Pain score (mild, moderate, severe), disease stage I–IV" },
    { scale: "Interval", meaning: "Equal gaps, no true zero", pharmaExample: "Body temperature in °C or °F" },
    { scale: "Ratio", meaning: "Equal gaps with a true zero", pharmaExample: "Drug dose (mg), plasma Cmax (mcg/mL), tablet weight" },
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

const SAMPLING_METHODS = [
    { method: "Simple Random", how: "Every patient has an equal chance of selection", risk: "Small samples may miss rare subgroups" },
    { method: "Stratified Random", how: "Split by age/sex/severity first, then sample each group", risk: "Requires accurate baseline metadata" },
    { method: "Systematic", how: "Select every k-th patient arriving at a clinic", risk: "Bias if appointments follow a repeating cycle" },
    { method: "Cluster", how: "Sample whole hospitals or wards at once", risk: "Higher sampling error than simple random" },
];

const REALITY_CHECKS = [
    {
        title: "1. Mean looks impressive on skewed PK data, so check the median",
        body: "Suppose five plasma Cmax readings (mcg/mL) are 10, 11, 12, 12, and 45. One outlier pushes the mean to 18.0, even though four out of five volunteers sat between 10 and 12. The median (12.0) reflects the typical patient far better. Whenever you see high skewness or a big standard deviation next to the mean, slow down and ask if an outlier is pulling the average.",
    },
    {
        title: "2. p < 0.05 does NOT mean a drug is clinically important",
        body: "This is the single biggest trap students fall into during vivas and research projects. A p-value below 0.05 only tells you that the observed difference would be unlikely if the null hypothesis (no real difference) were true. With 20,000 patients, a blood pressure drop of 0.8 mmHg can easily give p = 0.01, yet no cardiologist will care. Always report the confidence interval and actual effect size alongside p.",
    },
    {
        title: "3. High Pearson r never proves causation",
        body: "If a scatter plot gives r = 0.88, it tells you two variables move together linearly. It does not prove one causes the other. Before claiming causality in pharmacology or pharmacovigilance, you still need biological plausibility, dose-response consistency, and a controlled study design that removes confounders.",
    },
    {
        title: "4. Type I vs Type II error in drug safety terms",
        body: "Type I error (alpha, usually 0.05) is a false positive: approving an ineffective drug because random chance looked good. Type II error (beta) is a false negative: rejecting a genuinely useful drug because your trial sample was too small to detect its effect. Examiners prefer this clinical comparison over dry textbook definitions.",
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
        a: "BP201T is Applied Biostatistics and Data Analytics for Pharmaceutical Sciences, a 2-credit (30-hour) theory subject in B.Pharm Semester II covering descriptive statistics, probability distributions, sampling, hypothesis testing, correlation/regression, odds ratio, and Python-based analysis.",
    },
    {
        q: "How many marks do you need to pass BP201T?",
        a: "As a 2-credit theory course under PCI 2026 NEP-2020, BP201T carries 50 total marks: 20 internal and 30 external marks (1.5-hour paper). You need a combined 50% (25 out of 50) to pass.",
    },
    {
        q: "Is BP201T only math formulas or do you need Python?",
        a: "Both appear in exams, with strong focus on interpretation and reading Python output (NumPy, Pandas, SciPy, Statsmodels, Scikit-learn). Understanding what a p-value, CI, or skewness number means protects your marks in case-based questions.",
    },
    {
        q: "What is the difference between odds ratio and correlation in BP201T?",
        a: "Pearson correlation (r) measures the strength and direction of a linear link between two continuous variables (e.g., dose and plasma level). Odds ratio measures how strongly a binary exposure (drug use) links to a binary outcome (ADR) in clinical risk analysis.",
    },
    {
        q: "Why do rare diseases give low Positive Predictive Value even with a 95% accurate test?",
        a: "Because of Bayes' theorem: when disease prevalence is very low (e.g., 1%), false positives from the huge healthy group outnumber true positives from the tiny diseased group.",
    },
    {
        q: "Do D.Pharm lateral entry students have to clear BP201T?",
        a: "Yes. Under PCI 2026 NEP-2020 lateral entry rules, D.Pharm graduates entering Semester III complete BP201T (2 credits) as a mandatory bridge course in Semester IV.",
    },
];

export default function Bp201tBiostatisticsGuidePage() {
    const breadcrumbs = [
        { name: "Home", href: "/" },
        { name: "Blog", href: "/blog/" },
        { name: "BP201T Biostatistics & Data Analytics", href: PAGE_PATH },
    ];

    return (
        <div className="w-full overflow-x-hidden bg-[#F8FAFF]">
            <JsonLd data={breadcrumbSchema(breadcrumbs)} />
            <JsonLd
                data={articleSchema({
                    title: "BP201T Biostatistics & Data Analytics Guide (PCI 2026 NEP)",
                    description:
                        "Complete Semester 2 BP201T guide with data scales, Bayes theorem clinical screening example, Normal/Binomial/Poisson table, p-value reality checks, and SciPy/Statsmodels code.",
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
                gradient="linear-gradient(135deg, #064E3B 0%, #047857 50%, #10B981 100%)"
                orbColorA="#6EE7B7"
                orbColorB="#93C5FD"
                badgeLabel="BP201T · Semester 2 · PCI 2026 NEP-2020"
                badgeIcon={BarChart3}
                titleLine1="Applied Biostatistics"
                titleHighlight="& Data Analytics"
                titleHighlightColor="#A7F3D0"
                titleLine3="Deep Study Guide & Reality Checks"
                summary="Biostatistics is the Semester 2 subject most students memorize blindly and regret during M.Pharm projects and Clinical Research interviews. This guide covers all 5 official PCI units, worked Bayes screening math, sampling methods, 4 mentor reality checks, and runnable Python snippets."
                metaLine="Written & reviewed by PharmaCode Academic Team · Updated Dec 31, 2026 · Aligned with official PCI NEP 2020 syllabus"
                features={[
                    { icon: Layers, label: "5 Official PCI Units", color: "#A7F3D0" },
                    { icon: AlertCircle, label: "4 Reality Checks", color: "#FCD34D" },
                    { icon: Terminal, label: "SciPy & Statsmodels", color: "#93C5FD" },
                    { icon: FileText, label: "Free Sem 2 PDFs", color: "#F9A8D4" },
                ]}
                primaryCta={{ label: "Download Free Sem 2 PDFs", href: SEM2_NOTES_URL }}
                secondaryCta={{ label: "Practice BP201T MCQs", href: MCQ_URL }}
                toc={[
                    { id: "overview", label: "Overview" },
                    { id: "scales", label: "Data Scales" },
                    { id: "distributions", label: "Distributions" },
                    { id: "bayes", label: "Bayes Example" },
                    { id: "reality-checks", label: "Reality Checks" },
                    { id: "python", label: "Python Code" },
                    { id: "faq", label: "FAQs" },
                ]}
            />

            <main className="mx-auto max-w-[960px] px-4 sm:px-8 py-8 sm:py-12 space-y-12">
                <section id="overview">
                    <h2 className="font-display text-[22px] sm:text-[26px] font-black text-[#1A2B6B] mb-3">
                        What is BP201T in B.Pharm 2nd Semester?
                    </h2>
                    <p className="answer-block font-sans text-[15px] text-[#334155] leading-relaxed bg-white border border-[#D1FAE5] border-l-4 border-l-[#10B981] p-5 rounded-r-2xl shadow-sm">
                        BP201T (Applied Biostatistics and Data Analytics for Pharmaceutical Sciences) is a 2-credit, 30-hour theory course in B.Pharm Semester II under PCI 2026 NEP-2020. It teaches descriptive statistics, probability distributions, hypothesis testing, correlation, regression, odds ratio, and practical Python analysis with NumPy, Pandas, SciPy, and Statsmodels.
                    </p>

                    <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <Link href={SYLLABUS_URL} className="flex flex-col justify-between p-5 rounded-2xl border border-[#DDE6FF] bg-white shadow-sm hover:border-[#10B981] transition-colors min-h-[128px]">
                            <div>
                                <BookOpen className="w-5 h-5 text-[#10B981] mb-2" />
                                <p className="font-display font-bold text-[15.5px] text-[#1A2B6B]">Official BP201T Syllabus</p>
                                <p className="font-sans text-[12.5px] text-[#64748B] mt-1">All units and PCI book references.</p>
                            </div>
                            <span className="inline-flex items-center gap-1 text-[12.5px] font-bold text-[#059669] mt-3">
                                View Syllabus <ArrowRight className="w-3.5 h-3.5" />
                            </span>
                        </Link>
                        <Link href={SEM2_NOTES_URL} className="flex flex-col justify-between p-5 rounded-2xl border border-[#DDE6FF] bg-white shadow-sm hover:border-[#4C6EF5] transition-colors min-h-[128px]">
                            <div>
                                <FileText className="w-5 h-5 text-[#4C6EF5] mb-2" />
                                <p className="font-display font-bold text-[15.5px] text-[#1A2B6B]">Free Sem 2 Unit PDFs</p>
                                <p className="font-sans text-[12.5px] text-[#64748B] mt-1">Read online or download without signup.</p>
                            </div>
                            <span className="inline-flex items-center gap-1 text-[12.5px] font-bold text-[#4C6EF5] mt-3">
                                Open Notes Hub <ArrowRight className="w-3.5 h-3.5" />
                            </span>
                        </Link>
                        <Link href={MCQ_URL} className="flex flex-col justify-between p-5 rounded-2xl border border-[#DDE6FF] bg-white shadow-sm hover:border-[#8B5CF6] transition-colors min-h-[128px]">
                            <div>
                                <GraduationCap className="w-5 h-5 text-[#8B5CF6] mb-2" />
                                <p className="font-display font-bold text-[15.5px] text-[#1A2B6B]">BP201T Rapid MCQs</p>
                                <p className="font-sans text-[12.5px] text-[#64748B] mt-1">Practice sessional MCQs with answers.</p>
                            </div>
                            <span className="inline-flex items-center gap-1 text-[12.5px] font-bold text-[#7C3AED] mt-3">
                                Start Practice <ArrowRight className="w-3.5 h-3.5" />
                            </span>
                        </Link>
                    </div>
                </section>

                <section>
                    <h2 className="font-display text-[22px] sm:text-[26px] font-black text-[#1A2B6B] mb-4">
                        BP201T Unit-Wise Roadmap (30 Hours, 50 Marks)
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {UNITS.map((u) => (
                            <div key={u.unit} className="rounded-2xl border border-[#DDE6FF] bg-white p-5 shadow-sm">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="rounded-full bg-[#ECFDF5] px-3 py-0.5 font-mono text-[12px] font-bold text-[#059669]">
                                        {u.unit}
                                    </span>
                                    <span className="font-sans text-[12px] font-semibold text-[#64748B]">
                                        {u.hours}
                                    </span>
                                </div>
                                <h3 className="font-display text-[17px] font-bold text-[#1A2B6B] mb-1.5">{u.title}</h3>
                                <p className="font-sans text-[13.5px] text-[#475569] leading-relaxed">{u.focus}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section id="scales">
                    <h2 className="font-display text-[22px] sm:text-[26px] font-black text-[#1A2B6B] mb-3">
                        4 Measurement Scales in Pharmaceutical Data (Unit I)
                    </h2>
                    <div className="sm:hidden space-y-2.5">
                        {DATA_SCALES.map((s) => (
                            <div key={s.scale} className="rounded-2xl border border-[#D1FAE5] bg-white p-4 shadow-sm">
                                <p className="font-display text-[15px] font-bold text-[#059669] mb-1">{s.scale}</p>
                                <p className="font-sans text-[13px] text-[#334155] mb-1">{s.meaning}</p>
                                <p className="font-sans text-[12.5px] text-[#475569]"><strong className="text-[#1A2B6B]">Example:</strong> {s.pharmaExample}</p>
                            </div>
                        ))}
                    </div>
                    <div className="hidden sm:block rounded-2xl border border-[#DDE6FF] bg-white shadow-sm overflow-hidden">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-[#ECFDF5] text-[#1A2B6B] text-[13px] font-display">
                                    <th className="py-3 px-4 border-b border-[#D1FAE5]">Scale</th>
                                    <th className="py-3 px-4 border-b border-[#D1FAE5]">Definition</th>
                                    <th className="py-3 px-4 border-b border-[#D1FAE5]">Pharmacy Example</th>
                                </tr>
                            </thead>
                            <tbody className="text-[13.5px] text-[#334155]">
                                {DATA_SCALES.map((s) => (
                                    <tr key={s.scale} className="border-b border-[#F1F5F9] last:border-0">
                                        <td className="py-3 px-4 font-semibold text-[#1A2B6B] whitespace-nowrap">{s.scale}</td>
                                        <td className="py-3 px-4">{s.meaning}</td>
                                        <td className="py-3 px-4">{s.pharmaExample}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                <section id="distributions">
                    <h2 className="font-display text-[22px] sm:text-[26px] font-black text-[#1A2B6B] mb-3">
                        When do you use Normal, Binomial, and Poisson distributions in pharmacy?
                    </h2>
                    <p className="answer-block font-sans text-[14.5px] text-[#334155] leading-relaxed mb-4">
                        Use the Normal distribution for continuous lab measurements like tablet weights or blood glucose, the Binomial distribution for fixed clinical trials with two outcomes (improved or not improved), and the Poisson distribution for rare event counts such as serious adverse drug reactions per 10,000 prescriptions.
                    </p>
                    <div className="sm:hidden space-y-2.5 mb-6">
                        {DISTRIBUTIONS.map((d) => (
                            <div key={d.dist} className="rounded-2xl border border-[#DDE6FF] bg-white p-4 shadow-sm">
                                <div className="flex items-start justify-between gap-2 mb-1">
                                    <p className="font-display text-[15px] font-bold text-[#1A2B6B]">{d.dist}</p>
                                    <span className="shrink-0 rounded-full bg-[#F0F4FF] px-2.5 py-0.5 font-sans text-[11px] font-bold text-[#4C6EF5]">{d.dataType}</span>
                                </div>
                                <p className="font-sans text-[13px] text-[#334155] mb-1"><strong className="text-[#1A2B6B]">Use:</strong> {d.pharmaUse}</p>
                                <p className="font-sans text-[12.5px] text-[#475569]"><strong className="text-[#059669]">Clue:</strong> {d.quickClue}</p>
                            </div>
                        ))}
                    </div>
                    <div className="hidden sm:block rounded-2xl border border-[#DDE6FF] bg-white shadow-sm mb-6 overflow-hidden">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-[#F0F4FF] text-[#1A2B6B] text-[13px] font-display">
                                    <th className="py-3 px-4 border-b border-[#DDE6FF]">Distribution</th>
                                    <th className="py-3 px-4 border-b border-[#DDE6FF]">Data Type</th>
                                    <th className="py-3 px-4 border-b border-[#DDE6FF]">Pharmacy Example</th>
                                    <th className="py-3 px-4 border-b border-[#DDE6FF]">How to Spot It</th>
                                </tr>
                            </thead>
                            <tbody className="text-[13.5px] text-[#334155]">
                                {DISTRIBUTIONS.map((d) => (
                                    <tr key={d.dist} className="border-b border-[#F1F5F9] last:border-0">
                                        <td className="py-3 px-4 font-semibold text-[#1A2B6B]">{d.dist}</td>
                                        <td className="py-3 px-4 whitespace-nowrap">{d.dataType}</td>
                                        <td className="py-3 px-4">{d.pharmaUse}</td>
                                        <td className="py-3 px-4">{d.quickClue}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <h3 className="font-display text-[17px] font-bold text-[#1A2B6B] mb-2">
                        Sampling Techniques Comparison (Unit III)
                    </h3>
                    <div className="sm:hidden space-y-2.5">
                        {SAMPLING_METHODS.map((m) => (
                            <div key={m.method} className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-sm">
                                <p className="font-display text-[15px] font-bold text-[#1A2B6B] mb-1">{m.method}</p>
                                <p className="font-sans text-[13px] text-[#334155] mb-1">{m.how}</p>
                                <p className="font-sans text-[12.5px] text-[#B45309]"><strong>Risk:</strong> {m.risk}</p>
                            </div>
                        ))}
                    </div>
                    <div className="hidden sm:block rounded-2xl border border-[#DDE6FF] bg-white shadow-sm overflow-hidden">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-[#F8FAFC] text-[#1A2B6B] text-[13px] font-display">
                                    <th className="py-3 px-4 border-b border-[#E2E8F0]">Method</th>
                                    <th className="py-3 px-4 border-b border-[#E2E8F0]">How It Works</th>
                                    <th className="py-3 px-4 border-b border-[#E2E8F0]">Main Limitation</th>
                                </tr>
                            </thead>
                            <tbody className="text-[13.5px] text-[#334155]">
                                {SAMPLING_METHODS.map((m) => (
                                    <tr key={m.method} className="border-b border-[#F1F5F9] last:border-0">
                                        <td className="py-3 px-4 font-semibold text-[#1A2B6B] whitespace-nowrap">{m.method}</td>
                                        <td className="py-3 px-4">{m.how}</td>
                                        <td className="py-3 px-4">{m.risk}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                <section id="bayes" className="rounded-2xl border border-[#DDE6FF] bg-white p-5 sm:p-6 shadow-sm">
                    <h2 className="font-display text-[21px] sm:text-[24px] font-black text-[#1A2B6B] mb-3">
                        Worked Bayes&apos; Theorem Example (Why Diagnostic Tests Mislead)
                    </h2>
                    <p className="font-sans text-[14.5px] text-[#334155] leading-relaxed mb-3">
                        Suppose a rapid screening test for a rare condition has <strong>95% sensitivity</strong> and <strong>95% specificity</strong>, and <strong>1% of people</strong> actually have the condition (prevalence = 0.01). Out of 1,000 screened patients:
                    </p>
                    <ul className="list-disc pl-5 space-y-1.5 font-sans text-[14px] text-[#334155] mb-3">
                        <li>10 truly have the disease → about <strong>9.5 test positive</strong> (true positives).</li>
                        <li>990 are healthy → 5% still test positive = <strong>49.5 false positives</strong>.</li>
                        <li>Total positive tests = 9.5 + 49.5 = <strong>59</strong>.</li>
                    </ul>
                    <p className="font-sans text-[14.5px] text-[#1A2B6B] bg-[#F0F4FF] rounded-xl p-4">
                        Probability you actually have the condition given a positive test = <strong>9.5 / 59 ≈ 16.1%</strong>. That single calculation is why clinicians confirm rare positive screens with a second, more specific test.
                    </p>
                </section>

                <section id="reality-checks">
                    <h2 className="font-display text-[22px] sm:text-[26px] font-black text-[#1A2B6B] mb-4 flex items-center gap-2">
                        <AlertCircle className="w-5 h-5 text-[#F59E0B] shrink-0" />
                        4 Mentor Reality Checks (Where Students Lose Marks in Vivas)
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {REALITY_CHECKS.map((item) => (
                            <div key={item.title} className="p-5 rounded-2xl border border-[#FDE68A] bg-[#FFFBEB] shadow-sm">
                                <h3 className="font-display text-[16px] font-bold text-[#1A2B6B] mb-1.5">{item.title}</h3>
                                <p className="font-sans text-[14px] text-[#334155] leading-relaxed">{item.body}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section id="python">
                    <h2 className="font-display text-[22px] sm:text-[26px] font-black text-[#1A2B6B] mb-2">
                        Runnable Python Snippets for BP201T
                    </h2>
                    <p className="font-sans text-[14.5px] text-[#475569] mb-4">
                        If Python syntax still feels new, review our{" "}
                        <Link href={BP101T_BLOG_URL} className="font-semibold text-[#4C6EF5] hover:underline">
                            BP101T Python Programming Guide
                        </Link>{" "}
                        first.
                    </p>
                    <div className="space-y-5">
                        {PYTHON_EXAMPLES.map((prog) => (
                            <CopyCodeBlock
                                key={prog.title}
                                title={prog.title}
                                code={prog.code}
                                accentColor="#059669"
                            />
                        ))}
                    </div>
                </section>

                <section id="faq">
                    <h2 className="font-display text-[22px] sm:text-[26px] font-black text-[#1A2B6B] mb-4">
                        Frequently Asked Questions
                    </h2>
                    <div className="space-y-3">
                        {FAQS.map((faq) => (
                            <div key={faq.q} className="p-4 sm:p-5 rounded-2xl border border-[#DDE6FF] bg-white shadow-sm">
                                <h3 className="font-display text-[15.5px] font-bold text-[#1A2B6B] mb-1.5 flex items-start gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-1" />
                                    <span>{faq.q}</span>
                                </h3>
                                <p className="font-sans text-[14px] text-[#475569] leading-relaxed pl-6">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="rounded-2xl border border-[#DDE6FF] bg-white p-5 sm:p-6 shadow-sm">
                    <h2 className="font-display text-[16px] font-bold text-[#1A2B6B] mb-2 flex items-center gap-1.5">
                        <ShieldCheck className="w-4 h-4 text-[#10B981]" />
                        Official PCI Reference Textbooks &amp; Sources
                    </h2>
                    <ul className="list-disc pl-5 space-y-1.5 font-sans text-[13.5px] text-[#475569]">
                        <li>
                            <cite>Pharmacy Council of India (PCI)</cite>:{" "}
                            <a href="https://pci.gov.in/documents/1455/B.Pharm_Syllabus_2026-_NEP2020_compressed.pdf" target="_blank" rel="noopener noreferrer" className="text-[#4C6EF5] hover:underline">
                                B.Pharm Syllabus 2026 (NEP 2020) Official PDF
                            </a>
                        </li>
                        <li>
                            <cite>Lane, D.M. (Rice University)</cite>:{" "}
                            <a href="https://onlinestatbook.com/2/index.html" target="_blank" rel="noopener noreferrer" className="text-[#4C6EF5] hover:underline">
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
            </main>
        </div>
    );
}
