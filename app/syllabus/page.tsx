import type { Metadata } from "next";
import Link from "next/link";
import { SEMESTERS, TOTAL_CREDITS, TOTAL_SUBJECTS } from "@/lib/syllabus";
import { SemCard } from "@/components/SemCard";
import { Breadcrumb } from "@/components/Breadcrumb";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, faqSchema, webPageSpeakableSchema } from "@/lib/schema";
import { absUrl, buildSocialMetadata } from "@/lib/site";
import { PlayStoreBanner } from "@/components/PlayStoreBanner";

export const metadata: Metadata = {
    title: "B.Pharm Syllabus All 8 Semesters (PCI)",
    description: `Complete B.Pharm & B.Pharmacy PCI syllabus for all 8 semesters (${TOTAL_SUBJECTS}+ subjects, ${TOTAL_CREDITS} credits). Updated 2026 curriculum & free notes PDF.`,
    keywords: [
        "B.Pharm syllabus",
        "B Pharmacy syllabus all semesters",
        "PCI B.Pharm syllabus PDF",
        "B.Pharm new syllabus 2026",
        "B.Pharm syllabus NEP 2020",
        "B.Pharm 1st semester syllabus",
        "B.Pharm 2nd semester syllabus",
        "B.Pharm 3rd semester syllabus",
        "B.Pharm 4th semester syllabus",
        "B.Pharm 5th semester syllabus",
        "B.Pharm 6th semester syllabus",
        "B.Pharm 7th semester syllabus",
        "B.Pharm 8th semester syllabus",
        "pharmacy syllabus 2025 2026",
        "B.Pharm subjects list semester wise",
        "B.Pharm credits semester wise",
        "new pharmacy syllabus India",
        "B.Pharm Python programming syllabus",
        "B.Pharm AI machine learning subjects",
        "GPAT syllabus B.Pharm",
    ],
    alternates: { canonical: absUrl("/syllabus/") },
    ...buildSocialMetadata({
        title: "B.Pharm Syllabus All 8 Semesters (PCI) | PharmaCode",
        description: `All ${TOTAL_SUBJECTS}+ PCI B.Pharm subjects across 8 semesters (${TOTAL_CREDITS} credits) with updated 2026 curriculum, Python, AI & free unit notes.`,
        path: "/syllabus/",
        imageAlt: "PharmaCode B.Pharm PCI Syllabus All 8 Semesters",
    }),
};

const STATS: [string, string, string, string][] = [
    ["8", "Semesters", "#EEF2FF", "#4C6EF5"],
    [String(TOTAL_CREDITS), "Credits", "#F0FDF4", "#15803D"],
    [`${TOTAL_SUBJECTS}+`, "Subjects", "#FFF7ED", "#C2410C"],
    ["Free", "Downloads", "#FAF5FF", "#7E22CE"],
];

export default function SyllabusPage() {
    const breadcrumbs = [
        { name: "Home", href: "/" },
        { name: "Syllabus", href: "/syllabus/" },
    ];

    const faqs = [
        {
            q: "What is B.Pharm NEP 2020 syllabus?",
            a: "B.Pharm NEP 2020 (National Education Policy 2020) is the latest PCI-approved curriculum for Bachelor of Pharmacy in India. It covers 8 semesters with modern subjects like Python Programming, Machine Learning, AI in Pharmacy, Biopharmaceutics, and mandatory internships. Total credits are structured semester-wise.",
        },
        {
            q: "How many semesters are there in B.Pharm NEP 2020?",
            a: "B.Pharm NEP 2020 has 8 semesters spread over 4 years. Each semester has theory subjects, practical subjects, and some semesters include mandatory internships or research projects.",
        },
        {
            q: "Is Python compulsory in B.Pharm NEP 2020?",
            a: "Yes, BP101T (Basics of Python Programming for Pharmaceutical Sciences) is compulsory in Semester 1 of B.Pharm NEP 2020. Python, Machine Learning (Sem 3), and AI Applications in Pharmaceutical Sciences (Sem 6) are key new-age subjects integrated throughout the curriculum.",
        },
        {
            q: "Where can I download B.Pharm NEP 2020 notes for free?",
            a: "PharmaCode provides free unit-wise B.Pharm & B.Pharmacy notes PDF for all 8 semesters as per the latest PCI syllabus. Browse by semester or subject on the Notes page to access PDFs and study material.",
        },
        {
            q: "What subjects are there in B.Pharm Semester 1 NEP 2020?",
            a: "B.Pharm Semester 1 NEP 2020 includes: BP101T Python Programming, BP102T General Pharmacy, BP103T Healthcare Psychology & Communication Skills, BP104T Human Anatomy Physiology & Pathophysiology I, BP105T Introduction to Pharmacognosy, and BP106T Pharmaceutical Inorganic & Analytical Chemistry.",
        },
    ];

    return (
        <div className="mx-auto w-full max-w-[960px] px-5 sm:px-8 py-8 sm:py-10">
            <JsonLd data={breadcrumbSchema(breadcrumbs)} />
            <JsonLd data={webPageSpeakableSchema("/syllabus/", ["h1", ".faq-answer"])} />
            <JsonLd data={faqSchema(faqs)} />
            <Breadcrumb items={breadcrumbs} />


            <h1 className="fade-up mb-2.5 font-display text-[26px] sm:text-[36px] font-black text-primary leading-tight">
                B.Pharm Complete Syllabus — PCI 8 Semesters
            </h1>
            <p className="fade-up fade-up-1 mb-7 max-w-[600px] font-sans text-[14px] sm:text-[15px] text-[#6B7FA3]">
                Latest PCI curriculum (NEP 2020 · 2026 Batch) · 8 Semesters · {TOTAL_CREDITS} Total Credits ·
                Python, ML &amp; AI integrated from Semester 1
            </p>

            {/* Stats pills */}
            <div className="mb-9 flex flex-wrap gap-2 sm:gap-2.5">
                {STATS.map(([n, l, bg, c], i) => (
                    <div
                        key={l}
                        className={`scale-in fade-up-${i + 1} rounded-[12px] py-2.5 px-3 sm:px-5 text-center flex-1 sm:flex-none`}
                        style={{ background: bg, minWidth: "clamp(72px, 18vw, 88px)" }}
                    >
                        <div className="font-display text-[18px] sm:text-[22px] font-black" style={{ color: c }}>{n}</div>
                        <div className="font-sans text-[10px] sm:text-[11px] text-[#9CA3AF]">{l}</div>
                    </div>
                ))}
            </div>

            {/* Play Store Sem 1 Free Notes Banner */}
            <div className="mb-9">
                <PlayStoreBanner variant="sem1" />
            </div>

            {/* Semester grid */}
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 mb-12">
                {SEMESTERS.map((s, i) => (
                    <div key={s.num} className={`fade-up fade-up-${Math.min(i + 1, 8)}`}>
                        <SemCard sem={s} />
                    </div>
                ))}
            </div>

            {/* Complete Subject Index (1-click crawl depth to all 88 subjects) */}
            <section className="rounded-[20px] border border-[#E8EDFF] bg-white p-5 sm:p-7 shadow-sm">
                <div className="text-center mb-6">
                    <h2 className="font-display text-[20px] sm:text-[24px] font-black text-primary mb-1.5">
                        Complete B.Pharm Subject Directory (All {TOTAL_SUBJECTS} Subjects)
                    </h2>
                    <p className="font-sans text-[13px] text-[#6B7FA3] max-w-[600px] mx-auto">
                        Direct links to every theory, practical, elective, internship, and research syllabus page across Semesters 1 to 8.
                    </p>
                </div>

                <div className="space-y-6">
                    {SEMESTERS.map((sem) => (
                        <div key={sem.num} className="border-t border-[#F0F4FF] pt-5 first:border-t-0 first:pt-0">
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                                <Link
                                    href={`/syllabus/semester-${sem.num}/`}
                                    className="font-display text-[16px] font-extrabold text-primary hover:text-secondary transition-colors"
                                >
                                    Semester {sem.num} — {sem.label}
                                </Link>
                                <span
                                    className="rounded-full px-2.5 py-0.5 font-sans text-[11px] font-bold"
                                    style={{ background: sem.bg, color: sem.color }}
                                >
                                    {sem.subjects.length} Subjects · {sem.credits} Credits
                                </span>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                {sem.subjects.map((sub) => (
                                    <Link
                                        key={sub.code}
                                        href={`/syllabus/semester-${sem.num}/${sub.slug}/`}
                                        className="flex items-center gap-2.5 rounded-[10px] border border-[#E8EDFF] bg-[#FAFBFF] px-3 py-2.5 hover:bg-[#EEF2FF] hover:border-[#C7D7FE] transition-colors"
                                    >
                                        <span
                                            className="shrink-0 font-mono text-[10px] font-bold px-2 py-0.5 rounded-[5px]"
                                            style={{ background: sem.bg, color: sem.color }}
                                        >
                                            {sub.code}
                                        </span>
                                        <span className="font-sans text-[12.5px] font-semibold text-[#1A2B6B] leading-snug line-clamp-1">
                                            {sub.name}
                                        </span>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Visible FAQs matching FAQPage JSON-LD for AEO/GEO parity */}
            <section className="mt-10 rounded-[18px] border border-[#E8EDFF] bg-white p-6">
                <h2 className="mb-4 text-center font-display text-[19px] sm:text-[22px] font-black text-primary">
                    B.Pharm NEP 2020 Syllabus — Frequently Asked Questions
                </h2>
                <div className="space-y-4">
                    {faqs.map((f) => (
                        <div key={f.q} className="border-b border-[#F0F4FF] pb-4 last:border-b-0 last:pb-0">
                            <h3 className="font-display text-[15px] font-extrabold text-primary mb-1.5">
                                {f.q}
                            </h3>
                            <p className="faq-answer font-sans text-[13.5px] leading-[1.65] text-[#4B5563]">
                                {f.a}
                            </p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
