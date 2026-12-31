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
    AlertTriangle,
    ArrowRight,
    Calculator,
    CheckCircle2,
    Clock,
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
        "NBEMS GPAT 2027 CBT rules explained: 125 MCQs, 500 marks (+4/-1), time-bound sections trap, guessing expected-value math, score table & free 783-MCQ mock test.",
    alternates: { canonical: absUrl(PAGE_PATH) },
    keywords: [
        "nbems gpat 2027",
        "gpat 2027 exam pattern",
        "gpat marks and negative marking",
        "gpat mock test free",
        "nbems gpat time bound sections",
        "gpat expected value guessing math",
        "how to score 250+ in gpat",
    ],
    ...buildSocialMetadata({
        title: "NBEMS GPAT 2027 Exam Pattern, Marks & Free Mock Test | PharmaCode",
        description:
            "Real mentor breakdown of NBEMS GPAT 2027: 500-mark (+4/-1) scoring math, time-bound section strategy, blind-guessing reality check & free timed CBT practice.",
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

const GUESS_MATH = [
    {
        scenario: "Random guess (0 options eliminated)",
        odds: "25% right / 75% wrong",
        expected: "+0.25 marks",
        advice: "High variance, almost pure luck. Avoid unless you are way short of cutoff.",
    },
    {
        scenario: "Eliminate 1 wrong option (1 of 3)",
        odds: "33.3% right / 66.7% wrong",
        expected: "+0.67 marks",
        advice: "Borderline positive. Take only when you have partial concept recall.",
    },
    {
        scenario: "Eliminate 2 wrong options (50/50)",
        odds: "50% right / 50% wrong",
        expected: "+1.50 marks",
        advice: "Mathematically worth attempting. Over 20 such questions, you average +30 marks.",
    },
];

const SCORE_SCENARIOS = [
    {
        strategy: "Safe & accurate",
        attempted: "90 / 125",
        split: "72 right, 18 wrong",
        netScore: "270 / 500",
    },
    {
        strategy: "Balanced smart guessing",
        attempted: "105 / 125",
        split: "76 right, 29 wrong",
        netScore: "275 / 500",
    },
    {
        strategy: "Blind 125/125 attempt",
        attempted: "125 / 125",
        split: "65 right, 60 wrong",
        netScore: "200 / 500",
    },
];

const REALITY_CHECKS = [
    {
        title: "1. Old YouTube strategy fails under NBEMS time-bound sections",
        body: "Before NBEMS introduced time-bound sections, toppers told students to finish easy Pharmacology first, then return to Chemistry calculations at the end. In the NBEMS CBT format, once a section timer finishes, you cannot go back or jump ahead. Practicing with untimed PDFs gives false confidence; practice under a strict clock instead.",
    },
    {
        title: "2. Negative marking is not a reason to freeze completely",
        body: "Plenty of coaching reels scare students into skipping every uncertain question. Check the math above: when you eliminate two wrong options and face a genuine 50/50, skipping costs you +1.50 expected marks per question. Skip blind guesses, not informed 50/50 eliminations.",
    },
    {
        title: "3. Nobody needs 400+ marks to clear GPAT",
        body: "Online ads often flash extreme outlier scores. In reality, disciplined accuracy around 72 to 80 correct answers with controlled negatives builds a very competitive score without burning out on obscure textbook corners.",
    },
];

const FAQS = [
    {
        q: "How many marks and questions are in NBEMS GPAT 2027?",
        a: "GPAT consists of 125 multiple-choice questions for a maximum of 500 marks, conducted in a 3-hour (180-minute) Computer-Based Test in English. Always verify the latest official bulletin on natboard.edu.in before your exam cycle.",
    },
    {
        q: "What is the negative marking formula in GPAT?",
        a: "Every correct answer awards +4 marks, every wrong answer deducts 1 mark (-1), and unattempted questions score 0. Total score = (Correct answers × 4) - (Wrong answers × 1). You can test your own scenarios on PharmaCode's GPAT Score Calculator.",
    },
    {
        q: "Can you go back to a previous section in NBEMS GPAT?",
        a: "Under NBEMS's time-bound sectional CBT design, candidates must complete each section within its allotted timer and cannot return to earlier sections or jump ahead early.",
    },
    {
        q: "Should I attempt all 125 questions in GPAT?",
        a: "Not blindly. As the table above shows, attempting 125 questions with weak guesses can drag a 260-mark accuracy base down to 200. Attempt questions you know confidently plus genuine 50/50 eliminations.",
    },
    {
        q: "Where can I take a free GPAT CBT mock test without paying?",
        a: "PharmaCode provides a completely free, timed GPAT and Pharmacist CBT mock test with 783 practice MCQs and explanations. No paid subscription is required to start practicing.",
    },
];

export default function NbemsGpat2027PatternPage() {
    const breadcrumbs = [
        { name: "Home", href: "/" },
        { name: "Blog", href: "/blog/" },
        { name: "NBEMS GPAT 2027 Pattern & Mock Test", href: PAGE_PATH },
    ];

    return (
        <article className="max-w-[860px] mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-12">
            <JsonLd data={breadcrumbSchema(breadcrumbs)} />
            <JsonLd
                data={articleSchema({
                    title: "NBEMS GPAT 2027 Exam Pattern, Marks & Free Mock Test",
                    description:
                        "Practical guide to the NBEMS GPAT 2027 CBT format: 125 MCQs, 500 marks (+4/-1), time-bound section rules, guessing math, and free 783-MCQ timed mock practice.",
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
                        <Target className="w-3.5 h-3.5" />
                        NBEMS GPAT 2027
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ECFDF5] text-[#059669] text-[11px] font-bold uppercase tracking-wider">
                        Free CBT Mock Included
                    </span>
                </div>

                <h1 className="font-display text-[26px] sm:text-[36px] font-black text-[#1A2B6B] leading-tight mb-3">
                    NBEMS GPAT 2027 Exam Pattern, Negative Marking Math &amp; Free Mock Test Strategy
                </h1>

                <p className="article-summary font-sans text-[15px] text-[#475569] leading-relaxed mb-4">
                    Knowing the GPAT syllabus is only half the battle. Every year, well-prepared B.Pharm students lose 30 to 50 marks simply because they misread the NBEMS time-bound section clock or guess recklessly under the +4/-1 rule. Here is the exact exam pattern, the whiteboard math behind smart guessing, and where to practice for free.
                </p>

                <p className="font-sans text-[12px] text-[#64748B]">
                    Published: Dec 31, 2026 · Updated: Dec 31, 2026 · Written &amp; Reviewed by: PharmaCode Academic Team
                </p>
            </header>

            <section className="mb-9">
                <h2 className="font-display text-[21px] sm:text-[25px] font-black text-[#1A2B6B] mb-3">
                    What is the NBEMS GPAT 2027 exam pattern and marking scheme?
                </h2>
                <p className="answer-block font-sans text-[15px] text-[#334155] leading-relaxed bg-[#F0F4FF] border-l-4 border-[#4C6EF5] p-4 rounded-r-xl">
                    NBEMS GPAT is a 3-hour (180-minute) Computer-Based Test in English with 125 MCQs totaling 500 marks. Each correct answer adds +4 marks, each wrong answer deducts 1 mark (-1), and unattempted questions score 0. The exam enforces time-bound sections, so you cannot revisit earlier sections once their timer ends.
                </p>
            </section>

            <section className="mb-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Link
                    href={MOCK_URL}
                    className="flex flex-col justify-between p-5 rounded-2xl bg-[#1A2B6B] text-white hover:bg-[#23388A] transition-colors min-h-[136px]"
                >
                    <div>
                        <Clock className="w-6 h-6 text-[#93C5FD] mb-2" />
                        <p className="font-display font-black text-[18px]">
                            Free Timed GPAT Mock Test
                        </p>
                        <p className="font-sans text-[13px] text-[#CBD5E1] mt-1">
                            783 practice MCQs with explanations. Instant timer &amp; mobile-friendly interface.
                        </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[13px] font-bold text-[#93C5FD] mt-4">
                        Start Free Mock Test <ArrowRight className="w-4 h-4" />
                    </span>
                </Link>

                <Link
                    href={CALC_URL}
                    className="flex flex-col justify-between p-5 rounded-2xl border-2 border-[#4C6EF5] bg-white hover:bg-[#F0F4FF] transition-colors min-h-[136px]"
                >
                    <div>
                        <Calculator className="w-6 h-6 text-[#4C6EF5] mb-2" />
                        <p className="font-display font-black text-[18px] text-[#1A2B6B]">
                            GPAT Score Calculator (+4/-1)
                        </p>
                        <p className="font-sans text-[13px] text-[#475569] mt-1">
                            Plug in your right/wrong counts to see how negative marking changes your net score.
                        </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[13px] font-bold text-[#4C6EF5] mt-4">
                        Calculate Score <ArrowRight className="w-4 h-4" />
                    </span>
                </Link>
            </section>

            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[25px] font-black text-[#1A2B6B] mb-3">
                    NBEMS GPAT Exam Structure at a Glance
                </h2>
                <div className="overflow-x-auto rounded-2xl border border-[#E2E8F0] bg-white">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-[#F0F4FF] text-[#1A2B6B] text-[13px] font-display">
                                <th className="py-3 px-4 border-b border-[#E2E8F0]">Parameter</th>
                                <th className="py-3 px-4 border-b border-[#E2E8F0]">Official Structure</th>
                            </tr>
                        </thead>
                        <tbody className="text-[14px] text-[#334155]">
                            {PATTERN_TABLE.map((row) => (
                                <tr key={row.item} className="border-b border-[#F1F5F9] last:border-0">
                                    <td className="py-3 px-4 font-semibold text-[#1A2B6B] whitespace-nowrap">
                                        {row.item}
                                    </td>
                                    <td className="py-3 px-4 leading-relaxed">{row.value}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <p className="font-sans text-[13px] text-[#64748B] mt-3">
                    Looking for the full subject-wise weightage (38 / 38 / 28 / 10 / 11 questions) and textbook list? Read our companion{" "}
                    <Link
                        href={SYLLABUS_BLOG_URL}
                        className="font-semibold text-[#4C6EF5] hover:underline"
                    >
                        GPAT 2027 Syllabus &amp; Subject-Wise Weightage Guide
                    </Link>
                    .
                </p>
            </section>

            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[25px] font-black text-[#1A2B6B] mb-2">
                    Should you guess in GPAT? Expected-Value Math Explained
                </h2>
                <p className="font-sans text-[14.5px] text-[#475569] mb-4">
                    Formula: <code>Expected Score = (P_right × 4) - (P_wrong × 1)</code>. Notice how eliminating just two options flips the math heavily in your favor:
                </p>

                <div className="overflow-x-auto rounded-2xl border border-[#E2E8F0] bg-white mb-6">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-[#ECFDF5] text-[#1A2B6B] text-[13px] font-display">
                                <th className="py-3 px-4 border-b border-[#D1FAE5]">Elimination Level</th>
                                <th className="py-3 px-4 border-b border-[#D1FAE5]">Probability</th>
                                <th className="py-3 px-4 border-b border-[#D1FAE5]">Avg Marks / Q</th>
                                <th className="py-3 px-4 border-b border-[#D1FAE5]">Practical Advice</th>
                            </tr>
                        </thead>
                        <tbody className="text-[13.5px] text-[#334155]">
                            {GUESS_MATH.map((row) => (
                                <tr key={row.scenario} className="border-b border-[#F1F5F9] last:border-0">
                                    <td className="py-3 px-4 font-semibold text-[#1A2B6B]">
                                        {row.scenario}
                                    </td>
                                    <td className="py-3 px-4 whitespace-nowrap">{row.odds}</td>
                                    <td className="py-3 px-4 font-mono font-bold text-[#059669] whitespace-nowrap">
                                        {row.expected}
                                    </td>
                                    <td className="py-3 px-4 leading-relaxed">{row.advice}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <h3 className="font-display text-[17px] font-bold text-[#1A2B6B] mb-2">
                    How Negative Marking Changes Your Final Score (3 Real Examples)
                </h3>
                <div className="overflow-x-auto rounded-2xl border border-[#E2E8F0] bg-white">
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
                                    <td className="py-3 px-4 font-semibold text-[#1A2B6B]">
                                        {s.strategy}
                                    </td>
                                    <td className="py-3 px-4 whitespace-nowrap">{s.attempted}</td>
                                    <td className="py-3 px-4 whitespace-nowrap">{s.split}</td>
                                    <td className="py-3 px-4 font-mono font-bold text-[#4C6EF5] whitespace-nowrap">
                                        {s.netScore}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[25px] font-black text-[#1A2B6B] mb-3 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-[#F59E0B] shrink-0" />
                    3 Reality Checks Every GPAT Aspirant Needs to Hear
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
                <h2 className="font-display text-[21px] sm:text-[25px] font-black text-[#1A2B6B] mb-3">
                    How to Use Free Mock Tests Properly (Without Wasting Months)
                </h2>
                <ol className="list-decimal pl-5 space-y-2.5 font-sans text-[14.5px] text-[#334155] leading-relaxed">
                    <li>
                        Take one diagnostic set on{" "}
                        <Link href={MOCK_URL} className="font-semibold text-[#4C6EF5] hover:underline">
                            PharmaCode GPAT Mock Test
                        </Link>{" "}
                        before buying any bulky coaching series so you know your real baseline.
                    </li>
                    <li>
                        Keep a one-page <strong>Mistake Log</strong> with two columns: <em>Concept gap</em> (forgot mechanism or rule) vs <em>Silly rush</em> (misread &quot;EXCEPT&quot; or unit).
                    </li>
                    <li>
                        Spend twice as long reviewing explanations as taking the quiz. That is where net scores actually climb.
                    </li>
                    <li>
                        Pair mock practice with fast high-yield revision sheets like our{" "}
                        <Link
                            href={PHARMACOLOGY_NOTES_URL}
                            className="font-semibold text-[#4C6EF5] hover:underline"
                        >
                            GPAT Pharmacology Quick Revision Notes
                        </Link>
                        .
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
                <h2 className="font-display text-[17px] font-bold text-[#1A2B6B] mb-2 flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-[#10B981]" />
                    Official Sources &amp; Verification Note
                </h2>
                <ul className="list-disc pl-5 space-y-1.5 font-sans text-[13.5px] text-[#475569]">
                    <li>
                        <cite>National Board of Examinations in Medical Sciences (NBEMS)</cite>:{" "}
                        <a
                            href="https://natboard.edu.in/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#4C6EF5] hover:underline"
                        >
                            Official NBEMS Website (Check GPAT 2027 Information Bulletin on release)
                        </a>
                    </li>
                    <li>
                        <cite>Pharmacy Council of India (PCI)</cite>:{" "}
                        <a
                            href="https://pci.gov.in/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#4C6EF5] hover:underline"
                        >
                            Official PCI B.Pharm Curriculum Standards
                        </a>
                    </li>
                </ul>
            </section>

            <PlayStoreBanner />
        </article>
    );
}
