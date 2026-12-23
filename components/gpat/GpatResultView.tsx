"use client";

import { useEffect, useState } from "react";
import { QUESTION_MAP } from "@/lib/gpat";
import type { CbtSessionState } from "@/lib/gpat/types";
import { computeCbtResult, formatTimer } from "./utils";
import { clsx } from "@/lib/format";
import { ReferenceTableBlock } from "./ReferenceTableBlock";
import {
    Award,
    CheckCircle2,
    XCircle,
    MinusCircle,
    RotateCcw,
    BookOpen,
    Clock,
    Target,
    ShieldCheck,
    AlertCircle,
} from "lucide-react";

type ReviewFilter = "all" | "correct" | "wrong" | "unattempted" | "marked";

interface GpatResultViewProps {
    session: CbtSessionState;
    onRestart: () => void;
}

export function GpatResultView({ session, onRestart }: GpatResultViewProps) {
    const [filter, setFilter] = useState<ReviewFilter>("all");
    const [visibleCount, setVisibleCount] = useState(10);
    const result = computeCbtResult(session.questionIds, session.answers);
    const timeSpent = Math.max(0, session.totalSeconds - session.remainingSeconds);

    /* Ensure the score card starts cleanly at the top on submit (desktop & Android) */
    useEffect(() => {
        window.scrollTo({ top: 0, left: 0, behavior: "auto" });
        const raf = requestAnimationFrame(() => {
            window.scrollTo({ top: 0, left: 0, behavior: "auto" });
        });
        return () => cancelAnimationFrame(raf);
    }, []);

    const filteredIds = session.questionIds.filter((id) => {
        const q = QUESTION_MAP[id];
        if (!q) return false;
        const chosen = session.answers[id];
        const isAttempted = chosen !== undefined && chosen !== null;
        if (filter === "correct") return isAttempted && chosen === q.correctIndex;
        if (filter === "wrong") return isAttempted && chosen !== q.correctIndex;
        if (filter === "unattempted") return !isAttempted;
        if (filter === "marked") return Boolean(session.marked[id]);
        return true;
    });
    const visibleIds = filteredIds.slice(0, visibleCount);

    return (
        <div className="space-y-6">
            {/* Top Summary Banner */}
            <div className="rounded-3xl bg-white border border-[#DDE6FF] shadow-card p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-[#EEF2FF]">
                    <div>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EEF2FF] text-secondary text-[11px] font-bold uppercase tracking-wider mb-2">
                            <Award size={14} /> GPAT CBT Score Card
                        </span>
                        <h2 className="font-display text-2xl sm:text-3xl font-black text-primary">
                            Test Completed &amp; Evaluated
                        </h2>
                        <p className="text-sm text-muted mt-1">
                            Evaluated using official NBEMS marking: +4 for correct, -1 for wrong, 0 for unattempted.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={onRestart}
                        className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-secondary text-white text-sm font-bold hover:bg-[#3B5BDB] transition-colors shrink-0"
                    >
                        <RotateCcw size={16} />
                        New Mock / Practice
                    </button>
                </div>

                {/* KPI Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mt-6">
                    <div className="rounded-2xl bg-[#F0F4FF] p-4 border border-[#DDE6FF]">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-muted uppercase">
                            <Award size={14} className="text-secondary" /> Total Score
                        </div>
                        <div className="font-display text-2xl sm:text-3xl font-black text-primary mt-1">
                            {result.totalScore}
                            <span className="text-sm font-bold text-muted"> / {result.maxScore}</span>
                        </div>
                        <div className="text-[11px] font-semibold text-secondary mt-0.5">
                            {result.maxScore > 0
                                ? `${Math.round((result.totalScore / result.maxScore) * 1000) / 10}% overall`
                                : "0% overall"}
                        </div>
                    </div>
                    <div className="rounded-2xl bg-[#ECFDF5] p-4 border border-[#A7F3D0]">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-[#047857] uppercase">
                            <Target size={14} /> Accuracy
                        </div>
                        <div className="font-display text-2xl sm:text-3xl font-black text-[#065F46] mt-1">
                            {result.accuracy}%
                        </div>
                        <div className="text-[11px] font-semibold text-[#047857] mt-0.5">
                            {result.correct} Correct · {result.wrong} Wrong
                        </div>
                    </div>
                    <div className="rounded-2xl bg-[#FFF1F2] p-4 border border-[#FECDD3]">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-[#BE123C] uppercase">
                            <XCircle size={14} /> Negative Marks
                        </div>
                        <div className="font-display text-2xl sm:text-3xl font-black text-[#9F1239] mt-1">
                            -{result.negativeMarks}
                        </div>
                        <div className="text-[11px] font-semibold text-[#BE123C] mt-0.5">
                            {result.unattempted} Unattempted
                        </div>
                    </div>
                    <div className="rounded-2xl bg-[#F8FAFC] p-4 border border-[#E2E8F0]">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-[#475569] uppercase">
                            <Clock size={14} /> Time Taken
                        </div>
                        <div className="font-mono text-xl sm:text-2xl font-black text-primary mt-1.5">
                            {formatTimer(timeSpent)}
                        </div>
                        <div className="text-[11px] font-semibold text-muted mt-0.5">
                            of {formatTimer(session.totalSeconds)}
                        </div>
                    </div>
                </div>

                {/* Subject-Wise Breakdown */}
                <div className="mt-6">
                    <h3 className="font-display text-base font-extrabold text-primary mb-3">
                        Subject-Wise Performance Breakdown
                    </h3>

                    {/* Mobile Cards (< 640px) */}
                    <div className="space-y-2.5 sm:hidden">
                        {result.sectionStats.map((sec) => (
                            <div
                                key={sec.id}
                                className="rounded-2xl border border-[#DDE6FF] bg-[#FAFBFD] p-3.5 space-y-2"
                            >
                                <div className="flex items-center justify-between gap-2">
                                    <span className="font-bold text-sm text-primary">
                                        {sec.label}
                                    </span>
                                    <span className="font-mono text-xs font-bold text-secondary">
                                        {sec.accuracy}% Acc
                                    </span>
                                </div>
                                <div className="grid grid-cols-4 gap-2 text-center text-xs">
                                    <div className="rounded-lg bg-white p-1.5 border border-[#EEF2FF]">
                                        <div className="text-[10px] text-muted">Qs</div>
                                        <div className="font-mono font-bold text-primary">{sec.total}</div>
                                    </div>
                                    <div className="rounded-lg bg-[#ECFDF5] p-1.5">
                                        <div className="text-[10px] text-[#047857]">Right</div>
                                        <div className="font-mono font-bold text-[#047857]">{sec.correct}</div>
                                    </div>
                                    <div className="rounded-lg bg-[#FFF1F2] p-1.5">
                                        <div className="text-[10px] text-[#BE123C]">Wrong</div>
                                        <div className="font-mono font-bold text-[#BE123C]">{sec.wrong}</div>
                                    </div>
                                    <div className="rounded-lg bg-[#EEF2FF] p-1.5">
                                        <div className="text-[10px] text-secondary">Score</div>
                                        <div className="font-mono font-bold text-primary">{sec.score}/{sec.maxScore}</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Desktop Table (>= 640px) */}
                    <div className="hidden sm:block overflow-x-auto rounded-2xl border border-[#DDE6FF]">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-[#F0F4FF] text-primary text-xs uppercase font-bold">
                                <tr>
                                    <th className="px-4 py-3">Subject</th>
                                    <th className="px-3 py-3 text-center">Questions</th>
                                    <th className="px-3 py-3 text-center">Correct</th>
                                    <th className="px-3 py-3 text-center">Wrong</th>
                                    <th className="px-3 py-3 text-center">Score</th>
                                    <th className="px-4 py-3 text-right">Accuracy</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#EEF2FF] bg-white">
                                {result.sectionStats.map((sec) => (
                                    <tr key={sec.id}>
                                        <td className="px-4 py-3 font-semibold text-primary">
                                            {sec.label}
                                        </td>
                                        <td className="px-3 py-3 text-center font-mono">{sec.total}</td>
                                        <td className="px-3 py-3 text-center font-mono text-[#047857] font-bold">
                                            {sec.correct}
                                        </td>
                                        <td className="px-3 py-3 text-center font-mono text-[#BE123C] font-bold">
                                            {sec.wrong}
                                        </td>
                                        <td className="px-3 py-3 text-center font-mono font-bold text-primary">
                                            {sec.score}/{sec.maxScore}
                                        </td>
                                        <td className="px-4 py-3 text-right font-mono font-bold text-secondary">
                                            {sec.accuracy}%
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Detailed Question & Solution Review */}
            <div className="rounded-3xl bg-white border border-[#DDE6FF] shadow-card p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                    <div className="flex items-center gap-2">
                        <BookOpen size={20} className="text-secondary" />
                        <h3 className="font-display text-xl font-black text-primary">
                            Solution &amp; PYQ Explanations ({filteredIds.length})
                        </h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {(
                            [
                                ["all", `All (${result.totalQuestions})`],
                                ["correct", `Correct (${result.correct})`],
                                ["wrong", `Wrong (${result.wrong})`],
                                ["unattempted", `Skipped (${result.unattempted})`],
                                ["marked", "Marked"],
                            ] as const
                        ).map(([key, label]) => (
                            <button
                                key={key}
                                type="button"
                                onClick={() => {
                                    setFilter(key);
                                    setVisibleCount(10);
                                }}
                                className={clsx(
                                    "min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors",
                                    filter === key
                                        ? "bg-primary text-white"
                                        : "bg-[#F0F4FF] text-[#475569] hover:bg-[#DDE6FF]"
                                )}
                            >
                                {label}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="space-y-4">
                    {visibleIds.map((id) => {
                        const q = QUESTION_MAP[id];
                        if (!q) return null;
                        const qNum = session.questionIds.indexOf(id) + 1;
                        const chosen = session.answers[id];
                        const isAttempted = chosen !== undefined && chosen !== null;
                        const isCorrect = isAttempted && chosen === q.correctIndex;

                        return (
                            <div
                                key={id}
                                className="rounded-2xl border border-[#DDE6FF] p-4 sm:p-5 bg-[#FAFBFD]"
                            >
                                <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-[#EEF2FF] text-primary">
                                            Q.{qNum}
                                        </span>
                                        <span className="text-xs font-semibold text-muted">
                                            {q.topic} · {q.sourceExam ?? `GPAT ${q.year}`}
                                        </span>
                                        {q.verifiedKey && (
                                            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#047857] bg-[#ECFDF5] border border-[#A7F3D0] px-2 py-0.5 rounded-full">
                                                <ShieldCheck size={11} /> Key Verified
                                            </span>
                                        )}
                                    </div>
                                    {isCorrect ? (
                                        <span className="inline-flex items-center gap-1 text-xs font-bold text-[#047857] bg-[#ECFDF5] px-2.5 py-1 rounded-full">
                                            <CheckCircle2 size={14} /> +4 Marks
                                        </span>
                                    ) : isAttempted ? (
                                        <span className="inline-flex items-center gap-1 text-xs font-bold text-[#BE123C] bg-[#FFF1F2] px-2.5 py-1 rounded-full">
                                            <XCircle size={14} /> -1 Mark
                                        </span>
                                    ) : (
                                        <span className="inline-flex items-center gap-1 text-xs font-bold text-[#475569] bg-[#E2E8F0] px-2.5 py-1 rounded-full">
                                            <MinusCircle size={14} /> Unattempted (0)
                                        </span>
                                    )}
                                </div>

                                <p className="text-sm sm:text-base font-semibold text-primary mb-3 text-left">
                                    {q.question}
                                </p>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-3">
                                    {q.options.map((opt, idx) => {
                                        const isOptCorrect = idx === q.correctIndex;
                                        const isOptChosen = isAttempted && idx === chosen;
                                        return (
                                            <div
                                                key={idx}
                                                className={clsx(
                                                    "px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium border flex items-start gap-2",
                                                    isOptCorrect
                                                        ? "bg-[#ECFDF5] border-[#10B981] text-[#065F46] font-bold"
                                                        : isOptChosen
                                                            ? "bg-[#FFF1F2] border-[#F43F5E] text-[#9F1239] font-bold"
                                                            : "bg-white border-[#E2E8F0] text-[#475569]"
                                                )}
                                            >
                                                <span className="font-mono font-bold shrink-0">
                                                    {String.fromCharCode(65 + idx)}.
                                                </span>
                                                <span>{opt}</span>
                                            </div>
                                        );
                                    })}
                                </div>

                                <div className="mt-3 pt-3 border-t border-[#E2E8F0] text-xs sm:text-sm text-[#1E293B] space-y-2">
                                    <p className="leading-relaxed">
                                        <span className="font-bold text-primary">Explanation: </span>
                                        {q.explanation}
                                    </p>

                                    {q.bookAnswerNote && (
                                        <p
                                            className={clsx(
                                                "flex items-start gap-2 text-[11px] sm:text-xs font-medium pl-3 border-l-2 py-0.5 leading-relaxed",
                                                q.bookAnswerNote.startsWith("CORRECTED")
                                                    ? "border-[#D97706] text-[#92400E]"
                                                    : "border-[#10B981] text-[#065F46]"
                                            )}
                                        >
                                            <AlertCircle size={14} className="shrink-0 mt-0.5" />
                                            <span>{q.bookAnswerNote}</span>
                                        </p>
                                    )}

                                    {q.referenceTable && (
                                        <ReferenceTableBlock table={q.referenceTable} />
                                    )}

                                    {q.reference && (
                                        <p className="text-[11px] text-muted pt-1">
                                            <span className="font-semibold text-primary">Reference:</span>{" "}
                                            <cite className="not-italic">{q.reference}</cite>
                                        </p>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>

                {filteredIds.length > visibleCount && (
                    <div className="mt-6 flex flex-col items-center gap-2">
                        <p className="text-xs text-muted font-medium">
                            Showing {visibleCount} of {filteredIds.length} solutions
                        </p>
                        <button
                            type="button"
                            onClick={() => setVisibleCount((c) => c + 15)}
                            className="w-full sm:w-auto min-h-[46px] px-7 rounded-xl bg-secondary text-white text-sm font-bold hover:bg-[#3B5BDB] transition-colors"
                        >
                            Load 15 More ({filteredIds.length - visibleCount} remaining)
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
