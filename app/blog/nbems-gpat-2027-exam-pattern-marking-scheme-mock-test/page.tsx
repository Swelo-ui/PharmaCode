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
    title: "NBEMS GPAT 2027 Exam Pattern, Marks & Free Mock Test",
    description:
        "NBEMS GPAT 2027 CBT rules: 125 MCQs, 500 marks (+4/-1), 36-min section pacing, guessing math, subject error traps, 30-day mock sprint & free 783-MCQ mock test.",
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
        title: "NBEMS GPAT 2027 Exam Pattern, Marks & Free Mock Test | PharmaCode",
        description:
            "Real mentor breakdown of NBEMS GPAT 2027: 500-mark (+4/-1) scoring math, 86-second pacing rule, subject error traps, 30-day sprint & free timed CBT practice.",
        path: PAGE_PATH,
        imageAlt: "NBEMS GPAT 2027 Exam Pattern, Negative Marking Math and Free Mock Test",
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
    { phase: "Final 4 min", action: "Re-check flagged 'NOT / EXCEPT' traps before lock", target: "Save 4–8 marks" },
];

const GUESS_MATH = [
    {
        scenario: "Random guess (0 options eliminated)",
        odds: "25% right / 75% wrong",
        expected: "+0.25 marks",
        advice: "Pure coin flip with heavy downside. Skip unless far below cutoff.",
    },
    {
        scenario: "Eliminate 1 wrong option (1 of 3)",
        odds: "33.3% right / 66.7% wrong",
        expected: "+0.67 marks",
        advice: "Borderline positive. Use only with partial concept recall.",
    },
    {
        scenario: "Eliminate 2 wrong options (50/50)",
        odds: "50% right / 50% wrong",
        expected: "+1.50 marks",
        advice: "Worth attempting. Over 20 such questions, you average +30 marks.",
    },
];

const SCORE_SCENARIOS = [
    { strategy: "Safe & accurate", attempted: "90 / 125", split: "72 right, 18 wrong", netScore: "270 / 500" },
    { strategy: "Balanced smart guessing", attempted: "105 / 125", split: "76 right, 29 wrong", netScore: "275 / 500" },
    { strategy: "Blind 125/125 attempt", attempted: "125 / 125", split: "65 right, 60 wrong", netScore: "200 / 500" },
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
        title: "1. Old YouTube strategy fails under NBEMS time-bound sections",
        body: "Before NBEMS introduced time-bound sections, toppers told students to finish easy Pharmacology first, then jump back to Chemistry calculations at the end. In the NBEMS CBT format, once a section timer ends, you cannot return or jump ahead. Practicing with untimed PDFs gives false comfort; always practice against a strict timer.",
    },
    {
        title: "2. Negative marking is not a reason to freeze completely",
        body: "Plenty of coaching reels scare students into skipping every uncertain question. Check the math above: when you eliminate two wrong options and face a genuine 50/50, skipping costs you +1.50 expected marks per question. Skip blind guesses, not informed eliminations.",
    },
    {
        title: "3. Nobody needs 400+ marks to clear GPAT",
        body: "Online ads flash extreme outlier scores. In reality, steady accuracy around 72 to 80 correct answers with controlled negatives builds a very competitive score without burning out on obscure textbook corners.",
    },
];

const FAQS = [
    {
        q: "How many marks and questions are in NBEMS GPAT 2027?",
        a: "GPAT has 125 multiple-choice questions for 500 marks in a 3-hour (180-minute) Computer-Based Test in English. Always verify the latest official bulletin on natboard.edu.in before your exam cycle.",
    },
    {
        q: "What is the negative marking formula in GPAT?",
        a: "Each correct answer awards +4 marks, each wrong answer deducts 1 mark (-1), and unattempted questions score 0. Total score = (Correct × 4) - (Wrong × 1).",
    },
    {
        q: "How much time do you get per question in NBEMS GPAT?",
        a: "With 180 minutes for 125 questions, you average 86 seconds per MCQ. On a 5-section split of 25 questions, each section gets about 36 minutes.",
    },
    {
        q: "Can you go back to a previous section in NBEMS GPAT?",
        a: "No. Under NBEMS's time-bound sectional CBT design, candidates must complete each section inside its timer and cannot revisit earlier sections.",
    },
    {
        q: "Should I attempt all 125 questions in GPAT?",
        a: "Not blindly. Attempting 125 questions with weak guesses can drag a 260-mark accuracy base down to 200. Attempt questions you know confidently plus genuine 50/50 eliminations.",
    },
    {
        q: "Where can I take a free GPAT CBT mock test without paying?",
        a: "PharmaCode provides a free, timed GPAT and Pharmacist CBT mock test with 783 practice MCQs and explanations. No subscription is required.",
    },
];

export default function NbemsGpat2027PatternPage() {
    const breadcrumbs = [
        { name: "Home", href: "/" },
        { name: "Blog", href: "/blog/" },
        { name: "NBEMS GPAT 2027 Pattern & Mock Test", href: PAGE_PATH },
    ];

    return (
        <div className="w-full overflow-x-hidden bg-[#F8FAFF]">
            <JsonLd data={breadcrumbSchema(breadcrumbs)} />
            <JsonLd
                data={articleSchema({
                    title: "NBEMS GPAT 2027 Exam Pattern, Marks & Free Mock Test",
                    description:
                        "Practical guide to NBEMS GPAT 2027 CBT: 125 MCQs, 500 marks (+4/-1), 36-minute section pacing, guessing math, subject error traps, and free 783-MCQ mock practice.",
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
                badgeLabel="NBEMS GPAT 2027 · Free CBT Mock"
                badgeIcon={Target}
                titleLine1="NBEMS GPAT 2027"
                titleHighlight="Exam Pattern, Marks"
                titleHighlightColor="#93C5FD"
                titleLine3="& Negative Marking Math"
                summary="Well-prepared B.Pharm students lose 30 to 50 marks every year simply by misreading the NBEMS time-bound section clock or guessing blindly under the +4/-1 rule. Here is the exact exam pattern, 36-minute pacing blueprint, guessing math, and free 783-MCQ CBT mock test."
                metaLine="Written & reviewed by PharmaCode Academic Team · Updated Dec 31, 2026 · Always cross-check natboard.edu.in"
                features={[
                    { icon: Layers, label: "125 MCQs · 500 Marks", color: "#93C5FD" },
                    { icon: Clock, label: "86 sec / Question", color: "#FCD34D" },
                    { icon: Calculator, label: "+4 / -1 Guessing Math", color: "#6EE7B7" },
                    { icon: Target, label: "Free 783-MCQ Mock", color: "#F9A8D4" },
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

            <main className="mx-auto max-w-[960px] px-4 sm:px-8 py-8 sm:py-12 space-y-12">
                <section id="pattern">
                    <h2 className="font-display text-[22px] sm:text-[26px] font-black text-[#1A2B6B] mb-3">
                        What is the NBEMS GPAT 2027 exam pattern and marking scheme?
                    </h2>
                    <p className="answer-block font-sans text-[15px] text-[#334155] leading-relaxed bg-white border border-[#DDE6FF] border-l-4 border-l-[#4C6EF5] p-5 rounded-r-2xl shadow-sm mb-5">
                        NBEMS GPAT is a 3-hour (180-minute) Computer-Based Test in English with 125 MCQs totaling 500 marks. Each correct answer adds +4 marks, each wrong answer deducts 1 mark (-1), and unattempted questions score 0. The exam enforces time-bound sections, so you cannot revisit earlier sections once their timer ends.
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
                        36-Minute Pacing Blueprint (Per 25-Question Section)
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
                                    <th className="py-3 px-4 border-b border-[#DDE6FF]">Most Common -1 Mistake</th>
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
                        3 Reality Checks Every GPAT Aspirant Needs to Hear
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
                                <p className="font-sans text-[12.5px] text-[#CBD5E1] mt-1">783 practice MCQs with explanations.</p>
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

                <PlayStoreBanner />
            </main>
        </div>
    );
}
