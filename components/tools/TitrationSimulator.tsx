"use client";
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  CheckCircle2,
  ChevronDown,
  Droplets,
  FastForward,
  FlaskConical,
  GraduationCap,
  HelpCircle,
  Lock,
  Pause,
  Play,
  Printer,
  RotateCcw,
  ShieldCheck,
  Shuffle,
  Sparkles,
  Trash2,
} from "lucide-react";
import {
  EXPERIMENTS,
  type AccuracyGrade,
  type TitrationId,
  computeCurveY,
  computeEquivalenceVolume,
  computeMolarityFromVolume,
  computeStrengthGL,
  evaluateMolarityAnswer,
  getExperiment,
  getFlaskVisualState,
  pickExamMolarity,
} from "@/lib/tools/titration";
import { LabBench } from "./titration/LabBench";
import { TitrationCurve } from "./titration/TitrationCurve";

type Mode = "practice" | "exam";

interface TrialRow {
  initial: string;
  final: string;
  recorded: boolean;
}

const EMPTY_TRIALS: TrialRow[] = [
  { initial: "0.00", final: "", recorded: false },
  { initial: "0.00", final: "", recorded: false },
  { initial: "0.00", final: "", recorded: false },
];

export function TitrationSimulator() {
  const [expId, setExpId] = useState<TitrationId>("hcl-naoh");
  const [mode, setMode] = useState<Mode>("practice");
  const [examMolarity, setExamMolarity] = useState<number>(0.085);
  const [volumeAdded, setVolumeAdded] = useState<number>(0);
  const [isDripping, setIsDripping] = useState<boolean>(false);
  const [dripSpeed, setDripSpeed] = useState<1 | 2 | 4>(1);
  const [isSwirling, setIsSwirling] = useState<boolean>(false);
  const [dropPulse, setDropPulse] = useState<number>(0);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const [endpointReached, setEndpointReached] = useState<boolean>(false);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const playDropSound = useCallback(() => {
    if (!soundEnabled || typeof window === "undefined") return;
    try {
      const AC =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AC) return;
      if (!audioCtxRef.current) audioCtxRef.current = new AC();
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") ctx.resume().catch(() => {});
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      const now = ctx.currentTime;
      osc.frequency.setValueAtTime(520 + Math.random() * 90, now);
      osc.frequency.exponentialRampToValueAtTime(980, now + 0.065);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.095);
    } catch {
      // Ignore audio errors on restricted devices
    }
  }, [soundEnabled]);

  // 3-trial observation table
  const [trials, setTrials] = useState<TrialRow[]>(EMPTY_TRIALS);

  // Calculation check
  const [answerInput, setAnswerInput] = useState<string>("");
  const [grade, setGrade] = useState<AccuracyGrade | null>(null);

  // Viva accordion state
  const [openViva, setOpenViva] = useState<number | null>(0);

  const swirlTimer = useRef<number | null>(null);
  const exp = useMemo(() => getExperiment(expId), [expId]);

  const targetMolarity =
    mode === "practice" ? exp.analyte.practiceMolarity : examMolarity;

  const vEq = useMemo(
    () => computeEquivalenceVolume(exp, targetMolarity),
    [exp, targetMolarity]
  );

  const flaskState = useMemo(
    () => getFlaskVisualState(exp, volumeAdded, targetMolarity),
    [exp, volumeAdded, targetMolarity]
  );

  const liveY = useMemo(
    () => computeCurveY(exp, volumeAdded, targetMolarity),
    [exp, volumeAdded, targetMolarity]
  );

  // Track whether endpoint has been achieved
  useEffect(() => {
    if (volumeAdded >= vEq - 0.04) {
      setEndpointReached(true);
    }
  }, [volumeAdded, vEq]);

  const triggerSwirl = useCallback(() => {
    setIsSwirling(true);
    if (swirlTimer.current) window.clearTimeout(swirlTimer.current);
    swirlTimer.current = window.setTimeout(() => setIsSwirling(false), 700);
  }, []);

  const addVolume = useCallback(
    (delta: number) => {
      setVolumeAdded((prev) => {
        const next = Math.min(50, Math.round((prev + delta) * 100) / 100);
        if (next >= 50) setIsDripping(false);
        return next;
      });
      setDropPulse((p) => p + 1);
      playDropSound();
      triggerSwirl();
    },
    [playDropSound, triggerSwirl]
  );

  // Continuous drip interval
  useEffect(() => {
    if (!isDripping) return;
    const ms = dripSpeed === 4 ? 120 : dripSpeed === 2 ? 220 : 380;
    const step = dripSpeed === 4 ? 0.2 : dripSpeed === 2 ? 0.1 : 0.05;
    const id = window.setInterval(() => {
      setVolumeAdded((prev) => {
        if (prev >= 50) {
          setIsDripping(false);
          return 50;
        }
        return Math.min(50, Math.round((prev + step) * 100) / 100);
      });
      setDropPulse((p) => p + 1);
      if (dripSpeed < 4) playDropSound();
    }, ms);
    return () => window.clearInterval(id);
  }, [isDripping, dripSpeed, playDropSound]);

  // Reset helper
  const resetBench = useCallback(() => {
    setIsDripping(false);
    setVolumeAdded(0);
    setEndpointReached(false);
    setDropPulse(0);
  }, []);

  // Keyboard shortcuts for fast PC practice (ignored while typing in inputs)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.code === "Space") {
        e.preventDefault();
        addVolume(e.shiftKey ? 0.5 : 0.05);
      } else if (e.key === "d" || e.key === "D") {
        setIsDripping((d) => !d);
      } else if (e.key === "r" || e.key === "R") {
        resetBench();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [addVolume, resetBench]);

  const handleExperimentChange = (id: TitrationId) => {
    const nextExp = getExperiment(id);
    setExpId(id);
    setIsDripping(false);
    setVolumeAdded(0);
    setEndpointReached(false);
    setDropPulse(0);
    setTrials(EMPTY_TRIALS);
    setAnswerInput("");
    setGrade(null);
    setOpenViva(0);
    if (mode === "exam") {
      setExamMolarity(pickExamMolarity(nextExp));
    }
  };

  const handleModeChange = (nextMode: Mode) => {
    setMode(nextMode);
    setIsDripping(false);
    setVolumeAdded(0);
    setEndpointReached(false);
    setTrials(EMPTY_TRIALS);
    setAnswerInput("");
    setGrade(null);
    if (nextMode === "exam") {
      setExamMolarity(pickExamMolarity(exp));
    }
  };

  const handleNewUnknown = () => {
    setExamMolarity(pickExamMolarity(exp));
    setIsDripping(false);
    setVolumeAdded(0);
    setEndpointReached(false);
    setTrials(EMPTY_TRIALS);
    setAnswerInput("");
    setGrade(null);
  };

  const handleJumpToEndpoint = () => {
    setIsDripping(false);
    setVolumeAdded(vEq);
    setEndpointReached(true);
    setDropPulse((p) => p + 1);
    triggerSwirl();
  };

  // Trial Table helpers
  const recordTrial = (index: number) => {
    setTrials((prev) =>
      prev.map((row, idx) =>
        idx === index
          ? { initial: "0.00", final: volumeAdded.toFixed(2), recorded: true }
          : row
      )
    );
  };

  const updateTrialField = (
    index: number,
    field: "initial" | "final",
    value: string
  ) => {
    setTrials((prev) =>
      prev.map((row, idx) => {
        if (idx !== index) return row;
        const next = { ...row, [field]: value };
        const initNum = parseFloat(next.initial);
        const finNum = parseFloat(next.final);
        next.recorded =
          Number.isFinite(initNum) &&
          Number.isFinite(finNum) &&
          finNum > initNum &&
          finNum <= 50;
        return next;
      })
    );
  };

  const trialVolumes = trials.map((t) => {
    const i = parseFloat(t.initial);
    const f = parseFloat(t.final);
    if (Number.isFinite(i) && Number.isFinite(f) && f >= i) {
      return f - i;
    }
    return null;
  });

  const recordedCount = trials.filter((t) => t.recorded).length;
  const concordantVol = useMemo(() => {
    const valid = trialVolumes.filter((v): v is number => v !== null && v > 0);
    if (valid.length === 0) return null;
    const sum = valid.reduce((a, b) => a + b, 0);
    return Math.round((sum / valid.length) * 100) / 100;
  }, [trialVolumes]);

  // Progressive unlock of stoichiometry answer
  const calculationUnlocked =
    mode === "practice" ? endpointReached : recordedCount === 3 || grade !== null;

  const displayMolarity = useMemo(() => {
    const vol = concordantVol ?? vEq;
    return computeMolarityFromVolume(exp, vol);
  }, [exp, concordantVol, vEq]);

  const displayStrength = useMemo(
    () => computeStrengthGL(exp, displayMolarity),
    [exp, displayMolarity]
  );

  const handleCheckAnswer = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseFloat(answerInput);
    if (!Number.isFinite(parsed) || parsed <= 0) return;
    setGrade(evaluateMolarityAnswer(parsed, targetMolarity));
  };

  const handlePrint = () => {
    window.print();
  };

  const statusToneClass =
    flaskState.phase === "endpoint"
      ? "border-[#10B981] bg-[#ECFDF5] text-[#065F46]"
      : flaskState.phase === "over"
        ? "border-[#EF4444] bg-[#FEF2F2] text-[#991B1B]"
        : flaskState.phase === "approaching"
          ? "border-[#F59E0B] bg-[#FFFBEB] text-[#92400E]"
          : "border-border-soft bg-surface/70 text-primary";

  return (
    <div id="simulator-bench" className="space-y-5">
      {/* ── Print-Only Header for Practical Record PDF ── */}
      <div className="hidden print:block print:mb-4 border-b-2 border-primary pb-3">
        <p className="text-[11px] font-bold uppercase tracking-wider text-secondary">
          PharmaCode Virtual Chemistry Lab · {exp.pciCode} Practical Record
        </p>
        <h2 className="mt-1 font-display text-[22px] font-black text-primary">
          {exp.title} ({exp.categoryLabel})
        </h2>
        <p className="text-[12px] text-[#475569]">
          Equation: {exp.equation} · Mode:{" "}
          {mode === "practice" ? "Practice" : "Exam (Unknown Sample)"} · Date:{" "}
          {new Date().toLocaleDateString("en-IN")}
        </p>
      </div>

      {/* ── Top Control Bar: Experiment Presets + Mode Switch ── */}
      <div className="no-print rounded-2xl border border-border-soft bg-white p-3.5 sm:p-4 shadow-sm">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {/* Experiment Tabs (symmetric 2x2 grid on Android, single clean row on PC — zero sliders) */}
          <div
            role="tablist"
            aria-label="Select titration experiment"
            className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap"
          >
            {EXPERIMENTS.map((item) => {
              const active = item.id === expId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleExperimentChange(item.id)}
                  className={`min-h-[44px] w-full sm:w-auto rounded-xl border px-2.5 sm:px-3.5 py-2 text-center text-[12px] sm:text-[13px] font-bold leading-tight transition ${
                    active
                      ? "border-secondary bg-secondary text-white shadow-sm"
                      : "border-border-soft bg-surface/60 text-primary hover:border-secondary hover:bg-surface"
                  }`}
                >
                  {item.shortTitle}
                </button>
              );
            })}
          </div>

          {/* Practice vs Exam Mode Toggle (full-width clean fit on Android) */}
          <div className="flex flex-wrap items-center gap-2 sm:flex-nowrap shrink-0">
            <div
              role="group"
              aria-label="Simulator mode"
              className="grid flex-1 grid-cols-2 rounded-xl border border-border-soft bg-surface p-1 sm:flex sm:flex-none"
            >
              <button
                type="button"
                onClick={() => handleModeChange("practice")}
                className={`min-h-[40px] rounded-lg px-3 py-1.5 text-[12px] font-bold transition ${
                  mode === "practice"
                    ? "bg-white text-primary shadow-sm"
                    : "text-text-muted hover:text-primary"
                }`}
              >
                <span className="inline-flex items-center justify-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden />
                  Practice
                </span>
              </button>
              <button
                type="button"
                onClick={() => handleModeChange("exam")}
                className={`min-h-[40px] rounded-lg px-3 py-1.5 text-[12px] font-bold transition ${
                  mode === "exam"
                    ? "bg-primary text-white shadow-sm"
                    : "text-text-muted hover:text-primary"
                }`}
              >
                <span className="inline-flex items-center justify-center gap-1.5">
                  <GraduationCap className="h-3.5 w-3.5" aria-hidden />
                  Exam Mode
                </span>
              </button>
            </div>

            {mode === "exam" && (
              <button
                type="button"
                onClick={handleNewUnknown}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border border-border-soft bg-white px-3 py-2 text-[12px] font-bold text-primary transition hover:border-secondary hover:bg-surface sm:w-auto"
                aria-label="Generate new unknown analyte concentration"
              >
                <Shuffle className="h-3.5 w-3.5 text-secondary" aria-hidden />
                <span>New Sample</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ── Main Interactive Bench: Side-by-Side PC, Stacked Android ── */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left: Animated Burette & Flask Bench */}
        <div className="lg:col-span-5 space-y-3">
          <LabBench
            exp={exp}
            volumeAdded={volumeAdded}
            flaskState={flaskState}
            isDripping={isDripping}
            dripSpeed={dripSpeed}
            isSwirling={isSwirling}
            dropPulse={dropPulse}
            liveY={liveY}
            soundEnabled={soundEnabled}
            onToggleSound={() => setSoundEnabled((s) => !s)}
          />
        </div>

        {/* Right: Controls, Status & Live Titration Curve */}
        <div className="lg:col-span-7 space-y-4">
          {/* Status Banner */}
          <div
            className={`flex flex-col gap-2 rounded-2xl border p-3.5 sm:flex-row sm:items-center sm:justify-between ${statusToneClass}`}
          >
            <div className="flex items-start gap-2.5 min-w-0">
              <span
                className="mt-1 h-4 w-4 shrink-0 rounded-full border border-black/15 shadow-inner"
                style={{ backgroundColor: flaskState.color }}
                aria-hidden
              />
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-wider opacity-80">
                  {exp.categoryLabel} · {exp.pciCode}
                </p>
                <p className="font-display text-[14.5px] font-extrabold leading-snug">
                  {flaskState.label}
                </p>
              </div>
            </div>
            <div className="shrink-0 font-mono text-[12px] font-bold">
              {endpointReached ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#10B981]/15 px-2.5 py-1 text-[#047857]">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden />
                  End Point Reached
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full bg-white/80 px-2.5 py-1 text-primary">
                  Find End Point
                </span>
              )}
            </div>
          </div>

          {/* Burette Dispensing Controls (Touch-friendly 44px+ buttons) */}
          <div className="no-print rounded-2xl border border-border-soft bg-white p-4 shadow-sm space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-[15px] font-black text-primary">
                Burette Controls
              </h2>
              <div className="inline-flex items-center gap-1.5 text-[11.5px] font-bold text-text-muted">
                <span>Drip Speed:</span>
                {([1, 2, 4] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setDripSpeed(s)}
                    className={`min-h-[30px] min-w-[34px] rounded-lg border px-2 font-mono text-[11px] font-bold transition ${
                      dripSpeed === s
                        ? "border-secondary bg-secondary text-white"
                        : "border-border-soft bg-surface/60 text-primary hover:bg-surface"
                    }`}
                  >
                    {s}×
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
              <button
                type="button"
                disabled={volumeAdded >= 50}
                onClick={() => addVolume(0.05)}
                className="min-h-[48px] rounded-xl border border-border-soft bg-surface px-2 py-2 text-center text-[13px] font-extrabold text-primary transition hover:border-secondary hover:bg-[#E0E7FF] active:scale-[0.98] disabled:opacity-45"
              >
                +1 Drop
                <span className="block font-mono text-[10.5px] font-medium text-text-muted">
                  0.05 mL
                </span>
              </button>
              <button
                type="button"
                disabled={volumeAdded >= 50}
                onClick={() => addVolume(0.5)}
                className="min-h-[48px] rounded-xl border border-border-soft bg-surface px-2 py-2 text-center text-[13px] font-extrabold text-primary transition hover:border-secondary hover:bg-[#E0E7FF] active:scale-[0.98] disabled:opacity-45"
              >
                +0.5 mL
                <span className="block font-mono text-[10.5px] font-medium text-text-muted">
                  Small step
                </span>
              </button>
              <button
                type="button"
                disabled={volumeAdded >= 50}
                onClick={() => addVolume(1.0)}
                className="min-h-[48px] rounded-xl border border-border-soft bg-surface px-2 py-2 text-center text-[13px] font-extrabold text-primary transition hover:border-secondary hover:bg-[#E0E7FF] active:scale-[0.98] disabled:opacity-45"
              >
                +1.0 mL
                <span className="block font-mono text-[10.5px] font-medium text-text-muted">
                  Coarse step
                </span>
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <button
                type="button"
                disabled={volumeAdded >= 50 && !isDripping}
                onClick={() => setIsDripping((d) => !d)}
                className={`col-span-2 sm:col-span-2 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl px-3.5 py-2 text-[13px] font-extrabold text-white shadow-sm transition active:scale-[0.98] disabled:opacity-50 ${
                  isDripping
                    ? "bg-[#DC2626] hover:bg-[#B91C1C]"
                    : "bg-secondary hover:bg-primary"
                }`}
              >
                {isDripping ? (
                  <>
                    <Pause className="h-4 w-4" aria-hidden />
                    Stop Flow
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4" aria-hidden />
                    Continuous Drip
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={triggerSwirl}
                className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl border border-border-soft bg-white px-3 py-2 text-[13px] font-bold text-primary transition hover:border-secondary hover:bg-surface"
              >
                <Droplets className="h-4 w-4 text-secondary" aria-hidden />
                Swirl
              </button>

              <button
                type="button"
                onClick={resetBench}
                className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl border border-border-soft bg-white px-3 py-2 text-[13px] font-bold text-primary transition hover:border-secondary hover:bg-surface"
              >
                <RotateCcw className="h-4 w-4 text-text-muted" aria-hidden />
                Reset
              </button>
            </div>

            {mode === "practice" ? (
              <button
                type="button"
                onClick={handleJumpToEndpoint}
                className="inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-secondary/60 bg-[#F5F8FF] px-3 py-2 text-[12.5px] font-bold text-secondary transition hover:bg-[#EEF2FF]"
              >
                <FastForward className="h-4 w-4" aria-hidden />
                Jump to End Point ({vEq.toFixed(2)} mL) · Practice Shortcut
              </button>
            ) : (
              <div className="flex items-center gap-2 rounded-xl border border-[#FDE68A] bg-[#FFFBEB] px-3 py-2 text-[12px] font-medium text-[#92400E]">
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden />
                <span>
                  <strong>Exam Mode:</strong> Unknown {exp.analyte.formula}{" "}
                  concentration is hidden. Titrate carefully, record 3 trials,
                  and verify your calculation!
                </span>
              </div>
            )}
          </div>

          {/* Live Titration Curve */}
          <TitrationCurve
            exp={exp}
            analyteMolarity={targetMolarity}
            volumeAdded={volumeAdded}
            showFullCurve={mode === "practice" || endpointReached}
          />

          {/* Compact Reagent & Equation Card */}
          <div className="rounded-2xl border border-border-soft bg-white p-4 shadow-sm">
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              <div className="rounded-xl bg-surface/60 p-2.5">
                <span className="text-[10.5px] font-bold uppercase tracking-wider text-text-muted">
                  Titrant (Burette)
                </span>
                <p className="mt-0.5 font-mono text-[12.5px] font-bold text-primary">
                  {exp.titrant.molarity.toFixed(3)} M {exp.titrant.formula}
                </p>
              </div>
              <div className="rounded-xl bg-surface/60 p-2.5">
                <span className="text-[10.5px] font-bold uppercase tracking-wider text-text-muted">
                  Analyte (Flask)
                </span>
                <p className="mt-0.5 font-mono text-[12.5px] font-bold text-primary">
                  {exp.analyte.volumeMl.toFixed(1)} mL {exp.analyte.formula}
                </p>
              </div>
              <div className="rounded-xl bg-surface/60 p-2.5">
                <span className="text-[10.5px] font-bold uppercase tracking-wider text-text-muted">
                  Indicator
                </span>
                <p className="mt-0.5 text-[12.5px] font-bold text-primary leading-tight">
                  {exp.indicator.name}
                </p>
              </div>
            </div>
            <div className="mt-2.5 rounded-xl border border-border-soft bg-[#F8FAFF] px-3 py-2">
              <span className="text-[10.5px] font-bold uppercase tracking-wider text-text-muted">
                Balanced Equation (Ratio {exp.ratioLabel})
              </span>
              <p className="mt-0.5 font-mono text-[12px] sm:text-[12.5px] font-semibold text-primary break-words">
                {exp.equation}
              </p>
            </div>
            <p className="mt-2.5 text-[12px] leading-relaxed text-[#475569]">
              <strong className="text-primary">Lab Tip:</strong> {exp.tip}
            </p>
            {/* Visual Indicator Color Stage Strip */}
            <div className="mt-3 grid grid-cols-3 gap-1.5 text-center text-[10.5px] font-bold">
              {[
                { key: "initial", label: "Start", color: exp.indicator.initialColor },
                { key: "endpoint", label: "End Point", color: exp.indicator.endpointColor },
                { key: "over", label: "Over-titrated", color: exp.indicator.overColor },
              ].map((st) => {
                const active =
                  flaskState.phase === st.key ||
                  (flaskState.phase === "approaching" && st.key === "initial");
                return (
                  <div
                    key={st.key}
                    className={`flex items-center justify-center gap-1.5 rounded-lg border px-2 py-1.5 transition ${
                      active
                        ? "border-secondary bg-surface text-primary shadow-sm"
                        : "border-border-soft/70 bg-white text-text-muted"
                    }`}
                  >
                    <span
                      className="h-3 w-3 shrink-0 rounded-full border border-black/15"
                      style={{ backgroundColor: st.color }}
                      aria-hidden
                    />
                    <span className="truncate">{st.label}</span>
                  </div>
                );
              })}
            </div>
            <p className="no-print mt-2 hidden text-[10.5px] text-text-muted lg:block">
              Shortcuts:{" "}
              <kbd className="rounded border border-border-soft bg-surface px-1 py-0.5 font-mono text-[10px]">
                Space
              </kbd>{" "}
              +1 drop ·{" "}
              <kbd className="rounded border border-border-soft bg-surface px-1 py-0.5 font-mono text-[10px]">
                Shift+Space
              </kbd>{" "}
              +0.5 mL ·{" "}
              <kbd className="rounded border border-border-soft bg-surface px-1 py-0.5 font-mono text-[10px]">
                D
              </kbd>{" "}
              drip ·{" "}
              <kbd className="rounded border border-border-soft bg-surface px-1 py-0.5 font-mono text-[10px]">
                R
              </kbd>{" "}
              reset
            </p>
          </div>
        </div>
      </div>

      {/* ── Bottom Row: 3-Trial Observation Table + Calculation Checker ── */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* 3-Trial Table */}
        <section className="lg:col-span-7 rounded-2xl border border-border-soft bg-white p-4 sm:p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-[17px] font-black text-primary">
                3-Trial Burette Observation Table
              </h2>
              <p className="text-[12px] text-text-muted">
                Record the live reading after each run or enter manual values.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-surface px-2.5 py-1 font-mono text-[11px] font-bold text-secondary">
                {recordedCount}/3 recorded
              </span>
              <button
                type="button"
                onClick={() => setTrials(EMPTY_TRIALS)}
                className="no-print inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-border-soft bg-white px-2.5 text-[11.5px] font-bold text-text-muted hover:border-[#FCA5A5] hover:text-[#DC2626]"
                aria-label="Clear all trials"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden />
                Clear
              </button>
            </div>
          </div>

          {/* Android: zero-slider stacked Trial Cards */}
          <div className="mt-3 space-y-2.5 sm:hidden">
            {trials.map((row, idx) => {
              const used = trialVolumes[idx];
              return (
                <div
                  key={idx}
                  className="rounded-xl border border-border-soft bg-surface/40 p-3 space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-[13.5px] font-extrabold text-primary">
                      Trial #{idx + 1}
                    </span>
                    <span className="rounded-md bg-white px-2 py-0.5 font-mono text-[12px] font-bold text-secondary border border-border-soft">
                      Used: {used !== null && used > 0 ? `${used.toFixed(2)} mL` : "—"}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <label className="block">
                      <span className="mb-1 block text-[10.5px] font-bold uppercase tracking-wider text-text-muted">
                        Initial (mL)
                      </span>
                      <input
                        type="number"
                        step="0.05"
                        min="0"
                        max="50"
                        value={row.initial}
                        onChange={(e) =>
                          updateTrialField(idx, "initial", e.target.value)
                        }
                        aria-label={`Trial ${idx + 1} initial burette reading in mL`}
                        className="min-h-[42px] w-full rounded-lg border border-border-soft bg-white px-2.5 font-mono text-[13px] font-semibold text-primary focus:border-secondary focus:outline-none"
                      />
                    </label>
                    <label className="block">
                      <span className="mb-1 block text-[10.5px] font-bold uppercase tracking-wider text-text-muted">
                        Final (mL)
                      </span>
                      <input
                        type="number"
                        step="0.05"
                        min="0"
                        max="50"
                        placeholder="--"
                        value={row.final}
                        onChange={(e) =>
                          updateTrialField(idx, "final", e.target.value)
                        }
                        aria-label={`Trial ${idx + 1} final burette reading in mL`}
                        className="min-h-[42px] w-full rounded-lg border border-border-soft bg-white px-2.5 font-mono text-[13px] font-semibold text-primary focus:border-secondary focus:outline-none"
                      />
                    </label>
                  </div>
                  <button
                    type="button"
                    onClick={() => recordTrial(idx)}
                    className="no-print min-h-[42px] w-full rounded-lg border border-secondary/40 bg-white px-3 py-1.5 text-[12.5px] font-bold text-secondary transition hover:bg-secondary hover:text-white active:scale-[0.99]"
                  >
                    Record Current Reading ({volumeAdded.toFixed(2)} mL)
                  </button>
                </div>
              );
            })}
          </div>

          {/* Tablet & PC: clean full-width semantic HTML table (zero sliders) */}
          <div className="mt-3 hidden sm:block rounded-xl border border-border-soft overflow-hidden">
            <table className="w-full table-fixed border-collapse text-left text-[13px]">
              <thead>
                <tr className="bg-surface text-primary">
                  <th className="w-[12%] px-3 py-2.5 font-display font-extrabold">
                    Trial
                  </th>
                  <th className="w-[22%] px-3 py-2.5 font-display font-extrabold">
                    Initial (mL)
                  </th>
                  <th className="w-[22%] px-3 py-2.5 font-display font-extrabold">
                    Final (mL)
                  </th>
                  <th className="w-[18%] px-3 py-2.5 font-display font-extrabold">
                    Used (mL)
                  </th>
                  <th className="no-print w-[26%] px-3 py-2.5 text-right font-display font-extrabold">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-soft">
                {trials.map((row, idx) => {
                  const used = trialVolumes[idx];
                  return (
                    <tr key={idx}>
                      <td className="px-3 py-2.5 font-mono font-bold text-primary">
                        #{idx + 1}
                      </td>
                      <td className="px-2 py-2">
                        <input
                          type="number"
                          step="0.05"
                          min="0"
                          max="50"
                          value={row.initial}
                          onChange={(e) =>
                            updateTrialField(idx, "initial", e.target.value)
                          }
                          aria-label={`Trial ${idx + 1} initial burette reading in mL`}
                          className="min-h-[38px] w-full max-w-[92px] rounded-lg border border-border-soft bg-surface/40 px-2.5 font-mono text-[12.5px] font-semibold text-primary focus:border-secondary focus:bg-white focus:outline-none"
                        />
                      </td>
                      <td className="px-2 py-2">
                        <input
                          type="number"
                          step="0.05"
                          min="0"
                          max="50"
                          placeholder="--"
                          value={row.final}
                          onChange={(e) =>
                            updateTrialField(idx, "final", e.target.value)
                          }
                          aria-label={`Trial ${idx + 1} final burette reading in mL`}
                          className="min-h-[38px] w-full max-w-[92px] rounded-lg border border-border-soft bg-surface/40 px-2.5 font-mono text-[12.5px] font-semibold text-primary focus:border-secondary focus:bg-white focus:outline-none"
                        />
                      </td>
                      <td className="px-3 py-2.5 font-mono font-bold text-secondary">
                        {used !== null && used > 0 ? used.toFixed(2) : "—"}
                      </td>
                      <td className="no-print px-3 py-2 text-right">
                        <button
                          type="button"
                          onClick={() => recordTrial(idx)}
                          className="min-h-[38px] whitespace-nowrap rounded-lg border border-secondary/40 bg-surface px-3 py-1 text-[12px] font-bold text-secondary transition hover:bg-secondary hover:text-white"
                        >
                          Record {volumeAdded.toFixed(2)}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="mt-3 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-border-soft bg-surface/50 px-3.5 py-2.5">
            <p className="text-[12px] font-medium text-[#334155]">
              {concordantVol !== null ? (
                <>
                  Concordant Mean Volume{" "}
                  <strong className="font-mono text-primary">
                    V₁ = {concordantVol.toFixed(2)} mL
                  </strong>{" "}
                  ({recordedCount}/3 trials logged)
                </>
              ) : (
                "Titrate to the endpoint and record 3 readings to unlock your PDF practical record."
              )}
            </p>
            <button
              type="button"
              disabled={recordedCount < 3}
              onClick={handlePrint}
              className="no-print inline-flex min-h-[42px] shrink-0 items-center justify-center gap-1.5 rounded-xl bg-primary px-3.5 py-2 text-[12.5px] font-bold text-white transition hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-45"
            >
              <Printer className="h-4 w-4" aria-hidden />
              Print Practical PDF
            </button>
          </div>
        </section>

        {/* Stoichiometry Calculation & Accuracy Checker */}
        <section className="lg:col-span-5 rounded-2xl border border-border-soft bg-white p-4 sm:p-5 shadow-sm flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-[17px] font-black text-primary">
                Stoichiometric Calculation
              </h2>
              <FlaskConical className="h-4 w-4 text-secondary" aria-hidden />
            </div>
            <p className="mt-1 rounded-xl bg-surface/70 px-3 py-2 text-center font-mono text-[13px] font-bold text-primary">
              (M₁ × V₁) / n₁ = (M₂ × V₂) / n₂
            </p>

            {/* Result Cards (progressively revealed) */}
            <div className="mt-3 grid grid-cols-3 gap-2">
              <div className="rounded-xl border border-border-soft bg-[#F8FAFF] p-2.5 text-center">
                <span className="block text-[10px] font-bold uppercase text-text-muted">
                  V₁ (mL)
                </span>
                <span className="mt-1 block font-mono text-[13px] font-extrabold text-primary">
                  {calculationUnlocked
                    ? (concordantVol ?? vEq).toFixed(2)
                    : "Locked"}
                </span>
              </div>
              <div className="rounded-xl border border-border-soft bg-[#F8FAFF] p-2.5 text-center">
                <span className="block text-[10px] font-bold uppercase text-text-muted">
                  M₂ (mol/L)
                </span>
                <span className="mt-1 block font-mono text-[13px] font-extrabold text-secondary">
                  {calculationUnlocked ? displayMolarity.toFixed(4) : "—"}
                </span>
              </div>
              <div className="rounded-xl border border-border-soft bg-[#F8FAFF] p-2.5 text-center">
                <span className="block text-[10px] font-bold uppercase text-text-muted">
                  g/L
                </span>
                <span className="mt-1 block font-mono text-[13px] font-extrabold text-primary">
                  {calculationUnlocked ? displayStrength.toFixed(2) : "—"}
                </span>
              </div>
            </div>

            {!calculationUnlocked && (
              <p className="mt-2 flex items-center gap-1.5 text-[11.5px] font-medium text-text-muted">
                <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden />
                {mode === "practice"
                  ? "Reach the endpoint to unlock verified molarity & strength."
                  : "Record 3 trials or submit your answer below to unlock."}
              </p>
            )}
            {calculationUnlocked && (
              <p className="mt-2 text-[11px] text-text-muted">
                Using molar mass: {exp.analyte.molarMassNote}
              </p>
            )}
          </div>

          {/* Student Answer Accuracy Checker */}
          <form
            onSubmit={handleCheckAnswer}
            className="no-print border-t border-border-soft pt-3.5 space-y-2.5"
          >
            <label
              htmlFor="titration-molarity-answer"
              className="block text-[12px] font-bold text-primary"
            >
              Check Your Calculated Molarity (M₂ in mol/L)
            </label>
            <div className="flex gap-2">
              <input
                id="titration-molarity-answer"
                type="number"
                step="0.0001"
                min="0.0001"
                placeholder="e.g. 0.1000"
                value={answerInput}
                onChange={(e) => setAnswerInput(e.target.value)}
                className="min-h-[44px] w-full rounded-xl border border-border-soft bg-surface/50 px-3 font-mono text-[13.5px] font-semibold text-primary focus:border-secondary focus:bg-white focus:outline-none"
              />
              <button
                type="submit"
                className="min-h-[44px] shrink-0 rounded-xl bg-secondary px-4 text-[13px] font-bold text-white transition hover:bg-primary"
              >
                Check
              </button>
            </div>

            {grade && (
              <div
                className={`rounded-xl border p-3 text-[12px] leading-snug ${
                  grade.tone === "emerald"
                    ? "border-[#10B981] bg-[#ECFDF5] text-[#065F46]"
                    : grade.tone === "blue"
                      ? "border-[#60A5FA] bg-[#EFF6FF] text-[#1E3A8A]"
                      : grade.tone === "amber"
                        ? "border-[#F59E0B] bg-[#FFFBEB] text-[#92400E]"
                        : "border-[#F87171] bg-[#FEF2F2] text-[#991B1B]"
                }`}
              >
                <div className="flex items-center justify-between gap-2 font-display text-[13px] font-black">
                  <span>
                    Score: {grade.marks}/{grade.outOf} · {grade.badge}
                  </span>
                  <span className="font-mono text-[11px]">
                    {grade.errorPct.toFixed(1)}% err
                  </span>
                </div>
                <p className="mt-1 font-sans">{grade.message}</p>
              </div>
            )}
          </form>
        </section>
      </div>

      {/* ── Quick Experiment-Specific Viva Questions ── */}
      <section className="no-print rounded-2xl border border-border-soft bg-white p-4 sm:p-5 shadow-sm">
        <div className="mb-3 flex items-center gap-2">
          <HelpCircle className="h-4 w-4 text-secondary" aria-hidden />
          <h2 className="font-display text-[16px] font-black text-primary">
            Practical Viva Quick Prep — {exp.shortTitle}
          </h2>
        </div>
        <div className="space-y-2">
          {exp.viva.map((v, idx) => {
            const isOpen = openViva === idx;
            return (
              <div
                key={v.q}
                className="overflow-hidden rounded-xl border border-border-soft bg-surface/40"
              >
                <button
                  type="button"
                  onClick={() => setOpenViva(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex min-h-[46px] w-full items-center justify-between gap-3 px-3.5 py-2.5 text-left text-[13.5px] font-bold text-primary"
                >
                  <span>{v.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-secondary transition ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden
                  />
                </button>
                {isOpen && (
                  <p className="border-t border-border-soft/70 bg-white px-3.5 py-3 text-[13px] leading-relaxed text-[#475569]">
                    {v.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <style jsx global>{`
        @media print {
          header,
          footer,
          nav,
          .no-print {
            display: none !important;
          }
          body {
            background: #ffffff !important;
          }
        }
      `}</style>
    </div>
  );
}
