"use client";

/** Animated radial GPA gauge (0–10 scale), zero external libraries. */
export function GpaGauge({
  value,
  label,
}: {
  value: number;
  label: string;
}) {
  const safe = Math.max(0, Math.min(10, Number.isFinite(value) ? value : 0));
  const r = 46;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - safe / 10);
  const band =
    safe >= 9
      ? ["Outstanding", "bg-[#DCFCE7] text-[#15803D]"]
      : safe >= 8
        ? ["Distinction", "bg-[#EEF2FF] text-[#4C6EF5]"]
        : safe >= 7
          ? ["First Class", "bg-[#E0F2FE] text-[#0369A1]"]
          : safe >= 6
            ? ["Second Class", "bg-[#FEF3C7] text-[#B45309]"]
            : ["Needs Review", "bg-[#FEE2E2] text-[#B91C1C]"];

  return (
    <div className="flex flex-col sm:flex-row items-center gap-4 rounded-2xl border border-border-soft bg-white p-4">
      <div className="relative h-28 w-28 shrink-0">
        <svg viewBox="0 0 112 112" className="h-full w-full -rotate-90" role="img" aria-label={`${label} ${safe.toFixed(2)} out of 10`}>
          <circle cx="56" cy="56" r={r} fill="none" stroke="#E0E8FF" strokeWidth="10" />
          <circle
            cx="56"
            cy="56"
            r={r}
            fill="none"
            stroke="#4C6EF5"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={offset}
            style={{ transition: "stroke-dashoffset 450ms cubic-bezier(0.22, 1, 0.36, 1)" }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display text-[24px] font-black leading-none text-primary">
            {safe.toFixed(2)}
          </span>
          <span className="mt-0.5 text-[10px] font-bold text-text-muted">
            / 10
          </span>
        </div>
      </div>
      <div className="text-center sm:text-left min-w-0">
        <div className="text-[11px] font-bold uppercase tracking-wider text-text-muted">
          {label} Standing
        </div>
        <span className={`mt-1.5 inline-flex items-center rounded-full px-3 py-1 text-[12px] font-bold ${band[1]}`}>
          {band[0]}
        </span>
        <p className="mt-2 text-center sm:text-left text-[12px] leading-relaxed text-text-muted">
          Credit-weighted average on a 10-point scale. Check your university ordinance for official division rules.
        </p>
      </div>
    </div>
  );
}

/** Animated segmented GPAT question breakdown bar (Correct / Wrong / Blank). */
export function GpatBreakdownBar({
  correct,
  incorrect,
  blank,
}: {
  correct: number;
  incorrect: number;
  blank: number;
}) {
  const total = Math.max(1, correct + incorrect + blank);
  const cPct = (100 * correct) / total;
  const wPct = (100 * incorrect) / total;
  const bPct = (100 * blank) / total;

  return (
    <div className="rounded-xl border border-border-soft bg-white p-3.5 space-y-2.5">
      <div className="flex h-3 w-full overflow-hidden rounded-full bg-surface">
        <div
          className="h-full bg-[#10B981] transition-all duration-300"
          style={{ width: `${cPct}%` }}
          title={`Correct: ${correct}`}
        />
        <div
          className="h-full bg-[#FF6B6B] transition-all duration-300"
          style={{ width: `${wPct}%` }}
          title={`Incorrect: ${incorrect}`}
        />
        <div
          className="h-full bg-[#CBD5E1] transition-all duration-300"
          style={{ width: `${bPct}%` }}
          title={`Unattempted: ${blank}`}
        />
      </div>
      <div className="grid grid-cols-3 gap-2 text-[11px] font-bold">
        <div className="flex items-center gap-1.5 text-[#15803D]">
          <span className="h-2.5 w-2.5 rounded-full bg-[#10B981] shrink-0" />
          <span className="truncate">+{correct * 4} ({correct})</span>
        </div>
        <div className="flex items-center justify-center gap-1.5 text-[#DC2626]">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF6B6B] shrink-0" />
          <span className="truncate">−{incorrect} ({incorrect})</span>
        </div>
        <div className="flex items-center justify-end gap-1.5 text-[#64748B]">
          <span className="h-2.5 w-2.5 rounded-full bg-[#CBD5E1] shrink-0" />
          <span className="truncate">0 ({blank})</span>
        </div>
      </div>
    </div>
  );
}
