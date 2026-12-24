"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { number, score, check } from "@/lib/tools/math";
import { Field, ModeTabs, Select, Report, Output, download } from "./Controls";
import { GpatBreakdownBar } from "./Visuals";

const modes = ["Totals", "Answer key", "Subject totals"];

export function Exam() {
  const [year, set] = useState("2026"),
    [mode, switchMode] = useState(modes[0]);
  const [counts, update] = useState(["79", "25", "21"]),
    [key, setKey] = useState(""),
    [answers, respond] = useState(""),
    [parts, edit] = useState("");

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
      <div className="lg:col-span-6 space-y-4">
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 items-end">
            <Select
              label="Exam year"
              options={["2026", "2025", "2024"]}
              value={year}
              set={set}
            />
            <div className="rounded-xl border border-border-soft bg-white px-3.5 py-2.5 text-[12px] font-semibold text-text-muted">
              125 MCQs · +4 correct · −1 wrong · 0 blank
            </div>
          </div>

          <ModeTabs
            label="Entry mode"
            options={modes}
            value={mode}
            set={switchMode}
          />

          {mode === modes[0] ? (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {["Correct (+4)", "Incorrect (−1)", "Unattempted (0)"].map(
                (label, i) => (
                  <Field
                    key={label}
                    label={label}
                    value={counts[i]}
                    set={(s) => update(counts.map((v, k) => (k === i ? s : v)))}
                  />
                ),
              )}
            </div>
          ) : mode === modes[1] ? (
            <div className="space-y-3">
              <label className="block">
                <span className="mb-1.5 block text-[13px] font-bold text-primary">
                  Answer key · 125 letters (A–D) in order
                </span>
                <textarea
                  rows={3}
                  placeholder="ABCDABCD..."
                  value={key}
                  onChange={(e) => setKey(e.target.value)}
                  className="block w-full rounded-xl border border-[#CBD5E1] bg-white p-3 font-mono text-[14px] text-primary focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
                />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-[13px] font-bold text-primary">
                  Your responses · use hyphen (-) for skipped
                </span>
                <textarea
                  rows={3}
                  placeholder="ABCD-BCD..."
                  value={answers}
                  onChange={(e) => respond(e.target.value)}
                  className="block w-full rounded-xl border border-[#CBD5E1] bg-white p-3 font-mono text-[14px] text-primary focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
                />
              </label>
            </div>
          ) : (
            <label className="block">
              <span className="mb-1.5 block text-[13px] font-bold text-primary">
                One line per subject: name, correct, incorrect, blank
              </span>
              <textarea
                rows={5}
                placeholder={"Pharmacology, 20, 5, 3\nPharmaceutics, 22, 6, 4\nChemistry, 25, 8, 5"}
                value={parts}
                onChange={(e) => edit(e.target.value)}
                className="block w-full rounded-xl border border-[#CBD5E1] bg-white p-3 font-mono text-[14px] text-primary focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
              />
            </label>
          )}
        </div>
      </div>

      <div className="lg:col-span-6 lg:sticky lg:top-20">
        <Output
          calculate={() => {
            let totals = counts,
              detail = "",
              singleSubjectWarn = false;
            if (mode === modes[1]) {
              const k = key.toUpperCase().replace(/\s/g, ""),
                a = answers.toUpperCase().replace(/\s/g, "");
              check(
                /^[ABCD]{125}$/.test(k) && /^[ABCD-]{125}$/.test(a),
                "Provide 125 key and response positions.",
              );
              const r = [...a].filter((v, i) => k[i] === v).length,
                b = a.split("-").length - 1;
              totals = [r, 125 - r - b, b].map(String);
            }
            if (mode === modes[2]) {
              const sum = [0, 0, 0];
              const lines = parts
                .trim()
                .split(/\r?\n/)
                .map((l) => l.trim())
                .filter(Boolean);
              check(
                lines.length > 0,
                "Each row needs a subject and three whole counts.",
              );
              for (const line of lines) {
                const [name, ...values] = line.split(","),
                  nums = values.map(number);
                check(
                  !!name.trim() &&
                    nums.length === 3 &&
                    nums.every(Number.isInteger),
                  "Each row needs a subject and three whole counts.",
                );
                nums.forEach((n, i) => (sum[i] += n));
                if (nums[0] + nums[1] + nums[2] > 60) singleSubjectWarn = true;
                detail +=
                  "\n" + name.trim() + " · " + (4 * nums[0] - nums[1]) + " marks";
              }
              totals = sum.map(String);
            }
            const [r, w, b] = totals.map(number),
              s = score(r, w, b);
            const barWidth = Math.max(0, Math.min(100, s.percent));
            const report = `GPAT ${year} estimate · ${s.marks} / 500\n${r} correct × 4 − ${w} incorrect · ${b} blank\nAttempted ${s.attempted} · Accuracy ${
              s.accuracy === null ? "—" : s.accuracy.toFixed(1) + "%"
            } · Score ${s.percent.toFixed(1)}%${detail}`;

            return (
              <div className="space-y-4">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-text-muted">
                    Estimated GPAT {year} Score
                  </div>
                  <div className="mt-1 font-display text-[36px] sm:text-[42px] font-black leading-none text-primary">
                    {s.marks}{" "}
                    <span className="text-[20px] font-bold text-text-muted">
                      / 500
                    </span>
                  </div>
                  <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-white border border-border-soft">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#4C6EF5] to-[#1A2B6B] transition-all duration-300"
                      style={{ width: `${barWidth}%` }}
                    />
                  </div>
                </div>

                <GpatBreakdownBar correct={r} incorrect={w} blank={b} />

                {singleSubjectWarn && (
                  <p
                    role="status"
                    className="rounded-xl bg-[#FFFBEB] px-3.5 py-2.5 text-left text-[12px] font-semibold text-[#92400E]"
                  >
                    Note: One subject exceeds 60 questions. That is fine for a custom mock, though the official GPAT paper spreads 125 MCQs across multiple subjects.
                  </p>
                )}

                <div className="grid grid-cols-3 gap-2.5">
                  {[
                    ["Attempted", String(s.attempted)],
                    [
                      "Accuracy",
                      s.accuracy === null ? "—" : `${s.accuracy.toFixed(1)}%`,
                    ],
                    ["Score %", `${s.percent.toFixed(1)}%`],
                  ].map(([k, val]) => (
                    <div
                      key={k}
                      className="rounded-xl border border-border-soft bg-white p-3 text-center"
                    >
                      <div className="text-[11px] font-bold uppercase tracking-wider text-text-muted">
                        {k}
                      </div>
                      <div className="mt-0.5 font-display text-[18px] sm:text-[20px] font-black text-primary">
                        {val}
                      </div>
                    </div>
                  ))}
                </div>

                <Report value={report} />

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => download(`gpat-${year}-scorecard.txt`, report)}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-border-soft bg-white px-4 py-2 text-[13px] font-bold text-primary transition hover:border-secondary hover:bg-surface"
                  >
                    <Download className="h-4 w-4 text-secondary" aria-hidden />
                    Download Scorecard
                  </button>
                  <Link
                    href="/gpat-mock/"
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-secondary px-4 py-2 text-[13px] font-bold text-white transition hover:bg-primary"
                  >
                    Practise GPAT Mock
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                </div>
              </div>
            );
          }}
        />
      </div>
    </div>
  );
}
