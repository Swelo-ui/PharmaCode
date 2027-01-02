"use client";

import { useEffect, useState } from "react";
import { CALENDAR_PHASES, SYLLABUS_TRACKER_ROWS, type PriorityLevel } from "@/lib/gpat-priority-data";
import { CheckCircle2, Circle, RotateCcw, CalendarDays } from "lucide-react";

const DAYS_STORAGE_KEY = "pharmacode_gpat2027_49days_v1";
const TRACKER_STORAGE_KEY = "pharmacode_gpat2027_tracker_v1";

type PhaseFilter = "all" | "phase-1" | "phase-2" | "phase-3" | "phase-4";

function priorityBadgeClass(p: PriorityLevel): string {
    if (p === "highest") return "bg-[#FCE7F3] text-[#9D174D] border-[#FBCFE8]";
    if (p === "high") return "bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]";
    return "bg-[#F1F5F9] text-[#334155] border-[#E2E8F0]";
}

function priorityLabel(p: PriorityLevel): string {
    if (p === "highest") return "Highest";
    if (p === "high") return "High";
    return "Standard";
}

export function Gpat49DayCalendarClient() {
    const [activePhase, setActivePhase] = useState<PhaseFilter>("all");
    const [doneDays, setDoneDays] = useState<Record<string, boolean>>({});
    const [hydrated, setHydrated] = useState(false);

    useEffect(() => {
        try {
            const raw = window.localStorage.getItem(DAYS_STORAGE_KEY);
            if (raw) {
                setDoneDays(JSON.parse(raw) as Record<string, boolean>);
            }
        } catch {
            // ignore storage errors
        } finally {
            setHydrated(true);
        }
    }, []);

    const toggleDay = (id: string) => {
        setDoneDays((prev) => {
            const next = { ...prev, [id]: !prev[id] };
            try {
                window.localStorage.setItem(DAYS_STORAGE_KEY, JSON.stringify(next));
            } catch {
                // ignore storage errors
            }
            return next;
        });
    };

    const resetDays = () => {
        setDoneDays({});
        try {
            window.localStorage.removeItem(DAYS_STORAGE_KEY);
        } catch {
            // ignore
        }
    };

    const totalDays = 49;
    const completedCount = Object.values(doneDays).filter(Boolean).length;
    const progressPct = Math.round((completedCount / totalDays) * 100);

    const visiblePhases =
        activePhase === "all"
            ? CALENDAR_PHASES
            : CALENDAR_PHASES.filter((p) => p.id === activePhase);

    const filters: { id: PhaseFilter; label: string }[] = [
        { id: "all", label: "All 49 Days" },
        ...CALENDAR_PHASES.map((p) => ({ id: p.id as PhaseFilter, label: p.shortTitle })),
    ];

    return (
        <div className="space-y-5">
            {/* Progress & Phase Filter Toolbar (wraps cleanly, zero horizontal scroll) */}
            <div className="rounded-2xl border border-[#DCE5FF] bg-[#F6F8FF] p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="min-w-0">
                        <p className="inline-flex items-center gap-1.5 font-sans text-[12px] font-bold uppercase tracking-wider text-[#1A2B6B]">
                            <CalendarDays size={14} aria-hidden="true" />
                            Your 49-Day Progress
                        </p>
                        <p className="mt-0.5 font-display text-[20px] font-extrabold text-[#1A2B6B]">
                            {hydrated ? completedCount : 0} / {totalDays} days done{" "}
                            <span className="font-sans text-[13px] font-semibold text-[#6B7FA3]">
                                ({hydrated ? progressPct : 0}%)
                            </span>
                        </p>
                    </div>
                    {hydrated && completedCount > 0 && (
                        <button
                            type="button"
                            onClick={resetDays}
                            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#DCE5FF] bg-white px-3.5 py-2 font-sans text-[12px] font-bold text-[#475569] transition-colors hover:border-[#94A3B8] hover:text-[#1A2B6B]"
                        >
                            <RotateCcw size={13} aria-hidden="true" />
                            Reset ticks
                        </button>
                    )}
                </div>

                <div
                    className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-[#DCE5FF]"
                    role="progressbar"
                    aria-valuenow={hydrated ? progressPct : 0}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label="49-day GPAT study plan completion"
                >
                    <div
                        className="h-full rounded-full bg-gradient-to-r from-[#1A2B6B] to-[#4C6EF5] transition-all duration-300"
                        style={{ width: `${hydrated ? progressPct : 0}%` }}
                    />
                </div>

                <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter 49-day calendar by phase">
                    {filters.map((f) => {
                        const active = activePhase === f.id;
                        return (
                            <button
                                key={f.id}
                                type="button"
                                onClick={() => setActivePhase(f.id)}
                                className={`min-h-[40px] rounded-xl border px-3.5 py-1.5 font-sans text-[12.5px] font-bold transition-colors ${
                                    active
                                        ? "border-[#1A2B6B] bg-[#1A2B6B] text-white"
                                        : "border-[#DCE5FF] bg-white text-[#1A2B6B] hover:border-[#4C6EF5]"
                                }`}
                            >
                                {f.label}
                            </button>
                        );
                    })}
                </div>
                <p className="mt-2.5 font-sans text-[12px] text-[#6B7FA3]">
                    Ticks save automatically on this device. Tap any day to mark it done.
                </p>
            </div>

            {/* Phase Sections */}
            {visiblePhases.map((phase) => (
                <div
                    key={phase.id}
                    className="overflow-hidden rounded-2xl border border-[#E0E8FF] bg-white shadow-xs"
                >
                    <div
                        className="px-4 py-3.5 sm:px-5"
                        style={{ backgroundColor: phase.headerBg, color: phase.headerText }}
                    >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <h3 className="font-display text-[17px] sm:text-[18px] font-extrabold leading-snug">
                                {phase.title}
                            </h3>
                            <span className="rounded-full bg-white/15 px-3 py-1 font-sans text-[11.5px] font-bold">
                                {phase.dateRange} · {phase.duration}
                            </span>
                        </div>
                    </div>

                    {/* Desktop Table (md+) */}
                    <div className="hidden md:block">
                        <table className="w-full border-collapse text-left font-sans text-[13.5px]">
                            <thead>
                                <tr className="border-b border-[#E0E8FF] bg-[#F8FAFF] text-[12px] font-bold uppercase tracking-wider text-[#475569]">
                                    <th className="w-[100px] px-4 py-3">Date</th>
                                    <th className="px-4 py-3">Block 1 (2.5 hrs)</th>
                                    <th className="px-4 py-3">Block 2 (2.5 hrs)</th>
                                    <th className="w-[100px] px-4 py-3">Target</th>
                                    <th className="w-[70px] px-4 py-3 text-center">Done</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#EEF2FF]">
                                {phase.days.map((d) => {
                                    const checked = Boolean(hydrated && doneDays[d.id]);
                                    return (
                                        <tr
                                            key={d.id}
                                            className={`transition-colors ${
                                                checked
                                                    ? "bg-[#ECFDF5]/60"
                                                    : d.isMilestone
                                                      ? "bg-[#FFFBEB]/65"
                                                      : "hover:bg-[#F8FAFF]"
                                            }`}
                                        >
                                            <td className="px-4 py-3 align-top">
                                                <div className="font-bold text-[#1A2B6B]">{d.date}</div>
                                                <div className="text-[11.5px] font-medium text-[#6B7FA3]">{d.day}</div>
                                            </td>
                                            <td className={`px-4 py-3 align-top text-[#1E293B] ${checked ? "line-through opacity-70" : ""}`}>
                                                {d.block1}
                                            </td>
                                            <td className={`px-4 py-3 align-top text-[#334155] ${checked ? "line-through opacity-70" : ""}`}>
                                                {d.block2}
                                            </td>
                                            <td className="px-4 py-3 align-top">
                                                <span
                                                    className={`inline-block rounded-lg border px-2 py-0.5 text-[11.5px] font-bold ${
                                                        d.isMilestone
                                                            ? "border-[#FDE68A] bg-[#FEF3C7] text-[#92400E]"
                                                            : "border-[#E0E8FF] bg-[#F0F4FF] text-[#1A2B6B]"
                                                    }`}
                                                >
                                                    {d.pyqOrTest}
                                                </span>
                                            </td>
                                            <td className="px-4 py-3 text-center align-top">
                                                <button
                                                    type="button"
                                                    onClick={() => toggleDay(d.id)}
                                                    aria-label={`Mark ${d.date} ${d.day} as ${checked ? "not done" : "done"}`}
                                                    aria-pressed={checked}
                                                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#4C6EF5] transition-colors hover:bg-[#EEF2FF]"
                                                >
                                                    {checked ? (
                                                        <CheckCircle2 size={20} className="text-[#059669]" />
                                                    ) : (
                                                        <Circle size={20} className="text-[#94A3B8]" />
                                                    )}
                                                </button>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>

                    {/* Mobile Stacked Cards (Android — ZERO horizontal scroll) */}
                    <div className="divide-y divide-[#EEF2FF] md:hidden">
                        {phase.days.map((d) => {
                            const checked = Boolean(hydrated && doneDays[d.id]);
                            return (
                                <button
                                    key={d.id}
                                    type="button"
                                    onClick={() => toggleDay(d.id)}
                                    aria-pressed={checked}
                                    className={`flex w-full items-start gap-3 px-4 py-3.5 text-left transition-colors ${
                                        checked
                                            ? "bg-[#ECFDF5]/65"
                                            : d.isMilestone
                                              ? "bg-[#FFFBEB]/70"
                                              : "bg-white"
                                    }`}
                                >
                                    <span className="mt-0.5 shrink-0">
                                        {checked ? (
                                            <CheckCircle2 size={20} className="text-[#059669]" aria-hidden="true" />
                                        ) : (
                                            <Circle size={20} className="text-[#94A3B8]" aria-hidden="true" />
                                        )}
                                    </span>
                                    <span className="min-w-0 flex-1 space-y-1.5 font-sans">
                                        <span className="flex flex-wrap items-center justify-between gap-2">
                                            <span className="text-[13px] font-extrabold text-[#1A2B6B]">
                                                {d.date} · {d.day}
                                            </span>
                                            <span
                                                className={`rounded-md border px-2 py-0.5 text-[11px] font-bold ${
                                                    d.isMilestone
                                                        ? "border-[#FDE68A] bg-[#FEF3C7] text-[#92400E]"
                                                        : "border-[#E0E8FF] bg-[#F0F4FF] text-[#1A2B6B]"
                                                }`}
                                            >
                                                {d.pyqOrTest}
                                            </span>
                                        </span>
                                        <span className={`block text-[13px] leading-snug text-[#1E293B] ${checked ? "line-through opacity-70" : ""}`}>
                                            <strong className="text-[#475569]">B1:</strong> {d.block1}
                                        </span>
                                        <span className={`block text-[13px] leading-snug text-[#334155] ${checked ? "line-through opacity-70" : ""}`}>
                                            <strong className="text-[#475569]">B2:</strong> {d.block2}
                                        </span>
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>
            ))}
        </div>
    );
}

type TrackerChecks = { rev1?: boolean; pyq?: boolean; rev2?: boolean; tested?: boolean };

export function GpatSyllabusTrackerClient() {
    const [checks, setChecks] = useState<Record<string, TrackerChecks>>({});
    const [hydrated, setHydrated] = useState(false);

    useEffect(() => {
        try {
            const raw = window.localStorage.getItem(TRACKER_STORAGE_KEY);
            if (raw) {
                setChecks(JSON.parse(raw) as Record<string, TrackerChecks>);
            }
        } catch {
            // ignore
        } finally {
            setHydrated(true);
        }
    }, []);

    const toggle = (subject: string, field: keyof TrackerChecks) => {
        setChecks((prev) => {
            const cur = prev[subject] ?? {};
            const next = { ...prev, [subject]: { ...cur, [field]: !cur[field] } };
            try {
                window.localStorage.setItem(TRACKER_STORAGE_KEY, JSON.stringify(next));
            } catch {
                // ignore
            }
            return next;
        });
    };

    const cols: { key: keyof TrackerChecks; label: string }[] = [
        { key: "rev1", label: "1st Rev" },
        { key: "pyq", label: "PYQs" },
        { key: "rev2", label: "2nd Rev" },
        { key: "tested", label: "Tested" },
    ];

    return (
        <div className="space-y-3">
            {SYLLABUS_TRACKER_ROWS.map((row) => {
                const state = hydrated ? checks[row.subject] ?? {} : {};
                return (
                    <div
                        key={row.subject}
                        className="rounded-xl border border-[#E0E8FF] bg-white p-3.5 sm:p-4"
                    >
                        <div className="flex flex-col gap-2 text-left sm:flex-row sm:items-start sm:justify-between">
                            <div className="flex flex-wrap items-center gap-2 sm:order-2 sm:shrink-0">
                                <span className={`rounded-full border px-2.5 py-0.5 font-sans text-[11px] font-bold ${priorityBadgeClass(row.priority)}`}>
                                    {priorityLabel(row.priority)}
                                </span>
                                <span className="rounded-full bg-[#F0F4FF] px-2.5 py-0.5 font-sans text-[11px] font-semibold text-[#1A2B6B]">
                                    {row.planned}
                                </span>
                            </div>
                            <div className="min-w-0 flex-1 sm:order-1">
                                <p className="font-sans text-[11.5px] font-semibold text-[#6B7FA3] text-left">
                                    {row.group}
                                </p>
                                <p className="mt-0.5 font-display text-[15.5px] font-extrabold leading-snug text-[#1A2B6B] text-left">
                                    {row.subject}
                                </p>
                            </div>
                        </div>

                        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                            {cols.map((col) => {
                                const on = Boolean(state[col.key]);
                                return (
                                    <button
                                        key={col.key}
                                        type="button"
                                        onClick={() => toggle(row.subject, col.key)}
                                        aria-pressed={on}
                                        className={`flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-sans text-[12px] font-bold transition-colors ${
                                            on
                                                ? "border-[#6EE7B7] bg-[#ECFDF5] text-[#047857]"
                                                : "border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-[#4C6EF5]"
                                        }`}
                                    >
                                        {on ? (
                                            <CheckCircle2 size={14} aria-hidden="true" />
                                        ) : (
                                            <Circle size={14} aria-hidden="true" />
                                        )}
                                        {col.label}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
