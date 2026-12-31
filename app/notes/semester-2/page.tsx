import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, faqSchema, itemListSchema, webPageSpeakableSchema } from "@/lib/schema";
import { absUrl, buildSocialMetadata } from "@/lib/site";
import { getSem2SubjectsGrouped, getSem2Stats, getSem2UnitPath } from "@/lib/sem2-notes";
import { getSem2McqPath } from "@/lib/sem2-mcqs";
import { RecommendedBooks } from "@/components/RecommendedBooks";
import { getAllAffiliateBooks } from "@/lib/affiliate-books";
import { BookOpen, FileText, ArrowRight, CheckCircle2, GraduationCap } from "lucide-react";

export const metadata: Metadata = {
    title: "B.Pharm 2nd Semester Notes PDF (PCI NEP 2020) — All 30 Units",
    description:
        "Read and download free unit-wise B.Pharm 2nd Semester notes for BP201T–BP206T under PCI NEP 2020. Full HTML study notes, in-page PDF reader, MCQs & exam questions.",
    keywords: [
        "B.Pharm 2nd semester notes PDF",
        "PCI NEP 2020 sem 2 notes",
        "BP201T Applied Biostatistics notes",
        "BP202T Biochemistry notes PDF",
        "BP203T HAP 2 notes PDF",
        "BP204T Organic Chemistry notes",
        "BP205T Pharmacognosy Phytochemistry notes",
        "BP206T Physical Pharmaceutics notes",
    ],
    alternates: { canonical: absUrl("/notes/semester-2/") },
    ...buildSocialMetadata({
        title: "B.Pharm 2nd Semester Notes PDF (All 30 Units) | PharmaCode",
        description:
            "Unit-wise HTML study notes, exam practice questions, 90 rapid MCQs, and direct PDF downloads for all 6 B.Pharm Semester 2 theory subjects (BP201T–BP206T).",
        path: "/notes/semester-2/",
        imageAlt: "PharmaCode B.Pharm Semester 2 Unit-Wise Notes",
    }),
};

export default function Semester2NotesHubPage() {
    const groups = getSem2SubjectsGrouped();
    const stats = getSem2Stats();

    const breadcrumbs = [
        { name: "Home", href: "/" },
        { name: "Notes", href: "/notes/" },
        { name: "Semester 2 Notes", href: "/notes/semester-2/" },
    ];

    const listItems = groups
        .flatMap((g) =>
            g.units.map((u) => ({
                name: `${u.code} Unit ${u.unitNum}: ${u.unitTitle}`,
                url: getSem2UnitPath(u.codeSlug, u.unitSlug),
            }))
        )
        .map((item, idx) => ({ ...item, position: idx + 1 }));

    const faqs = [
        {
            q: "Are all B.Pharm 2nd semester theory notes available unit-wise here?",
            a: `Yes. This hub covers all ${stats.subjectCount} theory subjects (BP201T to BP206T) split into ${stats.unitCount} dedicated unit pages totaling ${stats.totalPages} formatted PDF pages under the PCI NEP 2020 syllabus.`,
        },
        {
            q: "Can I read Semester 2 notes online without downloading PDFs?",
            a: "Yes. Every unit page includes full readable HTML study notes with tables, bullet summaries, and 2/5/10-mark exam questions, plus an embedded in-page PDF reader so you can study on mobile or desktop without leaving PharmaCode.",
        },
        {
            q: "Which subjects are included in B.Pharm 2nd Semester under PCI NEP 2020?",
            a: "The six theory subjects are BP201T Applied Biostatistics & Data Analytics, BP202T Biochemistry, BP203T Human Anatomy, Physiology & Pathophysiology II, BP204T Pharmaceutical Organic Chemistry, BP205T Pharmacognosy & Phytochemistry, and BP206T Physical Pharmaceutics.",
        },
        {
            q: "Are rapid practice MCQs included for Semester 2?",
            a: "Yes. Each of the six Semester 2 theory subjects has a dedicated 15-question MCQ practice page (90 MCQs total) with unit-wise filtering, instant explanations, and a printable answer key table.",
        },
    ];

    return (
        <div className="mx-auto w-full max-w-[980px] px-5 sm:px-8 py-8 sm:py-10">
            <JsonLd data={breadcrumbSchema(breadcrumbs)} />
            <JsonLd data={itemListSchema(listItems)} />
            <JsonLd data={faqSchema(faqs)} />
            <JsonLd data={webPageSpeakableSchema("/notes/semester-2/", [".answer-block", ".faq-answer"])} />

            <Breadcrumb items={breadcrumbs} />

            <header className="mb-8">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#ECFDF5] px-3 py-1 font-sans text-[11.5px] font-bold uppercase tracking-wider text-[#047857] mb-3">
                    <GraduationCap size={14} aria-hidden="true" />
                    PCI NEP 2020 · B.Pharm Second Semester
                </div>
                <h1 className="font-display text-[26px] sm:text-[34px] font-black text-[#1A2B6B] leading-tight">
                    B.Pharm 2nd Semester Notes PDF &amp; Study Hub
                </h1>
                <p className="answer-block mt-3 font-sans text-[14.5px] sm:text-[15.5px] text-left text-[#334155] leading-[1.7] max-w-[74ch]">
                    Read and download unit-wise B.Pharm 2nd Semester study notes for all {stats.subjectCount} PCI NEP 2020 theory subjects (BP201T to BP206T). Every unit page includes full HTML notes, structured tables, 2/5/10-mark exam questions, an in-page PDF reader, and fast direct downloads.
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
            <nav aria-label="Semester 2 subjects" className="mb-8 flex flex-wrap gap-2">
                {groups.map((g) => (
                    <a
                        key={g.code}
                        href={`#${g.codeSlug}`}
                        className="rounded-lg border border-[#A7F3D0] bg-[#ECFDF5]/60 px-3 py-1.5 font-mono text-[12px] font-bold text-[#065F46] hover:border-[#10B981] hover:bg-[#D1FAE5] transition-colors"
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
                                    <span className="rounded-md bg-[#047857] px-2.5 py-0.5 font-mono text-[11.5px] font-bold text-white">
                                        {group.code}
                                    </span>
                                    <span className="rounded-md bg-[#EEF2FF] px-2.5 py-0.5 font-sans text-[11px] font-bold text-[#3730A3]">
                                        {group.credits} Credits
                                    </span>
                                    <span className="rounded-md bg-[#ECFDF5] px-2.5 py-0.5 font-sans text-[11px] font-bold text-[#065F46]">
                                        {group.totalPages} Pages · 5 Units
                                    </span>
                                </div>
                                <h2 className="font-display text-[19px] sm:text-[22px] font-black text-[#1A2B6B] leading-snug">
                                    {group.subjectName}
                                </h2>
                            </div>
                            <div className="flex flex-wrap gap-2 shrink-0">
                                <Link
                                    href={getSem2McqPath(group.codeSlug)}
                                    className="inline-flex items-center gap-1 rounded-lg border border-[#A7F3D0] bg-[#ECFDF5] px-3 py-1.5 font-sans text-[12px] font-bold text-[#065F46] hover:bg-[#D1FAE5] transition-colors"
                                >
                                    15 Rapid MCQs
                                </Link>
                                <Link
                                    href={`/syllabus/semester-2/${group.syllabusSlug}/`}
                                    className="inline-flex items-center gap-1 rounded-lg border border-[#CBD5E1] bg-white px-3 py-1.5 font-sans text-[12px] font-semibold text-[#334155] hover:border-[#10B981] hover:text-[#065F46] transition-colors"
                                >
                                    <BookOpen size={13} aria-hidden="true" />
                                    Syllabus
                                </Link>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                            {group.units.map((u) => (
                                <Link
                                    key={u.unitSlug}
                                    href={getSem2UnitPath(u.codeSlug, u.unitSlug)}
                                    className="group flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFF] p-3.5 hover:border-[#10B981] hover:bg-white hover:shadow-sm transition-all"
                                >
                                    <div>
                                        <div className="flex items-center justify-between gap-2 mb-1.5">
                                            <span className="font-mono text-[11px] font-bold text-[#047857]">
                                                Unit {u.unitNum} ({u.unitRoman})
                                            </span>
                                            <span className="font-sans text-[10.5px] font-semibold text-[#64748B]">
                                                {u.pageCount}p · {u.fileSize}
                                            </span>
                                        </div>
                                        <h3 className="font-display text-[13.5px] font-bold text-[#1A2B6B] group-hover:text-[#047857] leading-snug">
                                            {u.unitTitle}
                                        </h3>
                                    </div>
                                    <div className="mt-3 pt-2.5 border-t border-[#E2E8F0] flex items-center justify-between text-[11.5px] font-semibold text-[#047857]">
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

            {/* Sem 2 Overview Comparison Table (AEO-friendly) */}
            <section className="mt-10 rounded-[18px] border border-[#E2E8F0] bg-white p-5 sm:p-6">
                <h2 className="font-display text-[20px] sm:text-[22px] font-black text-[#1A2B6B] mb-3">
                    Semester 2 Notes Overview Table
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
                                    <td className="py-2.5 pr-4 font-mono font-bold text-[#047857]">{g.code}</td>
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

            {/* Cross-Link to Sem 1 */}
            <section className="mt-8 rounded-[18px] border border-[#DBEAFE] bg-[#EEF2FF]/60 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                    <h2 className="font-display text-[18px] sm:text-[20px] font-black text-[#1A2B6B]">
                        Looking for Semester 1 Notes too?
                    </h2>
                    <p className="mt-1 font-sans text-[13.5px] text-[#334155]">
                        Access all 30 unit notes PDFs, 90 rapid MCQs, and 5 free practical files for B.Pharm Semester 1 (BP101T–BP111P).
                    </p>
                </div>
                <Link
                    href="/notes/semester-1/"
                    className="shrink-0 inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#1A2B6B] px-5 py-2.5 font-sans text-[13px] font-bold text-white hover:bg-[#0F1D5C] transition-colors"
                >
                    Open Sem 1 Notes
                    <ArrowRight size={14} aria-hidden="true" />
                </Link>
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
                                <CheckCircle2 size={16} className="shrink-0 mt-1 text-[#10B981]" aria-hidden="true" />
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
                . Reviewed by PharmaCode Academic Desk · Updated 31 December 2026.
            </p>

            <RecommendedBooks
                books={getAllAffiliateBooks().slice(0, 4)}
                title="Recommended B.Pharm 2nd Semester Reference Books"
                subtitle="Standard textbooks prescribed across PCI-affiliated pharmacy colleges."
            />
        </div>
    );
}
