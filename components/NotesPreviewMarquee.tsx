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
    slug: string;
    topic: string;
    imageUrl: string;
    pdfPageNumber: number;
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
        slug: meta.slug,
        topic: page.topic,
        imageUrl: page.imageUrl,
        pdfPageNumber: page.pdfPageNumber,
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

function PreviewSlideCard({ slide, isDuplicate = false }: { slide: BeltSlide; isDuplicate?: boolean }) {
    return (
        <Link
            href={`/syllabus/semester-${slide.semNum}/${slide.slug}/#notes-preview`}
            tabIndex={isDuplicate ? -1 : undefined}
            onContextMenu={(e) => e.preventDefault()}
            onDragStart={(e) => e.preventDefault()}
            style={{ WebkitTouchCallout: "none" }}
            className="group/card relative w-[184px] sm:w-[220px] shrink-0 rounded-[16px] bg-white border border-[#DDE6FF] overflow-hidden shadow-xs hover:shadow-md hover:border-[#4C6EF5] transition-all duration-200 select-none block"
        >
            <div className="relative aspect-[3/4] w-full bg-[#F1F5F9] overflow-hidden">
                <Image
                    src={slide.imageUrl}
                    alt={`Free B.Pharm Semester ${slide.semNum} Notes PDF: ${slide.subjectName} (${slide.code}) — ${slide.topic}`}
                    title={`${slide.subjectName} (${slide.code}) B.Pharm Handwritten Notes`}
                    width={220}
                    height={311}
                    sizes="(max-width: 640px) 184px, 220px"
                    unoptimized
                    loading={isDuplicate ? "lazy" : "eager"}
                    draggable={false}
                    className="w-full h-full object-cover object-top pointer-events-none select-none transition-transform duration-300 group-hover/card:scale-[1.03]"
                />
                <div aria-hidden="true" className="absolute inset-0 z-10 bg-transparent" />
                <span
                    className={`absolute top-2 left-2 z-20 rounded-[6px] px-2 py-0.5 font-mono text-[10px] font-bold text-white ${
                        slide.semNum === 2 ? "bg-[#059669]/95" : "bg-[#1A2B6B]/90"
                    }`}
                >
                    {slide.code} · p.{slide.pdfPageNumber}
                </span>
            </div>

            <div className="p-3 bg-white border-t border-[#F0F4FF]">
                <p className="font-display font-bold text-[12px] sm:text-[13px] text-[#1A2B6B] line-clamp-1">
                    {slide.subjectName}
                </p>
                <p className="font-sans text-[11px] text-[#50658A] line-clamp-1 mt-0.5">
                    {slide.topic}
                </p>
                <span className="mt-1.5 inline-flex items-center gap-1 font-sans text-[11px] font-bold text-[#3B5BDB] group-hover/card:underline">
                    Preview notes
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
            onContextMenu={(e) => e.preventDefault()}
            className="py-10 sm:py-14 bg-[#F8FAFF] border-y border-[#E8EDFF] overflow-hidden print:hidden"
        >
            <div className="mx-auto max-w-[1080px] px-4 sm:px-8 mb-7 sm:mb-9 text-center flex flex-col items-center gap-3">
                <div className="flex flex-col items-center">
                    <div className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold bg-[#EEF2FF] text-[#3B5BDB] border border-[#C7D2FE] mb-2.5 font-sans">
                        <BookOpen size={12} />
                        Semester 1 &amp; 2 Notes Preview
                    </div>
                    <h2
                        id="sem1-notes-belt-heading"
                        className="font-display text-[26px] sm:text-[34px] font-black text-[#1A2B6B] leading-tight"
                    >
                        Free B.Pharm Notes PDF Preview (Sem 1 &amp; Sem 2)
                    </h2>
                    <p className="font-sans text-[14px] sm:text-[15px] text-[#50658A] mt-2 max-w-[640px] mx-auto text-center">
                        Handwritten diagrams, tables, and exam-ready theory aligned with the PCI NEP 2020 new syllabus. Tap any page to preview BP101T–BP106T and BP201T–BP206T notes free.
                    </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-2.5 mt-1">
                    <Link
                        href="/syllabus/semester-1/"
                        className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-[12px] bg-white border border-[#C7D2FE] px-5 py-2.5 text-[13px] font-bold text-[#1A2B6B] hover:bg-[#EEF2FF] hover:border-[#4C6EF5] transition-colors shrink-0 font-sans"
                    >
                        Browse Sem 1
                        <ArrowRight size={14} className="text-[#3B5BDB]" />
                    </Link>
                    <Link
                        href="/syllabus/semester-2/"
                        className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-[12px] bg-[#10B981] hover:bg-[#059669] px-5 py-2.5 text-[13px] font-bold text-white transition-colors shrink-0 font-sans"
                    >
                        Browse Sem 2
                        <ArrowRight size={14} />
                    </Link>
                </div>
            </div>

            {/* Smooth sliding belt (pauses on hover) */}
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

            <div className="mx-auto max-w-[1080px] px-4 sm:px-8 mt-5 flex items-center justify-center gap-2 text-[11.5px] sm:text-[12px] font-semibold text-[#64748B] font-sans">
                <ShieldCheck size={14} className="text-[#10B981] shrink-0" />
                <span>Diagram-rich Sem 1 &amp; Sem 2 sample notes · Hover to pause · Full offline PDFs on Google Play</span>
            </div>
        </section>
    );
}
