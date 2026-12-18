"use client";

import type { QuestionStatus } from "@/lib/gpat/types";
import { clsx } from "@/lib/format";
import { getQuestionStatus } from "./utils";

interface PaletteItem {
    qId: number;
    globalIndex: number;
}

interface GpatQuestionPaletteProps {
    items: PaletteItem[];
    currentGlobalIndex: number;
    answers: Record<number, number | null>;
    visited: Record<number, boolean>;
    marked: Record<number, boolean>;
    onSelectQuestion: (globalIndex: number) => void;
    sectionTitle: string;
}

const STATUS_STYLE: Record<QuestionStatus, string> = {
    "not-visited":
        "bg-white text-[#475569] border border-[#CBD5E1] hover:border-[#4C6EF5]",
    "not-answered":
        "bg-[#EF4444] text-white border border-[#DC2626] rounded-t-xl rounded-b-sm",
    answered:
        "bg-[#10B981] text-white border border-[#059669] rounded-t-sm rounded-b-xl",
    marked:
        "bg-[#7C3AED] text-white border border-[#6D28D9] rounded-full",
    "answered-marked":
        "bg-[#7C3AED] text-white border border-[#6D28D9] rounded-full relative",
};

export function GpatQuestionPalette({
    items,
    currentGlobalIndex,
    answers,
    visited,
    marked,
    onSelectQuestion,
    sectionTitle,
}: GpatQuestionPaletteProps) {
    const counts: Record<QuestionStatus, number> = {
        "not-visited": 0,
        "not-answered": 0,
        answered: 0,
        marked: 0,
        "answered-marked": 0,
    };

    for (const item of items) {
        const st = getQuestionStatus(item.qId, answers, visited, marked);
        counts[st] += 1;
    }

    return (
        <div className="flex flex-col h-full bg-[#F8FAFF] border-l border-[#DDE6FF]">
            {/* TCS iON Candidate Strip */}
            <div className="px-3.5 py-2.5 bg-[#1A2B6B]/[0.04] border-b border-[#DDE6FF] flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-white text-[11px] font-bold">
                        PC
                    </span>
                    <div className="min-w-0">
                        <p className="text-[11px] font-bold text-primary truncate">
                            B.Pharm Aspirant
                        </p>
                        <p className="text-[10px] text-muted leading-none">
                            GPAT CBT Session
                        </p>
                    </div>
                </div>
                <span className="font-mono text-[11px] font-bold text-secondary shrink-0">
                    {counts.answered + counts["answered-marked"]}/{items.length} Done
                </span>
            </div>

            {/* 5-State TCS iON Legend */}
            <div className="p-3.5 border-b border-[#DDE6FF] bg-white">
                <p className="text-[11px] font-bold uppercase tracking-wider text-muted mb-2.5">
                    Question Palette Legend
                </p>
                <div className="grid grid-cols-2 gap-2 text-[11px] font-semibold text-[#334155]">
                    <div className="flex items-center gap-2">
                        <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-t-sm rounded-b-lg bg-[#10B981] text-white font-mono text-[11px]">
                            {counts.answered}
                        </span>
                        <span>Answered</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-t-lg rounded-b-sm bg-[#EF4444] text-white font-mono text-[11px]">
                            {counts["not-answered"]}
                        </span>
                        <span>Not Answered</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded border border-[#CBD5E1] bg-white text-[#475569] font-mono text-[11px]">
                            {counts["not-visited"]}
                        </span>
                        <span>Not Visited</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#7C3AED] text-white font-mono text-[11px]">
                            {counts.marked}
                        </span>
                        <span>Marked</span>
                    </div>
                    <div className="col-span-2 flex items-center gap-2">
                        <span className="relative inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#7C3AED] text-white font-mono text-[11px]">
                            {counts["answered-marked"]}
                            <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-[#10B981] ring-2 ring-white" />
                        </span>
                        <span>Answered &amp; Marked for Review (Evaluated)</span>
                    </div>
                </div>
            </div>

            {/* Section Header */}
            <div className="px-3.5 py-2.5 bg-[#EEF2FF] border-b border-[#DDE6FF] flex items-center justify-between">
                <span className="text-[12px] font-bold text-primary truncate">
                    {sectionTitle}
                </span>
                <span className="text-[11px] font-mono font-bold text-secondary">
                    {items.length} Qs
                </span>
            </div>

            {/* Clickable Question Grid */}
            <div className="p-3.5 overflow-y-auto flex-1">
                <div className="grid grid-cols-5 gap-2">
                    {items.map((item) => {
                        const status = getQuestionStatus(
                            item.qId,
                            answers,
                            visited,
                            marked
                        );
                        const isCurrent = item.globalIndex === currentGlobalIndex;

                        return (
                            <button
                                key={item.qId}
                                type="button"
                                onClick={() => onSelectQuestion(item.globalIndex)}
                                aria-label={`Jump to question ${item.globalIndex + 1}, status ${status}`}
                                className={clsx(
                                    "min-h-[40px] min-w-[40px] flex items-center justify-center font-mono text-[13px] font-bold transition-transform active:scale-95",
                                    STATUS_STYLE[status],
                                    isCurrent && "ring-2 ring-offset-2 ring-[#1A2B6B]"
                                )}
                            >
                                {item.globalIndex + 1}
                                {status === "answered-marked" && (
                                    <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-[#10B981] ring-2 ring-white" />
                                )}
                            </button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
