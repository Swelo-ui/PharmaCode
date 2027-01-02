import type { Metadata } from "next";
import Link from "next/link";
import { SEMESTERS } from "@/lib/syllabus";
import { Breadcrumb } from "@/components/Breadcrumb";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, itemListSchema } from "@/lib/schema";
import { absUrl, buildSocialMetadata, SITE } from "@/lib/site";
import { Download, FileText, Star, BookOpen, CheckCircle2, Send } from "lucide-react";
import { getStoredPdfsAsync, type AdminPdf } from "@/lib/admin-store";
import { PlayStoreBanner } from "@/components/PlayStoreBanner";
import { RecommendedBooks } from "@/components/RecommendedBooks";
import { getAllAffiliateBooks } from "@/lib/affiliate-books";
import { getSem1UnitPath } from "@/lib/sem1-notes";
import { getSem1McqPath } from "@/lib/sem1-mcqs";
import { getSem2UnitPath } from "@/lib/sem2-notes";
import { getSem2McqPath } from "@/lib/sem2-mcqs";

export const revalidate = 86400;

export const metadata: Metadata = {
    title: "B.Pharm Notes PDF: Free Sem 1 & 2 Downloads",
    description: "Read free B.Pharm Semester 1 and 2 notes for the 2026–27 PCI NEP 2020 syllabus. Download unit PDFs, practise MCQs or browse other semesters by subject.",
    keywords: ["B.Pharm notes", "B.Pharmacy PDF downloads", "B.Pharm notes preview", "PCI NEP 2020 syllabus"],
    alternates: { canonical: absUrl("/notes/") },
    ...buildSocialMetadata({
        title: "B.Pharm Notes PDF: Free Sem 1 & 2 Downloads | PharmaCode",
        description: "Read free B.Pharm Semester 1 and 2 notes for the 2026–27 PCI NEP 2020 syllabus. Download unit PDFs, practise MCQs or browse other semesters by subject.",
        path: "/notes/",
        imageAlt: "PharmaCode B.Pharm Notes and Syllabus",
    }),
};

export default async function NotesPage() {
    const breadcrumbs = [
        { name: "Home", href: "/" },
        { name: "Notes", href: "/notes/" },
    ];

    let adminPdfs: AdminPdf[] = [];
    try {
        adminPdfs = (await getStoredPdfsAsync()).filter((pdf) => !pdf.isPremium && pdf.url?.trim());
    } catch {
        adminPdfs = [];
    }

    // ItemList schema — theory subjects
    const allNotes = SEMESTERS.flatMap((sem) =>
        sem.subjects
            .filter((s) => s.type === "T" && s.units.length > 0)
            .map((s, i) => ({
                name: `${s.code} ${s.name} Syllabus — B.Pharm Sem ${sem.num}`,
                url: `/syllabus/semester-${sem.num}/${s.slug}/`,
                position: i + 1,
            }))
    ).map((item, i) => ({ ...item, position: i + 1 }));

    return (
        <div className="mx-auto w-full max-w-[960px] px-5 sm:px-8 py-8 sm:py-10">
            <JsonLd data={breadcrumbSchema(breadcrumbs)} />
            <JsonLd data={itemListSchema(allNotes)} />
            <Breadcrumb items={breadcrumbs} />

            <h1 className="fade-up mb-2 font-display text-[26px] sm:text-[32px] font-black text-primary leading-tight flex items-center gap-3">
                <Download size={28} strokeWidth={2.5} className="text-secondary shrink-0" />
                B.Pharm Notes &amp; Syllabus by Semester
            </h1>
            <p className="fade-up fade-up-1 mb-4 font-sans text-[13px] sm:text-[14px] text-[#6B7FA3]">
                Read free theory notes for the 2026–27 PCI syllabus (NEP 2020), or choose a semester to check your course codes and topics.
            </p>
            <div className="mb-7 grid grid-cols-2 sm:flex sm:flex-wrap gap-2">
                {SEMESTERS.map((sem) => (
                    <Link
                        key={sem.num}
                        href={`/syllabus/semester-${sem.num}/`}
                        className="flex min-h-[44px] items-center justify-center rounded-lg border border-[#DBEAFE] bg-[#F8FAFF] px-3 py-1.5 font-sans text-[12px] font-bold text-[#1A2B6B] hover:border-[#4C6EF5] hover:bg-[#EEF2FF] transition-colors whitespace-nowrap"
                    >
                        Sem {sem.num} Syllabus
                    </Link>
                ))}
            </div>

            <section className="mb-8" aria-labelledby="web-notes">
                <h2 id="web-notes" className="font-display text-xl font-black text-primary">Which B.Pharm notes can I download for free?</h2>
                <p className="answer-block mt-2 mb-4 text-sm leading-relaxed text-slate-700">
                    Semester 1 and Semester 2 theory notes are free to read and download without signing in or installing the app. Choose a subject to find its unit PDFs, exam questions and MCQs. For later semesters, check the syllabus pages for available previews.
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                    {[1, 2].map((semester) => (
                        <Link key={semester} href={`/notes/semester-${semester}/`}
                            className={`flex min-h-11 items-center justify-center gap-2 rounded-xl px-3 py-3 text-sm font-bold text-white ${semester === 1 ? "bg-primary hover:bg-[#0F1D5C]" : "bg-[#047857] hover:bg-[#065F46]"}`}>
                            <BookOpen size={16} aria-hidden="true" /> Semester {semester} notes &amp; PDFs
                        </Link>
                    ))}
                </div>
            </section>

            {/* Direct Admin Verified PDFs Section */}
            {adminPdfs && adminPdfs.length > 0 && (
                <div className="mb-10">
                    <div className="flex flex-col items-center text-center gap-2 mb-5">
                        <div className="flex items-center justify-center gap-2">
                            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-indigo-100 text-indigo-700">
                                <BookOpen size={14} />
                            </span>
                            <h2 className="font-display text-[19px] sm:text-[22px] font-black text-primary">
                                Website PDF Downloads
                            </h2>
                        </div>
                        <span className="text-[12px] font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-full px-3 py-0.5">
                            {adminPdfs.length} available
                        </span>
                    </div>

                    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                        {adminPdfs.map((pdf) => (
                            <div
                                key={pdf.id}
                                className="flex flex-col justify-between rounded-[14px] border border-indigo-100 bg-gradient-to-br from-white to-indigo-50/30 p-4 shadow-sm hover:border-indigo-300 transition-all"
                            >
                                <div>
                                    <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5 mb-2.5">
                                        <div className="flex items-center gap-1.5 shrink-0">
                                            <span className="whitespace-nowrap rounded-md bg-indigo-600 px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                                                {pdf.subjectCode}
                                            </span>
                                            <span className="whitespace-nowrap rounded-md bg-indigo-100 px-2 py-0.5 text-[11px] font-semibold text-indigo-800">
                                                Sem {pdf.semester}
                                            </span>
                                        </div>
                                        <span className="text-[11px] font-semibold text-slate-500 leading-tight">
                                            {pdf.unit}
                                        </span>
                                    </div>
                                    <h3 className="text-[14px] font-bold text-slate-900 leading-snug mb-1">
                                        {pdf.title}
                                    </h3>
                                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-500 mt-2">
                                        <span className="flex items-center gap-1 whitespace-nowrap">
                                            <FileText size={12} className="text-slate-400" />
                                            {pdf.fileSize} · {pdf.pages} Pages
                                        </span>
                                        <span className="flex items-center gap-1 text-emerald-600 font-medium whitespace-nowrap">
                                            <Download size={12} />
                                            {pdf.downloadsCount} {pdf.downloadsCount === 1 ? "download" : "downloads"}
                                        </span>
                                    </div>
                                </div>

                                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                                    <span className="text-[10px] text-slate-400 flex items-center gap-1">
                                        <CheckCircle2 size={12} className="text-emerald-500" />
                                        {pdf.category}
                                    </span>
                                    <a
                                        href={`/api/pdfs/download/?id=${pdf.id}`}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-1.5 text-[12px] font-bold text-white shadow-sm hover:bg-indigo-700 active:scale-95 transition-all"
                                    >
                                        <Download size={13} />
                                        Download PDF
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <h2 className="font-display text-[19px] sm:text-[22px] font-black text-primary mb-5 flex items-center justify-center gap-2 text-center">
                <FileText size={18} className="text-secondary shrink-0" />
                Theory Subjects by Semester
            </h2>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-3">
                {SEMESTERS.flatMap((sem, si) =>
                    sem.subjects
                        .filter((s) => s.type === "T" && s.units.length > 0)
                        .map((s, ci) => (
                            <article
                                key={sem.num + s.code}
                                className={`fade-up fade-up-${Math.min(si * 2 + ci + 1, 8)} lift flex flex-col justify-between gap-3.5 rounded-[14px] border border-[#E8EDFF] bg-white p-[18px]`}
                            >
                                <div className="space-y-3">
                                    <div className="flex justify-between items-center gap-1">
                                        <span
                                            className="rounded-md px-2.5 py-[3px] text-[10px] sm:text-[11px] font-bold"
                                            style={{ background: sem.badge, color: sem.color }}
                                        >
                                            Sem {sem.num}
                                        </span>
                                        {s.highlight && (
                                            <span className="inline-flex items-center gap-1 rounded-md bg-[#FEF9C3] px-2 py-[3px] text-[9px] sm:text-[10px] font-bold text-[#854D0E] whitespace-nowrap">
                                                <Star size={9} strokeWidth={2.5} className="fill-[#854D0E]" />
                                                KEY SUBJECT
                                            </span>
                                        )}
                                    </div>
                                    <div>
                                        <div
                                            className="mb-1 font-mono text-[10px] sm:text-[11px]"
                                            style={{ color: sem.color }}
                                        >
                                            {s.code}
                                        </div>
                                        <Link
                                            href={`/syllabus/semester-${sem.num}/${s.slug}/`}
                                            className="block text-[13px] sm:text-[14px] font-semibold leading-snug text-primary hover:underline hover:text-secondary line-clamp-2"
                                            style={{ minHeight: "2.8rem" }}
                                        >
                                            {s.name}
                                        </Link>
                                    </div>
                                </div>
                                <div className="space-y-2.5">
                                    <div className="flex flex-wrap items-center justify-between gap-1 text-[10px] sm:text-[11px] text-[#9CA3AF]">
                                        <span>{s.units.length} {s.units.length === 1 ? "unit" : "units"}</span>
                                        <span className="whitespace-nowrap">Theory</span>
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        {sem.num === 1 && /^BP10[1-6]T$/i.test(s.code) ? (
                                            <div className="flex gap-2">
                                                <Link
                                                    href={getSem1UnitPath(s.code, "unit-1")}
                                                    className="flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-[10px] py-2 px-3 text-[12px] font-bold text-white transition-all duration-150 hover:opacity-90 hover:shadow-sm active:scale-[0.98]"
                                                    style={{ background: sem.color }}
                                                >
                                                    Read Notes
                                                </Link>
                                                <Link
                                                    href={getSem1McqPath(s.code)}
                                                    className="flex min-h-[44px] items-center justify-center rounded-[10px] border px-3 py-2 text-[12px] font-bold bg-[#F8FAFF] transition-colors hover:bg-[#EEF2FF] whitespace-nowrap"
                                                    style={{ borderColor: sem.color + "55", color: sem.color }}
                                                >
                                                    15 MCQs
                                                </Link>
                                            </div>
                                        ) : sem.num === 2 && /^BP20[1-6]T$/i.test(s.code) ? (
                                            <div className="flex gap-2">
                                                <Link
                                                    href={getSem2UnitPath(s.code, "unit-1")}
                                                    className="flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-[10px] py-2 px-3 text-[12px] font-bold text-white transition-all duration-150 hover:opacity-90 hover:shadow-sm active:scale-[0.98]"
                                                    style={{ background: "#047857" }}
                                                >
                                                    Read Notes
                                                </Link>
                                                <Link
                                                    href={getSem2McqPath(s.code)}
                                                    className="flex min-h-[44px] items-center justify-center rounded-[10px] border px-3 py-2 text-[12px] font-bold bg-[#ECFDF5] transition-colors hover:bg-[#D1FAE5] whitespace-nowrap"
                                                    style={{ borderColor: sem.color + "55", color: "#065F46" }}
                                                >
                                                    15 MCQs
                                                </Link>
                                            </div>
                                        ) : (
                                            <Link
                                                href={`/syllabus/semester-${sem.num}/${s.slug}/`}
                                                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[10px] py-2.5 px-3 text-[12px] font-bold text-white transition-all duration-150 hover:opacity-90 hover:shadow-sm active:scale-[0.98]"
                                                style={{ background: sem.color }}
                                            >
                                                View Subject Syllabus
                                            </Link>
                                        )}
                                    </div>
                                </div>
                            </article>
                        )),
                )}
            </div>

            {/* Telegram Channel CTA */}
            <div className="mb-9 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-[16px] border border-[#BAE6FD] bg-[#F0F9FF] px-5 py-4">
                <div className="flex items-start sm:items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[#0369A1] text-white shadow-sm">
                        <Send size={18} strokeWidth={2.3} />
                    </span>
                    <div>
                        <p className="font-display text-[15px] font-extrabold text-[#0F1D5C]">
                            B.Pharm Updates on Telegram
                        </p>
                        <p className="font-sans text-[12.5px] text-[#475569]">
                            Follow the channel for syllabus updates and study resources.
                        </p>
                    </div>
                </div>
                <a
                    href={SITE.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-press shrink-0 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[12px] bg-[#0369A1] px-5 py-2.5 font-sans text-[13px] font-bold text-white shadow-sm transition-all hover:bg-[#075985] active:scale-95"
                >
                    <Send size={14} strokeWidth={2.5} />
                    Join Telegram Channel
                </a>
            </div>

            {/* Recommended Textbooks */}
            <RecommendedBooks
                books={getAllAffiliateBooks()}
                title="Best B.Pharm & GPAT Reference Textbooks"
                subtitle="Curated standard textbooks for Semester 1–8 exams, practicals, and GPAT preparation."
            />

            {/* Bottom App-Exclusive Banner */}
            <div className="mt-10 rounded-[16px] border border-[#DDE8FF] bg-[#F8FAFF] p-5 text-center">
                <p className="font-display text-[16px] sm:text-[18px] font-extrabold text-[#1A2B6B] mb-1.5">
                    Want to study offline?
                </p>
                <p className="font-sans text-[13px] text-[#475569] mb-4 max-w-[600px] mx-auto">
                    Check the PharmaCode app for notes you can save offline. Availability and pricing vary by resource.
                </p>
                <PlayStoreBanner campaign="notes_banner" variant="sem1" showPoster={false} />
            </div>
        </div>
    );
}
