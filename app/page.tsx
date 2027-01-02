import React from "react";
import motion from "@/components/StudyMotion.module.css";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { SEMESTERS, TOTAL_CREDITS, TOTAL_SUBJECTS } from "@/lib/syllabus";
import { SemCard } from "@/components/SemCard";
import { absUrl, buildSocialMetadata, playStoreUrl } from "@/lib/site";
import {
    Monitor, BookOpen, Download, Search, Building2, Target,
    BookMarked, FileDown, Smartphone,
} from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { faqSchema, webPageSpeakableSchema } from "@/lib/schema";
import { HomepageFaqs } from "@/components/HomepageFaqs";
import { HeroMolecularField } from "@/components/HeroMolecularField";
import { PlayStoreBanner } from "@/components/PlayStoreBanner";
import { StudentReviewsMarquee } from "@/components/StudentReviewsMarquee";
import { ContinueLearning } from "@/components/ReadingHistory";
import { NotesPreviewMarquee } from "@/components/NotesPreviewMarquee";

export const revalidate = 3600;

export const metadata: Metadata = {
    title: {
        absolute: "B.Pharm Notes, PDF Previews & PCI Syllabus | PharmaCode",
    },
    description:
        "Explore the PCI B.Pharm syllabus for all 8 semesters, preview selected notes and find PDF downloads, app resources and GPAT practice questions.",
    alternates: { canonical: absUrl("/") },
    keywords: [
        "B.Pharm notes free download",
        "B.Pharm notes PDF",
        "B Pharmacy notes PDF",
        "B.Pharm syllabus PCI",
        "pharmacy syllabus by semester",
        "B.Pharm 1st semester notes PDF",
        "B.Pharm study material download",
        "PCI B Pharm notes free download",
        "B.Pharm new syllabus 2026",
        "B.Pharm NEP 2020 notes",
        "PCI NEP 2020 B.Pharm notes",
        "B.Pharm exit exam notes",
        "GPAT preparation notes free",
    ],
    ...buildSocialMetadata({
        title: "PharmaCode — B.Pharm Notes, PDF Previews & PCI Syllabus",
        description: "Explore the PCI B.Pharm syllabus, selected notes previews, website PDF downloads and additional study resources in the PharmaCode app.",
        path: "/",
        imageAlt: "PharmaCode — B.Pharm Notes, PDF Previews & PCI Syllabus",
    }),
    other: {
        "article:published_time": "2026-05-01T00:00:00+05:30",
        "article:modified_time": "2026-12-08T00:00:00+05:30",
    },
};


const FEATURES: [React.ElementType, string, string][] = [
    [Monitor, "Python & AI Built-In", "Dedicated pages for BP101T, BP301T, BP604T, BP703T, BP801T — the new-age subjects"],
    [BookOpen, "Unit-wise Breakdown", "Check unit titles and topics before planning your revision."],
    [Download, "Notes & PDFs", "Preview selected notes online and look for PDF download links where available."],
    [Search, "Subject Directory", "Browse by semester to find a subject and its course code."],
    [Building2, "Internship Guides", "Dedicated pages for Semester 4 & 6 mandatory internships with report templates"],
    [Target, "GPAT Ready", "High-weightage topics marked — aligned with GPAT 2027 preparation strategy"],
];

const STATS = [
    [String(SEMESTERS.length), "Semesters"],
    [String(TOTAL_CREDITS), "Total Credits"],
    [String(TOTAL_SUBJECTS), "Subjects"],
    [String(SEMESTERS.flatMap((sem) => sem.subjects).filter((subject) => subject.type === "T").length), "Theory Subjects"],
];

const TICKER_ITEMS = [
    { tag: "NEP 2020", text: "B.Pharm syllabus now integrates Python, ML and AI from Semester 1 onwards", color: "#93C5FD" },
    { tag: "Study Tip", text: "Use unit headings as a checklist when revising for GPAT", color: "#6EE7B7" },
    { tag: "New Subject", text: "BP604T AI Applications in Pharmaceutical Sciences — Semester 6 key subject with QSAR and drug discovery", color: "#FCA5A5" },
    { tag: "Notes", text: "Preview selected notes online or check the PharmaCode app for offline reading", color: "#FDE68A" },
    { tag: "Syllabus Change", text: "PCI NEP 2020 replaces old B.Pharm curriculum — new subjects include Biostatistics, ML, AI Ethics and Startups", color: "#C4B5FD" },
    { tag: "Study Tip", text: "Pharmacovigilance BP705T carries high weightage in exit exams and pharma job interviews", color: "#6EE7B7" },
    { tag: "New Subject", text: "BP101T Python Programming — mandatory for all B.Pharm students, covers Pandas, Matplotlib and NumPy", color: "#FCA5A5" },
    { tag: "NEP 2020", text: "Internship is mandatory in Semester 4 and Semester 6 — plan early for industry and hospital slots", color: "#93C5FD" },
    { tag: "Study Tip", text: "QbD, ICH Q8 and validation in BP505T are the most asked topics in pharma company interviews", color: "#6EE7B7" },
    { tag: "Syllabus Change", text: "Research Project spans Semester 7 and 8 — topic selection and literature review should begin in Semester 6", color: "#C4B5FD" },
    { tag: "New Subject", text: "BP503T Innovation and Startup Ecosystem — covers patents, BMC, MVP and Indian pharma startup landscape", color: "#FCA5A5" },
    { tag: "Study Tip", text: "Biopharmaceutics BP602T — BCS classification and IVIVC are high-yield topics for GPAT and competitive exams", color: "#6EE7B7" },
    { tag: "Syllabus", text: "Browse PCI NEP 2020 subjects by semester and course code", color: "#FDE68A" },
    { tag: "NEP 2020", text: "BP801T AI Ethics and Translational AI — Semester 8 capstone subject covering FDA SaMD guidelines", color: "#93C5FD" },
    { tag: "Study Tip", text: "Medicinal Chemistry BP402T SAR questions — always link structure to pharmacological activity for full marks", color: "#6EE7B7" },
    { tag: "Syllabus Change", text: "Environmental Sciences and Ethics are now credit-bearing theory subjects under NEP 2020 — do not ignore them", color: "#C4B5FD" },
];

const HOMEPAGE_FAQS = [
    {
        q: "What is B.Pharm PCI NEP 2020 syllabus?",
        a: "The B.Pharm NEP 2020 (National Education Policy) is the new curriculum implemented by the Pharmacy Council of India (PCI). It introduces credit-based learning, mandatory industry/hospital internships in Semesters 4 and 6, and modern technical subjects like Python programming, Machine Learning, and AI in pharmaceutical sciences.",
    },
    {
        q: "Are the notes on PharmaCode free to download?",
        a: "Some PDFs are free to download on the website. Look for a PDF download link. A preview shows only part of the notes. Some resources are available only in the PharmaCode app, and paid guides require a purchase.",
    },
    {
        q: "Does PharmaCode cover Python Programming for pharmacy?",
        a: "Yes! BP101T (Basics of Python Programming for Pharmaceutical Sciences) is covered unit-wise with specific notes, code explanations, and library guides (NumPy, Pandas, Matplotlib) tailored for pharmacy students.",
    },
    {
        q: "How does the PCI NEP 2020 syllabus structure internships?",
        a: "Under the new NEP 2020 guidelines, B.Pharm students must complete mandatory internships at the end of Semester 4 (hospital/clinical pharmacy) and Semester 6 (industrial/regulatory pharmacy). PharmaCode provides guides and report templates for these internships.",
    },
    {
        q: "Is the study material on PharmaCode helpful for GPAT preparation?",
        a: "Absolutely! The unit-wise syllabus content is highly aligned with GPAT 2027 and other national competitive exams. Key topics and high-weightage areas are highlighted across subject pages.",
    },
    {
        q: "Can I download notes for all 8 semesters?",
        a: "No. You can browse the syllabus for all 8 semesters, but PDF downloads are available only for selected resources. Check the subject page for previews and links.",
    },
];


export default function HomePage() {
    return (
        <>
            {/* ── HERO ─────────────────────────────────────────── */}
            <section
                className="relative overflow-hidden text-center"
                style={{
                    background: "linear-gradient(160deg, #0F1D5C 0%, #1A2B6B 40%, #2E4BAD 70%, #4C6EF5 100%)",
                    padding: "clamp(26px, 4vw, 42px) clamp(20px, 5vw, 40px) clamp(32px, 5vw, 48px)",
                }}
            >
                {/* Ambient glow blobs + subtle dot-grid + interactive molecular field */}
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        backgroundImage:
                            "radial-gradient(circle at 20% 50%, rgba(76,110,245,0.2) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(147,197,253,0.16) 0%, transparent 50%), radial-gradient(circle at 50% 100%, rgba(110,231,183,0.1) 0%, transparent 45%), radial-gradient(rgba(255,255,255,0.1) 1px, transparent 1px)",
                        backgroundSize: "100% 100%, 100% 100%, 100% 100%, 28px 28px",
                    }}
                    aria-hidden
                />
                <HeroMolecularField />
                {/* Soft center vignette to keep hero headline contrast razor-sharp */}
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        background:
                            "radial-gradient(ellipse 68% 62% at 50% 48%, rgba(15,29,92,0.34) 0%, rgba(15,29,92,0) 78%)",
                    }}
                    aria-hidden
                />

                <div className="relative mx-auto max-w-[680px]">
                    {/* Live badge */}
                    <div className="mb-4 sm:mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 sm:px-4 py-[5px]">
                        <span className="pulse-dot inline-block h-[7px] w-[7px] shrink-0 rounded-full bg-[#4ADE80]" />
                        <span className="font-sans text-[10.5px] sm:text-[12px] font-medium text-[#C7D2FE] leading-snug">
                            Latest PCI B.Pharm Syllabus · NEP 2020 (2026 Batch)
                        </span>
                    </div>

                    {/* Logo */}
                    <div className={`${motion.mascot} mb-4 flex justify-center`}>
                        <div className="relative">
                            <div className="relative rounded-[24px] bg-white p-2 sm:p-2.5 shadow-2xl ring-4 ring-white/25">
                                <Image
                                    src="/logo.png"
                                    alt="PharmaCode — B.Pharm Notes & PCI Syllabus"
                                    width={92}
                                    height={92}
                                    sizes="(max-width: 640px) 78px, 96px"
                                    className="rounded-[16px] object-contain w-[78px] h-[78px] sm:w-[96px] sm:h-[96px]"
                                    priority
                                />
                            </div>
                        </div>
                    </div>

                    {/* H1 */}
                    <h1 className="mb-3 font-display text-[26px] xs:text-[28px] sm:text-[40px] md:text-[48px] font-black leading-[1.12] text-white">
                        B.Pharm Notes{" "}
                        <br />
                        <span className="text-[#93C5FD]">&amp; PCI Syllabus</span>
                    </h1>

                    <p className="mb-2 font-sans text-[13.5px] sm:text-[16px] text-[#C7D2FE] leading-relaxed px-1 sm:px-0">
                        Browse the PCI NEP 2020 syllabus for all 8 semesters. Preview selected notes and find PDFs you can download on the website.
                    </p>

                    {/* Code · Cure · Care */}
                    <div className="mb-5 sm:mb-7 mt-2 flex flex-wrap justify-center gap-2 sm:gap-3">
                        {(["Code", "Cure", "Care"] as const).map((w, i) => (
                            <span
                                key={w}
                                className="font-display text-[13px] sm:text-[15px] font-extrabold"
                                style={{ color: ["#93C5FD", "#6EE7B7", "#FCA5A5"][i] }}
                            >
                                • {w}
                            </span>
                        ))}
                    </div>

                    {/* CTA Buttons */}
                    <div className={`${motion.actions} flex flex-col xs:flex-row flex-wrap justify-center gap-2.5 sm:gap-3 mb-7 sm:mb-9 px-2 xs:px-0`}>
                        <Link
                            href="/syllabus/"
                            className="flex min-h-[46px] items-center justify-center gap-2 px-6 sm:px-7 py-3 rounded-[14px] bg-white text-primary text-[14px] sm:text-[15px] font-bold font-sans shadow-lg transition-all duration-200 hover:bg-[#EEF2FF] active:scale-95"
                        >
                            <BookMarked size={17} strokeWidth={2.5} />
                            Explore Syllabus
                        </Link>
                        <Link
                            href="/notes/"
                            className="flex min-h-[46px] items-center justify-center gap-2 px-6 sm:px-6 py-3 rounded-[14px] bg-white/10 text-white text-[14px] sm:text-[15px] font-semibold font-sans border border-white/30 transition-all duration-200 hover:bg-white/20 active:scale-95"
                        >
                            <FileDown size={17} strokeWidth={2} />
                            Browse Notes
                        </Link>
                        <a
                            href={playStoreUrl("home")}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex min-h-[46px] items-center justify-center gap-2 px-6 sm:px-6 py-3 rounded-[14px] bg-[#047857] text-white text-[14px] sm:text-[15px] font-bold font-sans shadow-lg transition-all duration-200 hover:bg-[#065F46] active:scale-95"
                        >
                            <Smartphone size={17} strokeWidth={2.3} />
                            Get the Android App
                        </a>
                    </div>

                    {/* Stats */}
                    <div className="mt-4 flex justify-center flex-wrap gap-5 sm:gap-9">
                        {STATS.map(([n, l]) => (
                            <div key={l} className="text-center">
                                <div className="font-display text-[24px] sm:text-[30px] font-black text-white">
                                    {n}
                                </div>
                                <div className="font-sans text-[11px] sm:text-[12px] text-[#93C5FD]">{l}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── PLAY STORE SEM 1 FREE NOTES BANNER ──────────── */}
            <div className="mx-auto w-full max-w-[1080px] px-5 sm:px-8 pt-10 sm:pt-12 space-y-6">
                <PlayStoreBanner campaign="home_banner" variant="sem1" />

                {/* ── GPAT TCS iON CBT & 200 PYQs SHOWCASE ─────────── */}
                <div className="rounded-[24px] bg-gradient-to-br from-[#1A2B6B] via-[#22388A] to-[#4C6EF5] p-6 sm:p-8 text-white shadow-xl border border-[#4C6EF5]/40">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                        <div className="space-y-3 max-w-[640px]">
                            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 border border-white/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#C7D2FE]">
                                <Target size={13} className="text-[#6EE7B7]" />
                                Real TCS iON CBT Interface · 200 Solved PYQs
                            </div>
                            <h2 className="font-display text-[22px] sm:text-[28px] font-black leading-tight text-white">
                                GPAT 2027 Mock Test &amp; 200 Solved PYQs
                            </h2>
                            <p className="font-sans text-[13.5px] sm:text-[15px] text-[#E0E7FF] leading-relaxed">
                                Take a full 3-hour NBEMS mock test (125 MCQs, +4/-1 marking) or practise 200 GPAT previous year questions in a TCS iON style test screen.
                            </p>
                            <div className="flex flex-wrap gap-2 pt-1 text-[11.5px] font-bold">
                                <span className="px-2.5 py-1 rounded-lg bg-[#10B981]/20 border border-[#10B981]/40 text-[#A7F3D0]">
                                    5-State Palette
                                </span>
                                <span className="px-2.5 py-1 rounded-lg bg-white/10 border border-white/20 text-white">
                                    180-Min Countdown
                                </span>
                                <span className="px-2.5 py-1 rounded-lg bg-white/10 border border-white/20 text-white">
                                    Subject-Wise Practice
                                </span>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
                            <Link
                                href="/gpat-mock/"
                                className="btn-press flex min-h-[48px] items-center justify-center gap-2 px-6 py-3 rounded-[14px] bg-white text-primary text-[14px] sm:text-[15px] font-extrabold shadow-lg hover:bg-[#EEF2FF] transition-colors"
                            >
                                <Target size={17} strokeWidth={2.5} className="text-secondary" />
                                Start GPAT CBT Mock →
                            </Link>
                            <Link
                                href="/blog/gpat-2027-syllabus-subject-wise-weightage-books/"
                                className="flex min-h-[44px] items-center justify-center px-5 py-2.5 rounded-[14px] bg-white/10 border border-white/25 text-white text-[13px] font-bold hover:bg-white/20 transition-colors"
                            >
                                GPAT 2027 Weightage &amp; Books
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* ── SEM 1 NOTES SLIDING PREVIEW BELT ─────────────── */}
            <NotesPreviewMarquee />
            <ContinueLearning />

            {/* ── SEMESTER GRID ────────────────────────────────── */}
            <section className="mx-auto w-full max-w-[1080px] px-5 sm:px-8 py-10 sm:py-12">
                <div className="mb-8 sm:mb-10 text-center fade-up">
                    <h2 className="mb-2 font-display text-[26px] sm:text-[34px] font-black text-primary">
                        All 8 Semesters
                    </h2>
                    <p className="font-sans text-[14px] sm:text-[15px] text-[#50658A]">
                        Choose a semester to see its subjects, units and available study resources.
                    </p>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 items-stretch mb-12">
                    {SEMESTERS.map((s, i) => (
                        <div key={s.num} className={`fade-up fade-up-${Math.min(i + 1, 8)} flex`}>
                            <SemCard sem={s} />
                        </div>
                    ))}
                </div>

                {/* ── FEATURED KEY SUBJECTS (Unboxed on Mobile for Full Width) ── */}
                <div className="sm:rounded-[20px] sm:bg-white sm:border sm:border-[#E8EDFF] sm:p-8 sm:shadow-sm">
                    <div className="text-center flex flex-col items-center gap-2 mb-6 sm:mb-8">
                        <h3 className="font-display text-[24px] sm:text-[30px] font-black text-primary leading-tight">
                            Featured B.Pharm Subjects
                        </h3>
                        <p className="font-sans text-[14px] sm:text-[15px] text-[#50658A] max-w-[560px] mx-auto text-center">
                            Explore unit-wise PCI NEP 2020 syllabus pages for key theory subjects
                        </p>
                        <Link
                            href="/syllabus/"
                            className="mt-1 text-[13px] font-bold text-[#3B5BDB] hover:underline shrink-0"
                        >
                            View All Subjects →
                        </Link>
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3">
                        {[
                            { sem: 1, code: "BP101T", name: "Basics of Python Programming", slug: "bp101t-basics-of-python-programming-for-pharmaceutical-sciences" },
                            { sem: 1, code: "BP104T", name: "Human Anatomy & Physiology I", slug: "bp104t-human-anatomy-physiology-and-pathophysiology-i" },
                            { sem: 1, code: "BP107P", name: "General Pharmacy (Practical)", slug: "bp107p-general-pharmacy-practical" },
                            { sem: 2, code: "BP202T", name: "Biochemistry", slug: "bp202t-biochemistry" },
                            { sem: 3, code: "BP301T", name: "Machine Learning in Pharma", slug: "bp301t-introduction-to-machine-learning-in-pharmaceutical-sciences" },
                            { sem: 3, code: "BP306T", name: "Pharmaceutical Dosage Forms I", slug: "bp306t-pharmaceutical-dosage-forms-i" },
                            { sem: 3, code: "BP307T", name: "Pharmaceutical Engineering", slug: "bp307t-pharmaceutical-engineering" },
                            { sem: 4, code: "BP402T", name: "Medicinal Chemistry", slug: "bp402t-medicinal-chemistry" },
                            { sem: 4, code: "BP403T", name: "Pharmaceutical Biotechnology", slug: "bp403t-pharmaceutical-biotechnology" },
                            { sem: 4, code: "BP411I", name: "Internship I (Mandatory)", slug: "bp411i-internship-i-mandatory" },
                            { sem: 5, code: "BP505T", name: "Pharmaceutical QA", slug: "bp505t-pharmaceutical-quality-assurance" },
                            { sem: 6, code: "BP602T", name: "Biopharmaceutics & PK", slug: "bp602t-biopharmaceutics-and-pharmacokinetics" },
                            { sem: 6, code: "BP603T", name: "Intellectual Property Rights", slug: "bp603t-intellectual-property-rights" },
                            { sem: 6, code: "BP604T", name: "AI Applications in Pharma", slug: "bp604t-ai-applications-in-pharmaceutical-sciences" },
                            { sem: 6, code: "BP605T", name: "Pharmaceutical Analysis", slug: "bp605t-pharmaceutical-analysis" },
                            { sem: 6, code: "BP612I", name: "Internship II (Mandatory)", slug: "bp612i-internship-ii-mandatory" },
                            { sem: 7, code: "BP701T", name: "Biostatistics & Research Methodology", slug: "bp701t-biostatistics-research-methodology" },
                            { sem: 7, code: "BP703T", name: "AI in Clinical Applications", slug: "bp703t-ai-in-clinical-applications" },
                            { sem: 7, code: "BP704T", name: "Modern Analytical Techniques", slug: "bp704t-modern-analytical-techniques" },
                            { sem: 7, code: "BP705T", name: "Pharmacovigilance", slug: "bp705t-pharmacovigilance" },
                            { sem: 7, code: "BP706T", name: "Pharmacy Practice", slug: "bp706t-pharmacy-practice" },
                            { sem: 7, code: "BP707T", name: "Regulatory Affairs", slug: "bp707t-regulatory-affairs" },
                            { sem: 8, code: "BP801T", name: "AI Ethics & Translational AI", slug: "bp801t-ethical-considerations-and-translational-applications-of-ai-in-pharmacy" },
                            { sem: 8, code: "BP802T", name: "Clinical Pharmacotherapeutics", slug: "bp802t-clinical-pharmacotherapeutics" },
                        ].map((s) => (
                            <Link
                                key={s.code}
                                href={`/syllabus/semester-${s.sem}/${s.slug}/`}
                                className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3 min-h-[44px] p-2.5 sm:p-3 rounded-[12px] bg-white sm:bg-[#F8FAFF] hover:bg-[#EEF2FF] border border-[#E0E8FF] shadow-xs sm:shadow-none transition-all group"
                            >
                                <span className="self-start sm:self-auto shrink-0 font-mono text-[10px] font-bold px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-[6px] sm:rounded-[7px] bg-[#EEF2FF] text-[#3730A3] group-hover:bg-[#4C6EF5] group-hover:text-white transition-colors">
                                    {s.code}
                                </span>
                                <div className="min-w-0 flex-1">
                                    <div className="font-sans text-[12px] sm:text-[13px] font-bold text-primary group-hover:text-[#4C6EF5] leading-snug line-clamp-2">
                                        {s.name}
                                    </div>
                                    <div className="font-sans text-[10.5px] sm:text-[11px] text-[#50658A] mt-0.5 sm:mt-0">
                                        Sem {s.sem} · Syllabus
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>

                {/* ── QUICK STUDY HUBS, TOOLS & PRACTICAL GUIDES ── */}
                <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="rounded-[18px] bg-white border border-[#E0E8FF] p-5 shadow-xs">
                        <h3 className="font-display text-[17px] font-black text-primary mb-2">
                            Free Practical Files (Sem 1)
                        </h3>
                        <p className="font-sans text-[12.5px] text-[#50658A] mb-3.5 leading-relaxed">
                            Print-ready A4 practical manuals aligned with the PCI NEP 2020 syllabus.
                        </p>
                        <ul className="space-y-2 text-[13px] font-semibold">
                            <li><Link href="/blog/bp107p-general-pharmacy-practical-file-pdf/" className="text-[#3B5BDB] hover:underline">BP107P General Pharmacy Manual →</Link></li>
                            <li><Link href="/blog/bp108p-healthcare-psychology-communication-practical-file-pdf/" className="text-[#3B5BDB] hover:underline">BP108P Healthcare Psychology Manual →</Link></li>
                            <li><Link href="/blog/bp109p-happ-1-practical-file-pdf/" className="text-[#3B5BDB] hover:underline">BP109P HAPP-I Practical File →</Link></li>
                            <li><Link href="/blog/bp110p-pharmacognosy-practical-file-pdf/" className="text-[#3B5BDB] hover:underline">BP110P Pharmacognosy Manual →</Link></li>
                            <li><Link href="/blog/bp111p-inorganic-analytical-chemistry-practical-file-pdf/" className="text-[#3B5BDB] hover:underline">BP111P Inorganic Chemistry Manual →</Link></li>
                        </ul>
                    </div>

                    <div className="rounded-[18px] bg-white border border-[#E0E8FF] p-5 shadow-xs">
                        <h3 className="font-display text-[17px] font-black text-primary mb-2">
                            Pharmacy Tools &amp; Notes
                        </h3>
                        <p className="font-sans text-[12.5px] text-[#50658A] mb-3.5 leading-relaxed">
                            Interactive lab simulators, university SGPA calculators, and free semester notes.
                        </p>
                        <ul className="space-y-2 text-[13px] font-semibold">
                            <li><Link href="/tools/" className="text-[#3B5BDB] hover:underline">All Pharmacy Calculators &amp; Simulators →</Link></li>
                            <li><Link href="/tools/sgpa-calculator/aktu/" className="text-[#3B5BDB] hover:underline">AKTU B.Pharm SGPA Calculator →</Link></li>
                            <li><Link href="/tools/sgpa-calculator/rgpv/" className="text-[#3B5BDB] hover:underline">RGPV B.Pharm SGPA Calculator →</Link></li>
                            <li><Link href="/notes/semester-1/" className="text-[#3B5BDB] hover:underline">Semester 1 Free Notes PDF →</Link></li>
                            <li><Link href="/notes/semester-2/" className="text-[#3B5BDB] hover:underline">Semester 2 Free Notes PDF →</Link></li>
                        </ul>
                    </div>

                    <div className="rounded-[18px] bg-white border border-[#E0E8FF] p-5 shadow-xs">
                        <h3 className="font-display text-[17px] font-black text-primary mb-2">
                            Career, GPAT &amp; Manuals
                        </h3>
                        <p className="font-sans text-[12.5px] text-[#50658A] mb-3.5 leading-relaxed">
                            Placement kits, free certificate courses, and quick revision guides.
                        </p>
                        <ul className="space-y-2 text-[13px] font-semibold">
                            <li><Link href="/career/" className="text-[#3B5BDB] hover:underline">B.Pharm Career Guidance Hub →</Link></li>
                            <li><Link href="/blog/gpat-pharmacology-quick-revision-notes/" className="text-[#3B5BDB] hover:underline">GPAT Pharmacology Revision Notes →</Link></li>
                            <li><Link href="/blog/uv-visible-ir-spectroscopy-practical-manual/" className="text-[#3B5BDB] hover:underline">UV-Visible-IR Spectroscopy Manual →</Link></li>
                            <li><Link href="/blog/pharma-interview-preparation-kit/" className="text-[#3B5BDB] hover:underline">Pharma Interview Preparation Kit →</Link></li>
                            <li><Link href="/blog/free-clinical-research-courses-with-certificate/" className="text-[#3B5BDB] hover:underline">Free Clinical Research Courses →</Link></li>
                            <li><Link href="/contribute/" className="text-[#3B5BDB] hover:underline">Contribute Study Notes →</Link></li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* ── FEATURES ─────────────────────────────────────── */}
            <section className="bg-[#F0F4FF] px-5 sm:px-8 py-12 sm:py-14">
                <div className="mx-auto w-full max-w-[900px]">
                    <h2 className="fade-up mb-8 text-center font-display text-[24px] sm:text-[28px] font-black text-primary">
                        Why PharmaCode?
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                        {FEATURES.map(([Icon, t, d], i) => (
                            <div
                                key={t}
                                className={`fade-up fade-up-${i + 1} lift rounded-[16px] border border-[#DDE8FF] bg-white p-5 sm:p-[22px]`}
                            >
                                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-[12px] bg-[#EEF2FF] transition-colors duration-200 group-hover:bg-[#E0E8FF]">
                                    <Icon size={18} strokeWidth={2} className="text-secondary" />
                                </div>
                                <div className="mb-1.5 font-display text-[14px] sm:text-[15px] font-extrabold text-primary">
                                    {t}
                                </div>
                                <div className="font-sans text-[12px] sm:text-[13px] leading-[1.6] text-[#50658A]">
                                    {d}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── CTA STRIP ────────────────────────────────────── */}
            <section
                className="px-5 pt-12 pb-10 text-center"
                style={{ background: "linear-gradient(135deg, #1A2B6B, #4C6EF5)" }}
            >
                <h2 className="fade-up mb-2 font-display text-[22px] sm:text-[28px] font-black text-white">
                    Jump to your Semester
                </h2>
                <p className="fade-up fade-up-1 mb-6 font-sans text-[13px] sm:text-[15px] text-[#C7D2FE]">
                    Choose a semester to browse subjects and units.
                </p>
                <div className="flex flex-wrap justify-center gap-2 sm:gap-2.5">
                    {SEMESTERS.map((s, i) => (
                        <Link
                            key={s.num}
                            href={`/syllabus/semester-${s.num}/`}
                            className={`btn-press fade-up fade-up-${i + 1} rounded-[10px] border border-white/25 bg-white/10 px-4 sm:px-[18px] py-2.5 font-display text-[13px] font-bold text-white transition-all duration-150 active:scale-95 active:bg-white/20`}
                        >
                            Sem {s.num}
                        </Link>
                    ))}
                </div>
            </section>

            {/* ── NEP 2020 OVERVIEW & COMPARISON (Unboxed on Android, Table on sm+) ─ */}
            <section
                id="nep-overview"
                className="mx-auto w-full max-w-[1080px] px-4 sm:px-8 py-10 sm:py-12"
            >
                <div className="sm:rounded-[20px] sm:border sm:border-[#DDE8FF] sm:bg-white sm:p-8 sm:shadow-sm">
                    <h2 className="mb-3 text-center font-display text-[22px] sm:text-[26px] font-black text-primary tracking-tight">
                        What is the B.Pharm PCI NEP 2020 Syllabus?
                    </h2>
                    <p className="answer-block mb-4 font-sans text-[14px] sm:text-[15px] leading-[1.7] text-[#334155]">
                        The B.Pharm PCI NEP 2020 syllabus is the updated 8-semester undergraduate pharmacy curriculum regulated by the{" "}
                        <a
                            href="https://pci.gov.in/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold text-[#3B5BDB] underline hover:text-primary"
                        >
                            Pharmacy Council of India (PCI)
                        </a>
                        . It spans {TOTAL_CREDITS} credits across {TOTAL_SUBJECTS} subjects, adding Python programming, Machine Learning, AI in drug discovery, and mandatory internships in Semesters 4 and 6.
                    </p>
                    <p className="mb-6 font-sans text-[13px] sm:text-[14px] leading-[1.65] text-[#50658A]">
                        Browse theory and practical subjects by semester. Each subject page lists its <cite className="not-italic font-semibold text-primary">PCI NEP 2020</cite> syllabus. Selected subjects also include notes previews and study resources.
                    </p>

                    {/* Mobile Stacked Cards (zero clipping on Android) */}
                    <div className="sm:hidden space-y-2.5">
                        {[
                            { f: "Structure", old: "8 Semesters (Traditional)", nep: "8 Semesters, 193 Credits", pc: "All 8 semesters indexed" },
                            { f: "Tech & AI", old: "Basic Computer Apps", nep: "Python, ML, AI & AI Ethics", pc: "Unit-wise notes & code" },
                            { f: "Internships", old: "Optional / Short training", nep: "Mandatory Sem 4 & Sem 6", pc: "Report guides & templates" },
                            { f: "Research", old: "Sem 8 Practice School", nep: "Sem 7 & 8 Research Project", pc: "Topic & citation guides" },
                        ].map((row) => (
                            <div key={row.f} className="rounded-[14px] border border-[#DDE8FF] bg-white p-3.5 text-[12.5px]">
                                <div className="font-display font-extrabold text-primary mb-2 text-[13.5px]">{row.f}</div>
                                <div className="grid grid-cols-2 gap-2 text-[12px]">
                                    <div className="rounded-[8px] bg-[#F8FAFF] p-2">
                                        <span className="block text-[10px] font-bold uppercase text-[#50658A]">Old PCI</span>
                                        <span className="text-[#334155]">{row.old}</span>
                                    </div>
                                    <div className="rounded-[8px] bg-[#EEF2FF] p-2">
                                        <span className="block text-[10px] font-bold uppercase text-[#3B5BDB]">NEP 2020</span>
                                        <span className="font-semibold text-primary">{row.nep}</span>
                                    </div>
                                </div>
                                <div className="mt-2 text-[11.5px] text-[#047857] font-semibold">
                                    PharmaCode: {row.pc}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Desktop Semantic Table (AEO & GEO) */}
                    <div className="hidden sm:block overflow-x-auto">
                        <table className="w-full border-collapse text-left text-[13px] sm:text-[14px]">
                            <thead>
                                <tr className="border-b border-[#DDE8FF] bg-[#F0F4FF] text-primary">
                                    <th className="py-3 px-4 font-display font-extrabold">Feature</th>
                                    <th className="py-3 px-4 font-display font-extrabold">Old PCI B.Pharm</th>
                                    <th className="py-3 px-4 font-display font-extrabold">NEP 2020 B.Pharm</th>
                                    <th className="py-3 px-4 font-display font-extrabold">PharmaCode Support</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#EEF2FF] text-[#334155]">
                                <tr>
                                    <td className="py-3 px-4 font-semibold text-primary">Structure</td>
                                    <td className="py-3 px-4">8 Semesters (Traditional)</td>
                                    <td className="py-3 px-4">8 Semesters, 193 Credits</td>
                                    <td className="py-3 px-4">All 8 semesters indexed</td>
                                </tr>
                                <tr>
                                    <td className="py-3 px-4 font-semibold text-primary">Tech &amp; AI</td>
                                    <td className="py-3 px-4">Basic Computer Apps</td>
                                    <td className="py-3 px-4">Python, ML, AI &amp; AI Ethics</td>
                                    <td className="py-3 px-4">Unit-wise notes &amp; code</td>
                                </tr>
                                <tr>
                                    <td className="py-3 px-4 font-semibold text-primary">Internships</td>
                                    <td className="py-3 px-4">Optional / Short training</td>
                                    <td className="py-3 px-4">Mandatory Sem 4 &amp; Sem 6</td>
                                    <td className="py-3 px-4">Report guides &amp; templates</td>
                                </tr>
                                <tr>
                                    <td className="py-3 px-4 font-semibold text-primary">Research</td>
                                    <td className="py-3 px-4">Sem 8 Practice School</td>
                                    <td className="py-3 px-4">Sem 7 &amp; 8 Research Project</td>
                                    <td className="py-3 px-4">Topic &amp; citation guides</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* ── STUDENT REVIEWS MARQUEE ──────────────────────── */}
            <StudentReviewsMarquee />

            {/* ── FAQ SECTION (SEO & User) ─────────────────────── */}
            <JsonLd data={webPageSpeakableSchema("/")} />
            <JsonLd data={faqSchema(HOMEPAGE_FAQS)} />
            <HomepageFaqs faqs={HOMEPAGE_FAQS} />

            {/* ── TICKER BELT ──────────────────────────────────── */}
            <div
                className="overflow-hidden py-3 select-none"
                style={{
                    background: "#0F1D5C",
                    borderTop: "1px solid rgba(255,255,255,0.15)",
                    borderBottom: "1px solid rgba(255,255,255,0.15)",
                }}
            >
                <div className="ticker-track">
                    {[0, 1].map((pass) => (
                        <div key={pass} className="flex items-center gap-0" aria-hidden={pass === 1}>
                            {TICKER_ITEMS.map((item, i) => (
                                <span key={`${pass}-${i}`} className="flex items-center gap-3 px-6">
                                    <span
                                        className="shrink-0 w-[5px] h-[5px] rounded-full"
                                        style={{ background: item.color }}
                                    />
                                    <span
                                        className="font-sans text-[11px] sm:text-[12px] font-bold uppercase tracking-wider whitespace-nowrap"
                                        style={{ color: item.color }}
                                    >
                                        {item.tag}
                                    </span>
                                    <span className="font-sans text-[12px] sm:text-[13px] text-[#C7D2FE] whitespace-nowrap">
                                        {item.text}
                                    </span>
                                </span>
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}
