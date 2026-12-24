import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { JsonLd } from "@/components/JsonLd";
import { GpatCbtEngine } from "@/components/gpat/GpatCbtEngine";
import { GPAT_QUESTIONS, GPAT_SECTIONS } from "@/lib/gpat";
import {
    articleSchema,
    breadcrumbSchema,
    faqSchema,
    webPageSpeakableSchema,
} from "@/lib/schema";
import { absUrl, buildSocialMetadata } from "@/lib/site";
import { Calendar, CheckCircle2, ShieldCheck } from "lucide-react";

const PAGE_PATH = "/gpat-mock/";

export const metadata: Metadata = {
    title: "GPAT, ESIC, RRB, DSSSB, ISRO & State Pharmacist Mock Test (783 PYQs) | PharmaCode",
    description:
        "Free TCS iON CBT mock test with 783 solved MCQs: 200 GPAT PYQs + 583 Pharmacist exam PYQs from ESIC, RRB Railway, DSSSB, ISRO, CGHS, Rajasthan, Kerala PSC, MP/MP NHM, HPSSC, MHPSC, OSSSC, BFUHSMC, NCL, BCCL & SECL. Includes +4/-1 scoring, verified keys & quick-revision tables.",
    alternates: { canonical: absUrl(PAGE_PATH) },
    keywords: [
        "GPAT mock test free",
        "GPAT TCS iON CBT",
        "ESIC Pharmacist previous year questions",
        "RRB Railway Pharmacist mock test",
        "DSSSB Pharmacist PYQ solved",
        "ISRO Pharmacist previous year paper",
        "Kerala PSC Pharmacist MCQ",
        "MP Pharmacist NHM previous year questions",
        "Rajasthan Pharmacist mock test",
        "HPSSC HPSSB Pharmacist PYQ",
        "MHPSC Maharashtra Pharmacist MCQ",
        "OSSSC Pharmacist previous year paper",
        "NCL BCCL SECL Pharmacist PYQ",
        "BFUHSMC CGHS Pharmacist MCQ",
        "Pharmacist exam mock test 783 MCQs",
        "NBEMS GPAT mock test",
    ],
    ...buildSocialMetadata({
        title: "GPAT, ESIC, RRB, DSSSB, ISRO & State Pharmacist Mock Test (783 PYQs)",
        description:
            "Free CBT mock simulator with 783 solved PYQs across GPAT, ESIC, RRB Railway, DSSSB, ISRO, Kerala PSC, MP, Rajasthan, HPSSC, MHPSC, OSSSC & Coal India Pharmacist exams.",
        path: PAGE_PATH,
        imageAlt: "PharmaCode Multi-Exam CBT Mock Test — GPAT, ESIC, RRB, DSSSB, ISRO & State Pharmacist PYQs",
        type: "article",
    }),
};

const GPAT_PATTERN_ROWS = [
    { subject: "Pharmaceutical Chemistry & Allied", mcqs: "38", marks: "152", weight: "30.4%" },
    { subject: "Pharmaceutics & Allied", mcqs: "38", marks: "152", weight: "30.4%" },
    { subject: "Pharmacology & Allied", mcqs: "28", marks: "112", weight: "22.4%" },
    { subject: "Pharmacognosy & Allied", mcqs: "10", marks: "40", weight: "8.0%" },
    { subject: "Other (Jurisprudence, Micro, Biotech)", mcqs: "11", marks: "44", weight: "8.8%" },
];

const EXAMS_COVERED = [
    {
        category: "National PG Entrance",
        exams: "GPAT (NBEMS) — 200 Core PYQs",
        focus: "Pharmacology, Pharm. Chemistry, Pharmaceutics, Pharmacognosy & Allied",
    },
    {
        category: "Central Govt & PSU",
        exams: "ESIC, RRB (Railway), DSSSB, ISRO, CGHS Bangalore, NCL, BCCL, SECL",
        focus: "Dispensing, Pharmacopoeia, Jurisprudence, Drug Store & Clinical",
    },
    {
        category: "State PSC & Health Boards",
        exams: "Rajasthan (RJ), Kerala PSC, MP & MP NHM, HPSSC/HPSSB (Hamirpur), MH/MHPSC, OSSSC, BFUHSMC, DL, AMC",
        focus: "Hospital Pharmacy, Inorganic Chemistry, Biochemistry, Micro & Acts",
    },
    {
        category: "Full Model Papers",
        exams: "Objective Pharmacist Model Papers 1–5 (Verified Pharmacy Sections)",
        focus: "Mixed timed CBT practice with source-checked answer keys",
    },
];

const FAQS = [
    {
        q: "Which pharmacy exams are covered in this 783-MCQ CBT mock test?",
        a: "The bank covers GPAT (200 PYQs) plus 583 source-verified Pharmacist exam PYQs from ESIC, RRB Railway, DSSSB, ISRO, CGHS Bangalore, Rajasthan, Kerala PSC, MP & MP NHM, HPSSC/HPSSB, Maharashtra (MH/MHPSC), OSSSC, BFUHSMC, NCL, BCCL, SECL, DL, AMC, and Model Papers 1–5.",
    },
    {
        q: "How does the PharmaCode GPAT & Pharmacist CBT mock test work?",
        a: "The test screen follows the NBEMS and TCS iON layout: a 5-state colour-coded question palette on the right, a countdown timer at the top, Save & Next, Mark for Review, automatic +4/-1 scoring, and paginated end-of-test review with quick-revision tables.",
    },
    {
        q: "What is the official NBEMS GPAT exam pattern and marking scheme?",
        a: "NBEMS conducts GPAT as a 3-hour computer-based test with 125 multiple-choice questions for 500 marks. You get +4 marks for each right answer, -1 mark for each wrong answer, and 0 for questions left blank.",
    },
    {
        q: "Are questions marked as Answered & Marked for Review evaluated in GPAT?",
        a: "Yes. Under TCS iON and NBEMS rules, if you pick an option and click Mark for Review & Next (purple circle with a green dot), that answer is counted in your final score.",
    },
    {
        q: "Are the Pharmacist PYQ answer keys checked for textbook accuracy?",
        a: "Yes. All 583 Pharmacist PYQ answer keys are source-checked against scanned exam keys, and 100 high-yield items are audited against IPC, K.D. Tripathi, Lachman & Lieberman, and current Indian laws. Outdated printed keys—such as boric acid assay and MTP Amendment Act 2021—are corrected and annotated.",
    },
];

export default function GpatMockPage() {
    const breadcrumbs = [
        { name: "Home", href: "/" },
        { name: "GPAT & Pharmacist Mock Tests (783 PYQs)", href: PAGE_PATH },
    ];

    return (
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-10">
            <JsonLd data={breadcrumbSchema(breadcrumbs)} />
            <JsonLd
                data={articleSchema({
                    title: "GPAT, ESIC, RRB, DSSSB, ISRO & State Pharmacist Mock Test (783 Solved PYQs)",
                    description:
                        "Free TCS iON CBT mock test simulator covering 200 GPAT PYQs and 583 source-verified Pharmacist exam PYQs from ESIC, RRB Railway, DSSSB, ISRO, CGHS, Rajasthan, Kerala PSC, MP/MP NHM, HPSSC, MHPSC, OSSSC, BFUHSMC, NCL, BCCL, and SECL.",
                    url: PAGE_PATH,
                    datePublished: "2026-12-18",
                    dateModified: "2026-12-23",
                    imageUrl: "/og-image.png",
                })}
            />
            <JsonLd
                data={webPageSpeakableSchema(
                    PAGE_PATH,
                    [".answer-block", ".faq-answer"],
                    "2026-12-18T00:00:00+05:30",
                    "2026-12-23T00:00:00+05:30"
                )}
            />
            <JsonLd data={faqSchema(FAQS)} />

            <Breadcrumb items={breadcrumbs} />

            {/* Header & AEO Answer Block */}
            <header className="space-y-4">
                <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold text-muted">
                    <span className="px-3 py-1 rounded-full bg-[#EEF2FF] text-secondary font-bold uppercase tracking-wider">
                        TCS iON CBT Simulator · {GPAT_QUESTIONS.length} Solved MCQs
                    </span>
                    <span className="inline-flex items-center gap-1">
                        <Calendar size={13} /> Updated Dec 23, 2026
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#047857]">
                        <ShieldCheck size={14} /> Academic Review: PharmaCode Editorial Team
                    </span>
                </div>

                <h1 className="font-display text-3xl sm:text-4xl font-black text-primary tracking-tight">
                    GPAT &amp; Pharmacist Mock Test — {GPAT_QUESTIONS.length} Solved PYQs (TCS iON CBT)
                </h1>
                <Link className="inline-flex min-h-[44px] items-center font-bold underline text-primary" href="/tools/gpat-score-calculator/">Calculate your GPAT score</Link>

                <p className="answer-block text-left text-sm sm:text-base text-[#334155] leading-relaxed bg-white border border-[#DDE6FF] rounded-2xl p-4 sm:p-5">
                    Practise <strong>783 solved pharmacy MCQs</strong> in a TCS iON style CBT
                    simulator: 200 <strong>NBEMS GPAT PYQs</strong> plus 583 source-verified{" "}
                    <strong>Pharmacist exam PYQs</strong> from ESIC, RRB Railway, DSSSB, ISRO,
                    CGHS, Rajasthan, Kerala PSC, MP/MP NHM, HPSSC, MHPSC, OSSSC, BFUHSMC, NCL,
                    BCCL &amp; SECL. Includes +4/-1 marking, answer key audits, and revision tables.
                </p>
            </header>

            {/* Interactive TCS iON CBT Engine */}
            <section aria-label="GPAT TCS iON CBT Simulator">
                <GpatCbtEngine />
            </section>

            {/* SSR SEO / AEO / GEO Educational Sections */}
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="rounded-3xl bg-white border border-[#DDE6FF] p-6 space-y-4">
                    <h2 className="font-display text-xl font-black text-primary">
                        What is the Official NBEMS GPAT Exam Pattern and Weightage?
                    </h2>
                    <p className="answer-block text-left text-sm text-[#334155] leading-relaxed">
                        The National Board of Examinations in Medical Sciences (NBEMS) conducts GPAT as
                        a 3-hour (180-minute) single-shift computer-based test with 125 MCQs totaling
                        500 marks. Pharmaceutical Chemistry and Pharmaceutics contribute 38 questions
                        each (60.8% combined), followed by Pharmacology (28), Allied Subjects (11), and
                        Pharmacognosy (10).
                    </p>
                    {/* Mobile Pattern Cards (< 640px) */}
                    <div className="space-y-2 sm:hidden">
                        {GPAT_PATTERN_ROWS.map((row) => (
                            <div
                                key={row.subject}
                                className="rounded-xl border border-[#DDE6FF] bg-[#F8FAFF] px-3.5 py-2.5 flex items-center justify-between gap-2"
                            >
                                <span className="text-xs font-bold text-primary leading-snug">
                                    {row.subject}
                                </span>
                                <span className="font-mono text-[11px] font-bold text-secondary shrink-0">
                                    {row.mcqs} Qs · {row.marks}M ({row.weight})
                                </span>
                            </div>
                        ))}
                    </div>

                    {/* Desktop Pattern Table (>= 640px) */}
                    <div className="hidden sm:block overflow-x-auto rounded-2xl border border-[#DDE6FF]">
                        <table className="w-full text-left text-xs sm:text-sm">
                            <thead className="bg-[#F0F4FF] text-primary font-bold">
                                <tr>
                                    <th className="px-3.5 py-2.5">Subject</th>
                                    <th className="px-3 py-2.5 text-center">MCQs</th>
                                    <th className="px-3 py-2.5 text-center">Marks</th>
                                    <th className="px-3.5 py-2.5 text-right">Share</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#EEF2FF]">
                                {GPAT_PATTERN_ROWS.map((row) => (
                                    <tr key={row.subject}>
                                        <td className="px-3.5 py-2.5 font-semibold text-primary">
                                            {row.subject}
                                        </td>
                                        <td className="px-3 py-2.5 text-center font-mono">
                                            {row.mcqs}
                                        </td>
                                        <td className="px-3 py-2.5 text-center font-mono">
                                            {row.marks}
                                        </td>
                                        <td className="px-3.5 py-2.5 text-right font-mono font-bold text-secondary">
                                            {row.weight}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="rounded-3xl bg-white border border-[#DDE6FF] p-6 space-y-4">
                    <h2 className="font-display text-xl font-black text-primary">
                        What Does the {GPAT_QUESTIONS.length}-MCQ Question Bank Cover?
                    </h2>
                    <p className="answer-block text-left text-sm text-[#334155] leading-relaxed">
                        The bank combines 200 core GPAT PYQs with 583 source-verified Pharmacist
                        exam PYQs aligned to the PCI B.Pharm NEP 2020 syllabus. Every answer key is
                        source-checked from scanned exam papers, with 100 high-yield items cross-checked
                        against IPC, K.D. Tripathi, Lachman &amp; Lieberman, and current Indian laws.
                    </p>
                    <ul className="space-y-2.5 text-sm text-[#334155]">
                        {GPAT_SECTIONS.map((sec) => {
                            const count = GPAT_QUESTIONS.filter((q) => q.subject === sec.id).length;
                            return (
                                <li
                                    key={sec.id}
                                    className="flex items-center justify-between gap-2 rounded-xl bg-[#F8FAFF] border border-[#EEF2FF] px-3.5 py-2.5"
                                >
                                    <span className="inline-flex items-center gap-2 font-semibold text-primary">
                                        <CheckCircle2 size={15} className="text-[#10B981] shrink-0" />
                                        {sec.label}
                                    </span>
                                    <span className="font-mono text-xs font-bold text-secondary shrink-0">
                                        {count} PYQs
                                    </span>
                                </li>
                            );
                        })}
                    </ul>
                    <div className="pt-2 flex flex-wrap gap-3 text-xs font-bold">
                        <Link
                            href="/blog/gpat-2027-syllabus-subject-wise-weightage-books/"
                            className="text-secondary hover:underline"
                        >
                            Read GPAT 2027 Weightage &amp; Books Guide →
                        </Link>
                        <Link
                            href="/blog/gpat-pharmacology-quick-revision-notes/"
                            className="text-secondary hover:underline"
                        >
                            GPAT Pharmacology Revision Notes →
                        </Link>
                    </div>
                </div>
            </section>

            {/* Exams Covered (Multi-Exam SEO / AEO / GEO) */}
            <section className="rounded-3xl bg-white border border-[#DDE6FF] p-6 sm:p-8 space-y-4">
                <h2 className="font-display text-xl sm:text-2xl font-black text-primary">
                    Which GPAT &amp; Pharmacist Recruitment Exams Are Included?
                </h2>
                <p className="answer-block text-left text-sm text-[#334155] leading-relaxed">
                    Every question in this simulator is tagged with its real exam source so B.Pharm
                    and D.Pharm candidates preparing for national PG entrances, central government
                    recruitments, PSUs, and state pharmacy boards can practise high-yield repeated
                    concepts in one place.
                </p>
                {/* Mobile (< 640px): stacked list, zero horizontal scroll */}
                <div className="sm:hidden divide-y divide-[#E2E8F0]">
                    {EXAMS_COVERED.map((row) => (
                        <div key={row.category} className="py-3 space-y-1">
                            <p className="text-xs font-extrabold uppercase tracking-wider text-primary">
                                {row.category}
                            </p>
                            <p className="text-sm font-semibold text-secondary leading-snug">
                                {row.exams}
                            </p>
                            <p className="text-xs text-[#475569] leading-relaxed">{row.focus}</p>
                        </div>
                    ))}
                </div>

                {/* Desktop (>= 640px): flat table without nested border box */}
                <table className="hidden sm:table w-full text-left text-xs sm:text-sm border-collapse">
                    <thead>
                        <tr className="border-b-2 border-[#DDE6FF] text-primary font-bold">
                            <th className="py-2.5 pr-4">Exam Category</th>
                            <th className="py-2.5 pr-4">Exams Included in Bank</th>
                            <th className="py-2.5">Core Syllabus Focus</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EEF2FF]">
                        {EXAMS_COVERED.map((row) => (
                            <tr key={row.category}>
                                <td className="py-3 pr-4 font-bold text-primary align-top">
                                    {row.category}
                                </td>
                                <td className="py-3 pr-4 font-semibold text-secondary align-top">
                                    {row.exams}
                                </td>
                                <td className="py-3 text-[#475569] align-top">{row.focus}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </section>

            {/* AEO FAQs */}
            <section className="rounded-3xl bg-white border border-[#DDE6FF] p-6 sm:p-8 space-y-5">
                <h2 className="font-display text-2xl font-black text-primary">
                    Frequently Asked Questions About GPAT CBT Practice
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {FAQS.map((item) => (
                        <div
                            key={item.q}
                            className="rounded-2xl bg-[#F8FAFF] border border-[#EEF2FF] p-4 sm:p-5"
                        >
                            <h3 className="font-display text-base font-extrabold text-primary mb-2">
                                {item.q}
                            </h3>
                            <p className="faq-answer text-xs sm:text-sm text-[#475569] leading-relaxed">
                                {item.a}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* GEO Authoritative Citations */}
            <footer className="rounded-2xl bg-[#F0F4FF] border border-[#DDE6FF] p-5 text-xs text-[#475569] space-y-2">
                <p className="font-bold text-primary">
                    Authoritative References &amp; Regulatory Sources
                </p>
                <p>
                    Exam pattern, eligibility, and B.Pharm curriculum references are aligned with{" "}
                    <cite>
                        <a
                            href="https://natboard.edu.in/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-secondary underline"
                        >
                            National Board of Examinations in Medical Sciences (NBEMS)
                        </a>
                    </cite>
                    ,{" "}
                    <cite>
                        <a
                            href="https://www.pci.nic.in/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-secondary underline"
                        >
                            Pharmacy Council of India (PCI)
                        </a>
                    </cite>
                    , and{" "}
                    <cite>
                        <a
                            href="https://cdsco.gov.in/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-secondary underline"
                        >
                            Central Drugs Standard Control Organization (CDSCO)
                        </a>
                    </cite>
                    ,{" "}
                    <cite>
                        <a
                            href="https://ipc.gov.in/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-secondary underline"
                        >
                            Indian Pharmacopoeia Commission (IPC)
                        </a>
                    </cite>
                    , and{" "}
                    <cite>
                        <a
                            href="https://www.esic.gov.in/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-secondary underline"
                        >
                            ESIC India
                        </a>
                    </cite>
                    ,{" "}
                    <cite>
                        <a
                            href="https://www.who.int/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-secondary underline"
                        >
                            World Health Organization (WHO)
                        </a>
                    </cite>
                    . Educational practice content only (not clinical or medical advice).
                </p>
            </footer>
        </div>
    );
}
