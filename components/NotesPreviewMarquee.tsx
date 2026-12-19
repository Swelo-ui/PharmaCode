"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, ShieldCheck } from "lucide-react";
import { SEM1_PREVIEWS } from "@/lib/sem1-previews";

interface BeltSlide {
    id: string;
    code: string;
    subjectName: string;
    slug: string;
    topic: string;
    imageUrl: string;
    pdfPageNumber: number;
}

const SUBJECT_META: Record<string, { name: string; slug: string; pickIndices: [number, number] }> = {
    BP101T: {
        name: "Python Programming",
        slug: "bp101t-basics-of-python-programming-for-pharmaceutical-sciences",
        pickIndices: [1, 3],
    },
    BP102T: {
        name: "General Pharmacy",
        slug: "bp102t-general-pharmacy",
        pickIndices: [2, 3],
    },
    BP103T: {
        name: "Healthcare Psychology",
        slug: "bp103t-healthcare-psychology-and-communication-skills",
        pickIndices: [1, 3],
    },
    BP104T: {
        name: "Human Anatomy & Physiology I",
        slug: "bp104t-human-anatomy-physiology-and-pathophysiology-i",
        pickIndices: [1, 2],
    },
    BP105T: {
        name: "Pharmacognosy",
        slug: "bp105t-introduction-to-pharmacognosy",
        pickIndices: [1, 4],
    },
    BP106T: {
        name: "Inorganic & Analytical Chem",
        slug: "bp106t-pharmaceutical-inorganic-and-analytical-chemistry",
        pickIndices: [2, 3],
    },
};

const BELT_SLIDES: BeltSlide[] = Object.entries(SUBJECT_META).flatMap(([code, meta]) => {
    const preview = SEM1_PREVIEWS[code];
    if (!preview) return [];
    return meta.pickIndices
        .map((idx) => preview.pages[idx])
        .filter(Boolean)
        .map((page) => ({
            id: `${code}-${page.pageNumber}`,
            code,
            subjectName: meta.name,
            slug: meta.slug,
            topic: page.topic,
            imageUrl: page.imageUrl,
            pdfPageNumber: page.pdfPageNumber,
        }));
});

function PreviewSlideCard({ slide, isDuplicate = false }: { slide: BeltSlide; isDuplicate?: boolean }) {
    return (
        <Link
            href={`/syllabus/semester-1/${slide.slug}/#notes-preview`}
            tabIndex={isDuplicate ? -1 : undefined}
            onContextMenu={(e) => e.preventDefault()}
            onDragStart={(e) => e.preventDefault()}
            style={{ WebkitTouchCallout: "none" }}
            className="group/card relative w-[184px] sm:w-[220px] shrink-0 rounded-[16px] bg-white border border-[#DDE6FF] overflow-hidden shadow-xs hover:shadow-md hover:border-[#4C6EF5] transition-all duration-200 select-none block"
        >
            <div className="relative aspect-[3/4] w-full bg-[#F1F5F9] overflow-hidden">
                <Image
                    src={slide.imageUrl}
                    alt={`${slide.code} ${slide.subjectName}: ${slide.topic}`}
                    title={`${slide.code}: ${slide.topic}`}
                    width={220}
                    height={311}
                    sizes="(max-width: 640px) 184px, 220px"
                    quality={65}
                    loading="lazy"
                    draggable={false}
                    className="w-full h-full object-cover object-top pointer-events-none select-none transition-transform duration-300 group-hover/card:scale-[1.03]"
                />
                <div aria-hidden="true" className="absolute inset-0 z-10 bg-transparent" />
                <span className="absolute top-2 left-2 z-20 rounded-[6px] bg-[#1A2B6B]/90 px-2 py-0.5 font-mono text-[10px] font-bold text-white">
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
                        Semester 1 Notes Preview
                    </div>
                    <h2
                        id="sem1-notes-belt-heading"
                        className="font-display text-[26px] sm:text-[34px] font-black text-[#1A2B6B] leading-tight"
                    >
                        Sample Pages From Sem 1 Notes
                    </h2>
                    <p className="font-sans text-[14px] sm:text-[15px] text-[#50658A] mt-2 max-w-[600px] mx-auto text-center">
                        Tap any page to preview diagrams and theory from BP101T to BP106T. Full 5-unit PDFs are free in the PharmaCode app.
                    </p>
                </div>

                <Link
                    href="/syllabus/semester-1/"
                    className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-[12px] bg-white border border-[#C7D2FE] px-5 py-2.5 text-[13px] font-bold text-[#1A2B6B] hover:bg-[#EEF2FF] hover:border-[#4C6EF5] transition-colors shrink-0 font-sans mt-1"
                >
                    Browse Sem 1 Subjects
                    <ArrowRight size={14} className="text-[#3B5BDB]" />
                </Link>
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
                <span>Diagram-rich Sem 1 sample notes · Hover to pause · Full offline PDFs on Google Play</span>
            </div>
        </section>
    );
}
