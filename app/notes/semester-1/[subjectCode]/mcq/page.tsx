import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/Breadcrumb";
import { JsonLd } from "@/components/JsonLd";
import { articleSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";
import { absUrl, buildSocialMetadata } from "@/lib/site";
import { getAllSem1McqSets, getSem1McqSet, getSem1McqPath } from "@/lib/sem1-mcqs";
import { getSem1UnitsBySubject, getSem1UnitPath } from "@/lib/sem1-notes";
import { Sem1McqQuizClient } from "@/components/Sem1McqQuizClient";
import { BookOpen, FileText, FlaskConical, ListChecks, ArrowRight } from "lucide-react";

const OPTION_LABELS = ["A", "B", "C", "D"] as const;

export async function generateStaticParams() {
    return getAllSem1McqSets().map((s) => ({
        subjectCode: s.codeSlug,
    }));
}

export async function generateMetadata({
    params,
}: {
    params: { subjectCode: string };
}): Promise<Metadata> {
    const set = getSem1McqSet(params.subjectCode);
    if (!set) return {};

    const path = getSem1McqPath(set.codeSlug);
    const title = `${set.code} ${set.subjectShortName} MCQs with Answers (Sem 1)`;
    const description = `Practice ${set.items.length} important ${set.code} (${set.subjectShortName}) MCQs with instant answers and explanations covering all 5 units of the PCI NEP 2020 B.Pharm Semester 1 syllabus.`;

    return {
        title: title.length > 62 ? `${set.code} MCQs with Answers & Explanations (Sem 1)` : title,
        description: description.slice(0, 158),
        keywords: [
            `${set.code} MCQ with answers`,
            `${set.subjectShortName} MCQ B.Pharm`,
            `B.Pharm 1st semester ${set.code} quiz`,
            `${set.code} objective questions PCI NEP 2020`,
            `${set.subjectShortName} important MCQs`,
        ],
        alternates: { canonical: absUrl(path) },
        ...buildSocialMetadata({
            title: `${set.code} ${set.subjectShortName} MCQs with Answers | PharmaCode`,
            description: description.slice(0, 158),
            path,
            imageAlt: `${set.code} ${set.subjectShortName} MCQs with Answers`,
        }),
    };
}

export default function Sem1SubjectMcqPage({
    params,
}: {
    params: { subjectCode: string };
}) {
    const set = getSem1McqSet(params.subjectCode);
    if (!set) notFound();

    const pagePath = getSem1McqPath(set.codeSlug);
    const units = getSem1UnitsBySubject(set.code);
    const otherSets = getAllSem1McqSets().filter((s) => s.code !== set.code);

    const breadcrumbs = [
        { name: "Home", href: "/" },
        { name: "Notes", href: "/notes/" },
        { name: "Semester 1", href: "/notes/semester-1/" },
        { name: `${set.code} MCQs`, href: pagePath },
    ];

    const quizSchema = {
        "@context": "https://schema.org",
        "@type": "Quiz",
        name: `${set.code} ${set.subjectShortName} — Rapid Practice MCQs`,
        description: `Unit-wise objective practice questions with answers and explanations for ${set.subjectName} (${set.code}), B.Pharm Semester 1.`,
        educationalLevel: "Undergraduate — B.Pharm Semester 1",
        inLanguage: "en-IN",
        url: absUrl(pagePath),
        hasPart: set.items.map((q) => ({
            "@type": "Question",
            eduQuestionType: "Multiple choice",
            text: q.question,
            suggestedAnswer: q.options.map((opt, i) => ({
                "@type": "Answer",
                text: opt,
                position: i + 1,
            })),
            acceptedAnswer: {
                "@type": "Answer",
                text: q.options[q.answerIndex],
                comment: {
                    "@type": "Comment",
                    text: q.explanation,
                },
            },
        })),
    };

    const faqs = [
        {
            q: `How many MCQs are included in this ${set.code} practice set?`,
            a: `This ${set.code} (${set.subjectShortName}) quiz includes ${set.items.length} syllabus-aligned multiple-choice questions — 3 questions from each of the 5 units under the PCI NEP 2020 B.Pharm Semester 1 curriculum.`,
        },
        {
            q: `Are answers and explanations shown for every ${set.code} MCQ?`,
            a: `Yes. Click any option in the interactive quiz for instant feedback and a concise explanation, or scroll to the complete Answer Key table below to revise all ${set.items.length} answers at once.`,
        },
        {
            q: `Where can I read the full ${set.code} theory notes PDF?`,
            a: `Use the unit-wise notes links on this page to read full HTML notes, tables, 2/5/10-mark questions, and open the in-page PDF reader for ${set.code} Units 1 to 5.`,
        },
    ];

    return (
        <div className="mx-auto w-full max-w-[920px] px-4 sm:px-6 py-7 sm:py-10">
            <JsonLd data={breadcrumbSchema(breadcrumbs)} />
            <JsonLd data={quizSchema} />
            <JsonLd
                data={articleSchema({
                    title: `${set.code} ${set.subjectShortName} MCQs with Answers (All 5 Units)`,
                    description: `Practice ${set.items.length} objective questions with instant feedback, explanations, and answer key for ${set.subjectName} (${set.code}).`,
                    url: pagePath,
                    imageUrl: absUrl("/og-image.png"),
                    datePublished: "2026-12-30",
                    dateModified: "2026-12-30",
                })}
            />
            <JsonLd data={faqSchema(faqs)} />

            <Breadcrumb items={breadcrumbs} />

            <header className="mb-6">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="rounded-md bg-[#1A2B6B] px-2.5 py-0.5 font-mono text-[11.5px] font-bold text-white">
                        {set.code}
                    </span>
                    <span className="rounded-md bg-[#EEF2FF] px-2.5 py-0.5 font-sans text-[11.5px] font-bold text-[#3730A3]">
                        {set.items.length} Rapid MCQs · All 5 Units
                    </span>
                    <span className="rounded-md bg-[#F0FDF4] px-2.5 py-0.5 font-sans text-[11.5px] font-bold text-[#166534]">
                        PCI NEP 2020
                    </span>
                </div>

                <h1 className="font-display text-[25px] sm:text-[32px] font-black text-[#1A2B6B] leading-tight">
                    {set.code} {set.subjectShortName}: MCQs with Answers &amp; Explanations
                </h1>

                <p className="answer-block mt-3 font-sans text-[14.5px] sm:text-[15.5px] text-left text-[#334155] leading-[1.7]">
                    Test your preparation for <strong>{set.subjectName} ({set.code})</strong> with {set.items.length} unit-wise multiple-choice questions covering the complete B.Pharm Semester 1 PCI NEP 2020 syllabus. Filter by unit, check your live score, and review the full answer key with explanations below.
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                    <Link
                        href={`/syllabus/semester-1/${set.syllabusSlug}/`}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-3 py-1.5 font-sans text-[12px] font-semibold text-[#334155] hover:border-[#4C6EF5] hover:text-[#1A2B6B] transition-colors"
                    >
                        <BookOpen size={14} aria-hidden="true" />
                        {set.code} Syllabus
                    </Link>
                    {set.practicalHref && set.practicalCode && (
                        <Link
                            href={set.practicalHref}
                            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#BBF7D0] bg-[#F0FDF4] px-3 py-1.5 font-sans text-[12px] font-semibold text-[#166534] hover:bg-[#DCFCE7] transition-colors"
                        >
                            <FlaskConical size={14} aria-hidden="true" />
                            {set.practicalCode} Practical PDF
                        </Link>
                    )}
                    <a
                        href="#answer-key"
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#DBEAFE] bg-[#EEF2FF] px-3 py-1.5 font-sans text-[12px] font-bold text-[#1A2B6B] hover:bg-[#DBEAFE] transition-colors"
                    >
                        <ListChecks size={14} aria-hidden="true" />
                        Jump to Answer Key
                    </a>
                </div>
            </header>

            {/* Interactive Quiz */}
            <section aria-label={`${set.code} interactive quiz`} className="mb-10">
                <Sem1McqQuizClient subjectCode={set.code} items={set.items} />
            </section>

            {/* SSR Answer Key Table (Google + AI Overview friendly) */}
            <section
                id="answer-key"
                className="mb-10 rounded-[18px] border border-[#E2E8F0] bg-white p-5 sm:p-6 shadow-sm scroll-mt-24"
            >
                <h2 className="font-display text-[20px] sm:text-[22px] font-black text-[#1A2B6B] mb-2">
                    {set.code} Complete MCQ Answer Key &amp; Explanations
                </h2>
                <p className="font-sans text-[13px] text-[#475569] mb-4">
                    Quick printable revision table with the correct option and reasoning for all {set.items.length} questions.
                </p>
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[560px] text-left border-collapse font-sans text-[12.5px] sm:text-[13px]">
                        <thead className="bg-[#EEF2FF] text-[#1A2B6B]">
                            <tr>
                                <th className="px-3 py-2.5 font-bold border-b border-[#CBD5E1]">#</th>
                                <th className="px-3 py-2.5 font-bold border-b border-[#CBD5E1]">Unit</th>
                                <th className="px-3 py-2.5 font-bold border-b border-[#CBD5E1]">Question &amp; Explanation</th>
                                <th className="px-3 py-2.5 font-bold border-b border-[#CBD5E1]">Correct Answer</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E2E8F0] text-[#334155]">
                            {set.items.map((q, i) => (
                                <tr key={q.id} className={i % 2 === 1 ? "bg-[#F8FAFC]" : ""}>
                                    <td className="px-3 py-2.5 font-mono font-bold text-[#1A2B6B] align-top">Q{i + 1}</td>
                                    <td className="px-3 py-2.5 whitespace-nowrap align-top">Unit {q.unitNum}</td>
                                    <td className="px-3 py-2.5 align-top leading-relaxed">
                                        <div className="font-semibold text-[#0F172A]">{q.question}</div>
                                        <div className="mt-1 text-[12px] text-[#475569]">{q.explanation}</div>
                                    </td>
                                    <td className="px-3 py-2.5 font-semibold text-[#065F46] align-top">
                                        ({OPTION_LABELS[q.answerIndex]}) {q.options[q.answerIndex]}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            {/* Cross-link to Unit Notes PDFs */}
            {units.length > 0 && (
                <section className="mb-8 rounded-[18px] border border-[#E2E8FF] bg-[#F8FAFF] p-5 sm:p-6">
                    <h2 className="font-display text-[19px] font-black text-[#1A2B6B] mb-3">
                        Revise {set.code} Unit-Wise Notes &amp; PDFs
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                        {units.map((u) => (
                            <Link
                                key={u.unitSlug}
                                href={getSem1UnitPath(u.codeSlug, u.unitSlug)}
                                className="rounded-xl border border-[#DBEAFE] bg-white px-3.5 py-3 hover:border-[#4C6EF5] transition-colors"
                            >
                                <div className="flex items-center justify-between text-[11px]">
                                    <span className="font-mono font-bold text-[#4C6EF5]">Unit {u.unitNum}</span>
                                    <span className="font-sans text-[#64748B]">{u.pageCount}p · {u.fileSize}</span>
                                </div>
                                <div className="mt-1 font-display text-[13px] font-bold text-[#1A2B6B] leading-snug line-clamp-2">
                                    {u.unitTitle}
                                </div>
                                <div className="mt-2 inline-flex items-center gap-1 font-sans text-[11.5px] font-semibold text-[#3B5BDB]">
                                    <FileText size={12} aria-hidden="true" />
                                    Read Notes &amp; PDF
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>
            )}

            {/* Other Sem 1 MCQ Sets */}
            <section className="mb-8 rounded-[18px] border border-[#E2E8F0] bg-white p-5 sm:p-6">
                <h2 className="font-display text-[19px] font-black text-[#1A2B6B] mb-3">
                    Practice More Semester 1 Subject MCQs
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {otherSets.map((s) => (
                        <Link
                            key={s.code}
                            href={getSem1McqPath(s.codeSlug)}
                            className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 hover:border-[#4C6EF5] hover:bg-white transition-colors"
                        >
                            <div className="min-w-0">
                                <span className="font-mono text-[11.5px] font-bold text-[#4C6EF5] mr-2">{s.code}</span>
                                <span className="font-sans text-[13px] font-semibold text-[#1A2B6B]">
                                    {s.subjectShortName} MCQs
                                </span>
                            </div>
                            <ArrowRight size={14} className="shrink-0 text-[#4C6EF5]" aria-hidden="true" />
                        </Link>
                    ))}
                </div>
            </section>

            {/* FAQs */}
            <section className="rounded-[18px] border border-[#E2E8F0] bg-white p-5 sm:p-6">
                <h2 className="font-display text-[18px] sm:text-[20px] font-black text-[#1A2B6B] mb-3">
                    Frequently Asked Questions
                </h2>
                <div className="divide-y divide-[#E2E8F0]">
                    {faqs.map((f) => (
                        <div key={f.q} className="py-3.5 first:pt-0 last:pb-0">
                            <h3 className="font-display text-[14.5px] font-bold text-[#1A2B6B]">{f.q}</h3>
                            <p className="faq-answer mt-1 font-sans text-[13px] text-[#475569] leading-[1.7]">{f.a}</p>
                        </div>
                    ))}
                </div>
            </section>

            <p className="mt-5 font-sans text-[12px] text-[#64748B]">
                Academic reference: Questions mapped to the{" "}
                <cite>
                    <a
                        href="https://www.pci.nic.in/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline hover:text-[#1A2B6B]"
                    >
                        PCI NEP 2020 B.Pharm Syllabus
                    </a>
                </cite>{" "}
                and PharmaCode Semester 1 unit notes. Reviewed by PharmaCode Academic Desk · Updated 30 December 2026.
            </p>
        </div>
    );
}
