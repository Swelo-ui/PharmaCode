import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { GuideHero } from "@/components/GuideHero";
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
    Calculator,
    CheckCircle2,
    Clock,
    Layers,
    ShieldCheck,
    Target,
} from "lucide-react";

const PAGE_PATH = "/blog/nbems-gpat-2027-exam-pattern-marking-scheme-mock-test/";
const MOCK_URL = "/gpat-mock/";
const CALC_URL = "/tools/gpat-score-calculator/";
const SYLLABUS_BLOG_URL = "/blog/gpat-2027-syllabus-subject-wise-weightage-books/";
const PHARMACOLOGY_NOTES_URL = "/blog/gpat-pharmacology-quick-revision-notes/";

export const metadata: Metadata = {
    title: "GPAT 2027 Preparation: Mock Test, Pacing & Scoring Examples",
    description:
        "Prepare for GPAT 2027 with an illustrative +4/−1 scoring model, timed practice and mock questions. Confirm exam rules in the NBEMS bulletin.",
    alternates: { canonical: absUrl(PAGE_PATH) },
    keywords: [
        "nbems gpat 2027",
        "gpat 2027 exam pattern",
        "gpat marks and negative marking",
        "gpat mock test free",
        "nbems gpat time bound sections",
        "gpat expected value guessing math",
        "gpat 30 day mock test plan",
    ],
    ...buildSocialMetadata({
        title: "GPAT 2027 Preparation: Mock Test, Pacing & Scoring Examples | PharmaCode",
        description:
            "Prepare for GPAT 2027 with an illustrative +4/−1 scoring model, timed practice and mock questions. Confirm exam rules in the NBEMS bulletin.",
        path: PAGE_PATH,
        imageAlt: "GPAT 2027 practice scoring examples",
        type: "article",
    }),
};

const PATTERN_TABLE = [
    { item: "Conducting Body", value: "NBEMS (natboard.edu.in)" },
    { item: "Mode & Language", value: "Computer-Based Test (CBT), English only" },
    { item: "Total Duration", value: "3 Hours (180 minutes)" },
    { item: "Total Questions", value: "125 Multiple-Choice Questions (MCQs)" },
    { item: "Maximum Marks", value: "500 Marks" },
    { item: "Marking Scheme", value: "+4 Correct · -1 Wrong · 0 Unattempted" },
    { item: "Section Rule", value: "Time-bound sections (no going back after timer ends)" },
];

const PACING_GUIDE = [
    { phase: "First 20 min", action: "Clear direct recall MCQs you know instantly", target: "~15–16 questions" },
    { phase: "Next 12 min", action: "Solve short numericals & genuine 50/50 eliminations", target: "~6–8 questions" },
    { phase: "Final 4 min", action: "Re-check flagged 'NOT / EXCEPT' traps before lock", target: "Review flagged items" },
];

const GUESS_MATH = [
    {
        scenario: "Random guess (0 options eliminated)",
        odds: "25% right / 75% wrong",
        expected: "+0.25 marks",
        advice: "Positive average, but three of four options are wrong.",
    },
    {
        scenario: "Eliminate 1 wrong option (1 of 3)",
        odds: "33.3% right / 66.7% wrong",
        expected: "+0.67 marks",
        advice: "Assumes one incorrect choice was eliminated correctly.",
    },
    {
        scenario: "Eliminate 2 wrong options (50/50)",
        odds: "50% right / 50% wrong",
        expected: "+1.50 marks",
        advice: "Expected gain over 20 such guesses: 30 marks. Actual results vary.",
    },
];

const SCORE_SCENARIOS = [
    { strategy: "90 attempted", attempted: "90 / 125", split: "72 right, 18 wrong", netScore: "270 / 500" },
    { strategy: "105 attempted", attempted: "105 / 125", split: "76 right, 29 wrong", netScore: "275 / 500" },
    { strategy: "All attempted", attempted: "125 / 125", split: "65 right, 60 wrong", netScore: "200 / 500" },
];

const SUBJECT_TRAPS = [
    { subject: "Pharmaceutical Chemistry", trap: "Mixing up IR peak cm⁻¹ ranges or R/S stereochemistry signs under pressure." },
    { subject: "Pharmaceutics", trap: "Unit mismatch (mg vs mcg, mL vs L) in HLB, isotonicity, or half-life numericals." },
    { subject: "Pharmacology", trap: "Overlooking 'NOT / EXCEPT' words on drugs of choice and receptor subtype questions." },
    { subject: "Pharmacognosy", trap: "Confusing similar chemical tests (e.g., Dragendorff vs Mayer vs Wagner for alkaloids)." },
    { subject: "Allied (Jurisprudence/Micro)", trap: "Forgetting Schedule letters (G, H, H1, X, M) or exact act amendment years." },
];

const SPRINT_PLAN = [
    { week: "Week 1", focus: "Take 1 diagnostic CBT mock + start a two-column Mistake Log (Concept gap vs Silly rush)." },
    { week: "Week 2", focus: "Subject-focused rapid drills on Pharmaceutics and Pharmaceutical Chemistry (60.8% weightage)." },
    { week: "Week 3", focus: "Add Pharmacology classifications & antidotes; practice eliminating 2 wrong options per tough MCQ." },
    { week: "Week 4", focus: "Full timed mock every alternate day + revise ONLY your Mistake Log and formulas." },
];

const REALITY_CHECKS = [
    {
        title: "1. Practice with a timer",
        body: "Try a timed block without returning to earlier blocks. Check the current bulletin for actual navigation rules.",
    },
    {
        title: "2. Negative marking is not a reason to freeze completely",
        body: "With four equally likely options and +4/−1 scoring, random guessing averages +0.25 marks. Eliminating two incorrect choices raises this to +1.50. Neither outcome is guaranteed.",
    },
    {
        title: "3. Practice scores are not qualifying cutoffs",
        body: "Track correct, incorrect and skipped answers separately. Use published results for the relevant year and category when checking qualification.",
    },
];

const FAQS = [
    {
        q: "How many marks and questions are in NBEMS GPAT 2027?",
        a: "Check the NBEMS GPAT 2027 bulletin for the official count and marks. This practice model uses 125 questions for 500 marks.",
    },
    {
        q: "What is the negative marking formula in GPAT?",
        a: "In this practice model, multiply correct answers by four and subtract one for each incorrect answer. Skipped questions score zero.",
    },
    {
        q: "How much time do you get per question in NBEMS GPAT?",
        a: "In this example, with 180 minutes for 125 questions, you average 86 seconds per MCQ. On a 5-section split of 25 questions, each section gets about 36 minutes.",
    },
    {
        q: "Can you go back to a previous section in NBEMS GPAT?",
        a: "Check the current NBEMS instructions. In this drill, treat each section as closed once its timer ends.",
    },
    {
        q: "Should I attempt all 125 questions in GPAT?",
        a: "Answer confident questions first. For the example scoring model, guessing has positive expected value when your chance of being correct exceeds 20%.",
    },
    {
        q: "Where can I take a free GPAT CBT mock test without paying?",
        a: "Follow the mock test link above for PharmaCode practice questions. This is independent practice, not an official NBEMS test.",
    },
];

export default function NbemsGpat2027PatternPage() {
    const breadcrumbs = [
        { name: "Home", href: "/" },
        { name: "Blog", href: "/blog/" },
        { name: "GPAT 2027 Preparation", href: PAGE_PATH },
    ];

    return (
        <div className="w-full overflow-x-hidden bg-[#F8FAFF]">
            <JsonLd data={breadcrumbSchema(breadcrumbs)} />
            <JsonLd
                data={articleSchema({
                    title: "GPAT 2027 Preparation: Mock Test, Pacing & Scoring Examples",
                    description:
                        "Prepare for GPAT 2027 with an illustrative +4/−1 scoring model, timed practice and mock questions. Confirm exam rules in the NBEMS bulletin.",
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
                gradient="linear-gradient(135deg, #0F172A 0%, #1A2B6B 50%, #3B82F6 100%)"
                orbColorA="#93C5FD"
                orbColorB="#FCD34D"
                badgeLabel="Independent GPAT Practice"
                badgeIcon={Target}
                titleLine1="GPAT 2027 Preparation"
                titleHighlight="Mock Test, Pacing"
                titleHighlightColor="#93C5FD"
                titleLine3="& Negative Marking Math"
                summary="Prepare for GPAT 2027 with an illustrative +4/−1 scoring model, timed practice and mock questions. Confirm exam rules in the NBEMS bulletin."
                metaLine="By PharmaCode · Updated Dec 31, 2026"
                features={[
                    { icon: Layers, label: "125 MCQs · 500 Marks", color: "#93C5FD" },
                    { icon: Clock, label: "86 sec / Question", color: "#FCD34D" },
                    { icon: Calculator, label: "+4 / -1 Guessing Math", color: "#6EE7B7" },
                    { icon: Target, label: "Practice Mock", color: "#F9A8D4" },
                ]}
                primaryCta={{ label: "Start Free Timed GPAT Mock", href: MOCK_URL }}
                secondaryCta={{ label: "GPAT Score Calculator", href: CALC_URL }}
                toc={[
                    { id: "pattern", label: "Pattern" },
                    { id: "pacing", label: "Time Pacing" },
                    { id: "math", label: "Guessing Math" },
                    { id: "traps", label: "Error Traps" },
                    { id: "reality", label: "Reality Checks" },
                    { id: "sprint", label: "30-Day Plan" },
                    { id: "faq", label: "FAQs" },
                ]}
            />

            <article className="mx-auto max-w-[960px] px-4 sm:px-8 py-8 sm:py-12 space-y-12">
                <section id="pattern">
                    <h2 className="font-display text-[22px] sm:text-[26px] font-black text-[#1A2B6B] mb-3">
                        What exam pattern does this GPAT practice plan use?
                    </h2>
                    <p className="answer-block font-sans text-[15px] text-[#334155] leading-relaxed bg-white border border-[#DDE6FF] border-l-4 border-l-[#4C6EF5] p-5 rounded-r-2xl shadow-sm mb-5">
                        This practice model uses 125 questions in 180 minutes, with four marks for a correct answer, minus one for an incorrect answer and zero for a skipped question. These are practice assumptions, not confirmed GPAT 2027 rules. Check the NBEMS information bulletin for your exam cycle.
                    </p>
                    <div className="sm:hidden space-y-2.5">
                        {PATTERN_TABLE.map((row) => (
                            <div key={row.item} className="rounded-2xl border border-[#DDE6FF] bg-white p-4 shadow-sm">
                                <p className="font-sans text-[11.5px] font-bold uppercase tracking-wide text-[#4C6EF5] mb-0.5">{row.item}</p>
                                <p className="font-sans text-[14px] font-semibold text-[#1A2B6B]">{row.value}</p>
                            </div>
                        ))}
                    </div>
                    <div className="hidden sm:block rounded-2xl border border-[#DDE6FF] bg-white shadow-sm overflow-hidden">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-[#F0F4FF] text-[#1A2B6B] text-[13px] font-display">
                                    <th className="py-3 px-4 border-b border-[#DDE6FF]">Parameter</th>
                                    <th className="py-3 px-4 border-b border-[#DDE6FF]">Official Structure</th>
                                </tr>
                            </thead>
                            <tbody className="text-[14px] text-[#334155]">
                                {PATTERN_TABLE.map((row) => (
                                    <tr key={row.item} className="border-b border-[#F1F5F9] last:border-0">
                                        <td className="py-3 px-4 font-semibold text-[#1A2B6B] whitespace-nowrap">{row.item}</td>
                                        <td className="py-3 px-4">{row.value}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <p className="font-sans text-[13px] text-[#64748B] mt-3">
                        Need the subject-wise weightage (38 / 38 / 28 / 10 / 11 MCQs) and standard textbooks? Read our companion{" "}
                        <Link href={SYLLABUS_BLOG_URL} className="font-semibold text-[#4C6EF5] hover:underline">
                            GPAT 2027 Syllabus &amp; Weightage Guide
                        </Link>
                        .
                    </p>
                </section>

                <section id="pacing">
                    <h2 className="font-display text-[22px] sm:text-[26px] font-black text-[#1A2B6B] mb-3">
                        Sample 36-Minute Drill (Per 25-Question Section)
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {PACING_GUIDE.map((p) => (
                            <div key={p.phase} className="rounded-2xl border border-[#DDE6FF] bg-white p-5 shadow-sm">
                                <span className="inline-block rounded-full bg-[#EEF2FF] px-3 py-0.5 font-mono text-[12px] font-bold text-[#4C6EF5] mb-2">
                                    {p.phase}
                                </span>
                                <h3 className="font-display text-[16px] font-bold text-[#1A2B6B] mb-1.5">{p.action}</h3>
                                <p className="font-sans text-[13px] font-semibold text-[#059669]">Goal: {p.target}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section id="math">
                    <h2 className="font-display text-[22px] sm:text-[26px] font-black text-[#1A2B6B] mb-2">
                        Should you guess in GPAT? Expected-Value Math Explained
                    </h2>
                    <p className="font-sans text-[14.5px] text-[#475569] mb-4">
                        Formula: <code>Expected Score = (P_right × 4) - (P_wrong × 1)</code>.
                    </p>
                    <div className="sm:hidden space-y-2.5 mb-5">
                        {GUESS_MATH.map((row) => (
                            <div key={row.scenario} className="rounded-2xl border border-[#D1FAE5] bg-white p-4 shadow-sm">
                                <div className="flex items-start justify-between gap-2 mb-1">
                                    <p className="font-display text-[14.5px] font-bold text-[#1A2B6B]">{row.scenario}</p>
                                    <span className="shrink-0 rounded-full bg-[#ECFDF5] px-2.5 py-0.5 font-mono text-[12px] font-bold text-[#059669]">{row.expected}</span>
                                </div>
                                <p className="font-sans text-[12.5px] text-[#64748B] mb-1">{row.odds}</p>
                                <p className="font-sans text-[13px] text-[#334155]">{row.advice}</p>
                            </div>
                        ))}
                    </div>
                    <div className="hidden sm:block rounded-2xl border border-[#DDE6FF] bg-white shadow-sm mb-6 overflow-hidden">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-[#ECFDF5] text-[#1A2B6B] text-[13px] font-display">
                                    <th className="py-3 px-4 border-b border-[#D1FAE5]">Elimination Level</th>
                                    <th className="py-3 px-4 border-b border-[#D1FAE5]">Probability</th>
                                    <th className="py-3 px-4 border-b border-[#D1FAE5]">Avg Marks / Q</th>
                                    <th className="py-3 px-4 border-b border-[#D1FAE5]">Advice</th>
                                </tr>
                            </thead>
                            <tbody className="text-[13.5px] text-[#334155]">
                                {GUESS_MATH.map((row) => (
                                    <tr key={row.scenario} className="border-b border-[#F1F5F9] last:border-0">
                                        <td className="py-3 px-4 font-semibold text-[#1A2B6B]">{row.scenario}</td>
                                        <td className="py-3 px-4 whitespace-nowrap">{row.odds}</td>
                                        <td className="py-3 px-4 font-mono font-bold text-[#059669] whitespace-nowrap">{row.expected}</td>
                                        <td className="py-3 px-4">{row.advice}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="sm:hidden space-y-2.5">
                        {SCORE_SCENARIOS.map((s) => (
                            <div key={s.strategy} className="rounded-2xl border border-[#DDE6FF] bg-white p-4 shadow-sm flex items-center justify-between gap-3">
                                <div>
                                    <p className="font-display text-[14.5px] font-bold text-[#1A2B6B]">{s.strategy}</p>
                                    <p className="font-sans text-[12.5px] text-[#475569]">{s.attempted} · {s.split}</p>
                                </div>
                                <span className="shrink-0 rounded-full bg-[#EEF2FF] px-3 py-1 font-mono text-[12.5px] font-bold text-[#4C6EF5]">{s.netScore}</span>
                            </div>
                        ))}
                    </div>
                    <div className="hidden sm:block rounded-2xl border border-[#DDE6FF] bg-white shadow-sm overflow-hidden">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-[#F8FAFC] text-[#1A2B6B] text-[13px] font-display">
                                    <th className="py-3 px-4 border-b border-[#E2E8F0]">Attempt Style</th>
                                    <th className="py-3 px-4 border-b border-[#E2E8F0]">Attempted</th>
                                    <th className="py-3 px-4 border-b border-[#E2E8F0]">Right / Wrong</th>
                                    <th className="py-3 px-4 border-b border-[#E2E8F0]">Final Score</th>
                                </tr>
                            </thead>
                            <tbody className="text-[13.5px] text-[#334155]">
                                {SCORE_SCENARIOS.map((s) => (
                                    <tr key={s.strategy} className="border-b border-[#F1F5F9] last:border-0">
                                        <td className="py-3 px-4 font-semibold text-[#1A2B6B]">{s.strategy}</td>
                                        <td className="py-3 px-4 whitespace-nowrap">{s.attempted}</td>
                                        <td className="py-3 px-4 whitespace-nowrap">{s.split}</td>
                                        <td className="py-3 px-4 font-mono font-bold text-[#4C6EF5] whitespace-nowrap">{s.netScore}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                <section id="traps">
                    <h2 className="font-display text-[22px] sm:text-[26px] font-black text-[#1A2B6B] mb-3">
                        Subject-Wise Silly Error Traps That Cost Easy Marks
                    </h2>
                    <div className="sm:hidden space-y-2.5">
                        {SUBJECT_TRAPS.map((t) => (
                            <div key={t.subject} className="rounded-2xl border border-[#DDE6FF] bg-white p-4 shadow-sm">
                                <p className="font-display text-[14.5px] font-bold text-[#1A2B6B] mb-1">{t.subject}</p>
                                <p className="font-sans text-[13px] text-[#475569]">{t.trap}</p>
                            </div>
                        ))}
                    </div>
                    <div className="hidden sm:block rounded-2xl border border-[#DDE6FF] bg-white shadow-sm overflow-hidden">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-[#F0F4FF] text-[#1A2B6B] text-[13px] font-display">
                                    <th className="py-3 px-4 border-b border-[#DDE6FF]">Subject Area</th>
                                    <th className="py-3 px-4 border-b border-[#DDE6FF]">Example Mistake</th>
                                </tr>
                            </thead>
                            <tbody className="text-[13.5px] text-[#334155]">
                                {SUBJECT_TRAPS.map((t) => (
                                    <tr key={t.subject} className="border-b border-[#F1F5F9] last:border-0">
                                        <td className="py-3 px-4 font-semibold text-[#1A2B6B] whitespace-nowrap">{t.subject}</td>
                                        <td className="py-3 px-4">{t.trap}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                <section id="reality">
                    <h2 className="font-display text-[22px] sm:text-[26px] font-black text-[#1A2B6B] mb-4 flex items-center gap-2">
                        <AlertTriangle className="w-5 h-5 text-[#F59E0B] shrink-0" />
                        Three Tips for Timed Practice
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {REALITY_CHECKS.map((item) => (
                            <div key={item.title} className="p-5 rounded-2xl border border-[#FDE68A] bg-[#FFFBEB] shadow-sm">
                                <h3 className="font-display text-[15.5px] font-bold text-[#1A2B6B] mb-2">{item.title}</h3>
                                <p className="font-sans text-[13.5px] text-[#334155] leading-relaxed">{item.body}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section id="sprint">
                    <h2 className="font-display text-[22px] sm:text-[26px] font-black text-[#1A2B6B] mb-4">
                        30-Day Free Mock Test Sprint Plan
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
                        {SPRINT_PLAN.map((w) => (
                            <div key={w.week} className="rounded-2xl border border-[#DDE6FF] bg-white p-5 shadow-sm">
                                <span className="inline-block rounded-full bg-[#EEF2FF] px-3 py-0.5 font-mono text-[12px] font-bold text-[#4C6EF5] mb-2">
                                    {w.week}
                                </span>
                                <p className="font-sans text-[14px] text-[#334155] leading-relaxed">{w.focus}</p>
                            </div>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Link href={MOCK_URL} className="flex flex-col justify-between p-5 rounded-2xl bg-[#1A2B6B] text-white hover:bg-[#23388A] transition-colors min-h-[128px]">
                            <div>
                                <Clock className="w-5 h-5 text-[#93C5FD] mb-2" />
                                <p className="font-display font-black text-[17px]">Free Timed GPAT Mock Test</p>
                                <p className="font-sans text-[12.5px] text-[#CBD5E1] mt-1">Practice MCQs with explanations.</p>
                            </div>
                            <span className="inline-flex items-center gap-1 text-[13px] font-bold text-[#93C5FD] mt-3">
                                Start Mock Test <ArrowRight className="w-4 h-4" />
                            </span>
                        </Link>
                        <Link href={PHARMACOLOGY_NOTES_URL} className="flex flex-col justify-between p-5 rounded-2xl border border-[#DDE6FF] bg-white hover:border-[#4C6EF5] transition-colors min-h-[128px]">
                            <div>
                                <ShieldCheck className="w-5 h-5 text-[#10B981] mb-2" />
                                <p className="font-display font-black text-[17px] text-[#1A2B6B]">Pharmacology Quick Notes</p>
                                <p className="font-sans text-[12.5px] text-[#475569] mt-1">10-unit DOC, antidote &amp; MCQ revision sheet.</p>
                            </div>
                            <span className="inline-flex items-center gap-1 text-[13px] font-bold text-[#4C6EF5] mt-3">
                                Open Revision Kit <ArrowRight className="w-4 h-4" />
                            </span>
                        </Link>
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
                        Official Sources &amp; Verification Note
                    </h2>
                    <ul className="list-disc pl-5 space-y-1.5 font-sans text-[13.5px] text-[#475569]">
                        <li>
                            <cite>National Board of Examinations in Medical Sciences (NBEMS)</cite>:{" "}
                            <a href="https://natboard.edu.in/" target="_blank" rel="noopener noreferrer" className="text-[#4C6EF5] hover:underline">
                                Official NBEMS Portal (Check GPAT 2027 Information Bulletin)
                            </a>
                        </li>
                        <li>
                            <cite>Pharmacy Council of India (PCI)</cite>:{" "}
                            <a href="https://pci.gov.in/" target="_blank" rel="noopener noreferrer" className="text-[#4C6EF5] hover:underline">
                                Official PCI B.Pharm Curriculum Standards
                            </a>
                        </li>
                    </ul>
                </section>

                <PlayStoreBanner campaign="nbems-gpat-2027-exam-pattern-marking-scheme-mock-test_banner" />
            </article>
        </div>
    );
}
