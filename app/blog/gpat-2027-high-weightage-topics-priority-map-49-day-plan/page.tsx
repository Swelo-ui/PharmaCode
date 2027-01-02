import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { JsonLd } from "@/components/JsonLd";
import { PlayStoreBanner } from "@/components/PlayStoreBanner";
import { RecommendedBooks } from "@/components/RecommendedBooks";
import { AFFILIATE_BOOKS, AMAZON_AFFILIATE_TAG, getBooksByCategories } from "@/lib/affiliate-books";
import {
    Gpat49DayCalendarClient,
    GpatSyllabusTrackerClient,
} from "@/components/Gpat49DayPlanClient";
import {
    GPAT_GROUPS,
    DAILY_ROUTINE,
    CALENDAR_PHASES,
    SUBJECT_STUDY_METHODS,
    RECOMMENDED_BOOKS,
    MOCK_RULES,
    HEALTH_TIPS,
    STUDY_ORDER_TABLE,
    type PriorityLevel,
} from "@/lib/gpat-priority-data";
import {
    breadcrumbSchema,
    articleSchema,
    faqSchema,
    webPageSpeakableSchema,
} from "@/lib/schema";
import { absUrl, buildSocialMetadata, playStoreUrl } from "@/lib/site";
import {
    ArrowRight,
    BookOpen,
    CheckCircle2,
    ChevronDown,
    Clock,
    Download,
    ExternalLink,
    FileText,
    ShieldCheck,
    Smartphone,
    Target,
} from "lucide-react";

const PAGE_PATH = "/blog/gpat-2027-high-weightage-topics-priority-map-49-day-plan/";
const HERO_IMAGE = "/images/gpat-priority-preview/gpat-2027-priority-map-49-day-plan-cover.webp";

const PREVIEW_IMAGES = [
    {
        src: "/images/gpat-priority-preview/gpat-2027-priority-map-49-day-plan-cover.webp",
        alt: "GPAT 2027 Priority Map and 49-Day Plan PDF cover showing 125 MCQs, 500 marks, 3 hours, +4/-1 marking",
        title: "Cover & Exam Snapshot (Page 1)",
        caption: "Free 23-page PharmaCode exam strategy guide for GPAT 2027.",
    },
    {
        src: "/images/gpat-priority-preview/gpat-2027-weightage-snapshot-nbems-blueprint.webp",
        alt: "NBEMS GPAT blueprint weightage chart across Groups A to E totaling 125 questions and 500 marks",
        title: "Weightage Snapshot (Page 2)",
        caption: "Group A–E marks split and how to read the three priority tags.",
    },
    {
        src: "/images/gpat-priority-preview/gpat-2027-group-a-pharmaceutics-priority-topics.webp",
        alt: "Group A Pharmaceutics and Allied Subjects priority topics with numbered study order and PYQ insights",
        title: "Group A Priority Map (Page 3)",
        caption: "Pharmaceutics (38 Qs, 152 marks) with study-order chips 1 to 15.",
    },
    {
        src: "/images/gpat-priority-preview/gpat-2027-group-b-pharmaceutical-chemistry-priority-topics.webp",
        alt: "Group B Pharmaceutical Chemistry priority topics covering Organic, Medicinal Chemistry, Analysis and Enzymes",
        title: "Group B Priority Map (Page 6)",
        caption: "Pharmaceutical Chemistry (38 Qs, 152 marks) with 17 ranked topics.",
    },
    {
        src: "/images/gpat-priority-preview/gpat-2027-49-day-study-calendar-phase-1.webp",
        alt: "49-day GPAT 2027 day-by-day study calendar from 3 January to 20 February 2027",
        title: "49-Day Calendar (Page 15)",
        caption: "Daily Block 1, Block 2, PYQ targets, and mock dates.",
    },
    {
        src: "/images/gpat-priority-preview/gpat-2027-printable-syllabus-revision-tracker.webp",
        alt: "Printable GPAT 2027 syllabus revision tracker with priority tags, dates, and confidence circles",
        title: "Printable Tracker (Page 19)",
        caption: "Track 1st revision, PYQs, 2nd revision, tests, and confidence.",
    },
];

const FAQS = [
    {
        q: "Which topics carry the highest weightage in GPAT 2027?",
        a: "Under the NBEMS GPAT blueprint, Groups A (Pharmaceutics & Allied, 38 Qs / 152 marks) and B (Pharmaceutical Chemistry & Allied, 38 Qs / 152 marks) together carry 60.8% of the paper. Adding Group C (Pharmacology & Allied, 28 Qs / 112 marks) covers 83.2%, or 416 out of 500 marks.",
    },
    {
        q: "How many marks and questions are in GPAT?",
        a: "The NBEMS blueprint has 125 multiple-choice questions for 500 marks in a 3-hour computer-based test. Each correct answer awards +4 marks and each wrong answer deducts 1 mark (-1). Check the official GPAT 2027 bulletin on natboard.edu.in for final confirmed dates and rules.",
    },
    {
        q: "Where can I get the full 23-page GPAT 2027 Priority Map + 49-Day Plan PDF?",
        a: "The complete 23-page printable A4 PDF (including the color-coded syllabus, mock test log, error notebook, 49-day streak grid, and weekly review sheet) is available inside the free PharmaCode Android app on Google Play. Every topic, PYQ insight, and calendar day is also published right on this page.",
    },
    {
        q: "What is the best order to study GPAT high-priority topics in 49 days?",
        a: "Start with Group A (Biopharmaceutics, Bioavailability, Micromeritics, Rheology, Buffer, Posology, Tablets, Parenterals, Sterilization, NDDS, Acts), move to Group B (Stereochemistry, Heterocycles, Med Chem SAR, Titrations, UV/IR, Chromatography, Enzymes), then Group C (General Pharmacology, ANS, CVS, CNS, Autacoids, Endocrine, Chemotherapy), and finish with Pharmacognosy and Clinical Pharmacy.",
    },
    {
        q: "How should I handle negative marking in GPAT mock tests?",
        a: "Attempt questions you are 100% sure of (+4 guaranteed) and those where you have eliminated two options (positive expected value). Skip pure guesswork where you have no clue, and mark long calculations for review until you finish shorter questions first.",
    },
    {
        q: "Are the priority tags and PYQ notes guaranteed for GPAT 2027?",
        a: "No. Group-level question splits come from the official NBEMS GPAT 2026 exam blueprint, and subject/topic priority tags with PYQ notes are based on 1988–2026 question-paper trends. Treat them as estimates to guide revision order, and verify the official GPAT 2027 bulletin once released.",
    },
];

export const metadata: Metadata = {
    title: "GPAT 2027 High-Weightage Topics, Priority Map & 49-Day Plan",
    description:
        "Complete GPAT 2027 priority map with color-coded topics across Groups A–E, PYQ insights (1988–2026), study order, 49-day calendar (3 Jan–20 Feb 2027) and tracker.",
    alternates: { canonical: absUrl(PAGE_PATH) },
    keywords: [
        "GPAT 2027 high weightage topics",
        "GPAT 2027 priority map",
        "GPAT 49 day study plan",
        "GPAT 2027 preparation strategy",
        "NBEMS GPAT blueprint weightage",
        "GPAT important topics NEP 2020",
        "GPAT PYQ insights 1988 2026",
        "GPAT 2027 syllabus tracker",
        "GPAT Pharmaceutics Pharmacology Chemistry weightage",
        "PharmaCode GPAT 2027 PDF",
    ],
    ...buildSocialMetadata({
        title: "GPAT 2027 High-Weightage Topics, Priority Map & 49-Day Plan | PharmaCode",
        description:
            "Every color-coded GPAT 2027 topic, numbered study order, PYQ insight, 49-day schedule (3 Jan–20 Feb 2027), books, and mock strategy — free to read online or get the 23-page PDF in the PharmaCode app.",
        path: PAGE_PATH,
        imagePath: HERO_IMAGE,
        imageAlt: "GPAT 2027 Priority Map and 49-Day Plan — PharmaCode",
        imageSize: { width: 1080, height: 1526 },
        type: "article",
    }),
};

function topicCardStyle(p: PriorityLevel): { box: string; badge: string; label: string } {
    if (p === "highest") {
        return {
            box: "border-[#FBCFE8] bg-[#FDF2F8]",
            badge: "bg-[#BE185D] text-white",
            label: "Highest",
        };
    }
    if (p === "high") {
        return {
            box: "border-[#FDE68A] bg-[#FFFBEB]",
            badge: "bg-[#B45309] text-white",
            label: "High",
        };
    }
    return {
        box: "border-[#E2E8F0] bg-[#F8FAFC]",
        badge: "bg-[#475569] text-white",
        label: "Standard",
    };
}

export default function Gpat2027PriorityMapPage() {
    const breadcrumbs = [
        { name: "Home", href: "/" },
        { name: "Blog", href: "/blog/" },
        { name: "GPAT 2027 High-Weightage Topics & 49-Day Plan", href: PAGE_PATH },
    ];

    const appLink = playStoreUrl("gpat_priority_map_blog");

    return (
        <article className="mx-auto w-full max-w-[960px] overflow-x-hidden px-4 py-7 text-left sm:px-6 sm:py-10 lg:px-8">
            <JsonLd data={breadcrumbSchema(breadcrumbs)} />
            <JsonLd
                data={articleSchema({
                    title: "GPAT 2027 High-Weightage Topics, Priority Map & 49-Day Plan",
                    description:
                        "Full color-coded GPAT 2027 priority map across Groups A to E with study-order numbers, 1988–2026 PYQ insights, daily routine, 49-day calendar (3 Jan–20 Feb 2027), books, mock strategy and syllabus tracker.",
                    url: PAGE_PATH,
                    imageUrl: absUrl(HERO_IMAGE),
                    datePublished: "2027-01-02",
                    dateModified: "2027-01-02",
                    citations: [
                        "https://natboard.edu.in",
                        "https://pci.gov.in",
                    ],
                    about: [
                        "GPAT 2027",
                        "NBEMS GPAT Blueprint",
                        "B.Pharm NEP 2020 Syllabus",
                        "Pharmacy Competitive Exam Preparation",
                    ],
                    keywords: [
                        "GPAT 2027 high weightage topics",
                        "GPAT 2027 priority map",
                        "GPAT 49 day study plan",
                        "GPAT PYQ insights",
                    ],
                })}
            />
            <JsonLd data={faqSchema(FAQS)} />
            <JsonLd data={webPageSpeakableSchema(PAGE_PATH)} />

            <Breadcrumb items={breadcrumbs} />

            {/* HERO */}
            <header className="mt-4 overflow-hidden rounded-[22px] bg-gradient-to-br from-[#0F1D5C] via-[#1A2B6B] to-[#3B5BDB] p-6 text-white shadow-lg sm:p-8">
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 font-sans text-[11px] font-bold uppercase tracking-wider text-[#DBEAFE]">
                    <Target size={13} aria-hidden="true" />
                    Free Exam Strategy Guide · 23-Page PDF Inside App
                </div>

                <h1 className="font-display text-[26px] font-black leading-tight text-white sm:text-[36px]">
                    GPAT 2027 High-Weightage Topics, Priority Map &amp; 49-Day Plan
                </h1>

                <p className="article-summary mt-3 max-w-[68ch] font-sans text-[14px] leading-relaxed text-[#E0E7FF] sm:text-[15.5px]">
                    Groups A (Pharmaceutics), B (Pharmaceutical Chemistry), and C (Pharmacology) carry 83.2% of GPAT marks under the NBEMS blueprint. This guide maps every syllabus topic by priority, adds 1988–2026 PYQ patterns, and lays out a day-by-day 49-day plan from 3 January to 20 February 2027.
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 font-sans text-[12px] text-[#C7D2FE]">
                    <span>Published: 2 Jan 2027</span>
                    <span>Updated: 2 Jan 2027</span>
                    <span>Reviewed by PharmaCode Academic Desk</span>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {[
                        { val: "125", label: "MCQs" },
                        { val: "500", label: "Total Marks" },
                        { val: "3 hrs", label: "Duration" },
                        { val: "+4 / -1", label: "Marking" },
                    ].map((s) => (
                        <div
                            key={s.label}
                            className="rounded-xl border border-white/15 bg-white/10 px-3 py-2.5 text-center"
                        >
                            <div className="font-display text-[20px] font-black text-white sm:text-[22px]">
                                {s.val}
                            </div>
                            <div className="font-sans text-[11px] font-semibold uppercase tracking-wide text-[#DBEAFE]">
                                {s.label}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-5 flex flex-wrap gap-3">
                    <a
                        href={appLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-white px-5 py-2.5 font-sans text-[13.5px] font-extrabold text-[#1A2B6B] shadow-sm transition-transform hover:-translate-y-0.5"
                    >
                        <Smartphone size={16} aria-hidden="true" />
                        Get Full 23-Page PDF on App
                    </a>
                    <a
                        href="#priority-map"
                        className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-4 py-2.5 font-sans text-[13.5px] font-bold text-white transition-colors hover:bg-white/20"
                    >
                        Read Full Data Here
                        <ArrowRight size={15} aria-hidden="true" />
                    </a>
                </div>
            </header>

            {/* Quick App vs Web Clarification */}
            <section className="mt-6 rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF] p-4 sm:p-5">
                <p className="font-sans text-[13.5px] leading-relaxed text-[#1E3A8A]">
                    <strong>Prefer reading online?</strong> Every single topic, PYQ note, book name, daily schedule row, and tracker from our 23-page PDF is included right below — free, mobile-friendly, and without needing any signup. <strong>Want the printable A4 PDF?</strong> Download the free{" "}
                    <a
                        href={appLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold underline hover:text-[#1D4ED8]"
                    >
                        PharmaCode Android app on Google Play
                    </a>{" "}
                    for the complete printable booklet with the streak grid, mock test log, and error notebook.
                </p>
            </section>

            {/* Jump Links (symmetrical 2-col grid on Android, clean wrap on desktop) */}
            <nav
                aria-label="Article sections"
                className="mt-6 rounded-2xl border border-[#E0E8FF] bg-white p-4 sm:p-5"
            >
                <p className="font-sans text-[11.5px] font-bold uppercase tracking-wider text-[#6B7FA3]">
                    Jump to a section
                </p>
                <div className="mt-2.5 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
                    {[
                        { href: "#weightage-snapshot", label: "Weightage Table" },
                        { href: "#pdf-preview", label: "PDF Preview (6)" },
                        { href: "#priority-map", label: "Priority Map (A–E)" },
                        { href: "#prep-strategy", label: "4-Step Strategy" },
                        { href: "#study-order", label: "Study Order" },
                        { href: "#daily-routine", label: "Daily Routine" },
                        { href: "#calendar-49-day", label: "49-Day Calendar" },
                        { href: "#books-methods", label: "Methods & Books" },
                        { href: "#mock-strategy", label: "Mock Strategy" },
                        { href: "#syllabus-tracker", label: "Syllabus Tracker" },
                        { href: "#faqs", label: "FAQs" },
                    ].map((link, idx, arr) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className={`inline-flex min-h-[42px] items-center justify-center rounded-xl border border-[#E0E8FF] bg-[#F8FAFF] px-2.5 py-2 text-center font-sans text-[12px] font-bold leading-tight text-[#1A2B6B] transition-colors hover:border-[#4C6EF5] hover:bg-[#EEF2FF] sm:min-h-[38px] sm:rounded-lg sm:px-3 sm:py-1.5 sm:text-[12.5px] ${
                                idx === arr.length - 1 && arr.length % 2 === 1
                                    ? "col-span-2 sm:col-span-1"
                                    : ""
                            }`}
                        >
                            {link.label}
                        </a>
                    ))}
                </div>
            </nav>

            {/* HOW TO USE + PRIORITY LEGEND */}
            <section className="mt-10" id="how-to-use">
                <h2 className="font-display text-[22px] font-extrabold text-[#1A2B6B] sm:text-[26px]">
                    How should you read this GPAT 2027 priority guide?
                </h2>
                <p className="answer-block mt-2 font-sans text-[14.5px] leading-relaxed text-[#334155]">
                    This guide arranges the GPAT 2027 syllabus into the 5 official NBEMS blueprint groups, ordered from highest weightage to lowest. Inside each group, topics carry one of three priority tags based on 1988–2026 question trends, paired with short PYQ notes showing what past papers actually ask.
                </p>

                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <div className="rounded-2xl border border-[#FBCFE8] bg-[#FDF2F8] p-4">
                        <span className="inline-block rounded-full bg-[#BE185D] px-2.5 py-0.5 font-sans text-[10.5px] font-bold uppercase tracking-wider text-white">
                            Highest Priority
                        </span>
                        <h3 className="mt-2 font-display text-[15px] font-extrabold text-[#831843]">
                            Asked almost every attempt
                        </h3>
                        <p className="mt-1 font-sans text-[13px] leading-relaxed text-[#9D174D]">
                            Finish these first. Skipping them costs the most marks, so keep them at the top of every revision cycle.
                        </p>
                    </div>
                    <div className="rounded-2xl border border-[#FDE68A] bg-[#FFFBEB] p-4">
                        <span className="inline-block rounded-full bg-[#B45309] px-2.5 py-0.5 font-sans text-[10.5px] font-bold uppercase tracking-wider text-white">
                            High Priority
                        </span>
                        <h3 className="mt-2 font-display text-[15px] font-extrabold text-[#78350F]">
                            Repeats frequently
                        </h3>
                        <p className="mt-1 font-sans text-[13px] leading-relaxed text-[#92400E]">
                            Move here after finishing Highest Priority. Reliable scoring zone year after year.
                        </p>
                    </div>
                    <div className="rounded-2xl border border-[#CBD5E1] bg-[#F8FAFC] p-4">
                        <span className="inline-block rounded-full bg-[#475569] px-2.5 py-0.5 font-sans text-[10.5px] font-bold uppercase tracking-wider text-white">
                            Standard Coverage
                        </span>
                        <h3 className="mt-2 font-display text-[15px] font-extrabold text-[#1E293B]">
                            For syllabus completeness
                        </h3>
                        <p className="mt-1 font-sans text-[13px] leading-relaxed text-[#475569]">
                            Asked less often directly, but keep basic concepts clear in case indirect questions appear.
                        </p>
                    </div>
                </div>

                <aside className="mt-4 rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] p-4 font-sans text-[13px] leading-relaxed text-[#1E3A8A]">
                    <strong>Source note on numbers:</strong> Group-level question and mark splits (Groups A–E) come from the official NBEMS GPAT 2026 exam blueprint published on{" "}
                    <cite>
                        <a
                            href="https://natboard.edu.in"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold underline"
                        >
                            natboard.edu.in
                        </a>
                    </cite>
                    . Subject and topic priority tags plus PYQ notes reflect 1988–2026 question-paper trends — treat them as planning estimates, not guarantees, and cross-check the GPAT 2027 bulletin once NBEMS releases it.
                </aside>
            </section>

            {/* OVERALL WEIGHTAGE SNAPSHOT */}
            <section className="mt-10" id="weightage-snapshot">
                <h2 className="font-display text-[22px] font-extrabold text-[#1A2B6B] sm:text-[26px]">
                    What is the GPAT 2027 subject-wise weightage breakdown?
                </h2>
                <p className="answer-block mt-2 font-sans text-[14.5px] leading-relaxed text-[#334155]">
                    Pharmaceutics (38 questions, 152 marks) and Pharmaceutical Chemistry (38 questions, 152 marks) each account for 30.4% of the paper. Pharmacology adds 28 questions (112 marks, 22.4%). Pharmacognosy contributes 10 questions (40 marks, 8.0%), and Other B.Pharm subjects cover the remaining 11 questions (44 marks, 8.8%).
                </p>

                <div className="mt-5 space-y-3">
                    {GPAT_GROUPS.map((g) => (
                        <div
                            key={g.code}
                            className="rounded-2xl border p-4"
                            style={{ borderColor: g.border, backgroundColor: g.tint }}
                        >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="flex items-center gap-2.5 min-w-0">
                                    <span
                                        className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white font-display text-[15px] font-black shadow-2xs"
                                        style={{ color: g.accent }}
                                    >
                                        {g.code}
                                    </span>
                                    <h3
                                        className="font-display text-[15px] font-extrabold leading-snug sm:text-[16px]"
                                        style={{ color: g.accent }}
                                    >
                                        {g.title}
                                    </h3>
                                </div>
                                <div className="font-sans text-[13px] font-bold text-[#1A2B6B]">
                                    {g.questions} Qs · {g.marks} Marks · {g.share}
                                </div>
                            </div>
                            <div className="mt-2.5 h-3 w-full overflow-hidden rounded-full bg-white/80">
                                <div
                                    className="h-full rounded-full"
                                    style={{ width: `${g.sharePercent}%`, backgroundColor: g.barColor }}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* PDF PREVIEW IMAGES (6 extracted WebP pages — zero slider, responsive grid) */}
            <section className="mt-10" id="pdf-preview">
                <div className="flex flex-wrap items-end justify-between gap-3">
                    <div>
                        <h2 className="font-display text-[22px] font-extrabold text-[#1A2B6B] sm:text-[26px]">
                            What does the 23-page GPAT 2027 Priority Guide PDF look like?
                        </h2>
                        <p className="answer-block mt-2 font-sans text-[14.5px] leading-relaxed text-[#334155]">
                            Here are 6 preview pages directly from the PharmaCode GPAT 2027 Priority Map &amp; 49-Day Plan booklet. Pages are formatted in printable A4 with color-coded topics, study-order badges, daily checklists, and revision trackers. The full 23-page PDF is available inside the free PharmaCode Android app.
                        </p>
                    </div>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {PREVIEW_IMAGES.map((img) => (
                        <figure
                            key={img.src}
                            className="overflow-hidden rounded-2xl border border-[#DCE5FF] bg-white shadow-xs"
                        >
                            <div className="relative aspect-[1080/1526] w-full bg-[#F8FAFF]">
                                <Image
                                    src={img.src}
                                    alt={img.alt}
                                    fill
                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 310px"
                                    className="object-cover"
                                />
                            </div>
                            <figcaption className="border-t border-[#EEF2FF] p-3">
                                <p className="font-display text-[13.5px] font-extrabold text-[#1A2B6B]">
                                    {img.title}
                                </p>
                                <p className="mt-0.5 font-sans text-[12px] leading-snug text-[#6B7FA3]">
                                    {img.caption}
                                </p>
                            </figcaption>
                        </figure>
                    ))}
                </div>

                {/* Inline PDF Download CTA */}
                <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-[#C7D2FE] bg-gradient-to-r from-[#EEF2FF] to-[#F5F3FF] p-5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-3">
                        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#1A2B6B] text-white">
                            <FileText size={20} aria-hidden="true" />
                        </span>
                        <div>
                            <p className="font-display text-[16px] font-extrabold text-[#1A2B6B]">
                                Get the full printable 23-page PDF in the PharmaCode App
                            </p>
                            <p className="mt-0.5 font-sans text-[13px] text-[#475569]">
                                Includes all 23 A4 pages, printable 49-day streak grid, mock test score log, error notebook, and free GPAT mock practice.
                            </p>
                        </div>
                    </div>
                    <a
                        href={appLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#1A2B6B] px-5 py-2.5 font-sans text-[13px] font-bold text-white transition-colors hover:bg-[#4C6EF5]"
                    >
                        <Download size={15} aria-hidden="true" />
                        Download App
                    </a>
                </div>
            </section>

            {/* COMPLETE COLOR-CODED PRIORITY MAP (GROUPS A–E) */}
            <section className="mt-12" id="priority-map">
                <h2 className="font-display text-[22px] font-extrabold text-[#1A2B6B] sm:text-[26px]">
                    Which topics are Highest, High, and Standard priority in each group?
                </h2>
                <p className="answer-block mt-2 font-sans text-[14.5px] leading-relaxed text-[#334155]">
                    Below is the complete topic-by-topic map across all five NBEMS groups and 19 syllabus sections. Pink cards mark Highest Priority topics with numbered study-order chips (start at 1), amber marks High Priority, and slate marks Standard Coverage.
                </p>

                <div className="mt-6 space-y-10">
                    {GPAT_GROUPS.map((group) => (
                        <section
                            key={group.code}
                            id={`group-${group.code.toLowerCase()}`}
                            className="space-y-4"
                        >
                            {/* Group Header Banner */}
                            <div
                                className="rounded-2xl border p-4 sm:p-5 text-left"
                                style={{ backgroundColor: group.tint, borderColor: group.border }}
                            >
                                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                                    <div className="flex items-start gap-3 min-w-0 flex-1 sm:items-center">
                                        <span
                                            className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white font-display text-[20px] font-black shadow-2xs sm:h-11 sm:w-11 sm:text-[22px]"
                                            style={{ color: group.accent }}
                                        >
                                            {group.code}
                                        </span>
                                        <div className="min-w-0 flex-1">
                                            <h3
                                                className="font-display text-[18px] font-black leading-tight break-words sm:text-[22px]"
                                                style={{ color: group.accent }}
                                            >
                                                {group.title}
                                            </h3>
                                            <p className="mt-0.5 font-sans text-[12px] font-semibold text-[#475569]">
                                                NBEMS Exam Blueprint Group {group.code}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-white/80 bg-white/85 px-3 py-1.5 sm:block sm:border-0 sm:bg-transparent sm:p-0 sm:text-right">
                                        <span className="font-display text-[15px] font-black text-[#1A2B6B] sm:block sm:text-[20px]">
                                            {group.questions} Qs
                                        </span>
                                        <span className="font-sans text-[12px] font-semibold text-[#475569] sm:block">
                                            · {group.marks} Marks · {group.share}
                                        </span>
                                    </div>
                                </div>

                                {/* Numbered Highest-Priority Study Order Chips (wraps cleanly) */}
                                <div className="mt-4 rounded-xl border border-dashed border-[#FBCFE8] bg-white/90 p-3.5 text-left">
                                    <p className="font-sans text-[11px] font-bold uppercase tracking-wider text-[#9D174D] text-left">
                                        Highest-Priority Study Order (Start from 1)
                                    </p>
                                    <div className="mt-2.5 flex flex-wrap gap-2">
                                        {group.studyOrder.map((chip) => (
                                            <span
                                                key={chip.num}
                                                className="inline-flex items-center gap-1.5 rounded-full border border-[#FBCFE8] bg-[#FDF2F8] py-1 pl-1 pr-3 font-sans text-[12px] font-bold text-[#831843]"
                                            >
                                                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#BE185D] text-[10.5px] font-black text-white">
                                                    {chip.num}
                                                </span>
                                                <span>{chip.label}</span>
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Subject Cards inside Group */}
                            <div className="space-y-4">
                                {group.subjects.map((sub) => (
                                    <div
                                        key={`${group.code}-${sub.number}`}
                                        className="rounded-2xl border border-[#E0E8FF] bg-white p-4 shadow-xs sm:p-5"
                                    >
                                        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#EEF2FF] pb-2.5">
                                            <h4 className="font-display text-[17px] font-extrabold text-[#1A2B6B]">
                                                {sub.number}. {sub.title}
                                            </h4>
                                            {sub.meta && (
                                                <span className="font-sans text-[12px] font-semibold italic text-[#6B7FA3]">
                                                    {sub.meta}
                                                </span>
                                            )}
                                        </div>

                                        <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:grid-flow-dense">
                                            {sub.topics.map((topic) => {
                                                const st = topicCardStyle(topic.priority);
                                                return (
                                                    <div
                                                        key={topic.name}
                                                        className={`rounded-xl border p-3 ${st.box} ${
                                                            topic.pyqInsight ? "sm:col-span-2" : ""
                                                        }`}
                                                    >
                                                        <div className="flex items-start justify-between gap-2">
                                                            <p className="font-sans text-[13px] font-semibold leading-snug text-[#1E293B]">
                                                                {topic.name}
                                                            </p>
                                                            <span
                                                                className={`shrink-0 rounded-full px-2 py-0.5 font-sans text-[10px] font-bold uppercase tracking-wide ${st.badge}`}
                                                            >
                                                                {st.label}
                                                            </span>
                                                        </div>
                                                        {topic.pyqInsight && (
                                                            <p className="mt-2 border-l-2 border-[#BE185D] pl-2.5 font-sans text-[12.5px] italic leading-relaxed text-[#475569]">
                                                                {topic.pyqInsight}
                                                            </p>
                                                        )}
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    ))}
                </div>
            </section>

            {/* 4-STEP PREP STRATEGY */}
            <section className="mt-12" id="prep-strategy">
                <h2 className="font-display text-[22px] font-extrabold text-[#1A2B6B] sm:text-[26px]">
                    How do you turn priority tags into a working study plan?
                </h2>
                <p className="answer-block mt-2 font-sans text-[14.5px] leading-relaxed text-[#334155]">
                    Follow four sequential rounds: cover Highest Priority topics first for foundation, add High Priority topics with PYQs in round two, skim Standard topics for concept clarity, and spend the final three weeks running rapid revision loops while avoiding blind guesses.
                </p>

                <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    {[
                        {
                            step: "1. Foundation",
                            badge: "Highest",
                            badgeClass: "bg-[#FCE7F3] text-[#9D174D]",
                            points: [
                                "Cover every Highest-Priority topic in your first round.",
                                "Start with Pharmaceutics (Tablets, NDDS, Biopharm-PK), Pharmacology (CVS, CNS, Chemotherapy), and Medicinal Chemistry.",
                            ],
                        },
                        {
                            step: "2. Build-up",
                            badge: "High",
                            badgeClass: "bg-[#FEF3C7] text-[#92400E]",
                            points: [
                                "Add High-Priority topics in your second round.",
                                "Pair each chapter with previous-year MCQs right after finishing the notes.",
                            ],
                        },
                        {
                            step: "3. Completeness",
                            badge: "Standard",
                            badgeClass: "bg-[#F1F5F9] text-[#334155]",
                            points: [
                                "Keep Standard topics for last — focus on basic concepts instead of heavy rote learning.",
                                "Lock down smaller, high-scoring sections like Pharmacognosy quickly.",
                            ],
                        },
                        {
                            step: "4. Revision Loop",
                            badge: "Last 3 Weeks",
                            badgeClass: "bg-[#ECFDF5] text-[#047857]",
                            points: [
                                "Run rapid revision cycles on Highest + High Priority topics before the exam.",
                                "Respect negative marking (-1) — skip weak topics instead of guessing.",
                            ],
                        },
                    ].map((s) => (
                        <div key={s.step} className="rounded-2xl border border-[#E0E8FF] bg-white p-4 sm:p-5">
                            <div className="flex items-center justify-between gap-2">
                                <h3 className="font-display text-[17px] font-extrabold text-[#1A2B6B]">
                                    {s.step}
                                </h3>
                                <span className={`rounded-full px-2.5 py-0.5 font-sans text-[11px] font-bold ${s.badgeClass}`}>
                                    {s.badge}
                                </span>
                            </div>
                            <ul className="mt-2.5 list-disc space-y-1.5 pl-5 font-sans text-[13.5px] leading-relaxed text-[#334155]">
                                {s.points.map((pt) => (
                                    <li key={pt}>{pt}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </section>

            {/* EXAM DATE NOTE & QUALIFYING BENCHMARK */}
            <section className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#FDE68A] bg-[#FFFBEB] p-5">
                    <h3 className="font-display text-[16px] font-extrabold text-[#92400E]">
                        Check first: Exam Date &amp; Application Form
                    </h3>
                    <p className="mt-2 font-sans text-[13.5px] leading-relaxed text-[#78350F]">
                        No official NBEMS GPAT 2027 date is confirmed yet in this guide. Third-party sites often list &ldquo;March 2027 (expected)&rdquo;, and GPAT 2026 was held on 7 March 2026. This plan finishes on 20 Feb 2027, leaving a 1–2 week buffer. Check{" "}
                        <a
                            href="https://natboard.edu.in"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-bold underline"
                        >
                            natboard.edu.in
                        </a>{" "}
                        directly for official dates, application windows, and cutoffs.
                    </p>
                </div>
                <div className="rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF] p-5">
                    <h3 className="font-display text-[16px] font-extrabold text-[#1E3A8A]">
                        Practical Score Benchmarks
                    </h3>
                    <p className="mt-2 font-sans text-[13.5px] leading-relaxed text-[#1E40AF]">
                        Cutoffs change every year when NBEMS publishes results. As a working target, aim for a 60%+ average (300+/500) across your last 3 full mocks for a comfortable buffer. If you are targeting top colleges or scholarships, push for 70%+ (350+/500).
                    </p>
                </div>
            </section>

            {/* STUDY ORDER TABLE */}
            <section className="mt-10" id="study-order">
                <h2 className="font-display text-[22px] font-extrabold text-[#1A2B6B] sm:text-[26px]">
                    What is the recommended Highest-Priority study order?
                </h2>
                <p className="answer-block mt-2 font-sans text-[14.5px] leading-relaxed text-[#334155]">
                    Follow the numbered chips from 1 onward so foundational chapters come before dependent topics. Group A is scheduled in Week 1, Group B in Week 2, Group C in Week 3, and Groups D + E across Weeks 3–4.
                </p>

                <div className="mt-4 space-y-2.5">
                    {STUDY_ORDER_TABLE.map((row) => (
                        <div
                            key={row.group}
                            className="rounded-xl border border-[#E0E8FF] bg-white p-4"
                        >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="font-display text-[15px] font-extrabold text-[#1A2B6B]">
                                    {row.group}
                                </span>
                                <span className="rounded-full bg-[#F0F4FF] px-2.5 py-0.5 font-sans text-[11.5px] font-bold text-[#1A2B6B]">
                                    {row.when}
                                </span>
                            </div>
                            <p className="mt-1.5 font-sans text-[13.5px] leading-relaxed text-[#334155]">
                                {row.order}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* DAILY ROUTINE */}
            <section className="mt-10" id="daily-routine">
                <h2 className="font-display text-[22px] font-extrabold text-[#1A2B6B] sm:text-[26px]">
                    What daily routine fits a 7-hour GPAT study schedule?
                </h2>
                <p className="answer-block mt-2 font-sans text-[14.5px] leading-relaxed text-[#334155]">
                    Split your day into two 2.5-hour study blocks, one hour for 30 PYQs with error marking, and one hour for flashcards and one-pager revision. You can shift the clock times to suit your college schedule as long as you keep the block order intact. Sundays are reserved for revision, tests, or full mocks.
                </p>

                <div className="mt-4 divide-y divide-[#EEF2FF] overflow-hidden rounded-2xl border border-[#E0E8FF] bg-white">
                    {DAILY_ROUTINE.map((item) => (
                        <div
                            key={item.time}
                            className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-center sm:gap-5"
                        >
                            <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[12.5px] font-bold text-[#1A2B6B] sm:w-[160px]">
                                <Clock size={13} className="text-[#4C6EF5]" aria-hidden="true" />
                                {item.time}
                            </span>
                            <span className="font-sans text-[13.5px] leading-snug text-[#334155]">
                                {item.task}
                            </span>
                        </div>
                    ))}
                </div>
            </section>

            {/* 4 PHASES OVERVIEW */}
            <section className="mt-10" id="phases-overview">
                <h2 className="font-display text-[22px] font-extrabold text-[#1A2B6B] sm:text-[26px]">
                    How are the 49 days divided into 4 preparation phases?
                </h2>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {CALENDAR_PHASES.map((p, idx) => (
                        <div
                            key={p.id}
                            className="rounded-2xl border p-4 sm:p-5"
                            style={{ backgroundColor: p.cardBg, borderColor: p.cardBorder }}
                        >
                            <div className="flex items-center gap-2.5">
                                <span
                                    className="grid h-8 w-8 shrink-0 place-items-center rounded-full font-display text-[14px] font-black text-white"
                                    style={{ backgroundColor: p.headerBg }}
                                >
                                    {idx + 1}
                                </span>
                                <div>
                                    <h3 className="font-display text-[15.5px] font-extrabold text-[#1A2B6B]">
                                        {p.title.replace(/^Phase \d+: /, "")}
                                    </h3>
                                    <p className="font-sans text-[11.5px] font-semibold text-[#475569]">
                                        {p.dateRange} · {p.duration}
                                    </p>
                                </div>
                            </div>
                            <p className="mt-2.5 font-sans text-[13px] leading-relaxed text-[#334155]">
                                {p.summary}
                            </p>
                            <div className="mt-3 space-y-1.5 rounded-xl bg-white/80 p-3">
                                {p.weeks.map((w) => (
                                    <p key={w.label} className="font-sans text-[12.5px] leading-snug text-[#1E293B]">
                                        <strong>{w.label}:</strong> {w.focus}
                                    </p>
                                ))}
                            </div>
                            <ul className="mt-3 list-disc space-y-1 pl-5 font-sans text-[12.5px] text-[#334155]">
                                {p.rules.map((r) => (
                                    <li key={r}>{r}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </section>

            {/* INTERACTIVE 49-DAY CALENDAR */}
            <section className="mt-12" id="calendar-49-day">
                <h2 className="font-display text-[22px] font-extrabold text-[#1A2B6B] sm:text-[26px]">
                    Day-by-Day GPAT 2027 Calendar (3 Jan – 20 Feb 2027)
                </h2>
                <p className="answer-block mt-2 font-sans text-[14.5px] leading-relaxed text-[#334155]">
                    Every day gives you two 2.5-hour blocks plus a PYQ or test target — 8 full-length mocks in total (starting 24 Jan). On Android, each day stacks as a clean tap-to-tick card with zero horizontal scrolling.
                </p>

                <div className="mt-5">
                    <Gpat49DayCalendarClient />
                </div>
            </section>

            {/* SUBJECT-WISE STUDY METHODS & RECOMMENDED BOOKS */}
            <section className="mt-12" id="books-methods">
                <h2 className="font-display text-[22px] font-extrabold text-[#1A2B6B] sm:text-[26px]">
                    How should you study each subject — and which books work best?
                </h2>
                <p className="answer-block mt-2 font-sans text-[14.5px] leading-relaxed text-[#334155]">
                    Pair subject-specific habits with standard reference books instead of reading cover to cover. Pharmaceutics rewards numericals and diagrams, Chemistry rewards SAR tables and named-reaction flashcards, Pharmacology needs receptor flowcharts, and Pharmacognosy turns chemical tests into quick marks.
                </p>

                <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    {SUBJECT_STUDY_METHODS.map((m) => (
                        <div
                            key={m.subject}
                            className="rounded-2xl border p-4"
                            style={{ backgroundColor: m.bg, borderColor: m.border }}
                        >
                            <h3 className="font-display text-[15.5px] font-extrabold" style={{ color: m.accent }}>
                                {m.subject}
                            </h3>
                            <ul className="mt-2 list-disc space-y-1.5 pl-5 font-sans text-[13px] leading-relaxed text-[#1E293B]">
                                {m.tips.map((t) => (
                                    <li key={t}>{t}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Amazon Affiliate Recommended Books with Covers */}
                <RecommendedBooks
                    books={getBooksByCategories(["gpat"])}
                    title="Recommended GPAT 2027 Reference Books"
                    subtitle="Standard textbooks aligned with NBEMS GPAT blueprint & PCI NEP 2020 syllabus — click any cover to check the latest edition on Amazon."
                    answerSummary="For GPAT 2027, start with Lachman & Lieberman and Martin's Physical Pharmacy for Pharmaceutics, Foye's Medicinal Chemistry and Pavia for Chemistry & Spectroscopy, K.D. Tripathi for Pharmacology, and C.K. Kokate for Pharmacognosy. Pair these reference texts with previous-year papers (1988–2026) instead of reading every chapter cover to cover."
                />

                {/* Additional PDF-listed Book Quick Reference (with Amazon links & covers where matched) */}
                <details className="group mt-4 rounded-2xl border border-[#E0E8FF] bg-[#F8FAFF] p-4">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-2 font-display text-[14.5px] font-extrabold text-[#1A2B6B] [&::-webkit-details-marker]:hidden">
                        <span className="inline-flex items-center gap-2 min-w-0">
                            <BookOpen size={16} className="shrink-0 text-[#4C6EF5]" aria-hidden="true" />
                            <span>Full Subject-Wise Book List from the 23-Page PDF</span>
                        </span>
                        <ChevronDown
                            size={18}
                            className="shrink-0 text-[#6B7FA3] transition-transform duration-200 group-open:rotate-180"
                            aria-hidden="true"
                        />
                    </summary>
                    <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {RECOMMENDED_BOOKS.map((b) => {
                            const authorKey = b.author.toLowerCase();
                            const bookKey = b.book.toLowerCase();
                            const matched = AFFILIATE_BOOKS.find((ab) => {
                                if (authorKey.includes("lachman") && ab.id === "lachman-lieberman-industrial") return true;
                                if (authorKey.includes("brahmankar") && ab.id === "brahmankar-biopharmaceutics") return true;
                                if (authorKey.includes("vogel") && ab.id === "vogels-quantitative-analysis") return true;
                                if (authorKey.includes("tripathi") && ab.id === "kd-tripathi-pharmacology") return true;
                                if (bookKey.includes("gpat 1988") && ab.id === "gpat-companion") return true;
                                return false;
                            });
                            const amazonUrl = matched
                                ? matched.url
                                : `https://www.amazon.in/s?k=${encodeURIComponent(`${b.book} ${b.author}`)}&tag=${AMAZON_AFFILIATE_TAG}`;
                            return (
                                <a
                                    key={`${b.subject}-${b.book}`}
                                    href={amazonUrl}
                                    target="_blank"
                                    rel="sponsored noopener noreferrer"
                                    className="flex items-start gap-3 rounded-xl border border-[#E0E8FF] bg-white p-3 transition-colors hover:border-[#4C6EF5]"
                                >
                                    {matched ? (
                                        /* eslint-disable-next-line @next/next/no-img-element */
                                        <img
                                            src={matched.imageUrl}
                                            alt={`${b.book} cover`}
                                            width={48}
                                            height={68}
                                            loading="lazy"
                                            decoding="async"
                                            referrerPolicy="no-referrer"
                                            className="h-[68px] w-[48px] shrink-0 rounded-[4px] bg-white object-contain shadow-2xs"
                                        />
                                    ) : (
                                        <span className="grid h-[68px] w-[48px] shrink-0 place-items-center rounded-[4px] border border-[#E0E8FF] bg-[#F0F4FF] text-[#4C6EF5]">
                                            <BookOpen size={18} aria-hidden="true" />
                                        </span>
                                    )}
                                    <div className="min-w-0 flex-1">
                                        <p className="font-sans text-[10.5px] font-bold uppercase tracking-wider text-[#4C6EF5]">
                                            {b.subject}
                                        </p>
                                        <p className="mt-0.5 font-display text-[13.5px] font-extrabold leading-snug text-[#1A2B6B]">
                                            {b.book}
                                        </p>
                                        <p className="font-sans text-[12px] text-[#6B7FA3]">
                                            {b.author}
                                        </p>
                                        <span className="mt-1 inline-flex items-center gap-1 font-sans text-[11.5px] font-bold text-[#1D4ED8]">
                                            {matched ? "View on Amazon" : "Find on Amazon"}
                                            <ExternalLink size={11} aria-hidden="true" />
                                        </span>
                                    </div>
                                </a>
                            );
                        })}
                    </div>
                </details>
            </section>

            {/* MOCK TEST STRATEGY & NEGATIVE MARKING */}
            <section className="mt-12" id="mock-strategy">
                <h2 className="font-display text-[22px] font-extrabold text-[#1A2B6B] sm:text-[26px]">
                    How should you manage mock tests and negative marking (+4 / -1)?
                </h2>
                <p className="answer-block mt-2 font-sans text-[14.5px] leading-relaxed text-[#334155]">
                    Track both accuracy and attempt rate after every mock, not just your score. Spend 30 minutes daily revising your error notebook and take full mocks during the actual exam time slot. Use these five rules to decide whether to attempt or skip a question.
                </p>

                <div className="mt-4 space-y-2.5">
                    {MOCK_RULES.map((r) => {
                        const badgeClass =
                            r.tone === "green"
                                ? "bg-[#ECFDF5] text-[#047857] border-[#A7F3D0]"
                                : r.tone === "rose"
                                  ? "bg-[#FEF2F2] text-[#B91C1C] border-[#FECACA]"
                                  : r.tone === "blue"
                                    ? "bg-[#EFF6FF] text-[#1D4ED8] border-[#BFDBFE]"
                                    : "bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]";
                        return (
                            <div
                                key={r.situation}
                                className="flex flex-col gap-2 rounded-xl border border-[#E0E8FF] bg-white p-3.5 sm:flex-row sm:items-center sm:justify-between"
                            >
                                <p className="font-sans text-[13.5px] font-semibold text-[#1E293B]">
                                    {r.situation}
                                </p>
                                <div className="flex flex-wrap items-center gap-2">
                                    <span className={`rounded-lg border px-2.5 py-1 font-sans text-[11px] font-extrabold uppercase tracking-wide ${badgeClass}`}>
                                        {r.decision}
                                    </span>
                                    <span className="font-sans text-[12px] text-[#6B7FA3]">
                                        {r.note}
                                    </span>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Health & Mindset */}
                <h3 className="mt-8 font-display text-[19px] font-extrabold text-[#1A2B6B]">
                    Health &amp; Mindset Checklist
                </h3>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                    {HEALTH_TIPS.map((h) => (
                        <div key={h.topic} className="rounded-xl border border-[#E0E8FF] bg-white p-3.5">
                            <p className="font-display text-[14px] font-extrabold text-[#1A2B6B]">{h.topic}</p>
                            <p className="mt-1 font-sans text-[13px] leading-snug text-[#475569]">{h.advice}</p>
                        </div>
                    ))}
                </div>

                {/* Final Words */}
                <div className="mt-6 rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF] p-5">
                    <h3 className="font-display text-[16px] font-extrabold text-[#1E3A8A]">
                        Five Rules to Keep Your Streak Alive
                    </h3>
                    <ol className="mt-2.5 list-decimal space-y-1.5 pl-5 font-sans text-[13.5px] leading-relaxed text-[#1E40AF]">
                        <li>Completing 2 blocks + 30 PYQs every day beats studying 12 hours once and disappearing for 3 days.</li>
                        <li>If you miss a day, adjust it on Sunday — do not throw away the rest of the plan.</li>
                        <li>Follow Highest-Priority chips in numbered order: foundation first, dependent topics next.</li>
                        <li>Mock analysis matters more than mock score. Write every mistake in your error notebook.</li>
                        <li>Tick your tracker every night and protect the streak.</li>
                    </ol>
                </div>
            </section>

            {/* INTERACTIVE SYLLABUS TRACKER */}
            <section className="mt-12" id="syllabus-tracker">
                <h2 className="font-display text-[22px] font-extrabold text-[#1A2B6B] sm:text-[26px]">
                    Interactive GPAT 2027 Syllabus Tracker
                </h2>
                <p className="answer-block mt-2 font-sans text-[14.5px] leading-relaxed text-[#334155]">
                    Tick each subject as you finish 1st revision, PYQs, 2nd revision, and tests. Progress saves automatically in your browser. For the printable A4 sheets — including the 49-day streak grid, mock test score log, subject-wise accuracy sheet, and error notebook — download the free PharmaCode Android app.
                </p>

                <div className="mt-5">
                    <GpatSyllabusTrackerClient />
                </div>
            </section>

            {/* INTERNAL LINKS & FREE PRACTICE */}
            <section className="mt-10 rounded-2xl border border-[#E0E8FF] bg-[#F8FAFF] p-5">
                <h2 className="font-display text-[18px] font-extrabold text-[#1A2B6B]">
                    Continue Your GPAT 2027 Preparation on PharmaCode
                </h2>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {[
                        { href: "/gpat-mock/", label: "Free Timed GPAT & Pharmacist CBT Mock Test (783 MCQs)" },
                        { href: "/blog/gpat-pharmacology-quick-revision-notes/", label: "GPAT Pharmacology Quick Revision Notes (10 Units)" },
                        { href: "/blog/nbems-gpat-2027-exam-pattern-marking-scheme-mock-test/", label: "NBEMS GPAT 2027 Exam Pattern & Pacing Examples" },
                        { href: "/blog/gpat-2027-syllabus-subject-wise-weightage-books/", label: "GPAT 2027 Weightage & Recommended Books Guide" },
                    ].map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className="flex min-h-[46px] items-center justify-between gap-2 rounded-xl border border-[#DCE5FF] bg-white px-4 py-3 font-sans text-[13px] font-bold text-[#1A2B6B] transition-colors hover:border-[#4C6EF5] hover:text-[#4C6EF5]"
                        >
                            <span>{item.label}</span>
                            <ArrowRight size={15} className="shrink-0" aria-hidden="true" />
                        </Link>
                    ))}
                </div>
            </section>

            {/* APP DOWNLOAD BANNER */}
            <div className="mt-8">
                <PlayStoreBanner campaign="gpat_priority_map_blog" variant="compact" />
            </div>

            {/* FAQs */}
            <section className="mt-12" id="faqs">
                <h2 className="font-display text-[22px] font-extrabold text-[#1A2B6B] sm:text-[26px]">
                    Frequently Asked Questions
                </h2>
                <div className="mt-4 space-y-3">
                    {FAQS.map((faq) => (
                        <div
                            key={faq.q}
                            className="rounded-2xl border border-[#E0E8FF] bg-white p-4 sm:p-5"
                        >
                            <h3 className="font-display text-[15.5px] font-extrabold text-[#1A2B6B]">
                                {faq.q}
                            </h3>
                            <p className="mt-2 font-sans text-[13.5px] leading-relaxed text-[#334155]">
                                {faq.a}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Verification & Official References */}
            <footer className="mt-10 rounded-2xl border border-[#E0E8FF] bg-white p-5 font-sans text-[13px] leading-relaxed text-[#475569]">
                <div className="flex items-start gap-2.5">
                    <ShieldCheck size={18} className="mt-0.5 shrink-0 text-[#059669]" aria-hidden="true" />
                    <div>
                        <p className="font-bold text-[#1A2B6B]">References &amp; Editorial Note</p>
                        <p className="mt-1">
                            Group-level blueprint splits reference the official NBEMS GPAT 2026 pattern published by{" "}
                            <cite>
                                <a
                                    href="https://natboard.edu.in"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-0.5 font-semibold text-[#1D4ED8] underline"
                                >
                                    natboard.edu.in <ExternalLink size={11} aria-hidden="true" />
                                </a>
                            </cite>
                            . B.Pharm curriculum alignment follows{" "}
                            <cite>
                                <a
                                    href="https://pci.gov.in"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-0.5 font-semibold text-[#1D4ED8] underline"
                                >
                                    pci.gov.in <ExternalLink size={11} aria-hidden="true" />
                                </a>
                            </cite>
                            . PharmaCode is an independent study resource for pharmacy students. Always verify final exam dates, eligibility, and cutoffs from the official NBEMS bulletin.
                        </p>
                        <p className="mt-2 inline-flex items-center gap-1.5 text-[12px] text-[#059669] font-semibold">
                            <CheckCircle2 size={13} aria-hidden="true" />
                            Verified against the 23-page PharmaCode GPAT 2027 Priority Guide PDF · Last updated 2 Jan 2027
                        </p>
                    </div>
                </div>
            </footer>
        </article>
    );
}
