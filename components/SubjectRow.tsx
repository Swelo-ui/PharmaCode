"use client";
// components/SubjectRow.tsx
import { useState } from "react";
import Link from "next/link";
import { ExternalLink, Star, ChevronDown, Smartphone, FileText } from "lucide-react";
import type { Subject } from "@/lib/syllabus";
import { playStoreUrl } from "@/lib/site";

interface Props {
    subject: Subject;
    semColor: string;
    semNum: number;
}

const TYPE_META: Record<string, { label: string; bg: string; color: string }> = {
    T: { label: "Theory", bg: "#EEF2FF", color: "#3730A3" },
    P: { label: "Practical", bg: "#F0FDF4", color: "#14532D" },
    I: { label: "Internship", bg: "#FFF7ED", color: "#92400E" },
    RP: { label: "Research Project", bg: "#FAF5FF", color: "#581C87" },
};

export default function SubjectRow({ subject, semColor, semNum }: Props) {
    const [open, setOpen] = useState(false);
    const tm = TYPE_META[subject.type] ?? TYPE_META.T;
    const hasUnits = subject.units.length > 0;
    const hasSem1Notes = semNum === 1 && subject.type === "T" && /^BP10[1-6]T$/i.test(subject.code);
    const hasSem2Notes = semNum === 2 && subject.type === "T" && /^BP20[1-6]T$/i.test(subject.code);
    const notesBasePath = hasSem1Notes ? "/notes/semester-1" : hasSem2Notes ? "/notes/semester-2" : null;
    const codeSlug = subject.code.toLowerCase();

    return (
        <div
            className="rounded-[14px] overflow-hidden mb-2.5 bg-white transition-all duration-200"
            style={{
                border: `1.5px solid ${open ? semColor + "66" : "#E8EDFF"}`,
                boxShadow: open ? `0 4px 16px ${semColor}18` : "none",
            }}
        >
            {/* ── Row Header ──────────────── */}
            <div
                className="w-full text-left transition-colors duration-150 flex items-center justify-between"
                style={{ background: open ? "#F8FAFF" : "white" }}
            >
                {/* Left: Direct Link to Subject Page (always in HTML for Googlebot) */}
                <Link
                    href={`/syllabus/semester-${semNum}/${subject.slug}/`}
                    className="px-3 sm:px-4 py-3 sm:py-3.5 flex items-start sm:items-center gap-2 sm:gap-3 flex-1 min-w-0 group"
                >
                    <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2.5 flex-1 min-w-0">
                        <span
                            className="self-start shrink-0 font-mono text-[9px] sm:text-[10px] font-bold px-2 py-[3px] rounded-[6px] whitespace-nowrap"
                            style={{ background: tm.bg, color: tm.color }}
                        >
                            {subject.code}
                        </span>
                        <span
                            className="font-sans font-semibold text-[13px] sm:text-[14px] text-[#1A2B6B] leading-[1.4] min-w-0 group-hover:text-[#4C6EF5] transition-colors"
                            style={{ wordBreak: "break-word" }}
                        >
                            {subject.name}
                        </span>
                    </div>
                </Link>

                {/* Right: Badges, direct link icon, and accordion trigger */}
                <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 pr-3 sm:pr-4">
                    {subject.highlight && (
                        <span className="hidden xs:inline-flex items-center gap-0.5 font-sans text-[9px] sm:text-[10px] font-bold px-2 py-[3px] rounded-[5px] bg-[#FEF3C7] text-[#92400E] whitespace-nowrap leading-none">
                            <Star size={9} fill="currentColor" className="shrink-0" />
                            KEY
                        </span>
                    )}
                    <span className="font-sans text-[11px] font-bold px-2 py-[3px] rounded-[7px] bg-[#F0F4FF] text-[#4C6EF5] whitespace-nowrap">
                        {subject.credits}cr
                    </span>

                    {hasUnits && (
                        <Link
                            href={`/syllabus/semester-${semNum}/${subject.slug}/`}
                            className="inline-flex items-center gap-1 text-[11px] sm:text-[12px] font-semibold text-[#4C6EF5] hover:text-[#1A2B6B] px-1.5 py-1 rounded-[6px] hover:bg-[#EEF2FF] transition-colors"
                            title={`View ${subject.code} Syllabus & Notes`}
                        >
                            <ExternalLink size={13} className="shrink-0" />
                            <span className="hidden sm:inline">Page</span>
                        </Link>
                    )}

                    {hasUnits && (
                        <button
                            onClick={() => setOpen((v) => !v)}
                            aria-expanded={open}
                            aria-label={`Toggle unit accordion for ${subject.code}`}
                            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-[8px] hover:bg-[#EEF2FF] transition-colors text-[#9CA3AF]"
                        >
                            <ChevronDown
                                size={16}
                                className="transition-transform duration-200"
                                style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)" }}
                            />
                        </button>
                    )}
                </div>
            </div>

            {/* ── Expanded Accordion Content ─────────────── */}
            {open && hasUnits && (
                <div
                    className="border-t border-[#EEF2FF] pb-4 accordion-enter"
                >
                    {/* Unit list — full PDF content */}
                    <div className="flex flex-col gap-0">
                        {subject.units.map((unit, i) => (
                            <div
                                key={unit.num}
                                className={`px-3 sm:px-4 py-3 ${i < subject.units.length - 1 ? "border-b border-[#F0F4FF]" : ""}`}
                            >
                                {/* Unit header — title + hours only */}
                                <div className="flex items-center gap-2.5">
                                    <span
                                        className="shrink-0 font-sans text-[9px] sm:text-[10px] font-black px-[7px] py-[3px] rounded-[5px] text-white"
                                        style={{ background: semColor }}
                                    >
                                        {subject.type === "T" ? `U${i + 1}` : "•"}
                                    </span>
                                    <span className="font-sans font-semibold text-[12px] sm:text-[13px] text-[#1A2B6B] leading-[1.45] flex-1">
                                        {notesBasePath ? (
                                            <Link
                                                href={`${notesBasePath}/${codeSlug}/unit-${i + 1}/`}
                                                className="hover:text-[#4C6EF5] hover:underline"
                                            >
                                                {unit.title}
                                            </Link>
                                        ) : (
                                            unit.title
                                        )}
                                    </span>
                                    {notesBasePath && (
                                        <Link
                                            href={`${notesBasePath}/${codeSlug}/unit-${i + 1}/`}
                                            className="shrink-0 inline-flex items-center gap-1 rounded-md bg-[#EEF2FF] px-2 py-1 font-sans text-[10.5px] font-bold text-[#1A2B6B] hover:bg-[#DBEAFE] transition-colors whitespace-nowrap"
                                        >
                                            <FileText size={11} aria-hidden="true" />
                                            Notes
                                        </Link>
                                    )}
                                    {unit.hours && (
                                        <span className="shrink-0 font-sans text-[10px] text-[#9CA3AF] whitespace-nowrap">
                                            {unit.hours}
                                        </span>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Action buttons */}
                    <div className="px-3 sm:px-4 pt-3 flex flex-col sm:flex-row gap-2">
                        {notesBasePath ? (
                            <>
                                <Link
                                    href={`${notesBasePath}/${codeSlug}/unit-1/`}
                                    className="w-full sm:flex-1 min-h-[44px] py-2.5 px-4 rounded-[10px] border-none text-white text-[12px] sm:text-[13px] font-bold font-sans transition-all duration-150 hover:opacity-90 hover:shadow-md active:scale-[0.98] flex items-center justify-center gap-2"
                                    style={{ background: semColor }}
                                >
                                    <FileText size={14} aria-hidden="true" />
                                    Read Unit Notes &amp; PDFs
                                </Link>
                                <Link
                                    href={`${notesBasePath}/${codeSlug}/mcq/`}
                                    className="w-full sm:w-auto min-h-[44px] flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-[10px] text-[12px] sm:text-[13px] font-bold font-sans bg-white transition-all duration-150 hover:bg-[#EEF2FF]"
                                    style={{ border: `1.5px solid ${semColor}`, color: semColor }}
                                >
                                    Practice 15 MCQs
                                </Link>
                            </>
                        ) : (
                            <a
                                href={playStoreUrl(`subject_row_${subject.code}`)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full sm:flex-1 min-h-[44px] py-2.5 px-4 rounded-[10px] border-none text-white text-[12px] sm:text-[13px] font-bold font-sans transition-all duration-150 hover:opacity-90 hover:shadow-md active:scale-[0.98] flex items-center justify-center gap-2"
                                style={{ background: semColor }}
                            >
                                <Smartphone size={14} />
                                View PharmaCode on Google Play
                            </a>
                        )}
                        {hasUnits && (
                            <Link
                                href={`/syllabus/semester-${semNum}/${subject.slug}/`}
                                className="w-full sm:w-auto min-h-[44px] flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-[10px] text-[12px] sm:text-[13px] font-semibold font-sans bg-transparent transition-all duration-150 hover:opacity-80"
                                style={{ border: `1.5px solid ${semColor}`, color: semColor }}
                            >
                                <ExternalLink size={13} />
                                View Full Syllabus Page
                            </Link>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
