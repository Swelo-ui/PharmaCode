"use client";

import { useState } from "react";
import Image from "next/image";
import { BookOpen, ChevronLeft, ChevronRight, ShieldCheck } from "lucide-react";
import type { Sem1SubjectPreview } from "@/lib/sem1-previews";

interface NotesPreviewSectionProps {
    preview: Sem1SubjectPreview;
    subjectName: string;
    semColor: string;
    semBg: string;
    semNum?: number;
}

export function NotesPreviewSection({
    preview,
    subjectName,
    semColor,
    semBg,
    semNum = 1,
}: NotesPreviewSectionProps) {
    const [activeIndex, setActiveIndex] = useState(0);
    const totalPreview = preview.pages.length;
    const currentPage = preview.pages[activeIndex] ?? preview.pages[0];

    const handlePrev = () => {
        setActiveIndex((prev) => (prev > 0 ? prev - 1 : prev));
    };

    const handleNext = () => {
        setActiveIndex((prev) => (prev < totalPreview - 1 ? prev + 1 : prev));
    };

    return (
        <section
            id="notes-preview"
            aria-label={`${preview.subjectCode} Sample Notes Preview`}
            onContextMenu={(e) => e.preventDefault()}
            style={{ WebkitTouchCallout: "none" }}
            className="mb-8 rounded-[20px] bg-white border border-[#E8EDFF] shadow-sm overflow-hidden select-none print:hidden"
        >
            {/* Header */}
            <div
                className="px-4 sm:px-6 py-4 border-b border-[#E8EDFF] flex flex-col gap-3"
                style={{ background: semBg }}
            >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1.5">
                            <span
                                className="inline-flex items-center gap-1 font-mono text-[10px] font-bold px-2 py-[3px] rounded-[6px] text-white"
                                style={{ background: semColor }}
                            >
                                <BookOpen size={11} />
                                SAMPLE NOTES PREVIEW
                            </span>
                            <span className="inline-flex items-center gap-1 font-sans text-[11px] font-semibold text-[#1A2B6B]">
                                <ShieldCheck size={13} className="text-[#10B981] shrink-0" />
                                {totalPreview} Best Diagram &amp; Theory Pages ({preview.totalUnitPages} pages in Unit 1)
                            </span>
                        </div>
                        <h2 className="font-display font-extrabold text-[17px] sm:text-[19px] text-[#1A2B6B] leading-snug break-words">
                            {preview.subjectCode} {subjectName} — Semester {semNum} sample pages
                        </h2>
                    </div>
                </div>

                {/* Page selector pills — wraps cleanly on small Android screens */}
                <div className="flex flex-wrap items-center gap-2">
                    {preview.pages.map((p, idx) => {
                        const isActive = idx === activeIndex;
                        return (
                            <button
                                key={p.pageNumber}
                                type="button"
                                onClick={() => setActiveIndex(idx)}
                                aria-label={`View ${preview.subjectCode} preview ${p.label}: ${p.topic}`}
                                aria-pressed={isActive}
                                className="min-h-[44px] min-w-[44px] px-3 sm:px-3.5 rounded-[10px] font-sans text-[12px] font-bold transition-all duration-150 cursor-pointer"
                                style={
                                    isActive
                                        ? { background: "#1A2B6B", color: "#FFFFFF" }
                                        : {
                                              background: "#FFFFFF",
                                              color: "#1A2B6B",
                                              border: "1px solid #DDE6FF",
                                          }
                                }
                            >
                                {p.label}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Protected Page Viewer */}
            <div className="p-3 sm:p-5 bg-[#F8FAFF]">
                <figure
                    onContextMenu={(e) => e.preventDefault()}
                    onDragStart={(e) => e.preventDefault()}
                    style={{ WebkitTouchCallout: "none" }}
                    className="relative mx-auto max-w-[740px] rounded-[14px] overflow-hidden border border-[#DDE6FF] bg-white shadow-sm select-none"
                >
                    <div className="relative w-full">
                        <Image
                            key={currentPage.imageUrl}
                            src={currentPage.imageUrl}
                            alt={`B.Pharm Semester ${semNum} sample page: ${subjectName} (${preview.subjectCode}) — ${currentPage.topic}`}
                            title={`${subjectName} (${preview.subjectCode}) Handwritten Notes — ${currentPage.topic}`}
                            width={1200}
                            height={1699}
                            sizes="(max-width: 768px) 95vw, 740px"
                            unoptimized
                            priority={activeIndex === 0}
                            draggable={false}
                            className="w-full h-auto block pointer-events-none select-none"
                        />

                        {/* Transparent anti-copy / anti-drag shield */}
                        <div
                            aria-hidden="true"
                            className="absolute inset-0 z-10 bg-transparent"
                            onContextMenu={(e) => e.preventDefault()}
                        />

                        {/* Top-left page indicator badge */}
                        <div
                            aria-hidden="true"
                            className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 z-20 rounded-[8px] bg-[#1A2B6B]/85 backdrop-blur-sm px-2.5 py-1 text-[10px] font-mono font-bold text-white tracking-wide pointer-events-none"
                        >
                            {preview.subjectCode} · PDF p.{currentPage.pdfPageNumber} ({activeIndex + 1}/{totalPreview})
                        </div>
                    </div>

                    <figcaption className="px-3.5 py-2.5 bg-white border-t border-[#E8EDFF] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                        <span className="font-display font-bold text-[12px] sm:text-[13px] text-[#1A2B6B] leading-snug">
                            Topic: {currentPage.topic}
                        </span>
                        <span className="font-mono text-[10px] sm:text-[11px] text-[#6B7FA3] shrink-0">
                            PCI NEP 2020 Study Notes
                        </span>
                    </figcaption>
                </figure>

                {/* Prev / Next Controls */}
                <div className="mx-auto max-w-[740px] flex items-center justify-between gap-2 sm:gap-3 mt-3">
                    <button
                        type="button"
                        onClick={handlePrev}
                        disabled={activeIndex === 0}
                        aria-label="Previous preview page"
                        className="min-h-[44px] px-3.5 sm:px-4 rounded-[10px] flex items-center gap-1.5 font-sans text-[12px] sm:text-[13px] font-bold bg-white border border-[#DDE6FF] text-[#1A2B6B] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#F0F4FF] transition-colors cursor-pointer"
                    >
                        <ChevronLeft size={16} />
                        Prev
                    </button>

                    <span className="font-mono text-[11px] sm:text-[12px] font-semibold text-[#6B7FA3] text-center">
                        Page {activeIndex + 1} of {totalPreview}
                    </span>

                    <button
                        type="button"
                        onClick={handleNext}
                        disabled={activeIndex === totalPreview - 1}
                        aria-label="Next preview page"
                        className="min-h-[44px] px-3.5 sm:px-4 rounded-[10px] flex items-center gap-1.5 font-sans text-[12px] sm:text-[13px] font-bold bg-white border border-[#DDE6FF] text-[#1A2B6B] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#F0F4FF] transition-colors cursor-pointer"
                    >
                        Next
                        <ChevronRight size={16} />
                    </button>
                </div>

                {/* All 5 Preview Pages Thumbnail Strip (all 5 images stay in DOM for Google Image indexing + quick tap) */}
                <div className="mx-auto max-w-[740px] mt-4">
                    <p className="font-sans text-[11px] font-bold uppercase tracking-wider text-[#6B7FA3] mb-2">
                        Jump to a Sample Page
                    </p>
                    <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                        {preview.pages.map((p, idx) => {
                            const isActive = idx === activeIndex;
                            return (
                                <button
                                    key={p.pageNumber}
                                    type="button"
                                    onClick={() => setActiveIndex(idx)}
                                    onContextMenu={(e) => e.preventDefault()}
                                    aria-label={`Jump to ${preview.subjectCode} ${p.label}: ${p.topic}`}
                                    className={`group relative rounded-[10px] overflow-hidden border bg-white text-left transition-all cursor-pointer min-h-[44px] ${
                                        isActive
                                            ? "border-[#1A2B6B] ring-2 ring-[#4C6EF5]/40 shadow-sm"
                                            : "border-[#DDE6FF] hover:border-[#4C6EF5]"
                                    }`}
                                >
                                    <div className="relative aspect-[3/4] w-full bg-[#F1F5F9] overflow-hidden">
                                        <Image
                                            src={p.imageUrl}
                                            alt={`B.Pharm Sem ${semNum} ${subjectName} (${preview.subjectCode}) handwritten notes: ${p.topic}`}
                                            title={`${subjectName} (${preview.subjectCode}) Notes — ${p.topic}`}
                                            width={240}
                                            height={340}
                                            sizes="(max-width: 640px) 105px, 145px"
                                            unoptimized
                                            loading="eager"
                                            draggable={false}
                                            className="w-full h-full object-cover object-top pointer-events-none select-none"
                                        />
                                        <div aria-hidden="true" className="absolute inset-0 z-10 bg-transparent" />
                                    </div>
                                    <div className="px-2 py-1.5 bg-white border-t border-[#F0F4FF]">
                                        <p className="font-mono text-[10px] font-bold text-[#1A2B6B] truncate">
                                            {p.label} · p.{p.pdfPageNumber}
                                        </p>
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* AEO / GEO Topic Coverage Summary */}
            <div className="px-4 sm:px-6 py-3.5 bg-white border-t border-[#E8EDFF]">
                <h3 className="font-display font-bold text-[13px] sm:text-[14px] text-[#1A2B6B] mb-1.5">
                    What is included in {preview.subjectCode} {preview.unitLabel} sample notes?
                </h3>
                <p className="answer-block font-sans text-[12px] sm:text-[12.5px] text-[#475569] leading-[1.6]">
                    These {totalPreview} sample pages from {preview.subjectCode} ({subjectName}) show{" "}
                    {preview.pages.map((p) => p.topic).join(", ")}. These images are a preview, not a complete PDF. You can read them here without installing the app.
                </p>
            </div>
        </section>
    );
}
