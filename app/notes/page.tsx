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

export const revalidate = 86400;

export const metadata: Metadata = {
    title: "B.Pharm Notes PDF Free — All 8 Semesters",
    description:
        "Free B.Pharm & B.Pharmacy unit-wise notes PDF for 1st to 8th sem (PCI syllabus). Pharmacology, Med Chem, HAP, Analysis & Python study material.",
    keywords: [
        "B.Pharm notes PDF free download",
        "B Pharmacy notes PDF",
        "B.Pharm notes free download all semester",
        "B.Pharm unit wise notes PDF download",
        "B.Pharm subject wise notes",
        "HAP Pharmaceutics Pharmacology notes PDF",
        "B.Pharm study material PDF",
        "PCI syllabus B.Pharm notes",
        "B.Pharm 1st sem notes PDF",
        "B.Pharm 2nd sem notes PDF",
        "B.Pharm 3rd sem notes PDF",
        "B.Pharm 4th sem notes PDF",
        "B.Pharm 5th sem notes PDF",
        "B.Pharm 6th sem notes PDF",
        "B.Pharm 7th sem notes PDF",
        "B.Pharm 8th sem notes PDF",
        "pharmacology notes B.Pharm PDF",
        "medicinal chemistry notes B.Pharm",
        "pharmaceutical chemistry notes PDF",
        "B.Pharm Python programming notes",
        "biochemistry B.Pharm notes",
        "free pharmacy study material India",
        "PCI NEP 2020 notes PDF",
    ],
    alternates: { canonical: absUrl("/notes/") },
    ...buildSocialMetadata({
        title: "B.Pharm Notes PDF Free — All 8 Semesters | PharmaCode",
        description: "Download free B.Pharm & B.Pharmacy unit-wise PDF notes for all 8 semesters (1st to 8th sem PCI syllabus) with subject-wise study material & AI tutor.",
        path: "/notes/",
        imageAlt: "PharmaCode Free B.Pharm Notes PDF",
    }),
};

export default async function NotesPage() {
    const breadcrumbs = [
        { name: "Home", href: "/" },
        { name: "Notes", href: "/notes/" },
    ];

    let adminPdfs: AdminPdf[] = [];
    try {
        adminPdfs = await getStoredPdfsAsync();
    } catch {
        adminPdfs = [];
    }

    // ItemList schema — theory subjects
    const allNotes = SEMESTERS.flatMap((sem) =>
        sem.subjects
            .filter((s) => s.type === "T" && s.units.length > 0)
            .map((s, i) => ({
                name: `${s.code} ${s.name} Notes PDF — B.Pharm Sem ${sem.num}`,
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
                B.Pharm &amp; BPharm Notes PDF — Free Download
            </h1>
            <p className="fade-up fade-up-1 mb-4 font-sans text-[13px] sm:text-[14px] text-[#6B7FA3]">
                Latest PCI NEP 2020 Syllabus · 1st to 8th Semester B.Pharmacy Unit-Wise PDF Notes &amp; Study Material
            </p>
            <div className="mb-7 flex flex-wrap gap-2">
                {SEMESTERS.map((sem) => (
                    <Link
                        key={sem.num}
                        href={`/syllabus/semester-${sem.num}/`}
                        className="rounded-lg border border-[#DBEAFE] bg-[#F8FAFF] px-3 py-1.5 font-sans text-[12px] font-bold text-[#1A2B6B] hover:border-[#4C6EF5] hover:bg-[#EEF2FF] transition-colors"
                    >
                        BPharm Sem {sem.num} Notes
                    </Link>
                ))}
            </div>

            {/* Primary Sem 1 Play Store Banner */}
            <div className="mb-6">
                <PlayStoreBanner variant="sem1" />
            </div>

            {/* App-Exclusive Protected PDF Notice */}
            <div className="mb-6 rounded-[14px] border border-[#DBEAFE] bg-[#F8FAFF] px-4 py-3 text-center font-sans text-[13px] text-[#334155]">
                <strong className="text-[#1A2B6B]">Full 5-Unit Handwritten PDF, Offline Reader &amp; Complete Practical Files</strong> — free on the PharmaCode App. Browse subject syllabi, previews, and exam guides right here first.
            </div>

            {/* Telegram Channel CTA */}
            <div className="mb-9 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-[16px] border border-[#BAE6FD] bg-[#F0F9FF] px-5 py-4">
                <div className="flex items-start sm:items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[#0369A1] text-white shadow-sm">
                        <Send size={18} strokeWidth={2.3} />
                    </span>
                    <div>
                        <p className="font-display text-[15px] font-extrabold text-[#0F1D5C]">
                            Get B.Pharm Notes &amp; Subject-Wise PDFs on Telegram
                        </p>
                        <p className="font-sans text-[12.5px] text-[#475569]">
                            Daily Sem 1–8 study material, PCI syllabus updates, important questions &amp; PYQs.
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

            {/* Direct Admin Verified PDFs Section */}
            {adminPdfs && adminPdfs.length > 0 && (
                <div className="mb-10">
                    <div className="flex flex-col items-center text-center gap-2 mb-5">
                        <div className="flex items-center justify-center gap-2">
                            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-indigo-100 text-indigo-700">
                                <BookOpen size={14} />
                            </span>
                            <h2 className="font-display text-[19px] sm:text-[22px] font-black text-primary">
                                Verified Direct Study PDF Downloads
                            </h2>
                        </div>
                        <span className="text-[12px] font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-full px-3 py-0.5">
                            {adminPdfs.length} Verified Kits Live
                        </span>
                    </div>

                    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                        {adminPdfs.map((pdf) => (
                            <div
                                key={pdf.id}
                                className="flex flex-col justify-between rounded-[14px] border border-indigo-100 bg-gradient-to-br from-white to-indigo-50/30 p-4 shadow-sm hover:border-indigo-300 transition-all"
                            >
                                <div>
                                    <div className="flex items-center justify-between gap-2 mb-2">
                                        <div className="flex items-center gap-1.5">
                                            <span className="rounded-md bg-indigo-600 px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                                                {pdf.subjectCode}
                                            </span>
                                            <span className="rounded-md bg-indigo-100 px-2 py-0.5 text-[11px] font-semibold text-indigo-800">
                                                Sem {pdf.semester}
                                            </span>
                                        </div>
                                        <span className="text-[11px] font-semibold text-slate-500">
                                            {pdf.unit}
                                        </span>
                                    </div>
                                    <h3 className="text-[14px] font-bold text-slate-900 leading-snug mb-1">
                                        {pdf.title}
                                    </h3>
                                    <div className="flex items-center gap-3 text-[11px] text-slate-500 mt-2">
                                        <span className="flex items-center gap-1">
                                            <FileText size={12} className="text-slate-400" />
                                            {pdf.fileSize} · {pdf.pages} Pages
                                        </span>
                                        <span className="flex items-center gap-1 text-emerald-600 font-medium">
                                            <Download size={12} />
                                            {pdf.downloadsCount} downloads
                                        </span>
                                    </div>
                                </div>

                                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                                    <span className="text-[10px] text-slate-400 flex items-center gap-1">
                                        <CheckCircle2 size={12} className="text-emerald-500" />
                                        PCI Compliant
                                    </span>
                                    <a
                                        href={`/api/pdfs/download/?id=${pdf.id}`}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-1.5 text-[12px] font-bold text-white shadow-sm hover:bg-indigo-700 active:scale-95 transition-all"
                                    >
                                        <Download size={13} />
                                        Download PDF Now
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <h2 className="font-display text-[19px] sm:text-[22px] font-black text-primary mb-5 flex items-center justify-center gap-2 text-center">
                <FileText size={18} className="text-secondary shrink-0" />
                All Semester Theory Subjects Notes &amp; Syllabus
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
                                        <span>5-Unit Syllabus · Notes Guide</span>
                                        <span className="whitespace-nowrap">100% Free</span>
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <Link
                                            href={`/syllabus/semester-${sem.num}/${s.slug}/`}
                                            className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[10px] py-2.5 px-3 text-[12px] font-bold text-white transition-all duration-150 hover:opacity-90 hover:shadow-sm active:scale-[0.98]"
                                            style={{ background: sem.color }}
                                        >
                                            {sem.num === 1 && s.code === "BP101T"
                                                ? "Read Unit I Notes & Syllabus"
                                                : "View Syllabus & Study Guide"}
                                        </Link>
                                    </div>
                                </div>
                            </article>
                        )),
                )}
            </div>

            {/* Bottom App-Exclusive Banner */}
            <div className="mt-10 rounded-[16px] border border-[#DDE8FF] bg-[#F8FAFF] p-5 text-center">
                <p className="font-display text-[16px] sm:text-[18px] font-extrabold text-[#1A2B6B] mb-1.5">
                    Need the full 5-unit handwritten PDFs offline?
                </p>
                <p className="font-sans text-[13px] text-[#475569] mb-4 max-w-[600px] mx-auto">
                    Full 5-Unit Handwritten PDF, Offline Reader &amp; Complete Practical Files are available free inside the PharmaCode App on Google Play.
                </p>
                <PlayStoreBanner variant="sem1" showPoster={false} />
            </div>
        </div>
    );
}
