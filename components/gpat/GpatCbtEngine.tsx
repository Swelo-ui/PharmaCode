"use client";

import { useState, useEffect, useCallback, useMemo, useRef } from "react";
import { createPortal } from "react-dom";
import {
    GPAT_QUESTIONS,
    GPAT_SECTIONS,
    PHARMACIST_PYQ_QUESTIONS,
    QUESTION_MAP,
    buildAll200Ids,
    buildAllQuestionsIds,
    buildNbemsMockIds,
    buildPharmacistPyqIds,
    getQuestionsBySubject,
} from "@/lib/gpat";
import type { CbtMode, CbtSessionState, GpatSubjectId } from "@/lib/gpat/types";
import { clsx } from "@/lib/format";
import { formatTimer } from "./utils";
import { GpatQuestionPalette } from "./GpatQuestionPalette";
import { GpatResultView } from "./GpatResultView";
import { ReferenceTableBlock } from "./ReferenceTableBlock";
import {
    Play,
    Clock,
    FileText,
    Info,
    Maximize2,
    Minimize2,
    Grid,
    X,
    ChevronLeft,
    ChevronRight,
    Bookmark,
    Eraser,
    CheckCircle2,
    AlertTriangle,
    Sparkles,
    RotateCcw,
} from "lucide-react";

const STORAGE_KEY = "pharmacode_gpat_cbt_v1";

export function GpatCbtEngine() {
    const [session, setSession] = useState<CbtSessionState | null>(null);
    const [savedSession, setSavedSession] = useState<CbtSessionState | null>(null);
    const [practiceMode, setPracticeMode] = useState(false);
    const [showExplanation, setShowExplanation] = useState(false);
    const [mobilePaletteOpen, setMobilePaletteOpen] = useState(false);
    const [instructionsOpen, setInstructionsOpen] = useState(false);
    const [paperModalOpen, setPaperModalOpen] = useState(false);
    const [submitConfirmOpen, setSubmitConfirmOpen] = useState(false);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const workspaceRef = useRef<HTMLDivElement>(null);

    /* Load saved in-progress session on mount */
    useEffect(() => {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (raw) {
                const parsed = JSON.parse(raw) as CbtSessionState;
                if (parsed && Array.isArray(parsed.questionIds) && parsed.questionIds.length > 0 && !parsed.submitted) {
                    setSavedSession(parsed);
                }
            }
        } catch {
            // ignore storage errors
        }
    }, []);

    /* Persist active session */
    useEffect(() => {
        if (!session) return;
        try {
            if (session.submitted) {
                localStorage.removeItem(STORAGE_KEY);
            } else {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
            }
        } catch {
            // ignore storage errors
        }
    }, [session]);

    /* Countdown timer */
    const isTimerActive = Boolean(session && !session.submitted);

    /* Lock background page scroll while CBT workspace is open */
    useEffect(() => {
        if (!isTimerActive) return;
        const prevHtmlOverflow = document.documentElement.style.overflow;
        const prevBodyOverflow = document.body.style.overflow;
        const prevBodyOverscroll = document.body.style.overscrollBehavior;

        document.documentElement.style.overflow = "hidden";
        document.body.style.overflow = "hidden";
        document.body.style.overscrollBehavior = "none";

        return () => {
            document.documentElement.style.overflow = prevHtmlOverflow;
            document.body.style.overflow = prevBodyOverflow;
            document.body.style.overscrollBehavior = prevBodyOverscroll;
        };
    }, [isTimerActive]);

    useEffect(() => {
        if (!isTimerActive) return;
        const timer = setInterval(() => {
            setSession((prev) => {
                if (!prev || prev.submitted) return prev;
                if (prev.remainingSeconds <= 1) {
                    return { ...prev, remainingSeconds: 0, submitted: true };
                }
                return { ...prev, remainingSeconds: prev.remainingSeconds - 1 };
            });
        }, 1000);
        return () => clearInterval(timer);
    }, [isTimerActive]);

    const startTest = useCallback(
        (mode: CbtMode, subjectFilter?: GpatSubjectId) => {
            let ids: number[] = [];
            let durationSec = 180 * 60;

            if (mode === "nbems-mock") {
                ids = buildNbemsMockIds();
                durationSec = 180 * 60; // 3 hours
            } else if (mode === "pyq-200") {
                ids = buildAll200Ids();
                durationSec = 240 * 60; // 4 hours
            } else if (mode === "pharmacist-pyq") {
                ids = buildPharmacistPyqIds();
                durationSec = Math.min(360, ids.length) * 60;
            } else if (mode === "all-questions") {
                ids = buildAllQuestionsIds();
                durationSec = 360 * 60; // 6 hours cap
            } else if (mode === "subject-practice" && subjectFilter) {
                ids = getQuestionsBySubject(subjectFilter).map((q) => q.id);
                durationSec = Math.min(240, Math.max(20, ids.length)) * 60;
            }

            if (ids.length === 0) return;

            const firstId = ids[0];
            setShowExplanation(false);
            setSavedSession(null);
            setSession({
                mode,
                practiceMode,
                subjectFilter,
                questionIds: ids,
                currentIndex: 0,
                answers: {},
                visited: { [firstId]: true },
                marked: {},
                remainingSeconds: durationSec,
                totalSeconds: durationSec,
                startedAt: Date.now(),
                submitted: false,
            });
        },
        [practiceMode]
    );

    const resumeSaved = () => {
        if (!savedSession) return;
        setSession(savedSession);
        setSavedSession(null);
    };

    const currentQId = session ? session.questionIds[session.currentIndex] : undefined;
    const currentQ = currentQId ? QUESTION_MAP[currentQId] : undefined;

    const goToQuestion = useCallback((index: number) => {
        setShowExplanation(false);
        setSession((prev) => {
            if (!prev) return prev;
            const clamped = Math.max(0, Math.min(prev.questionIds.length - 1, index));
            const targetId = prev.questionIds[clamped];
            return {
                ...prev,
                currentIndex: clamped,
                visited: { ...prev.visited, [targetId]: true },
            };
        });
        setMobilePaletteOpen(false);
    }, []);

    const selectOption = useCallback((optIdx: number) => {
        setSession((prev) => {
            if (!prev || prev.submitted) return prev;
            const qId = prev.questionIds[prev.currentIndex];
            return {
                ...prev,
                answers: { ...prev.answers, [qId]: optIdx },
            };
        });
    }, []);

    const clearResponse = useCallback(() => {
        setShowExplanation(false);
        setSession((prev) => {
            if (!prev || prev.submitted) return prev;
            const qId = prev.questionIds[prev.currentIndex];
            const nextAnswers = { ...prev.answers };
            delete nextAnswers[qId];
            return { ...prev, answers: nextAnswers };
        });
    }, []);

    const saveAndNext = useCallback(() => {
        setShowExplanation(false);
        setSession((prev) => {
            if (!prev || prev.submitted) return prev;
            const qId = prev.questionIds[prev.currentIndex];
            const nextMarked = { ...prev.marked };
            delete nextMarked[qId];
            const nextIdx =
                prev.currentIndex < prev.questionIds.length - 1
                    ? prev.currentIndex + 1
                    : prev.currentIndex;
            const nextId = prev.questionIds[nextIdx];
            return {
                ...prev,
                marked: nextMarked,
                currentIndex: nextIdx,
                visited: { ...prev.visited, [nextId]: true },
            };
        });
    }, []);

    const markForReviewAndNext = useCallback(() => {
        setShowExplanation(false);
        setSession((prev) => {
            if (!prev || prev.submitted) return prev;
            const qId = prev.questionIds[prev.currentIndex];
            const nextIdx =
                prev.currentIndex < prev.questionIds.length - 1
                    ? prev.currentIndex + 1
                    : prev.currentIndex;
            const nextId = prev.questionIds[nextIdx];
            return {
                ...prev,
                marked: { ...prev.marked, [qId]: true },
                currentIndex: nextIdx,
                visited: { ...prev.visited, [nextId]: true },
            };
        });
    }, []);

    const exitToLauncher = useCallback(() => {
        if (document.fullscreenElement) {
            document.exitFullscreen?.().catch(() => {});
        }
        setSession((prev) => {
            if (prev && !prev.submitted) {
                setSavedSession(prev);
            }
            return null;
        });
    }, []);

    const submitTest = useCallback(() => {
        setSubmitConfirmOpen(false);
        if (document.fullscreenElement) {
            document.exitFullscreen?.().catch(() => {});
        }
        setSession((prev) => (prev ? { ...prev, submitted: true } : prev));
        requestAnimationFrame(() => {
            window.scrollTo({ top: 0, left: 0, behavior: "auto" });
        });
    }, []);

    useEffect(() => {
        const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
        document.addEventListener("fullscreenchange", onFsChange);
        return () => document.removeEventListener("fullscreenchange", onFsChange);
    }, []);

    const toggleFullscreen = () => {
        if (!document.fullscreenElement) {
            workspaceRef.current?.requestFullscreen?.().catch(() => {});
        } else {
            document.exitFullscreen?.().catch(() => {});
        }
    };

    /* Keyboard shortcuts during active CBT */
    useEffect(() => {
        if (!session || session.submitted) return;
        const onKey = (e: KeyboardEvent) => {
            if (instructionsOpen || paperModalOpen || submitConfirmOpen) return;
            if (e.key === "1") selectOption(0);
            else if (e.key === "2") selectOption(1);
            else if (e.key === "3") selectOption(2);
            else if (e.key === "4") selectOption(3);
            else if (e.key === "ArrowRight") goToQuestion(session.currentIndex + 1);
            else if (e.key === "ArrowLeft") goToQuestion(session.currentIndex - 1);
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [session, instructionsOpen, paperModalOpen, submitConfirmOpen, selectOption, goToQuestion]);

    /* Group active session questions by section */
    const activeSections = useMemo(() => {
        if (!session) return [];
        return GPAT_SECTIONS.map((sec) => {
            const items = session.questionIds
                .map((qId, globalIndex) => ({ qId, globalIndex }))
                .filter(({ qId }) => QUESTION_MAP[qId]?.subject === sec.id);
            return { ...sec, items };
        }).filter((sec) => sec.items.length > 0);
    }, [session]);

    const currentSection = useMemo(() => {
        if (!currentQ || activeSections.length === 0) return activeSections[0];
        return activeSections.find((s) => s.id === currentQ.subject) || activeSections[0];
    }, [currentQ, activeSections]);

    /* ── 1. SUBMITTED RESULT VIEW ────────────────────────────── */
    if (session?.submitted) {
        return <GpatResultView session={session} onRestart={() => setSession(null)} />;
    }

    /* ── 2. LAUNCHER VIEW ────────────────────────────────────── */
    if (!session) {
        return (
            <div className="space-y-6">
                {savedSession && (
                    <div className="rounded-2xl bg-[#EEF2FF] border border-[#C7D2FE] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                            <p className="text-sm font-extrabold text-primary">
                                Unfinished GPAT CBT Session Found
                            </p>
                            <p className="text-xs text-muted mt-0.5">
                                {Object.keys(savedSession.answers).length} of{" "}
                                {savedSession.questionIds.length} questions answered ·{" "}
                                {formatTimer(savedSession.remainingSeconds)} remaining
                            </p>
                        </div>
                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                onClick={() => {
                                    localStorage.removeItem(STORAGE_KEY);
                                    setSavedSession(null);
                                }}
                                className="min-h-[44px] px-4 rounded-xl border border-[#CBD5E1] bg-white text-xs font-bold text-[#475569] hover:bg-slate-50"
                            >
                                Discard
                            </button>
                            <button
                                type="button"
                                onClick={resumeSaved}
                                className="min-h-[44px] px-5 rounded-xl bg-secondary text-white text-xs font-bold hover:bg-[#3B5BDB] inline-flex items-center gap-1.5"
                            >
                                <RotateCcw size={14} /> Resume Test
                            </button>
                        </div>
                    </div>
                )}

                {/* Practice vs Exam Mode Toggle */}
                <div className="rounded-2xl bg-white border border-[#DDE6FF] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left">
                    <div>
                        <p className="text-sm font-extrabold text-primary flex items-center gap-2 text-left">
                            <Sparkles size={16} className="text-secondary shrink-0" />
                            Choose Simulator Mode
                        </p>
                        <p className="text-xs text-muted mt-0.5 text-left">
                            <strong>Exam Mode</strong> hides answers until final submit.{" "}
                            <strong>Practice Mode</strong> lets you reveal explanations immediately.
                        </p>
                    </div>
                    <div className="grid grid-cols-2 sm:inline-flex rounded-xl bg-[#F0F4FF] p-1 border border-[#DDE6FF] w-full sm:w-auto shrink-0">
                        <button
                            type="button"
                            onClick={() => setPracticeMode(false)}
                            className={clsx(
                                "min-h-[40px] px-3 sm:px-4 rounded-lg text-xs font-bold transition-colors",
                                !practiceMode
                                    ? "bg-primary text-white shadow-sm"
                                    : "text-[#475569] hover:text-primary"
                            )}
                        >
                            Exam Mode
                        </button>
                        <button
                            type="button"
                            onClick={() => setPracticeMode(true)}
                            className={clsx(
                                "min-h-[40px] px-3 sm:px-4 rounded-lg text-xs font-bold transition-colors",
                                practiceMode
                                    ? "bg-secondary text-white shadow-sm"
                                    : "text-[#475569] hover:text-primary"
                            )}
                        >
                            Practice Mode
                        </button>
                    </div>
                </div>

                {/* Marking & Exam Rules Quick Strip */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {[
                        ["+4 Marks", "Correct Answer", "text-[#047857] bg-[#ECFDF5] border-[#A7F3D0]"],
                        ["-1 Mark", "Wrong Answer", "text-[#BE123C] bg-[#FFF1F2] border-[#FECDD3]"],
                        ["0 Marks", "Left Blank", "text-[#475569] bg-[#F8FAFC] border-[#E2E8F0]"],
                        ["5 States", "TCS iON Palette", "text-secondary bg-[#EEF2FF] border-[#C7D2FE]"],
                    ].map(([val, lbl, cls]) => (
                        <div key={lbl} className={`rounded-2xl border px-4 py-3 ${cls}`}>
                            <div className="font-display text-base sm:text-lg font-black">{val}</div>
                            <div className="text-[11px] font-semibold opacity-85">{lbl}</div>
                        </div>
                    ))}
                </div>

                {/* Primary Mock Test Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    <div className="rounded-3xl bg-white border-2 border-[#4C6EF5]/30 shadow-card p-6 flex flex-col justify-between">
                        <div>
                            <div className="flex items-center justify-between gap-2 mb-3">
                                <span className="px-3 py-1 rounded-full bg-[#EEF2FF] text-secondary text-[11px] font-bold uppercase tracking-wider">
                                    NBEMS Pattern
                                </span>
                                <span className="font-mono text-xs font-bold text-muted">
                                    125 MCQs · 500 Marks
                                </span>
                            </div>
                            <h3 className="font-display text-xl font-black text-primary">
                                Full GPAT Mock Test (3 Hours)
                            </h3>
                            <p className="text-sm text-[#475569] mt-2 leading-relaxed">
                                Follows the official NBEMS split: 38 Pharm. Chemistry, 38 Pharmaceutics,
                                28 Pharmacology, 10 Pharmacognosy, and 11 Allied. Includes +4/-1 scoring
                                and a 180-minute countdown.
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={() => startTest("nbems-mock")}
                            className="mt-5 w-full min-h-[48px] rounded-xl bg-secondary text-white font-bold text-sm hover:bg-[#3B5BDB] transition-colors inline-flex items-center justify-center gap-2"
                        >
                            <Play size={16} fill="currentColor" />
                            Start 125-MCQ NBEMS Mock
                        </button>
                    </div>

                    <div className="rounded-3xl bg-white border border-[#A7F3D0] shadow-card p-6 flex flex-col justify-between">
                        <div>
                            <div className="flex items-center justify-between gap-2 mb-3">
                                <span className="px-3 py-1 rounded-full bg-[#ECFDF5] text-[#047857] text-[11px] font-bold uppercase tracking-wider">
                                    New · Key Verified
                                </span>
                                <span className="font-mono text-xs font-bold text-muted">
                                    {PHARMACIST_PYQ_QUESTIONS.length} PYQs · {PHARMACIST_PYQ_QUESTIONS.length * 4} Marks
                                </span>
                            </div>
                            <h3 className="font-display text-xl font-black text-primary">
                                Verified Pharmacist PYQs ({PHARMACIST_PYQ_QUESTIONS.length})
                            </h3>
                            <p className="text-sm text-[#475569] mt-2 leading-relaxed">
                                Audited PYQs from ESIC, RJ, Kerala PSC &amp; MP Pharmacist exams. Every
                                answer key is cross-checked against IP, KDT &amp; Lachman with quick-revision
                                tables on submit.
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={() => startTest("pharmacist-pyq")}
                            className="mt-5 w-full min-h-[48px] rounded-xl bg-[#059669] text-white font-bold text-sm hover:bg-[#047857] transition-colors inline-flex items-center justify-center gap-2"
                        >
                            <Play size={16} fill="currentColor" />
                            Start {PHARMACIST_PYQ_QUESTIONS.length} Pharmacist PYQs
                        </button>
                    </div>

                    <div className="rounded-3xl bg-white border border-[#DDE6FF] shadow-card p-6 flex flex-col justify-between">
                        <div>
                            <div className="flex items-center justify-between gap-2 mb-3">
                                <span className="px-3 py-1 rounded-full bg-[#EEF2FF] text-primary text-[11px] font-bold uppercase tracking-wider">
                                    Full Bank
                                </span>
                                <span className="font-mono text-xs font-bold text-muted">
                                    {GPAT_QUESTIONS.length} MCQs · {GPAT_QUESTIONS.length * 4} Marks
                                </span>
                            </div>
                            <h3 className="font-display text-xl font-black text-primary">
                                All {GPAT_QUESTIONS.length} MCQs (Marathon)
                            </h3>
                            <p className="text-sm text-[#475569] mt-2 leading-relaxed">
                                Practise all 200 GPAT PYQs plus {PHARMACIST_PYQ_QUESTIONS.length} verified
                                Pharmacist PYQs in one timed CBT session with explanations and revision
                                tables.
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={() => startTest("all-questions")}
                            className="mt-5 w-full min-h-[48px] rounded-xl bg-primary text-white font-bold text-sm hover:bg-[#142254] transition-colors inline-flex items-center justify-center gap-2"
                        >
                            <Play size={16} fill="currentColor" />
                            Start All {GPAT_QUESTIONS.length} MCQs CBT
                        </button>
                    </div>
                </div>

                {/* Subject-Wise Practice Grid */}
                <div className="rounded-3xl bg-white border border-[#DDE6FF] shadow-card p-6">
                    <h3 className="font-display text-lg font-black text-primary mb-1">
                        Subject-Wise GPAT PYQ Practice
                    </h3>
                    <p className="text-xs text-muted mb-4">
                        Focus on one GPAT subject at a time inside the same TCS iON CBT simulator.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {GPAT_SECTIONS.map((sec) => {
                            const count = getQuestionsBySubject(sec.id).length;
                            return (
                                <button
                                    key={sec.id}
                                    type="button"
                                    onClick={() => startTest("subject-practice", sec.id)}
                                    className="text-left rounded-2xl border border-[#DDE6FF] bg-[#FAFBFD] hover:bg-[#F0F4FF] hover:border-secondary p-4 transition-all min-h-[44px] flex items-center justify-between gap-3"
                                >
                                    <div>
                                        <span
                                            className="inline-block h-2.5 w-2.5 rounded-full mr-2"
                                            style={{ backgroundColor: sec.color }}
                                        />
                                        <span className="text-sm font-bold text-primary">
                                            {sec.shortLabel}
                                        </span>
                                        <div className="text-xs text-muted mt-0.5 font-mono">
                                            {count} PYQs · ~{count} min
                                        </div>
                                    </div>
                                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white border border-[#DDE6FF] text-secondary">
                                        <Play size={14} fill="currentColor" />
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>
        );
    }

    /* ── 3. ACTIVE TCS iON CBT WORKSPACE ─────────────────────── */
    if (!currentQ || !currentSection) return null;
    const chosenOption = session.answers[currentQ.id];
    const isTimeLow = session.remainingSeconds <= 15 * 60;

    const cbtWorkspace = (
        <div
            ref={workspaceRef}
            className="fixed inset-0 h-[100dvh] z-[80] bg-white flex flex-col overflow-hidden overscroll-none"
        >
            {/* TCS iON Top Header Bar */}
            <div className="bg-[#1A2B6B] text-white px-3 sm:px-4 py-2.5 flex items-center justify-between gap-2 shrink-0">
                <div className="flex items-center gap-2 min-w-0">
                    <button
                        type="button"
                        onClick={exitToLauncher}
                        aria-label="Exit test to launcher"
                        className="min-h-[36px] px-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] font-bold shrink-0"
                    >
                        ← Exit
                    </button>
                    <span className="font-display font-black text-xs sm:text-base truncate">
                        GPAT CBT
                    </span>
                    {session.practiceMode && (
                        <span className="hidden xs:inline-block px-2 py-0.5 rounded bg-[#4C6EF5] text-[10px] font-bold uppercase shrink-0">
                            Practice
                        </span>
                    )}
                </div>

                <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
                    <div
                        className={clsx(
                            "flex items-center gap-1 px-2.5 py-1.5 rounded-lg font-mono text-xs sm:text-sm font-bold",
                            isTimeLow
                                ? "bg-[#EF4444] text-white animate-pulse"
                                : "bg-white/15 text-white"
                        )}
                    >
                        <Clock size={14} />
                        <span>{formatTimer(session.remainingSeconds)}</span>
                    </div>

                    <button
                        type="button"
                        onClick={() => setPaperModalOpen(true)}
                        className="hidden sm:inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold"
                    >
                        <FileText size={14} /> Question Paper
                    </button>

                    <button
                        type="button"
                        onClick={() => setInstructionsOpen(true)}
                        aria-label="Exam Instructions"
                        className="inline-flex items-center justify-center gap-1 min-h-[36px] min-w-[36px] px-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold"
                    >
                        <Info size={15} />
                        <span className="hidden sm:inline">Instructions</span>
                    </button>

                    <button
                        type="button"
                        onClick={toggleFullscreen}
                        aria-label="Toggle Fullscreen"
                        className="hidden md:inline-flex items-center justify-center min-h-[36px] min-w-[36px] rounded-lg bg-white/10 hover:bg-white/20"
                    >
                        {isFullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
                    </button>

                    <button
                        type="button"
                        onClick={() => setSubmitConfirmOpen(true)}
                        className="min-h-[36px] px-3 rounded-lg bg-[#10B981] hover:bg-[#059669] text-white text-xs font-extrabold"
                    >
                        Submit
                    </button>
                </div>
            </div>

            {/* Section Tabs Bar */}
            <div className="bg-[#EEF2FF] border-b border-[#DDE6FF] px-3 py-2 flex items-center justify-between gap-2 shrink-0">
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                    {activeSections.map((sec) => {
                        const isActive = sec.id === currentSection.id;
                        const answeredCount = sec.items.filter(
                            ({ qId }) =>
                                session.answers[qId] !== undefined && session.answers[qId] !== null
                        ).length;
                        return (
                            <button
                                key={sec.id}
                                type="button"
                                onClick={() => goToQuestion(sec.items[0].globalIndex)}
                                className={clsx(
                                    "min-h-[36px] px-2.5 sm:px-3 py-1 rounded-lg text-[11px] sm:text-xs font-bold whitespace-nowrap transition-colors flex items-center gap-1.5 shrink-0",
                                    isActive
                                        ? "bg-secondary text-white shadow-sm"
                                        : "bg-white text-[#475569] border border-[#DDE6FF] hover:text-primary"
                                )}
                            >
                                <span>{sec.shortLabel}</span>
                                <span
                                    className={clsx(
                                        "font-mono text-[10px] px-1.5 py-0.5 rounded",
                                        isActive
                                            ? "bg-white/20 text-white"
                                            : "bg-[#F0F4FF] text-primary"
                                    )}
                                >
                                    {answeredCount}/{sec.items.length}
                                </span>
                            </button>
                        );
                    })}
                </div>

                {/* Mobile Palette Drawer Toggle */}
                <button
                    type="button"
                    onClick={() => setMobilePaletteOpen(true)}
                    className="lg:hidden inline-flex items-center gap-1 min-h-[36px] px-2.5 rounded-lg bg-primary text-white text-xs font-bold shrink-0"
                >
                    <Grid size={14} /> Palette
                </button>
            </div>

            {/* Main Split Workspace: Question (Left) + Palette (Right) */}
            <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-[1fr_300px]">
                {/* Left Question Area */}
                <div className="flex flex-col min-h-0 bg-white">
                    <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
                        {/* Question Meta Bar */}
                        <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#EEF2FF]">
                            <div className="flex flex-wrap items-center gap-2">
                                <span className="font-mono text-sm font-black text-primary">
                                    Question No. {session.currentIndex + 1}
                                </span>
                                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#F0F4FF] text-secondary">
                                    {currentQ.topic} · GPAT {currentQ.year}
                                </span>
                            </div>
                            <span className="font-mono text-xs font-bold text-[#475569]">
                                <span className="text-[#047857]">+4</span> /{" "}
                                <span className="text-[#BE123C]">-1</span>
                            </span>
                        </div>

                        {/* Question Stem */}
                        <p className="text-[15px] sm:text-[17px] font-semibold text-[#0F172A] leading-relaxed text-left">
                            {currentQ.question}
                        </p>

                        {/* 4 Options */}
                        <div className="space-y-2.5">
                            {currentQ.options.map((opt, idx) => {
                                const isSelected = chosenOption === idx;
                                const letter = String.fromCharCode(65 + idx);
                                const revealCorrect =
                                    session.practiceMode &&
                                    showExplanation &&
                                    idx === currentQ.correctIndex;
                                const revealWrong =
                                    session.practiceMode &&
                                    showExplanation &&
                                    isSelected &&
                                    idx !== currentQ.correctIndex;

                                return (
                                    <button
                                        key={idx}
                                        type="button"
                                        onClick={() => selectOption(idx)}
                                        className={clsx(
                                            "w-full min-h-[48px] text-left px-3.5 sm:px-4 py-3 rounded-xl border transition-all flex items-start gap-3",
                                            revealCorrect
                                                ? "bg-[#ECFDF5] border-[#10B981] text-[#065F46] font-bold"
                                                : revealWrong
                                                    ? "bg-[#FFF1F2] border-[#F43F5E] text-[#9F1239] font-bold"
                                                    : isSelected
                                                        ? "bg-[#EEF2FF] border-[#4C6EF5] text-primary font-bold ring-1 ring-[#4C6EF5]"
                                                        : "bg-white border-[#CBD5E1] text-[#334155] hover:bg-[#F8FAFF] hover:border-[#94A3B8]"
                                        )}
                                    >
                                        <span
                                            className={clsx(
                                                "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-xs font-bold mt-0.5",
                                                isSelected
                                                    ? "bg-secondary text-white"
                                                    : "bg-[#F1F5F9] text-[#475569]"
                                            )}
                                        >
                                            {letter}
                                        </span>
                                        <span className="text-sm sm:text-[15px] leading-snug text-left">
                                            {opt}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>

                        {/* Practice Mode Instant Explanation */}
                        {session.practiceMode && (
                            <div className="pt-1">
                                <button
                                    type="button"
                                    onClick={() => setShowExplanation((v) => !v)}
                                    className="min-h-[40px] px-4 rounded-xl bg-[#EEF2FF] text-secondary text-xs font-bold hover:bg-[#DDE6FF] inline-flex items-center gap-1.5"
                                >
                                    <CheckCircle2 size={14} />
                                    {showExplanation
                                        ? "Hide Answer & Explanation"
                                        : "Check Answer & Explanation"}
                                </button>
                                {showExplanation && (
                                    <div className="mt-3 pt-3 border-t border-[#DDE6FF] text-xs sm:text-sm text-[#1E293B] text-left space-y-2">
                                        <p className="font-bold text-[#047857] text-left">
                                            Correct Answer: Option{" "}
                                            {String.fromCharCode(65 + currentQ.correctIndex)}
                                        </p>
                                        <p className="text-left leading-relaxed">{currentQ.explanation}</p>
                                        {currentQ.bookAnswerNote && (
                                            <p
                                                className={clsx(
                                                    "text-[11px] sm:text-xs font-medium pl-3 border-l-2 py-0.5 leading-relaxed",
                                                    currentQ.bookAnswerNote.startsWith("CORRECTED")
                                                        ? "border-[#D97706] text-[#92400E]"
                                                        : "border-[#10B981] text-[#065F46]"
                                                )}
                                            >
                                                {currentQ.bookAnswerNote}
                                            </p>
                                        )}
                                        {currentQ.referenceTable && (
                                            <ReferenceTableBlock table={currentQ.referenceTable} />
                                        )}
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    {/* TCS iON Pinned Bottom Action Bar */}
                    <div className="px-3 sm:px-6 py-2.5 sm:py-3.5 bg-[#F8FAFF] border-t border-[#DDE6FF] shrink-0">
                        {/* Mobile 2x2 Grid */}
                        <div className="grid grid-cols-2 gap-2 sm:hidden">
                            <button
                                type="button"
                                onClick={markForReviewAndNext}
                                className="min-h-[42px] px-3 rounded-xl bg-[#7C3AED] active:bg-[#6D28D9] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5"
                            >
                                <Bookmark size={13} />
                                Mark &amp; Next
                            </button>
                            <button
                                type="button"
                                onClick={clearResponse}
                                className="min-h-[42px] px-3 rounded-xl bg-white border border-[#CBD5E1] active:bg-slate-50 text-[#334155] text-xs font-bold inline-flex items-center justify-center gap-1.5"
                            >
                                <Eraser size={13} />
                                Clear
                            </button>
                            <button
                                type="button"
                                disabled={session.currentIndex === 0}
                                onClick={() => goToQuestion(session.currentIndex - 1)}
                                className="min-h-[44px] px-3 rounded-xl bg-white border border-[#CBD5E1] active:bg-slate-50 disabled:opacity-40 text-[#334155] text-xs font-bold inline-flex items-center justify-center gap-1"
                            >
                                <ChevronLeft size={15} /> Previous
                            </button>
                            <button
                                type="button"
                                onClick={saveAndNext}
                                className="min-h-[44px] px-3 rounded-xl bg-[#10B981] active:bg-[#059669] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1"
                            >
                                Save &amp; Next <ChevronRight size={15} />
                            </button>
                        </div>

                        {/* Desktop Horizontal Bar */}
                        <div className="hidden sm:flex flex-wrap items-center justify-between gap-2.5">
                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={markForReviewAndNext}
                                    className="min-h-[44px] px-3.5 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-bold inline-flex items-center gap-1.5"
                                >
                                    <Bookmark size={14} />
                                    Mark for Review &amp; Next
                                </button>
                                <button
                                    type="button"
                                    onClick={clearResponse}
                                    className="min-h-[44px] px-3.5 rounded-xl bg-white border border-[#CBD5E1] hover:bg-slate-50 text-[#334155] text-xs font-bold inline-flex items-center gap-1.5"
                                >
                                    <Eraser size={14} />
                                    Clear Response
                                </button>
                            </div>

                            <div className="flex items-center gap-2">
                                <span className="hidden md:inline text-[11px] font-mono text-muted mr-1">
                                    Keys: 1–4 select · ←/→ move
                                </span>
                                <button
                                    type="button"
                                    disabled={session.currentIndex === 0}
                                    onClick={() => goToQuestion(session.currentIndex - 1)}
                                    className="min-h-[44px] px-3.5 rounded-xl bg-white border border-[#CBD5E1] hover:bg-slate-50 disabled:opacity-40 text-[#334155] text-xs font-bold inline-flex items-center gap-1"
                                >
                                    <ChevronLeft size={15} /> Previous
                                </button>
                                <button
                                    type="button"
                                    onClick={saveAndNext}
                                    className="min-h-[44px] px-4 rounded-xl bg-[#10B981] hover:bg-[#059669] text-white text-xs font-extrabold inline-flex items-center gap-1"
                                >
                                    Save &amp; Next <ChevronRight size={15} />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Desktop Right-Hand Question Palette */}
                <div className="hidden lg:block min-h-0 overflow-hidden">
                    <GpatQuestionPalette
                        items={currentSection.items}
                        currentGlobalIndex={session.currentIndex}
                        answers={session.answers}
                        visited={session.visited}
                        marked={session.marked}
                        onSelectQuestion={goToQuestion}
                        sectionTitle={currentSection.shortLabel}
                    />
                </div>
            </div>

            {/* Mobile Palette Drawer */}
            {mobilePaletteOpen && (
                <div className="fixed inset-0 z-[100] bg-black/50 flex justify-end lg:hidden">
                    <div className="w-[88%] max-w-[340px] bg-white h-full flex flex-col">
                        <div className="px-4 py-3 bg-primary text-white flex items-center justify-between gap-2 shrink-0">
                            <span className="font-bold text-sm">Question Palette</span>
                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setMobilePaletteOpen(false);
                                        setPaperModalOpen(true);
                                    }}
                                    className="px-2.5 py-1.5 rounded-lg bg-white/15 text-[11px] font-bold inline-flex items-center gap-1"
                                >
                                    <FileText size={12} /> Paper
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setMobilePaletteOpen(false)}
                                    aria-label="Close palette"
                                    className="p-2 -mr-1"
                                >
                                    <X size={18} />
                                </button>
                            </div>
                        </div>
                        <div className="flex-1 min-h-0 overflow-hidden">
                            <GpatQuestionPalette
                                items={currentSection.items}
                                currentGlobalIndex={session.currentIndex}
                                answers={session.answers}
                                visited={session.visited}
                                marked={session.marked}
                                onSelectQuestion={goToQuestion}
                                sectionTitle={currentSection.shortLabel}
                            />
                        </div>
                    </div>
                </div>
            )}

            {/* Instructions Modal */}
            {instructionsOpen && (
                <div className="fixed inset-0 z-[100] bg-black/50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4">
                        <div className="flex items-center justify-between">
                            <h3 className="font-display text-lg font-black text-primary">
                                GPAT CBT Instructions (TCS iON Pattern)
                            </h3>
                            <button
                                type="button"
                                onClick={() => setInstructionsOpen(false)}
                                aria-label="Close instructions"
                            >
                                <X size={18} />
                            </button>
                        </div>
                        <ul className="text-xs sm:text-sm text-[#334155] space-y-2 list-disc pl-5">
                            <li>
                                <strong>Marking Scheme:</strong> +4 marks for each correct answer, -1
                                mark for each incorrect answer, 0 for unattempted questions.
                            </li>
                            <li>
                                <strong>Answered &amp; Marked for Review:</strong> Questions marked for
                                review with a selected option ARE evaluated in the final score.
                            </li>
                            <li>
                                <strong>Keyboard Shortcuts:</strong> Press <kbd>1</kbd>–<kbd>4</kbd> to
                                choose an option, and <kbd>←</kbd> / <kbd>→</kbd> to navigate.
                            </li>
                            <li>
                                <strong>Auto-Submit:</strong> When the timer reaches 00:00:00, your
                                test submits automatically.
                            </li>
                        </ul>
                        <button
                            type="button"
                            onClick={() => setInstructionsOpen(false)}
                            className="w-full min-h-[44px] rounded-xl bg-primary text-white text-sm font-bold"
                        >
                            Back to Test
                        </button>
                    </div>
                </div>
            )}

            {/* Question Paper Modal */}
            {paperModalOpen && (
                <div className="fixed inset-0 z-[100] bg-black/50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[85vh] flex flex-col shadow-2xl">
                        <div className="px-6 py-4 border-b border-[#DDE6FF] flex items-center justify-between">
                            <h3 className="font-display text-lg font-black text-primary">
                                Complete Question Paper ({session.questionIds.length} Questions)
                            </h3>
                            <button
                                type="button"
                                onClick={() => setPaperModalOpen(false)}
                                aria-label="Close question paper"
                            >
                                <X size={18} />
                            </button>
                        </div>
                        <div className="p-6 overflow-y-auto space-y-4">
                            {session.questionIds.map((qId, idx) => {
                                const q = QUESTION_MAP[qId];
                                if (!q) return null;
                                return (
                                    <div
                                        key={qId}
                                        className="pb-3 border-b border-[#EEF2FF] flex items-start justify-between gap-3"
                                    >
                                        <div>
                                            <span className="font-mono text-xs font-bold text-secondary">
                                                Q.{idx + 1} ({q.topic})
                                            </span>
                                            <p className="text-sm font-medium text-primary mt-0.5">
                                                {q.question}
                                            </p>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setPaperModalOpen(false);
                                                goToQuestion(idx);
                                            }}
                                            className="shrink-0 px-3 py-1.5 rounded-lg bg-[#EEF2FF] text-secondary text-xs font-bold"
                                        >
                                            Go
                                        </button>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            )}

            {/* Submit Confirmation Modal */}
            {submitConfirmOpen && (
                <div className="fixed inset-0 z-[100] bg-black/50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
                        <div className="flex items-center gap-2.5 text-primary">
                            <AlertTriangle className="text-[#F59E0B]" size={22} />
                            <h3 className="font-display text-lg font-black">
                                Submit GPAT Mock Test?
                            </h3>
                        </div>
                        <p className="text-sm text-[#475569] text-left">
                            You have answered{" "}
                            <strong>
                                {
                                    Object.values(session.answers).filter(
                                        (v) => v !== undefined && v !== null
                                    ).length
                                }
                            </strong>{" "}
                            out of <strong>{session.questionIds.length}</strong> questions. Time
                            remaining: <strong>{formatTimer(session.remainingSeconds)}</strong>.
                        </p>
                        <div className="flex items-center justify-end gap-2.5 pt-2">
                            <button
                                type="button"
                                onClick={() => setSubmitConfirmOpen(false)}
                                className="min-h-[44px] px-4 rounded-xl border border-[#CBD5E1] text-xs font-bold text-[#475569]"
                            >
                                Continue Test
                            </button>
                            <button
                                type="button"
                                onClick={submitTest}
                                className="min-h-[44px] px-5 rounded-xl bg-[#10B981] hover:bg-[#059669] text-white text-xs font-extrabold"
                            >
                                Yes, Submit Test
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );

    if (typeof document === "undefined") return null;
    return createPortal(cbtWorkspace, document.body);
}
