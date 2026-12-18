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
    title: "GPAT Mock Test & 200 Solved PYQs (TCS iON CBT) | PharmaCode",
    description:
        "Free GPAT mock test in a TCS iON style CBT interface. Practise the 125-MCQ NBEMS pattern with +4/-1 negative marking, 180-minute timer, and 200 solved GPAT previous year questions.",
    alternates: { canonical: absUrl(PAGE_PATH) },
    keywords: [
        "GPAT mock test free",
        "GPAT TCS iON CBT",
        "GPAT 200 PYQs solved",
        "GPAT previous year question papers",
        "NBEMS GPAT mock test",
        "BPharm GPAT MCQ practice",
    ],
    ...buildSocialMetadata({
        title: "GPAT Mock Test & 200 Solved PYQs (TCS iON CBT)",
        description:
            "Practise 200 GPAT previous year questions and full 125-MCQ NBEMS mock papers in a TCS iON style test screen with +4/-1 scoring.",
        path: PAGE_PATH,
        imageAlt: "PharmaCode GPAT TCS iON CBT Mock Test Simulator",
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

const FAQS = [
    {
        q: "How does the PharmaCode GPAT CBT mock test work?",
        a: "The test screen follows the NBEMS and TCS iON layout: a 5-state colour-coded question palette on the right, a 180-minute countdown timer at the top, Save & Next, Mark for Review, and automatic +4/-1 scoring when you submit.",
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
        q: "How many GPAT Previous Year Questions (PYQs) are in this test bank?",
        a: "You can practise 200 GPAT previous year questions across Pharmaceutical Chemistry (60), Pharmaceutics (60), Pharmacology (45), Pharmacognosy (18), and Allied Subjects such as Jurisprudence, Microbiology, and Biotechnology (17), each with a clear explanation.",
    },
];

export default function GpatMockPage() {
    const breadcrumbs = [
        { name: "Home", href: "/" },
        { name: "GPAT Mock & 200 PYQs", href: PAGE_PATH },
    ];

    return (
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-10">
            <JsonLd data={breadcrumbSchema(breadcrumbs)} />
            <JsonLd
                data={articleSchema({
                    title: "GPAT Mock Test & 200 PYQs — TCS iON CBT Simulator",
                    description:
                        "Free NBEMS GPAT mock test simulator with TCS iON 5-state question palette, +4/-1 marking, and 200 solved GPAT PYQs.",
                    url: PAGE_PATH,
                    datePublished: "2026-12-18",
                    dateModified: "2026-12-18",
                    imageUrl: "/og-image.png",
                })}
            />
            <JsonLd
                data={webPageSpeakableSchema(
                    PAGE_PATH,
                    [".answer-block", ".faq-answer"],
                    "2026-12-18T00:00:00+05:30",
                    "2026-12-18T00:00:00+05:30"
                )}
            />
            <JsonLd data={faqSchema(FAQS)} />

            <Breadcrumb items={breadcrumbs} />

            {/* Header & AEO Answer Block */}
            <header className="space-y-4">
                <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold text-muted">
                    <span className="px-3 py-1 rounded-full bg-[#EEF2FF] text-secondary font-bold uppercase tracking-wider">
                        TCS iON CBT Simulator · {GPAT_QUESTIONS.length} PYQs
                    </span>
                    <span className="inline-flex items-center gap-1">
                        <Calendar size={13} /> Updated Dec 18, 2026
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#047857]">
                        <ShieldCheck size={14} /> Academic Review: PharmaCode Editorial Team
                    </span>
                </div>

                <h1 className="font-display text-3xl sm:text-4xl font-black text-primary tracking-tight">
                    GPAT Mock Test &amp; 200 PYQs (TCS iON CBT)
                </h1>

                <p className="answer-block text-left text-sm sm:text-base text-[#334155] leading-relaxed bg-white border border-[#DDE6FF] rounded-2xl p-4 sm:p-5">
                    Practise the 125-question <strong>NBEMS GPAT</strong> paper or work through all
                    200 solved previous year questions in a timed test screen modelled on the TCS
                    iON exam centre layout. Every test uses +4/-1 marking, a 5-state question
                    palette, and subject-wise scorecards.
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
                        What Does the 200 GPAT PYQ Bank Cover?
                    </h2>
                    <p className="answer-block text-left text-sm text-[#334155] leading-relaxed">
                        These 200 questions follow the PCI B.Pharm NEP 2020 syllabus and common GPAT
                        exam topics. Each answer includes a short explanation checked against standard
                        textbooks: K.D. Tripathi, Lachman &amp; Lieberman, Wilson &amp; Gisvold, Pavia,
                        and C.K. Kokate.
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
                    . Educational practice content only (not clinical or medical advice).
                </p>
            </footer>
        </div>
    );
}
