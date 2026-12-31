"use client";

import { useState } from "react";
import type { Sem1McqItem } from "@/lib/sem1-mcqs";
import { CheckCircle2, XCircle, RotateCcw, Eye, EyeOff } from "lucide-react";

interface Sem1McqQuizClientProps {
    subjectCode: string;
    items: Sem1McqItem[];
}

const OPTION_LABELS = ["A", "B", "C", "D"] as const;

export function Sem1McqQuizClient({ subjectCode, items }: Sem1McqQuizClientProps) {
    const [unitFilter, setUnitFilter] = useState<number | "all">("all");
    const [selected, setSelected] = useState<Record<string, number>>({});
    const [revealAll, setRevealAll] = useState(false);

    const visibleItems = unitFilter === "all" ? items : items.filter((q) => q.unitNum === unitFilter);

    const answeredCount = visibleItems.filter((q) => selected[q.id] !== undefined).length;
    const correctCount = visibleItems.filter((q) => selected[q.id] === q.answerIndex).length;
    const pct = visibleItems.length ? Math.round((correctCount / visibleItems.length) * 100) : 0;

    const handleSelect = (qId: string, optIdx: number) => {
        if (selected[qId] !== undefined) return; // lock after first attempt for honest self-check
        setSelected((prev) => ({ ...prev, [qId]: optIdx }));
    };

    const handleReset = () => {
        setSelected({});
        setRevealAll(false);
    };

    return (
        <div className="space-y-5">
            {/* Sticky Score & Unit Filter Bar */}
            <div className="rounded-[16px] border border-[#C7D2FE] bg-gradient-to-br from-[#EEF2FF]/80 to-white p-4 sm:p-5 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3.5">
                    <div>
                        <div className="font-mono text-[11.5px] font-bold uppercase tracking-wider text-[#3730A3]">
                            {subjectCode} Interactive Quiz
                        </div>
                        <div role="status" className="font-display text-[17px] sm:text-[19px] font-black text-[#1A2B6B]">
                            Score: {correctCount} / {visibleItems.length}{" "}
                            <span className="font-sans text-[13px] font-semibold text-[#64748B]">
                                ({answeredCount} answered · {pct}%)
                            </span>
                        </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <button
                            type="button"
                            aria-pressed={revealAll}
                            onClick={() => setRevealAll((v) => !v)}
                            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-3 py-1.5 font-sans text-[12px] font-bold text-[#1A2B6B] hover:border-[#4C6EF5] transition-colors"
                        >
                            {revealAll ? <EyeOff size={14} aria-hidden="true" /> : <Eye size={14} aria-hidden="true" />}
                            {revealAll ? "Hide Answers" : "Show All Answers"}
                        </button>
                        <button
                            type="button"
                            onClick={handleReset}
                            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-3 py-1.5 font-sans text-[12px] font-bold text-[#475569] hover:border-[#EF4444] hover:text-[#DC2626] transition-colors"
                        >
                            <RotateCcw size={14} aria-hidden="true" />
                            Reset
                        </button>
                    </div>
                </div>

                {/* Progress Bar */}
                <div className="h-2 w-full rounded-full bg-[#E2E8F0] overflow-hidden mb-3.5">
                    <div
                        className="h-full bg-[#4C6EF5] transition-all duration-300"
                        style={{ width: `${visibleItems.length ? (answeredCount / visibleItems.length) * 100 : 0}%` }}
                    />
                </div>

                {/* Unit Filter Chips */}
                <div className="flex flex-wrap gap-2" role="group" aria-label="Filter MCQs by unit">
                    <button
                        type="button"
                        aria-pressed={unitFilter === "all"}
                        onClick={() => setUnitFilter("all")}
                        className={`min-h-[44px] rounded-lg px-3 py-1 font-sans text-[12px] font-bold transition-colors ${
                            unitFilter === "all"
                                ? "bg-[#1A2B6B] text-white"
                                : "bg-white border border-[#CBD5E1] text-[#334155] hover:border-[#4C6EF5]"
                        }`}
                    >
                        All Units ({items.length})
                    </button>
                    {[1, 2, 3, 4, 5].map((u) => {
                        const count = items.filter((q) => q.unitNum === u).length;
                        return (
                            <button
                                key={u}
                                type="button"
                                aria-pressed={unitFilter === u}
                                onClick={() => setUnitFilter(u)}
                                className={`min-h-[44px] rounded-lg px-3 py-1 font-sans text-[12px] font-bold transition-colors ${
                                    unitFilter === u
                                        ? "bg-[#1A2B6B] text-white"
                                        : "bg-white border border-[#CBD5E1] text-[#334155] hover:border-[#4C6EF5]"
                                }`}
                            >
                                Unit {u} ({count})
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Question Cards */}
            <div className="space-y-4">
                {visibleItems.map((q, idx) => {
                    const picked = selected[q.id];
                    const isAnswered = picked !== undefined;
                    const showOutcome = isAnswered || revealAll;

                    return (
                        <article
                            key={q.id}
                            className="rounded-[16px] border border-[#E2E8F0] bg-white p-4 sm:p-5 shadow-sm"
                        >
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                                <div className="flex items-center gap-2">
                                    <span className="rounded-md bg-[#EEF2FF] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#3730A3]">
                                        Q{idx + 1}
                                    </span>
                                    <span className="rounded-md bg-[#F1F5F9] px-2 py-0.5 font-sans text-[11px] font-semibold text-[#475569]">
                                        Unit {q.unitNum}
                                    </span>
                                </div>
                                <span
                                    className={`rounded-full px-2.5 py-0.5 font-sans text-[10.5px] font-bold ${
                                        q.difficulty === "Easy"
                                            ? "bg-[#ECFDF5] text-[#047857]"
                                            : q.difficulty === "Medium"
                                            ? "bg-[#FEF3C7] text-[#92400E]"
                                            : "bg-[#FEF2F2] text-[#B91C1C]"
                                    }`}
                                >
                                    {q.difficulty}
                                </span>
                            </div>

                            <h3 className="font-display text-[15px] sm:text-[16px] font-bold text-[#0F172A] leading-snug mb-3.5">
                                {q.question}
                            </h3>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                {q.options.map((opt, optIdx) => {
                                    const isCorrect = optIdx === q.answerIndex;
                                    const isPicked = picked === optIdx;

                                    let cls = "border-[#E2E8F0] bg-[#F8FAFC] text-[#334155] hover:border-[#4C6EF5] hover:bg-[#EEF2FF]/60";
                                    if (showOutcome) {
                                        if (isCorrect) {
                                            cls = "border-[#10B981] bg-[#ECFDF5] text-[#065F46]";
                                        } else if (isPicked && !isCorrect) {
                                            cls = "border-[#EF4444] bg-[#FEF2F2] text-[#991B1B]";
                                        } else {
                                            cls = "border-[#E2E8F0] bg-white text-[#64748B] opacity-75";
                                        }
                                    }

                                    return (
                                        <button
                                            key={optIdx}
                                            type="button"
                                            onClick={() => handleSelect(q.id, optIdx)}
                                            disabled={showOutcome}
                                            className={`min-h-[46px] flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left font-sans text-[13px] font-medium transition-colors ${cls}`}
                                        >
                                            <span className="shrink-0 flex h-6 w-6 items-center justify-center rounded-full border border-current/25 bg-white/80 font-mono text-[11px] font-bold">
                                                {OPTION_LABELS[optIdx]}
                                            </span>
                                            <span className="flex-1 leading-snug">{opt}</span>
                                            {showOutcome && isCorrect && (
                                                <CheckCircle2 size={16} className="shrink-0 text-[#10B981]" aria-hidden="true" />
                                            )}
                                            {showOutcome && isPicked && !isCorrect && (
                                                <XCircle size={16} className="shrink-0 text-[#EF4444]" aria-hidden="true" />
                                            )}
                                        </button>
                                    );
                                })}
                            </div>

                            {showOutcome && (
                                <div className="mt-3.5 rounded-xl border border-[#DBEAFE] bg-[#F8FAFF] px-3.5 py-2.5 font-sans text-[12.5px] sm:text-[13px] text-[#334155] leading-relaxed">
                                    <strong className="text-[#1A2B6B]">
                                        Correct Answer ({OPTION_LABELS[q.answerIndex]}):
                                    </strong>{" "}
                                    {q.explanation}
                                </div>
                            )}
                        </article>
                    );
                })}
            </div>
        </div>
    );
}
