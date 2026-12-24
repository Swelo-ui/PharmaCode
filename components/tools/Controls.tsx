"use client";
import { useState, type ReactNode } from "react";
import { Check, ChevronDown, Copy as CopyIcon, Share2 } from "lucide-react";

export function Field({
  label,
  value,
  set,
  text = false,
  placeholder,
}: {
  label: string;
  value: string;
  set: (v: string) => void;
  text?: boolean;
  placeholder?: string;
}) {
  return (
    <label className="block min-w-0">
      <span className="mb-1.5 block text-[13px] font-bold text-primary">
        {label}
      </span>
      <input
        type={text ? "text" : "number"}
        min={text ? undefined : 0}
        step="any"
        inputMode={text ? "text" : "decimal"}
        placeholder={placeholder}
        value={value}
        onChange={(e) => set(e.target.value)}
        className="block w-full min-h-[48px] rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-[16px] font-medium text-primary placeholder:text-[#94A3B8] transition focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
      />
    </label>
  );
}

export function Select({
  label,
  value,
  options,
  set,
}: {
  label: string;
  value: string;
  options: string[];
  set: (v: string) => void;
}) {
  return (
    <label className="block min-w-0">
      <span className="mb-1.5 block text-[13px] font-bold text-primary">
        {label}
      </span>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => set(e.target.value)}
          className="pc-select block w-full min-h-[48px] appearance-none rounded-xl border border-[#CBD5E1] bg-white pl-3.5 pr-10 py-2.5 text-[15px] font-semibold text-primary leading-normal transition focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
        >
          {options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
        <ChevronDown
          aria-hidden
          className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted"
        />
      </div>
    </label>
  );
}

export function ModeTabs({
  label,
  options,
  value,
  set,
}: {
  label: string;
  options: string[];
  value: string;
  set: (v: string) => void;
}) {
  return (
    <div className="mb-5">
      <span className="mb-2 block text-[12px] font-bold uppercase tracking-wider text-text-muted">
        {label}
      </span>
      <div
        role="tablist"
        aria-label={label}
        className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap"
      >
        {options.map((opt, idx) => {
          const active = opt === value;
          const isOrphanLast =
            options.length % 2 === 1 && idx === options.length - 1;
          return (
            <button
              key={opt}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => set(opt)}
              className={`min-h-[46px] flex items-center justify-center text-center rounded-xl px-3 py-2 text-[13px] font-bold leading-snug transition sm:shrink-0 sm:whitespace-nowrap sm:px-4 ${
                isOrphanLast ? "col-span-2 sm:col-span-1" : ""
              } ${
                active
                  ? "bg-primary text-white shadow-sm"
                  : "border border-border-soft bg-surface/70 text-primary hover:border-secondary hover:bg-surface"
              }`}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function Copy({
  value,
  share = false,
  variant = "soft",
}: {
  value: string;
  share?: boolean;
  variant?: "soft" | "primary";
}) {
  const [message, set] = useState("");
  const isCopied = message.startsWith("Copied");
  return (
    <span className="inline-flex items-center gap-2">
      <button
        type="button"
        onClick={async () => {
          try {
            if (share && navigator.share) {
              await navigator.share({ text: value, url: location.href });
            } else {
              await navigator.clipboard.writeText(value);
              set(share ? "Copied for sharing" : "Copied");
            }
          } catch {
            set("Select text manually");
          }
          setTimeout(() => set(""), 2500);
        }}
        className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-4 py-2 text-[13px] font-bold transition ${
          variant === "primary"
            ? "bg-primary text-white hover:bg-secondary"
            : "border border-border-soft bg-surface text-primary hover:border-secondary hover:bg-[#E0E8FF]"
        }`}
      >
        {isCopied ? (
          <Check className="h-4 w-4 text-[#16A34A]" aria-hidden />
        ) : share ? (
          <Share2 className="h-4 w-4" aria-hidden />
        ) : (
          <CopyIcon className="h-4 w-4" aria-hidden />
        )}
        {isCopied ? "Copied" : share ? "Share" : "Copy"}
      </button>
      {message && (
        <span role="status" className="text-[12px] font-semibold text-secondary">
          {message}
        </span>
      )}
    </span>
  );
}

export function download(name: string, content: string, type = "text/plain") {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([content], { type }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

export function Output({ calculate }: { calculate: () => ReactNode }) {
  try {
    return (
      <div className="space-y-4 pt-4 border-t border-border-soft lg:border-t-0 lg:border-l lg:pl-6 lg:pt-0">
        {calculate()}
      </div>
    );
  } catch (error) {
    return (
      <div
        role="status"
        className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] p-3.5 text-[14px] font-semibold text-[#991B1B]"
      >
        {error instanceof Error ? error.message : "Check inputs."}
      </div>
    );
  }
}

export function Report({
  headline,
  label,
  value,
}: {
  headline?: string;
  label?: string;
  value: string;
}) {
  return (
    <div>
      {label && (
        <div className="text-[11px] font-bold uppercase tracking-wider text-text-muted">
          {label}
        </div>
      )}
      {headline && (
        <div className="mt-1 font-display text-[30px] sm:text-[36px] font-black leading-tight text-primary break-words">
          {headline}
        </div>
      )}
      <output className="mt-2 block whitespace-pre-line rounded-xl bg-surface/70 px-3.5 py-3 font-mono text-[13px] leading-relaxed text-[#334155]">
        {value}
      </output>
      <div className="mt-3 flex flex-wrap gap-2">
        <Copy value={value} variant="primary" />
      </div>
    </div>
  );
}

export const fmt = (n: number) =>
  String(Number((Math.abs(n) < 1e-12 ? 0 : n).toPrecision(7)));
