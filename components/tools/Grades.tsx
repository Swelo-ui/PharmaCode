"use client";
import { useState } from "react";
import Link from "next/link";
import { Plus, Trash2 } from "lucide-react";
import { average, number, type Pair } from "@/lib/tools/math";
import { Field, ModeTabs, Select, Report, Output } from "./Controls";
import { GpaGauge } from "./Visuals";

const modes = ["Custom · 10-point", "RGPV B.Pharm · §6.6", "AKTU B.Pharm · CBCS"];
const rgpvLetters = [
  "O · 10",
  "A · 9",
  "B · 8",
  "C · 7",
  "D · 6",
  "F · 0",
  "AB · 0",
];
const aktuLetters = [
  "O · 10",
  "A · 9",
  "B · 8",
  "C · 7",
  "D · 6",
  "E/P · 5",
  "F · 0",
  "AB · 0",
];
type Template = { name: string; subjects: [string, string][] };

export function Grades({
  templates,
  cumulative,
  defaultPreset = "custom",
}: {
  templates: Template[];
  cumulative: boolean;
  defaultPreset?: "custom" | "rgpv" | "aktu";
}) {
  const initialMode =
    defaultPreset === "rgpv"
      ? modes[1]
      : defaultPreset === "aktu"
        ? modes[2]
        : modes[0];
  const [mode, set] = useState(initialMode);
  const preset =
    mode === modes[1] ? "rgpv" : mode === modes[2] ? "aktu" : "custom";
  return (
    <>
      <ModeTabs
        label="Grading rules"
        options={modes}
        value={mode}
        set={set}
      />
      <Sheet
        key={mode}
        preset={preset}
        templates={templates}
        cumulative={cumulative}
      />
      {!cumulative && (
        <div className="mt-5 pt-4 border-t border-border-soft flex flex-wrap items-center gap-2 text-[12px] font-bold text-text-muted">
          <span>Dedicated university pages:</span>
          <Link
            href="/tools/sgpa-calculator/rgpv/"
            className="rounded-lg bg-surface px-3 py-1.5 text-primary hover:bg-[#E0E8FF] transition"
          >
            RGPV SGPA →
          </Link>
          <Link
            href="/tools/sgpa-calculator/aktu/"
            className="rounded-lg bg-surface px-3 py-1.5 text-primary hover:bg-[#E0E8FF] transition"
          >
            AKTU SGPA →
          </Link>
        </div>
      )}
    </>
  );
}

function Sheet({
  preset,
  templates,
  cumulative,
}: {
  preset: "custom" | "rgpv" | "aktu";
  templates: Template[];
  cumulative: boolean;
}) {
  const noun = cumulative ? "Semester" : "Subject";
  const letters = preset === "aktu" ? aktuLetters : rgpvLetters;
  const lettersOnly = preset !== "custom" && !cumulative;
  const [rows, set] = useState([
    [noun + " 1", "3", lettersOnly ? letters[1] : "9"],
    [noun + " 2", "2", lettersOnly ? letters[2] : "8"],
  ]);
  const [template, select] = useState("Custom / earlier curriculum");

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
      <div className="lg:col-span-7 space-y-4">
        <div className="space-y-3">
          {preset === "rgpv" ? (
            <p className="text-left text-[13px] text-[#334155]">
              Use offered credits from your RGPV marksheet. Keep failed (F) and
              absent (AB) subjects with zero points. Confirm your batch follows
              ordinance sections 6.5–6.6.
            </p>
          ) : preset === "aktu" ? (
            <p className="text-left text-[13px] text-[#334155]">
              AKTU B.Pharm uses the PCI 10-point CBCS scale (O=10, A=9, B=8,
              C=7, D=6, F/AB=0). E/P is included for older schemes that list a
              5-point pass grade; double-check your own marksheet before locking
              in totals.
            </p>
          ) : (
            <Select
              label="Load curriculum template (replaces current rows)"
              value={template}
              options={[
                "Custom / earlier curriculum",
                ...templates.map((t) => t.name),
              ]}
              set={(v) => {
                select(v);
                set(
                  templates
                    .find((t) => t.name === v)
                    ?.subjects.map(([n, c]) => [n, c, ""]) ?? [
                    [noun + " 1", "", ""],
                  ],
                );
              }}
            />
          )}

          <div className="space-y-2.5">
            {rows.map((r, i) => (
              <div
                key={i}
                className="rounded-xl border border-border-soft bg-white p-3"
              >
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end">
                  <div className="sm:col-span-5">
                    <Field
                      label={`${noun} ${i + 1}`}
                      value={r[0]}
                      text
                      set={(s) =>
                        set(
                          rows.map((row, k) =>
                            i === k
                              ? row.map((a, b) => (b === 0 ? s : a))
                              : row,
                          ),
                        )
                      }
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <Field
                      label="Credits"
                      value={r[1]}
                      set={(s) =>
                        set(
                          rows.map((row, k) =>
                            i === k
                              ? row.map((a, b) => (b === 1 ? s : a))
                              : row,
                          ),
                        )
                      }
                    />
                  </div>
                  <div className="sm:col-span-3">
                    {lettersOnly ? (
                      <Select
                        label="Grade"
                        value={r[2]}
                        options={letters}
                        set={(s) =>
                          set(
                            rows.map((row, k) =>
                              i === k
                                ? row.map((a, b) => (b === 2 ? s : a))
                                : row,
                            ),
                          )
                        }
                      />
                    ) : (
                      <Field
                        label={cumulative ? "SGPA" : "Grade point"}
                        value={r[2]}
                        set={(s) =>
                          set(
                            rows.map((row, k) =>
                              i === k
                                ? row.map((a, b) => (b === 2 ? s : a))
                                : row,
                            ),
                          )
                        }
                      />
                    )}
                  </div>
                  <div className="sm:col-span-1 flex justify-end">
                    <button
                      type="button"
                      disabled={rows.length === 1}
                      aria-label={`Remove ${noun} ${i + 1}`}
                      onClick={() => set(rows.filter((_, k) => k !== i))}
                      className="inline-flex h-[48px] w-[44px] items-center justify-center rounded-xl border border-border-soft bg-surface/60 text-[#64748B] transition hover:border-[#FCA5A5] hover:bg-[#FEF2F2] hover:text-[#DC2626] disabled:opacity-40"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() =>
              set([...rows, ["", "", lettersOnly ? letters[0] : ""]])
            }
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-secondary/60 bg-white px-4 py-2 text-[13px] font-bold text-secondary transition hover:bg-surface"
          >
            <Plus className="h-4 w-4" aria-hidden />
            Add {noun.toLowerCase()}
          </button>
        </div>
      </div>

      <div className="lg:col-span-5 lg:sticky lg:top-20">
        <Output
          calculate={() => {
            const pairs: Pair[] = rows.map(([, c, g]) => [
              number(c),
              number(lettersOnly ? g.split(" · ")[1] : g),
            ]);
            const total = pairs.reduce((sum, [c]) => sum + c, 0);
            const result = average(pairs);
            const pctBar = Math.max(0, Math.min(100, result * 10));
            return (
              <div className="space-y-4">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-text-muted">
                    Calculated {cumulative ? "CGPA" : "SGPA"}
                  </div>
                  <div className="mt-1 font-display text-[36px] sm:text-[42px] font-black leading-none text-primary">
                    {result.toFixed(2)}{" "}
                    <span className="text-[20px] font-bold text-text-muted">
                      / 10
                    </span>
                  </div>
                  <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-white border border-border-soft">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#4C6EF5] to-[#1A2B6B] transition-all duration-300"
                      style={{ width: `${pctBar}%` }}
                    />
                  </div>
                </div>
                <GpaGauge
                  value={result}
                  label={cumulative ? "CGPA" : "SGPA"}
                />
                <div className="rounded-xl border border-border-soft bg-white p-3.5 text-[13px] font-bold text-primary">
                  Total Credits Counted:{" "}
                  <span className="font-mono text-secondary">{total}</span>
                </div>
                <Report
                  value={`${cumulative ? "CGPA" : "SGPA"} = ${result.toFixed(2)} / 10 · ${total} credits`}
                />
              </div>
            );
          }}
        />
      </div>
    </div>
  );
}
