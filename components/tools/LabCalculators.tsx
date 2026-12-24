"use client";
import { useState } from "react";
import { number, solveDilution, solveMolarity } from "@/lib/tools/math";
import { Field, ModeTabs, Output, Report, fmt } from "./Controls";

const dilTargets = [
  "Stock volume (V₁)",
  "Final volume (V₂)",
  "Stock conc. (C₁)",
  "Final conc. (C₂)",
];
const dilMap = [1, 3, 0, 2]; // maps tab index to solveDilution target

export function DilutionCalculator() {
  const [tab, setTab] = useState(dilTargets[0]);
  const [values, setValues] = useState(["10", "20", "2", "100"]);
  const target = dilMap[dilTargets.indexOf(tab)];
  const labels = [
    "Stock conc. (C₁)",
    "Stock volume (V₁)",
    "Final conc. (C₂)",
    "Final volume (V₂)",
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
      <div className="lg:col-span-6 space-y-4">
        <ModeTabs label="Solve for" options={dilTargets} value={tab} set={setTab} />
        <p className="text-left text-[13px] leading-relaxed text-text-muted">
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

      <div className="lg:col-span-6 lg:sticky lg:top-20">
        <Output
          calculate={() => {
            const v = values.map((s, k) => (k === target ? 0 : number(s)));
            v[target] = solveDilution(target, v);
            const [c1, v1, c2, v2] = v;
            const solvent = v2 - v1;
            const isValidDilution = c2 <= c1 && v2 >= v1;
            const alpha1 = 0.88;
            const alpha2 =
              c1 > 0 ? Math.max(0.16, Math.min(0.85, (c2 / c1) * 0.88)) : 0.2;

            return (
              <div className="space-y-5">
                <Report
                  label={`Solved ${labels[target]}`}
                  headline={fmt(v[target])}
                  value={`C₁V₁ = C₂V₂\nC₁ = ${fmt(c1)}, V₁ = ${fmt(v1)}\nC₂ = ${fmt(c2)}, V₂ = ${fmt(v2)}${
                    isValidDilution
                      ? `\nSolvent to add (top up to mark) ≈ ${fmt(solvent)}`
                      : ""
                  }`}
                />

                {/* Clean, borderless full-width Dilution Visual */}
                <div className="pt-4 border-t border-border-soft">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-secondary mb-2">
                    Visual Dilution Preview
                  </div>
                  <svg
                    viewBox="0 0 380 156"
                    role="img"
                    aria-label={`Stock concentration ${fmt(c1)} diluted to ${fmt(c2)} with ${fmt(Math.max(0, solvent))} solvent`}
                    className="w-full h-auto"
                  >
                    <defs>
                      <linearGradient id="dilStock" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#3B82F6" stopOpacity={alpha1} />
                        <stop offset="100%" stopColor="#1D4ED8" stopOpacity={alpha1} />
                      </linearGradient>
                      <linearGradient id="dilFinal" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#38BDF8" stopOpacity={alpha2} />
                        <stop offset="100%" stopColor="#2563EB" stopOpacity={alpha2} />
                      </linearGradient>
                    </defs>

                    {/* Stock Beaker */}
                    <g transform="translate(18, 12)">
                      <rect x="4" y="42" width="84" height="60" rx="4" fill="url(#dilStock)" />
                      <line x1="12" y1="42" x2="80" y2="42" stroke="#93C5FD" strokeWidth="2" />
                      <path d="M2 4 L2 96 Q2 104 10 104 L82 104 Q90 104 90 96 L90 4" fill="none" stroke="#334155" strokeWidth="2.5" strokeLinecap="round" />
                      <line x1="-3" y1="4" x2="95" y2="4" stroke="#334155" strokeWidth="2.5" strokeLinecap="round" />
                      {/* Graduations */}
                      <line x1="12" y1="30" x2="24" y2="30" stroke="#94A3B8" strokeWidth="1.5" />
                      <line x1="12" y1="54" x2="22" y2="54" stroke="#E0F2FE" strokeWidth="1.5" opacity="0.8" />
                      <line x1="12" y1="78" x2="22" y2="78" stroke="#E0F2FE" strokeWidth="1.5" opacity="0.8" />
                      <text x="46" y="124" textAnchor="middle" fill="#1A2B6B" fontSize="14" fontWeight="800">
                        Stock: {fmt(c1)}
                      </text>
                      <text x="46" y="140" textAnchor="middle" fill="#64748B" fontSize="12" fontWeight="700">
                        V₁ = {fmt(v1)}
                      </text>
                    </g>

                    {/* Arrow + solvent label */}
                    <g transform="translate(122, 54)">
                      <text x="64" y="-4" textAnchor="middle" fill="#4C6EF5" fontSize="13.5" fontWeight="800">
                        {isValidDilution ? `+ ${fmt(solvent)}` : "C₂ > C₁"}
                      </text>
                      <line x1="8" y1="10" x2="108" y2="10" stroke="#4C6EF5" strokeWidth="3" strokeLinecap="round" />
                      <polygon points="106,3 122,10 106,17" fill="#4C6EF5" />
                      <text x="64" y="29" textAnchor="middle" fill="#64748B" fontSize="12" fontWeight="700">
                        {isValidDilution ? "solvent" : "check values"}
                      </text>
                    </g>

                    {/* Final Beaker */}
                    <g transform="translate(260, 8)">
                      <rect x="4" y="22" width="96" height="84" rx="4" fill="url(#dilFinal)" />
                      <line x1="12" y1="22" x2="92" y2="22" stroke="#BAE6FD" strokeWidth="2" />
                      <path d="M2 4 L2 100 Q2 108 10 108 L94 108 Q102 108 102 100 L102 4" fill="none" stroke="#334155" strokeWidth="2.5" strokeLinecap="round" />
                      <line x1="-3" y1="4" x2="107" y2="4" stroke="#334155" strokeWidth="2.5" strokeLinecap="round" />
                      {/* Graduations */}
                      <line x1="12" y1="36" x2="24" y2="36" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.7" />
                      <line x1="12" y1="60" x2="22" y2="60" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.7" />
                      <line x1="12" y1="84" x2="22" y2="84" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.7" />
                      <text x="52" y="128" textAnchor="middle" fill="#1A2B6B" fontSize="14" fontWeight="800">
                        Final: {fmt(c2)}
                      </text>
                      <text x="52" y="144" textAnchor="middle" fill="#64748B" fontSize="12" fontWeight="700">
                        V₂ = {fmt(v2)}
                      </text>
                    </g>
                  </svg>
                </div>

                {!isValidDilution && (
                  <p className="rounded-xl bg-[#FFFBEB] px-3.5 py-2.5 text-left text-[13px] font-semibold text-[#92400E]">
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
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
      <div className="lg:col-span-6 space-y-4">
        <ModeTabs label="Solve for" options={molTargets} value={tab} set={setTab} />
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
            <div className="flex flex-wrap gap-2">
              {REAGENTS.map(([name, mm]) => (
                <button
                  key={name}
                  type="button"
                  onClick={() =>
                    setValues(values.map((v, k) => (k === 3 ? mm : v)))
                  }
                  className="min-h-[40px] rounded-lg border border-border-soft bg-surface/60 px-3 py-1.5 text-[12px] font-bold text-primary transition hover:border-secondary hover:bg-surface"
                >
                  {name} <span className="font-mono text-text-muted">({mm})</span>
                </button>
              ))}
            </div>
          </div>
        )}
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
                <div className="pt-4 border-t border-border-soft text-left space-y-2">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-secondary">
                    Lab Preparation Recipe
                  </div>
                  <p className="text-[14px] leading-relaxed text-[#334155]">
                    1. Weigh <strong className="text-primary">{fmt(mass)} g</strong> of solute (MM {fmt(molarMass)} g/mol).
                  </p>
                  <p className="text-[14px] leading-relaxed text-[#334155]">
                    2. Dissolve completely in a small volume of distilled water or solvent.
                  </p>
                  <p className="text-[14px] leading-relaxed text-[#334155]">
                    3. Transfer to a <strong className="text-primary">{fmt(ml)} mL</strong> volumetric flask and top up to the mark for <strong className="text-primary">{fmt(molarity)} M</strong>.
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
