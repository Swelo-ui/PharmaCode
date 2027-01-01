"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, ShieldCheck } from "lucide-react";
import { SEM1_PREVIEWS } from "@/lib/sem1-previews";
import { SEM2_PREVIEWS } from "@/lib/sem2-previews";

interface BeltSlide {
    id: string;
    semNum: 1 | 2;
    code: string;
    subjectName: string;
    topic: string;
    imageUrl: string;
    pdfPageNumber: number;
    href: string;
    kind: "notes" | "practical";
}

const SEM1_META: Record<string, { name: string; slug: string; pickIndex: number }> = {
    BP101T: {
        name: "Python Programming",
        slug: "bp101t-basics-of-python-programming-for-pharmaceutical-sciences",
        pickIndex: 3,
    },
    BP102T: {
        name: "General Pharmacy",
        slug: "bp102t-general-pharmacy",
        pickIndex: 2,
    },
    BP103T: {
        name: "Healthcare Psychology",
        slug: "bp103t-healthcare-psychology-and-communication-skills",
        pickIndex: 1,
    },
    BP104T: {
        name: "Human Anatomy & Physiology I",
        slug: "bp104t-human-anatomy-physiology-and-pathophysiology-i",
        pickIndex: 1,
    },
    BP105T: {
        name: "Pharmacognosy",
        slug: "bp105t-introduction-to-pharmacognosy",
        pickIndex: 1,
    },
    BP106T: {
        name: "Inorganic & Analytical Chem",
        slug: "bp106t-pharmaceutical-inorganic-and-analytical-chemistry",
        pickIndex: 2,
    },
};

const SEM2_META: Record<string, { name: string; slug: string; pickIndex: number }> = {
    BP201T: {
        name: "Applied Biostatistics",
        slug: "bp201t-applied-biostatistics-and-data-analytics-for-pharmaceutical-sciences",
        pickIndex: 2,
    },
    BP202T: {
        name: "Biochemistry",
        slug: "bp202t-biochemistry",
        pickIndex: 3,
    },
    BP203T: {
        name: "Human Anatomy & Physiology II",
        slug: "bp203t-human-anatomy-physiology-and-pathophysiology-ii",
        pickIndex: 1,
    },
    BP204T: {
        name: "Pharmaceutical Organic Chem",
        slug: "bp204t-pharmaceutical-organic-chemistry",
        pickIndex: 4,
    },
    BP205T: {
        name: "Pharmacognosy & Phytochem",
        slug: "bp205t-pharmacognosy-and-phytochemistry",
        pickIndex: 0,
    },
    BP206T: {
        name: "Physical Pharmaceutics",
        slug: "bp206t-physical-pharmaceutics",
        pickIndex: 0,
    },
};

function buildSlide(
    semNum: 1 | 2,
    code: string,
    meta: { name: string; slug: string; pickIndex: number }
): BeltSlide | null {
    const source = semNum === 1 ? SEM1_PREVIEWS : SEM2_PREVIEWS;
    const preview = source[code];
    const page = preview?.pages[meta.pickIndex];
    if (!preview || !page) return null;
    return {
        id: `${code}-${page.pageNumber}`,
        semNum,
        code,
        subjectName: meta.name,
        topic: page.topic,
        imageUrl: page.imageUrl,
        pdfPageNumber: page.pdfPageNumber,
        href: `/syllabus/semester-${semNum}/${meta.slug}/#notes-preview`,
        kind: "notes",
    };
}

// Alternate Sem 2 and Sem 1 slides so students immediately discover both semesters
const sem1Entries = Object.entries(SEM1_META);
const sem2Entries = Object.entries(SEM2_META);
const BELT_SLIDES: BeltSlide[] = sem1Entries.flatMap(([code1, meta1], i) => {
    const s1 = buildSlide(1, code1, meta1);
    const entry2 = sem2Entries[i];
    const s2 = entry2 ? buildSlide(2, entry2[0], entry2[1]) : null;
    return [s2, s1].filter((x): x is BeltSlide => x !== null);
});

const PRACTICAL_SLIDES: BeltSlide[] = [
    {
        id: "bp109p-microscope",
        semNum: 1,
        code: "BP109P",
        subjectName: "HAPP-I (Practical)",
        topic: "Compound Microscope Parts",
        imageUrl: "/images/bp109p-preview/bp109p-compound-microscope-parts-diagram-preview.webp",
        pdfPageNumber: 6,
        href: "/blog/bp109p-happ-1-practical-file-pdf/#preview",
        kind: "practical",
    },
    {
        id: "bp110p-leaf-anatomy",
        semNum: 1,
        code: "BP110P",
        subjectName: "Pharmacognosy (Practical)",
        topic: "Leaf Tissue Cross-Section",
        imageUrl: "/images/bp110p-preview/bp110p-morphology-leaf-tissue-cross-section-diagram.webp",
        pdfPageNumber: 6,
        href: "/blog/bp110p-pharmacognosy-practical-file-pdf/#preview",
        kind: "practical",
    },
    {
        id: "bp108p-soler",
        semNum: 1,
        code: "BP108P",
        subjectName: "Healthcare Psych (Practical)",
        topic: "SOLER Active Listening Diagram",
        imageUrl: "/images/bp108p-preview/bp108p-soler-active-listening-posture-diagram.webp",
        pdfPageNumber: 4,
        href: "/blog/bp108p-healthcare-psychology-communication-practical-file-pdf/#preview",
        kind: "practical",
    },
    {
        id: "bp109p-heart-skin",
        semNum: 1,
        code: "BP109P",
        subjectName: "HAPP-I (Practical)",
        topic: "Heart & Skin Layers Anatomy",
        imageUrl: "/images/bp109p-preview/bp109p-human-heart-skin-layers-anatomy-preview.webp",
        pdfPageNumber: 36,
        href: "/blog/bp109p-happ-1-practical-file-pdf/#preview",
        kind: "practical",
    },
    {
        id: "bp110p-tulsi-ashwagandha",
        semNum: 1,
        code: "BP110P",
        subjectName: "Pharmacognosy (Practical)",
        topic: "Tulsi & Ashwagandha Microscopy",
        imageUrl: "/images/bp110p-preview/bp110p-tulsi-ashwagandha-powder-microscopy-preview.webp",
        pdfPageNumber: 8,
        href: "/blog/bp110p-pharmacognosy-practical-file-pdf/#preview",
        kind: "practical",
    },
    {
        id: "bp108p-spikes",
        semNum: 1,
        code: "BP108P",
        subjectName: "Healthcare Psych (Practical)",
        topic: "SPIKES Bad-News Protocol",
        imageUrl: "/images/bp108p-preview/bp108p-spikes-breaking-bad-news-protocol-preview.webp",
        pdfPageNumber: 8,
        href: "/blog/bp108p-healthcare-psychology-communication-practical-file-pdf/#preview",
        kind: "practical",
    },
    {
        id: "bp110p-turmeric-plate",
        semNum: 1,
        code: "BP110P",
        subjectName: "Pharmacognosy (Practical)",
        topic: "Turmeric Botanical Plate",
        imageUrl: "/images/bp110p-preview/bp110p-turmeric-curcuma-longa-botanical-plate-preview.webp",
        pdfPageNumber: 12,
        href: "/blog/bp110p-pharmacognosy-practical-file-pdf/#preview",
        kind: "practical",
    },
    {
        id: "bp109p-neubauer",
        semNum: 1,
        code: "BP109P",
        subjectName: "HAPP-I (Practical)",
        topic: "Neubauer Chamber Grid & Math",
        imageUrl: "/images/bp109p-preview/bp109p-improved-neubauer-chamber-grid-formula-preview.webp",
        pdfPageNumber: 16,
        href: "/blog/bp109p-happ-1-practical-file-pdf/#preview",
        kind: "practical",
    },
    {
        id: "bp110p-stomata",
        semNum: 1,
        code: "BP110P",
        subjectName: "Pharmacognosy (Practical)",
        topic: "4 Stomata Types & SI Formula",
        imageUrl: "/images/bp110p-preview/bp110p-stomatal-number-stomatal-index-formula-preview.webp",
        pdfPageNumber: 20,
        href: "/blog/bp110p-pharmacognosy-practical-file-pdf/#preview",
        kind: "practical",
    },
    {
        id: "bp108p-sbar",
        semNum: 1,
        code: "BP108P",
        subjectName: "Healthcare Psych (Practical)",
        topic: "SBAR Clinical Handover",
        imageUrl: "/images/bp108p-preview/bp108p-sbar-clinical-handover-communication-preview.webp",
        pdfPageNumber: 14,
        href: "/blog/bp108p-healthcare-psychology-communication-practical-file-pdf/#preview",
        kind: "practical",
    },
    {
        id: "bp110p-micrometry",
        semNum: 1,
        code: "BP110P",
        subjectName: "Pharmacognosy (Practical)",
        topic: "Eyepiece Micrometry Calibration",
        imageUrl: "/images/bp110p-preview/bp110p-eyepiece-micrometry-calibration-diagram-preview.webp",
        pdfPageNumber: 28,
        href: "/blog/bp110p-pharmacognosy-practical-file-pdf/#preview",
        kind: "practical",
    },
];

function PreviewSlideCard({ slide, isDuplicate = false }: { slide: BeltSlide; isDuplicate?: boolean }) {
    const isPractical = slide.kind === "practical";
    const badgeColor = isPractical
        ? "bg-[#7C3AED]/95"
        : slide.semNum === 2
            ? "bg-[#059669]/95"
            : "bg-[#1A2B6B]/90";
    const ctaText = isPractical ? "View practical" : "Preview notes";
    const ctaColor = isPractical ? "text-[#6D28D9]" : "text-[#3B5BDB]";

    return (
        <Link
            href={slide.href}
            tabIndex={isDuplicate ? -1 : undefined}
            onContextMenu={(e) => e.preventDefault()}
            onDragStart={(e) => e.preventDefault()}
            style={{ WebkitTouchCallout: "none" }}
            className={`group/card relative w-[184px] sm:w-[220px] shrink-0 rounded-[16px] bg-white border overflow-hidden shadow-xs hover:shadow-md transition-all duration-200 select-none block ${
                isPractical
                    ? "border-[#DDD6FE] hover:border-[#7C3AED]"
                    : "border-[#DDE6FF] hover:border-[#4C6EF5]"
            }`}
        >
            <div className="relative aspect-[3/4] w-full bg-[#F1F5F9] overflow-hidden">
                <Image
                    src={slide.imageUrl}
                    alt={
                        isPractical
                            ? `Free B.Pharm Practical PDF: ${slide.subjectName} (${slide.code}) — ${slide.topic}`
                            : `Free B.Pharm Semester ${slide.semNum} Notes PDF: ${slide.subjectName} (${slide.code}) — ${slide.topic}`
                    }
                    title={`${slide.subjectName} (${slide.code}) — ${slide.topic}`}
                    width={220}
                    height={311}
                    sizes="(max-width: 640px) 184px, 220px"
                    unoptimized
                    loading="lazy"
                    fetchPriority="low"
                    draggable={false}
                    className="w-full h-full object-cover object-top pointer-events-none select-none transition-transform duration-300 group-hover/card:scale-[1.03]"
                />
                <div aria-hidden="true" className="absolute inset-0 z-10 bg-transparent" />
                <span
                    className={`absolute top-2 left-2 z-20 rounded-[6px] px-2 py-0.5 font-mono text-[10px] font-bold text-white ${badgeColor}`}
                >
                    {slide.code}{slide.kind === "practical" ? ` · p.${slide.pdfPageNumber}` : " · Sample"}
                </span>
                {isPractical && (
                    <span className="absolute top-2 right-2 z-20 rounded-[6px] bg-[#1A2B6B]/85 px-1.5 py-0.5 font-sans text-[9px] font-bold uppercase tracking-wide text-white">
                        Lab
                    </span>
                )}
            </div>

            <div className="p-3 bg-white border-t border-[#F0F4FF]">
                <p className="font-display font-bold text-[12px] sm:text-[13px] text-[#1A2B6B] line-clamp-1">
                    {slide.subjectName}
                </p>
                <p className="font-sans text-[11px] text-[#50658A] line-clamp-1 mt-0.5">
                    {slide.topic}
                </p>
                <span className={`mt-1.5 inline-flex items-center gap-1 font-sans text-[11px] font-bold group-hover/card:underline ${ctaColor}`}>
                    {ctaText}
                    <ArrowRight size={12} />
                </span>
            </div>
        </Link>
    );
}

export function NotesPreviewMarquee() {
    return (
        <section
            aria-labelledby="sem1-notes-belt-heading"
            style={{ contentVisibility: "auto", containIntrinsicSize: "auto 940px" }}
            onContextMenu={(e) => e.preventDefault()}
            className="py-10 sm:py-14 bg-[#F8FAFF] border-y border-[#E8EDFF] overflow-hidden print:hidden"
        >
            <div className="mx-auto max-w-[1080px] px-4 sm:px-8 mb-7 sm:mb-9 text-center flex flex-col items-center gap-3">
                <div className="flex flex-col items-center">
                    <div className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold bg-[#EEF2FF] text-[#3B5BDB] border border-[#C7D2FE] mb-2.5 font-sans">
                        <BookOpen size={12} />
                        Semester 1 &amp; 2 Theory Notes
                    </div>
                    <h2
                        id="sem1-notes-belt-heading"
                        className="font-display text-[26px] sm:text-[34px] font-black text-[#1A2B6B] leading-tight"
                    >
                        Free B.Pharm Notes &amp; Semester 1 Practical Files
                    </h2>
                    <p className="font-sans text-[14px] sm:text-[15px] text-[#50658A] mt-2 max-w-[660px] mx-auto text-center">
                        Read unit-wise notes, download free PDFs and practise MCQs for the first two semesters. The illustrated samples below are separate from the downloadable theory notes.
                    </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-2.5 mt-1">
                    <Link
                        href="/notes/semester-1/"
                        className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-[12px] bg-white border border-[#C7D2FE] px-5 py-2.5 text-[13px] font-bold text-[#1A2B6B] hover:bg-[#EEF2FF] hover:border-[#4C6EF5] transition-colors shrink-0 font-sans"
                    >
                        Browse Sem 1
                        <ArrowRight size={14} className="text-[#3B5BDB]" />
                    </Link>
                    <Link
                        href="/notes/semester-2/"
                        className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-[12px] bg-[#047857] hover:bg-[#065F46] px-5 py-2.5 text-[13px] font-bold text-white transition-colors shrink-0 font-sans"
                    >
                        Browse Sem 2
                        <ArrowRight size={14} />
                    </Link>
                    <Link
                        href="/blog/bp109p-happ-1-practical-file-pdf/"
                        className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-[12px] bg-[#7C3AED] hover:bg-[#6D28D9] px-5 py-2.5 text-[13px] font-bold text-white transition-colors shrink-0 font-sans"
                    >
                        Free Practicals
                        <ArrowRight size={14} />
                    </Link>
                </div>
            </div>

            {/* Row 1: Sem 1 & Sem 2 Theory Notes (slides left, pauses on hover) */}
            <div
                className="group flex overflow-hidden select-none"
                style={{ "--gap": "1rem", "--duration": "52s" } as React.CSSProperties}
            >
                {[0, 1].map((pass) => (
                    <div
                        key={pass}
                        aria-hidden={pass === 1}
                        className="flex shrink-0 gap-4 pr-4 animate-marquee-left group-hover:[animation-play-state:paused]"
                    >
                        {BELT_SLIDES.map((slide) => (
                            <PreviewSlideCard key={`${pass}-${slide.id}`} slide={slide} isDuplicate={pass === 1} />
                        ))}
                    </div>
                ))}
            </div>

            {/* Row 2: Practical File Diagrams — BP108P, BP109P & BP110P (slides right, pauses on hover) */}
            <div className="mt-5 mb-2 flex items-center justify-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F3FF] border border-[#DDD6FE] px-3 py-1 font-sans text-[11px] font-bold text-[#6D28D9]">
                    Free Lab Manuals · BP108P · BP109P · BP110P Diagrams
                </span>
            </div>
            <div
                className="group flex overflow-hidden select-none"
                style={{ "--gap": "1rem", "--duration": "58s" } as React.CSSProperties}
            >
                {[0, 1].map((pass) => (
                    <div
                        key={pass}
                        aria-hidden={pass === 1}
                        className="flex shrink-0 gap-4 pr-4 animate-marquee-right group-hover:[animation-play-state:paused]"
                    >
                        {PRACTICAL_SLIDES.map((slide) => (
                            <PreviewSlideCard key={`p-${pass}-${slide.id}`} slide={slide} isDuplicate={pass === 1} />
                        ))}
                    </div>
                ))}
            </div>

            <div className="mx-auto max-w-[1080px] px-4 sm:px-8 mt-5 flex items-center justify-center gap-2 text-[11.5px] sm:text-[12px] font-semibold text-[#64748B] font-sans">
                <ShieldCheck size={14} className="text-[#10B981] shrink-0" />
                <span>Sem 1 &amp; Sem 2 theory notes · Sem 1 lab manuals · Hover to pause</span>
            </div>
        </section>
    );
}
