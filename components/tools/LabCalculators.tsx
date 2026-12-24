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

                {/* Clean, borderless full-width Dilution Visual with live micro-details */}
                <div className="pt-4 border-t border-border-soft">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-secondary">
                      Live Dilution Preview
                    </div>
                    {isValidDilution && v1 > 0 && (
                      <span className="rounded-full bg-surface px-2.5 py-0.5 font-mono text-[11px] font-bold text-primary">
                        DF = {fmt(v2 / v1)}×
                      </span>
                    )}
                  </div>
                  <svg
                    viewBox="0 0 380 166"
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

                    {(() => {
                      const maxV = Math.max(v1, v2, 1);
                      const stockH = Math.round(Math.max(20, Math.min(82, (v1 / maxV) * 82)));
                      const finalH = Math.round(Math.max(24, Math.min(88, (v2 / maxV) * 88)));
                      const stockY = 102 - stockH;
                      const finalY = 106 - finalH;
                      const stockDots = [
                        [22, 18], [46, 12], [68, 22], [30, 38], [58, 44], [20, 62],
                        [44, 68], [66, 60], [34, 82], [58, 84], [48, 28], [26, 48],
                      ];
                      const finalCount = Math.max(
                        3,
                        Math.min(stockDots.length, Math.round((c2 / Math.max(c1, c2, 0.0001)) * stockDots.length)),
                      );
                      return (
                        <>
                          {/* Stock Beaker */}
                          <g transform="translate(16, 14)">
                            <rect x="4" y={stockY} width="84" height={stockH} rx="4" fill="url(#dilStock)" style={{ transition: "all 260ms ease-out" }} />
                            <ellipse cx="46" cy={stockY} rx="40" ry="4" fill="#93C5FD" opacity="0.65" style={{ transition: "all 260ms ease-out" }} />
                            {/* Dense solute particles in stock */}
                            {stockDots.map(([dx, dy], idx) => {
                              const py = stockY + 6 + ((stockH - 12) * dy) / 100;
                              return (
                                <circle
                                  key={idx}
                                  cx={dx + 4}
                                  cy={py}
                                  r={idx % 3 === 0 ? 2.2 : 1.5}
                                  fill="#E0F2FE"
                                  opacity="0.85"
                                />
                              );
                            })}
                            {/* Glass reflection stripe */}
                            <rect x="10" y="10" width="5" height="84" rx="2" fill="#FFFFFF" opacity="0.32" />
                            <path d="M2 4 L2 96 Q2 104 10 104 L82 104 Q90 104 90 96 L90 4" fill="none" stroke="#334155" strokeWidth="2.4" strokeLinecap="round" />
                            <line x1="-3" y1="4" x2="95" y2="4" stroke="#334155" strokeWidth="2.4" strokeLinecap="round" />
                            {/* Graduation marks */}
                            {[24, 44, 64, 84].map((gy) => (
                              <line key={gy} x1="12" y1={gy} x2={gy % 40 === 4 ? 25 : 20} y2={gy} stroke="#94A3B8" strokeWidth="1.4" opacity="0.85" />
                            ))}
                            <text x="46" y="124" textAnchor="middle" fill="#1A2B6B" fontSize="13.5" fontWeight="800">
                              Stock: {fmt(c1)}
                            </text>
                            <text x="46" y="140" textAnchor="middle" fill="#64748B" fontSize="12" fontWeight="700">
                              V₁ = {fmt(v1)}
                            </text>
                          </g>

                          {/* Arrow + animated solvent droplets */}
                          <g transform="translate(122, 54)">
                            <text x="64" y="-6" textAnchor="middle" fill="#4C6EF5" fontSize="13" fontWeight="800">
                              {isValidDilution ? `+ ${fmt(solvent)}` : "C₂ > C₁"}
                            </text>
                            <line x1="8" y1="10" x2="108" y2="10" stroke="#4C6EF5" strokeWidth="3" strokeLinecap="round" />
                            <polygon points="106,3 122,10 106,17" fill="#4C6EF5" />
                            <text x="64" y="29" textAnchor="middle" fill="#64748B" fontSize="11.5" fontWeight="700">
                              {isValidDilution ? "top up solvent" : "check values"}
                            </text>
                            {isValidDilution && solvent > 0 && (
                              <circle cx="64" cy="-22" r="3" fill="#38BDF8">
                                <animate attributeName="cy" values="-28;-12" dur="1.4s" repeatCount="indefinite" />
                                <animate attributeName="opacity" values="0.9;0.1" dur="1.4s" repeatCount="indefinite" />
                              </circle>
                            )}
                          </g>

                          {/* Final Beaker */}
                          <g transform="translate(260, 10)">
                            <rect x="4" y={finalY} width="96" height={finalH} rx="4" fill="url(#dilFinal)" style={{ transition: "all 260ms ease-out" }} />
                            <ellipse cx="52" cy={finalY} rx="46" ry="4.5" fill="#BAE6FD" opacity="0.7" style={{ transition: "all 260ms ease-out" }} />
                            {/* Diluted solute particles (fewer dots) */}
                            {stockDots.slice(0, finalCount).map(([dx, dy], idx) => {
                              const py = finalY + 8 + ((finalH - 16) * dy) / 100;
                              return (
                                <circle
                                  key={idx}
                                  cx={dx + 12}
                                  cy={py}
                                  r={idx % 3 === 0 ? 2.1 : 1.4}
                                  fill="#FFFFFF"
                                  opacity="0.82"
                                />
                              );
                            })}
                            {/* Glass reflection stripe */}
                            <rect x="11" y="10" width="5.5" height="88" rx="2" fill="#FFFFFF" opacity="0.38" />
                            {/* Calibration mark */}
                            <line x1="68" y1={finalY} x2="96" y2={finalY} stroke="#1A2B6B" strokeWidth="1.4" strokeDasharray="3 2" opacity="0.65" />
                            <path d="M2 4 L2 100 Q2 108 10 108 L94 108 Q102 108 102 100 L102 4" fill="none" stroke="#334155" strokeWidth="2.4" strokeLinecap="round" />
                            <line x1="-3" y1="4" x2="107" y2="4" stroke="#334155" strokeWidth="2.4" strokeLinecap="round" />
                            {[24, 44, 64, 84].map((gy) => (
                              <line key={gy} x1="12" y1={gy} x2={gy % 40 === 4 ? 25 : 20} y2={gy} stroke="#94A3B8" strokeWidth="1.4" opacity="0.85" />
                            ))}
                            <text x="52" y="128" textAnchor="middle" fill="#1A2B6B" fontSize="13.5" fontWeight="800">
                              Final: {fmt(c2)}
                            </text>
                            <text x="52" y="144" textAnchor="middle" fill="#64748B" fontSize="12" fontWeight="700">
                              V₂ = {fmt(v2)}
                            </text>
                          </g>
                        </>
                      );
                    })()}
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
