"use client";
import { useState } from "react";
import { number, solveDilution, solveMolarity } from "@/lib/tools/math";
import { Field, ModeTabs, Output, Report, fmt } from "./Controls";

const dilTargets = ["Stock volume (V₁)", "Final volume (V₂)", "Stock conc. (C₁)", "Final conc. (C₂)"];
const dilMap = [1, 3, 0, 2]; // maps tab index to solveDilution target

export function DilutionCalculator() {
  const [tab, setTab] = useState(dilTargets[0]);
  const [values, setValues] = useState(["10", "20", "2", "100"]);
  const target = dilMap[dilTargets.indexOf(tab)];
  const labels = ["Stock conc. (C₁)", "Stock volume (V₁)", "Final conc. (C₂)", "Final volume (V₂)"];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-6 space-y-4">
        <ModeTabs label="Solve for" options={dilTargets} value={tab} set={setTab} />
        <div className="rounded-2xl border border-border-soft bg-surface/50 p-4 sm:p-5 space-y-3.5">
          <p className="text-left text-[12px] text-text-muted">
            Keep both concentrations in the same unit (%, M, mg/mL, µg/mL) and both volumes in the same unit (mL or L).
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {labels.map(
              (lbl, idx) =>
                idx !== target && (
                  <Field
                    key={lbl}
                    label={lbl}
                    value={values[idx]}
                    set={(s) => setValues(values.map((v, k) => (k === idx ? s : v)))}
                  />
                ),
            )}
          </div>
        </div>
      </div>

      <div className="lg:col-span-6 lg:sticky lg:top-20">
        <Output
          calculate={() => {
            const v = values.map((s, k) => (k === target ? 0 : number(s)));
            v[target] = solveDilution(target, v);
            const [c1, v1, c2, v2] = v;
            const solvent = v2 - v1;
            const isValidDilution = c2 <= c1 && v2 >= v1;
            const alpha1 = 0.85;
            const alpha2 = c1 > 0 ? Math.max(0.14, Math.min(0.85, (c2 / c1) * 0.85)) : 0.2;

            return (
              <div className="space-y-4">
                <Report
                  label={`Solved ${labels[target]}`}
                  headline={fmt(v[target])}
                  value={`C₁V₁ = C₂V₂\nC₁ = ${fmt(c1)}, V₁ = ${fmt(v1)}\nC₂ = ${fmt(c2)}, V₂ = ${fmt(v2)}${
                    isValidDilution
                      ? `\nSolvent to add (top up to mark) ≈ ${fmt(solvent)}`
                      : ""
                  }`}
                />

                {/* Interactive Dilution Beaker Visual (light theme) */}
                <div className="rounded-2xl border border-border-soft bg-white p-4">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-secondary mb-2">
                    Visual Dilution Preview
                  </div>
                  <svg
                    viewBox="0 0 420 120"
                    role="img"
                    aria-label={`Stock concentration ${fmt(c1)} diluted to ${fmt(c2)}`}
                    className="w-full h-auto rounded-xl bg-surface/60 border border-border-soft"
                  >
                    {/* Stock Beaker */}
                    <g transform="translate(55, 18)">
                      <rect x="0" y="34" width="66" height="48" rx="3" fill="#2563EB" opacity={alpha1} />
                      <path d="M0 0 L0 78 Q0 84 6 84 L60 84 Q66 84 66 78 L66 0" fill="none" stroke="#475569" strokeWidth="2" />
                      <line x1="-4" y1="0" x2="70" y2="0" stroke="#475569" strokeWidth="2" />
                      <text x="33" y="98" textAnchor="middle" fill="#1A2B6B" fontSize="10.5" fontWeight="800">
                        Stock: {fmt(c1)}
                      </text>
                    </g>

                    {/* Arrow + solvent */}
                    <g transform="translate(152, 46)">
                      <line x1="0" y1="12" x2="88" y2="12" stroke="#4C6EF5" strokeWidth="2.5" strokeLinecap="round" />
                      <polygon points="88,6 100,12 88,18" fill="#4C6EF5" />
                      <text x="50" y="2" textAnchor="middle" fill="#4C6EF5" fontSize="10" fontWeight="800">
                        {isValidDilution ? `+ ${fmt(solvent)} solvent` : "Check C₂ ≤ C₁"}
                      </text>
                    </g>

                    {/* Diluted Flask */}
                    <g transform="translate(278, 14)">
                      <rect x="0" y="22" width="76" height="64" rx="4" fill="#38BDF8" opacity={alpha2} />
                      <path d="M0 0 L0 82 Q0 88 6 88 L70 88 Q76 88 76 82 L76 0" fill="none" stroke="#475569" strokeWidth="2" />
                      <line x1="-4" y1="0" x2="80" y2="0" stroke="#475569" strokeWidth="2" />
                      <text x="38" y="102" textAnchor="middle" fill="#1A2B6B" fontSize="10.5" fontWeight="800">
                        Final: {fmt(c2)} ({fmt(v2)})
                      </text>
                    </g>
                  </svg>
                </div>

                {!isValidDilution && (
                  <p className="rounded-xl border border-[#FDE68A] bg-[#FFFBEB] px-3.5 py-2.5 text-left text-[12px] font-semibold text-[#92400E]">
                    Note: Target concentration (C₂) is higher than stock (C₁), so this is a concentration rather than a dilution.
                  </p>
                )}
              </div>
            );
          }}
        />
      </div>
    </div>
  );
}

const molTargets = ["Mass (g)", "Molarity (M)", "Volume (L)", "Molar mass (g/mol)"];
const REAGENTS = [
  ["NaCl", "58.44"],
  ["NaOH", "40.00"],
  ["KMnO₄", "158.03"],
  ["Glucose", "180.16"],
  ["Oxalic acid", "126.07"],
];

export function MolarityCalculator() {
  const [tab, setTab] = useState(molTargets[0]);
  const [values, setValues] = useState(["58.44", "0.1", "0.5", "58.44"]);
  const target = molTargets.indexOf(tab);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-6 space-y-4">
        <ModeTabs label="Solve for" options={molTargets} value={tab} set={setTab} />
        <div className="rounded-2xl border border-border-soft bg-surface/50 p-4 sm:p-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {molTargets.map(
              (lbl, idx) =>
                idx !== target && (
                  <Field
                    key={lbl}
                    label={lbl}
                    value={values[idx]}
                    set={(s) => setValues(values.map((v, k) => (k === idx ? s : v)))}
                  />
                ),
            )}
          </div>
          {target !== 3 && (
            <div>
              <span className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-text-muted">
                Quick reagent molar mass
              </span>
              <div className="flex flex-wrap gap-1.5">
                {REAGENTS.map(([name, mm]) => (
                  <button
                    key={name}
                    type="button"
                    onClick={() =>
                      setValues(values.map((v, k) => (k === 3 ? mm : v)))
                    }
                    className="min-h-[38px] rounded-lg border border-border-soft bg-white px-3 py-1 text-[12px] font-bold text-primary transition hover:border-secondary hover:bg-surface"
                  >
                    {name} <span className="font-mono text-text-muted">({mm})</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="lg:col-span-6 lg:sticky lg:top-20">
        <Output
          calculate={() => {
            const v = values.map((s, k) => (k === target ? 0 : number(s)));
            v[target] = solveMolarity(target, v);
            const [mass, molarity, volume, molarMass] = v;
            const ml = volume * 1000;
            const unit = ["g", "mol/L (M)", "L", "g/mol"][target];
            return (
              <div className="space-y-4">
                <Report
                  label={`Solved ${tab}`}
                  headline={`${fmt(v[target])} ${unit}`}
                  value={`M = mass / (molar mass × volume)\nMass = ${fmt(mass)} g\nMolarity = ${fmt(molarity)} mol/L\nVolume = ${fmt(volume)} L (${fmt(ml)} mL)\nMolar mass = ${fmt(molarMass)} g/mol`}
                />
                <div className="rounded-xl border border-border-soft bg-white p-4 text-left space-y-1.5">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-secondary">
                    Lab Preparation Recipe
                  </div>
                  <p className="text-[13px] leading-relaxed text-[#334155]">
                    1. Weigh <strong className="text-primary">{fmt(mass)} g</strong> of solute (MM {fmt(molarMass)} g/mol).
                  </p>
                  <p className="text-[13px] leading-relaxed text-[#334155]">
                    2. Dissolve completely in a small volume of distilled water/solvent.
                  </p>
                  <p className="text-[13px] leading-relaxed text-[#334155]">
                    3. Transfer to a <strong className="text-primary">{fmt(ml)} mL</strong> volumetric flask and make up to the mark for <strong className="text-primary">{fmt(molarity)} M</strong>.
                  </p>
                </div>
              </div>
            );
          }}
        />
      </div>
    </div>
  );
}
