import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, faqSchema, itemListSchema, webPageSpeakableSchema } from "@/lib/schema";
import { absUrl, buildSocialMetadata } from "@/lib/site";
import { getSem1SubjectsGrouped, getSem1Stats, getSem1UnitPath } from "@/lib/sem1-notes";
import { getSem1McqPath } from "@/lib/sem1-mcqs";
import { RecommendedBooks } from "@/components/RecommendedBooks";
import { getAllAffiliateBooks } from "@/lib/affiliate-books";
import { BookOpen, FileText, ArrowRight, CheckCircle2, FlaskConical, GraduationCap } from "lucide-react";

export const metadata: Metadata = {
    title: "B.Pharm 1st Semester Notes PDF (PCI NEP 2020) — All 30 Units",
    description:
        "Read and download free unit-wise B.Pharm 1st Semester notes for BP101T–BP106T under PCI NEP 2020. Full HTML study notes, in-page PDF reader, exam questions & practical files.",
    keywords: [
        "B.Pharm 1st semester notes PDF",
        "PCI NEP 2020 sem 1 notes",
        "BP101T notes PDF",
        "BP102T General Pharmacy notes",
        "BP103T Healthcare Psychology notes",
        "BP104T HAP notes PDF",
        "BP105T Pharmacognosy notes",
        "BP106T Inorganic Chemistry notes",
    ],
    alternates: { canonical: absUrl("/notes/semester-1/") },
    ...buildSocialMetadata({
        title: "B.Pharm 1st Semester Notes PDF (All 30 Units) | PharmaCode",
        description:
            "Unit-wise HTML study notes, exam practice questions, and direct PDF downloads for all 6 B.Pharm Semester 1 theory subjects (BP101T–BP106T).",
        path: "/notes/semester-1/",
        imageAlt: "PharmaCode B.Pharm Semester 1 Unit-Wise Notes",
    }),
};

const PRACTICAL_FILES = [
    { code: "BP107P", title: "General Pharmacy Practical File (42 Pages)", href: "/blog/bp107p-general-pharmacy-practical-file-pdf/" },
    { code: "BP108P", title: "Healthcare Psychology Practical File (32 Pages)", href: "/blog/bp108p-healthcare-psychology-communication-practical-file-pdf/" },
    { code: "BP109P", title: "HAPP-I Practical File (42 Pages)", href: "/blog/bp109p-happ-1-practical-file-pdf/" },
    { code: "BP110P", title: "Pharmacognosy Practical File (36 Pages)", href: "/blog/bp110p-pharmacognosy-practical-file-pdf/" },
    { code: "BP111P", title: "Inorganic & Analytical Chemistry Practical File (40 Pages)", href: "/blog/bp111p-inorganic-analytical-chemistry-practical-file-pdf/" },
];

export default function Semester1NotesHubPage() {
    const groups = getSem1SubjectsGrouped();
    const stats = getSem1Stats();

    const breadcrumbs = [
        { name: "Home", href: "/" },
        { name: "Notes", href: "/notes/" },
        { name: "Semester 1 Notes", href: "/notes/semester-1/" },
    ];

    const listItems = groups.flatMap((g) =>
        g.units.map((u) => ({
            name: `${u.code} Unit ${u.unitNum}: ${u.unitTitle}`,
            url: getSem1UnitPath(u.codeSlug, u.unitSlug),
        }))
    ).map((item, idx) => ({ ...item, position: idx + 1 }));

    const faqs = [
        {
            q: "Are all B.Pharm 1st semester theory notes available unit-wise here?",
            a: `Yes. This hub covers all ${stats.subjectCount} theory subjects (BP101T to BP106T) split into ${stats.unitCount} dedicated unit pages totaling ${stats.totalPages} formatted PDF pages under the PCI NEP 2020 syllabus.`,
        },
        {
            q: "Can I read the notes online without downloading PDFs?",
            a: "Yes. Every unit page includes full readable HTML study notes with tables, bullet summaries, and 2/5/10-mark exam questions, plus an embedded in-page PDF reader so you can study on mobile or desktop without leaving PharmaCode.",
        },
        {
            q: "Do these notes use Google Drive links?",
            a: "No. All 30 Semester 1 PDFs are hosted directly on PharmaCode for fast, reliable downloads with zero external redirects or sign-in walls.",
        },
        {
            q: "Where can I find Semester 1 practical lab manuals?",
            a: "All five Semester 1 practical files (BP107P to BP111P) are available for free on PharmaCode with complete experiment write-ups, diagrams, and viva questions.",
        },
    ];

    return (
        <div className="mx-auto w-full max-w-[980px] px-5 sm:px-8 py-8 sm:py-10">
            <JsonLd data={breadcrumbSchema(breadcrumbs)} />
            <JsonLd data={itemListSchema(listItems)} />
            <JsonLd data={faqSchema(faqs)} />
            <JsonLd data={webPageSpeakableSchema("/notes/semester-1/", [".answer-block", ".faq-answer"])} />

            <Breadcrumb items={breadcrumbs} />

            <header className="mb-8">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#EEF2FF] px-3 py-1 font-sans text-[11.5px] font-bold uppercase tracking-wider text-[#3730A3] mb-3">
                    <GraduationCap size={14} aria-hidden="true" />
                    PCI NEP 2020 · B.Pharm First Semester
                </div>
                <h1 className="font-display text-[26px] sm:text-[34px] font-black text-[#1A2B6B] leading-tight">
                    B.Pharm 1st Semester Notes PDF &amp; Study Hub
                </h1>
                <p className="answer-block mt-3 font-sans text-[14.5px] sm:text-[15.5px] text-left text-[#334155] leading-[1.7] max-w-[74ch]">
                    Read and download unit-wise B.Pharm 1st Semester study notes for all {stats.subjectCount} PCI NEP 2020 theory subjects (BP101T to BP106T). Every unit page includes full HTML notes, structured tables, 2/5/10-mark exam questions, an in-page PDF reader, and fast direct downloads.
                </p>

                <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[
                        { label: "Theory Subjects", value: String(stats.subjectCount) },
                        { label: "Unit Pages", value: String(stats.unitCount) },
                        { label: "PDF Pages", value: String(stats.totalPages) },
                        { label: "Readable Words", value: `${Math.round(stats.totalWords / 1000)}k+` },
                    ].map((s) => (
                        <div key={s.label} className="rounded-xl border border-[#E2E8F0] bg-white px-4 py-3 text-center shadow-sm">
                            <div className="font-display text-[22px] font-black text-[#1A2B6B] leading-none">{s.value}</div>
                            <div className="mt-1 font-sans text-[11.5px] font-semibold text-[#64748B]">{s.label}</div>
                        </div>
                    ))}
                </div>
            </header>

            {/* Quick Subject Jump Bar */}
            <nav aria-label="Semester 1 subjects" className="mb-8 flex flex-wrap gap-2">
                {groups.map((g) => (
                    <a
                        key={g.code}
                        href={`#${g.codeSlug}`}
                        className="rounded-lg border border-[#DBEAFE] bg-[#F8FAFF] px-3 py-1.5 font-mono text-[12px] font-bold text-[#1A2B6B] hover:border-[#4C6EF5] hover:bg-[#EEF2FF] transition-colors"
                    >
                        {g.code} · {g.subjectShortName}
                    </a>
                ))}
            </nav>

            {/* Subject Cards with Unit-Wise Links */}
            <div className="space-y-7">
                {groups.map((group) => (
                    <section
                        key={group.code}
                        id={group.codeSlug}
                        className="rounded-[18px] border border-[#E2E8FF] bg-white p-5 sm:p-6 shadow-sm scroll-mt-24"
                    >
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 pb-4 mb-4 border-b border-[#E2E8F0]">
                            <div>
                                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                                    <span className="rounded-md bg-[#1A2B6B] px-2.5 py-0.5 font-mono text-[11.5px] font-bold text-white">
                                        {group.code}
                                    </span>
                                    <span className="rounded-md bg-[#EEF2FF] px-2.5 py-0.5 font-sans text-[11px] font-bold text-[#3730A3]">
                                        {group.credits} Credits
                                    </span>
                                    <span className="rounded-md bg-[#F0FDF4] px-2.5 py-0.5 font-sans text-[11px] font-bold text-[#166534]">
                                        {group.totalPages} Pages · 5 Units
                                    </span>
                                </div>
                                <h2 className="font-display text-[19px] sm:text-[22px] font-black text-[#1A2B6B] leading-snug">
                                    {group.subjectName}
                                </h2>
                            </div>
                            <div className="flex flex-wrap gap-2 shrink-0">
                                <Link
                                    href={getSem1McqPath(group.codeSlug)}
                                    className="inline-flex items-center gap-1 rounded-lg border border-[#C7D2FE] bg-[#EEF2FF] px-3 py-1.5 font-sans text-[12px] font-bold text-[#1A2B6B] hover:bg-[#DBEAFE] transition-colors"
                                >
                                    15 Rapid MCQs
                                </Link>
                                <Link
                                    href={`/syllabus/semester-1/${group.syllabusSlug}/`}
                                    className="inline-flex items-center gap-1 rounded-lg border border-[#CBD5E1] bg-white px-3 py-1.5 font-sans text-[12px] font-semibold text-[#334155] hover:border-[#4C6EF5] hover:text-[#1A2B6B] transition-colors"
                                >
                                    <BookOpen size={13} aria-hidden="true" />
                                    Syllabus
                                </Link>
                                {group.practicalHref && group.practicalCode && (
                                    <Link
                                        href={group.practicalHref}
                                        className="inline-flex items-center gap-1 rounded-lg border border-[#BBF7D0] bg-[#F0FDF4] px-3 py-1.5 font-sans text-[12px] font-semibold text-[#166534] hover:bg-[#DCFCE7] transition-colors"
                                    >
                                        <FlaskConical size={13} aria-hidden="true" />
                                        {group.practicalCode} Lab
                                    </Link>
                                )}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                            {group.units.map((u) => (
                                <Link
                                    key={u.unitSlug}
                                    href={getSem1UnitPath(u.codeSlug, u.unitSlug)}
                                    className="group flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFF] p-3.5 hover:border-[#4C6EF5] hover:bg-white hover:shadow-sm transition-all"
                                >
                                    <div>
                                        <div className="flex items-center justify-between gap-2 mb-1.5">
                                            <span className="font-mono text-[11px] font-bold text-[#4C6EF5]">
                                                Unit {u.unitNum} ({u.unitRoman})
                                            </span>
                                            <span className="font-sans text-[10.5px] font-semibold text-[#64748B]">
                                                {u.pageCount}p · {u.fileSize}
                                            </span>
                                        </div>
                                        <h3 className="font-display text-[13.5px] font-bold text-[#1A2B6B] group-hover:text-[#3B5BDB] leading-snug">
                                            {u.unitTitle}
                                        </h3>
                                    </div>
                                    <div className="mt-3 pt-2.5 border-t border-[#E2E8F0] flex items-center justify-between text-[11.5px] font-semibold text-[#3B5BDB]">
                                        <span className="flex items-center gap-1">
                                            <FileText size={12} aria-hidden="true" />
                                            Read Notes &amp; PDF
                                        </span>
                                        <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </section>
                ))}
            </div>

            {/* Sem 1 Overview Comparison Table (AEO-friendly) */}
            <section className="mt-10 rounded-[18px] border border-[#E2E8F0] bg-white p-5 sm:p-6">
                <h2 className="font-display text-[20px] sm:text-[22px] font-black text-[#1A2B6B] mb-3">
                    Semester 1 Notes Overview Table
                </h2>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse font-sans text-[13px]">
                        <thead>
                            <tr className="border-b-2 border-[#E2E8F0] text-[#1A2B6B]">
                                <th className="py-2.5 pr-4 font-bold">Code</th>
                                <th className="py-2.5 pr-4 font-bold">Subject</th>
                                <th className="py-2.5 pr-4 font-bold">Units</th>
                                <th className="py-2.5 font-bold">Pages</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E2E8F0] text-[#334155]">
                            {groups.map((g) => (
                                <tr key={g.code}>
                                    <td className="py-2.5 pr-4 font-mono font-bold text-[#1A2B6B]">{g.code}</td>
                                    <td className="py-2.5 pr-4">
                                        <a href={`#${g.codeSlug}`} className="hover:underline font-medium">
                                            {g.subjectName}
                                        </a>
                                    </td>
                                    <td className="py-2.5 pr-4">5 Units</td>
                                    <td className="py-2.5">{g.totalPages} pages</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            {/* Practical Files Cross-Link */}
            <section className="mt-8 rounded-[18px] border border-[#BBF7D0] bg-[#F0FDF4]/60 p-5 sm:p-6">
                <h2 className="flex items-center gap-2 font-display text-[19px] sm:text-[21px] font-black text-[#14532D] mb-2">
                    <FlaskConical size={19} aria-hidden="true" />
                    B.Pharm Semester 1 Practical File PDFs
                </h2>
                <p className="font-sans text-[13.5px] text-[#166534] mb-4">
                    Pair your theory revision with our printable A4 lab manuals for all five Semester 1 practical subjects.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {PRACTICAL_FILES.map((pf) => (
                        <Link
                            key={pf.code}
                            href={pf.href}
                            className="flex items-center justify-between rounded-xl border border-[#BBF7D0] bg-white px-4 py-3 font-sans text-[13px] font-semibold text-[#14532D] hover:border-[#22C55E] transition-colors"
                        >
                            <span>
                                <strong className="font-mono mr-2">{pf.code}</strong>
                                {pf.title}
                            </span>
                            <ArrowRight size={14} className="shrink-0" aria-hidden="true" />
                        </Link>
                    ))}
                </div>
            </section>

            {/* FAQs */}
            <section className="mt-10 rounded-[18px] border border-[#E2E8F0] bg-white p-5 sm:p-6">
                <h2 className="font-display text-[20px] sm:text-[22px] font-black text-[#1A2B6B] mb-4">
                    Frequently Asked Questions
                </h2>
                <div className="divide-y divide-[#E2E8F0]">
                    {faqs.map((faq) => (
                        <div key={faq.q} className="py-4 first:pt-0 last:pb-0">
                            <h3 className="font-display text-[15px] sm:text-[16px] font-bold text-[#1A2B6B] flex items-start gap-2">
                                <CheckCircle2 size={16} className="shrink-0 mt-1 text-[#4C6EF5]" aria-hidden="true" />
                                {faq.q}
                            </h3>
                            <p className="faq-answer mt-1.5 pl-6 font-sans text-[13.5px] text-[#475569] leading-[1.7]">
                                {faq.a}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Reference Attribution */}
            <p className="mt-6 font-sans text-[12px] text-[#64748B]">
                Academic reference: Curriculum aligned with{" "}
                <cite>
                    <a
                        href="https://www.pci.nic.in/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline hover:text-[#1A2B6B]"
                    >
                        Pharmacy Council of India (PCI) NEP 2020 B.Pharm Syllabus
                    </a>
                </cite>
                . Reviewed by PharmaCode Academic Desk · Updated December 2026.
            </p>

            <RecommendedBooks
                books={getAllAffiliateBooks().slice(0, 4)}
                title="Recommended B.Pharm 1st Semester Reference Books"
                subtitle="Standard textbooks prescribed across PCI-affiliated pharmacy colleges."
            />
        </div>
    );
}
