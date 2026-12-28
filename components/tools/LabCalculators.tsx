"use client";
import { useState } from "react";
import { Download } from "lucide-react";
import {
  calculateMakeSolutionMassG,
  calculateReverseDilution,
  calculateSerialDilution,
  check,
  convert,
  number,
  solveDilution,
  solveMolarity,
} from "@/lib/tools/math";
import {
  Copy,
  Field,
  ModeTabs,
  Output,
  Report,
  Select,
  download,
  fmt,
} from "./Controls";
import {
  MakeSolutionDiagram,
  ReverseDilutionDiagram,
  SerialDilutionDiagram,
  SimpleDilutionDiagram,
} from "./DilutionDiagrams";

export type DilutionMode =
  | "Simple (C₁V₁=C₂V₂)"
  | "Serial dilution"
  | "Reverse dilution"
  | "Make solution";

const DILUTION_MODES: DilutionMode[] = [
  "Simple (C₁V₁=C₂V₂)",
  "Serial dilution",
  "Reverse dilution",
  "Make solution",
];

const dilTargets = [
  "Stock volume (V₁)",
  "Final volume (V₂)",
  "Stock conc. (C₁)",
  "Final conc. (C₂)",
];
const dilMap = [1, 3, 0, 2]; // maps tab index to solveDilution target
const CONC_UNITS = ["%", "mol/L", "mmol/L", "µmol/L", "mg/mL", "µg/mL"];
const MAKE_CONC_UNITS = ["% w/v", "mg/mL", "µg/mL", "mol/L", "mmol/L", "µmol/L"];
const VOL_UNITS = ["mL", "L"];
const SERIAL_VOL_UNITS = ["µL", "mL", "L"];

const SIMPLE_PRESETS = [
  {
    name: "70% Ethanol (from 95%)",
    c1: "95",
    c1u: "%",
    c2: "70",
    c2u: "%",
    v2: "100",
    v2u: "mL",
  },
  {
    name: "Paracetamol 10 µg/mL",
    c1: "1",
    c1u: "mg/mL",
    c2: "10",
    c2u: "µg/mL",
    v2: "10",
    v2u: "mL",
  },
  {
    name: "0.1 M Buffer (from 1 M)",
    c1: "1",
    c1u: "mol/L",
    c2: "0.1",
    c2u: "mol/L",
    v2: "250",
    v2u: "mL",
  },
];

const SERIAL_PRESETS = [
  { name: "1:2 (2-fold)", df: "2", steps: "6" },
  { name: "1:5 (5-fold)", df: "5", steps: "5" },
  { name: "1:10 (10-fold)", df: "10", steps: "6" },
  { name: "Half-log (3.16×)", df: "3.162", steps: "5" },
  { name: "1:100", df: "100", steps: "3" },
];

const MAKE_REAGENTS = [
  ["NaCl", "58.44"],
  ["NaOH", "40.00"],
  ["Paracetamol", "151.16"],
  ["Glucose", "180.16"],
  ["KMnO₄", "158.03"],
];

function toBaseConc(val: number, unit: string, molarMass: number): number {
  if (unit === "%") return val;
  return convert(val, unit, molarMass);
}

function fromBaseConc(baseVal: number, unit: string, molarMass: number): number {
  if (unit === "%") return baseVal;
  const factor = convert(1, unit, molarMass);
  return baseVal / factor;
}

export function DilutionCalculator({
  defaultMode = "Simple (C₁V₁=C₂V₂)",
}: {
  defaultMode?: DilutionMode;
}) {
  const [mode, setMode] = useState<string>(defaultMode);

  // Simple C1V1 = C2V2 state
  const [tab, setTab] = useState(dilTargets[0]);
  const [values, setValues] = useState(["10", "20", "2", "100"]);
  const [c1Unit, setC1Unit] = useState("mg/mL");
  const [c2Unit, setC2Unit] = useState("mg/mL");
  const [v1Unit, setV1Unit] = useState("mL");
  const [v2Unit, setV2Unit] = useState("mL");
  const [molarMass, setMolarMass] = useState("180.16");

  // Serial dilution state
  const [sStartConc, setSStartConc] = useState("1000");
  const [sUnit, setSUnit] = useState("µg/mL");
  const [sDf, setSDf] = useState("10");
  const [sSteps, setSSteps] = useState("5");
  const [sVol, setSVol] = useState("10");
  const [sVolUnit, setSVolUnit] = useState("mL");

  // Reverse dilution state
  const [rC1, setRC1] = useState("100");
  const [rUnit, setRUnit] = useState("µg/mL");
  const [rV1, setRV1] = useState("2");
  const [rVSolv, setRVSolv] = useState("8");
  const [rVolUnit, setRVolUnit] = useState("mL");

  // Make solution state
  const [mConc, setMConc] = useState("10");
  const [mUnit, setMUnit] = useState("mg/mL");
  const [mVol, setMVol] = useState("100");
  const [mVolUnit, setMVolUnit] = useState("mL");
  const [mMass, setMMass] = useState("151.16");

  const target = dilMap[dilTargets.indexOf(tab)];
  const labels = [
    `Stock conc. (C₁)`,
    `Stock volume (V₁)`,
    `Final conc. (C₂)`,
    `Final volume (V₂)`,
  ];

  const isPercentMix = (c1Unit === "%") !== (c2Unit === "%");
  const needsMolarMass =
    !isPercentMix &&
    c1Unit !== "%" &&
    ((["mol/L", "mmol/L", "µmol/L"].includes(c1Unit) &&
      ["mg/mL", "µg/mL"].includes(c2Unit)) ||
      (["mol/L", "mmol/L", "µmol/L"].includes(c2Unit) &&
        ["mg/mL", "µg/mL"].includes(c1Unit)));

  const makeNeedsMM = ["mol/L", "mmol/L", "µmol/L"].includes(mUnit);

  return (
    <div className="space-y-5">
      <ModeTabs
        label="Dilution Mode"
        options={DILUTION_MODES}
        value={mode}
        set={setMode}
      />

      {mode === "Simple (C₁V₁=C₂V₂)" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
          <div className="lg:col-span-6 space-y-4">
            <ModeTabs
              label="Solve for"
              options={dilTargets}
              value={tab}
              set={setTab}
            />
            <div>
              <span className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-text-muted">
                Real Pharma Lab Presets
              </span>
              <div className="flex flex-wrap gap-2">
                {SIMPLE_PRESETS.map((p) => (
                  <button
                    key={p.name}
                    type="button"
                    onClick={() => {
                      setTab(dilTargets[0]);
                      setValues([p.c1, values[1], p.c2, p.v2]);
                      setC1Unit(p.c1u);
                      setC2Unit(p.c2u);
                      setV1Unit(p.v2u);
                      setV2Unit(p.v2u);
                    }}
                    className="min-h-[40px] rounded-lg border border-border-soft bg-surface/60 px-3 py-1.5 text-[12px] font-bold text-primary transition hover:border-secondary hover:bg-surface"
                  >
                    {p.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {target !== 0 && (
                <Field
                  label={labels[0]}
                  value={values[0]}
                  set={(s) =>
                    setValues(values.map((v, k) => (k === 0 ? s : v)))
                  }
                />
              )}
              <Select
                label="C₁ unit"
                options={CONC_UNITS}
                value={c1Unit}
                set={setC1Unit}
              />

              {target !== 2 && (
                <Field
                  label={labels[2]}
                  value={values[2]}
                  set={(s) =>
                    setValues(values.map((v, k) => (k === 2 ? s : v)))
                  }
                />
              )}
              <Select
                label="C₂ unit"
                options={CONC_UNITS}
                value={c2Unit}
                set={setC2Unit}
              />

              {target !== 1 && (
                <Field
                  label={labels[1]}
                  value={values[1]}
                  set={(s) =>
                    setValues(values.map((v, k) => (k === 1 ? s : v)))
                  }
                />
              )}
              <Select
                label="V₁ unit"
                options={VOL_UNITS}
                value={v1Unit}
                set={setV1Unit}
              />

              {target !== 3 && (
                <Field
                  label={labels[3]}
                  value={values[3]}
                  set={(s) =>
                    setValues(values.map((v, k) => (k === 3 ? s : v)))
                  }
                />
              )}
              <Select
                label="V₂ unit"
                options={VOL_UNITS}
                value={v2Unit}
                set={setV2Unit}
              />
            </div>

            {needsMolarMass && (
              <Field
                label="Molar mass (g/mol) — required for molar ↔ mass conversion"
                value={molarMass}
                set={setMolarMass}
              />
            )}
          </div>

          <div className="lg:col-span-6 lg:sticky lg:top-20">
            <Output
              calculate={() => {
                check(
                  !isPercentMix,
                  "Cannot convert between % and molar/mass units automatically. Select compatible units for both C₁ and C₂.",
                );
                const mm = needsMolarMass ? number(molarMass) : 1;
                const rawC1 = target === 0 ? 0 : number(values[0]);
                const rawV1 = target === 1 ? 0 : number(values[1]);
                const rawC2 = target === 2 ? 0 : number(values[2]);
                const rawV2 = target === 3 ? 0 : number(values[3]);

                const base = [
                  target === 0 ? 0 : toBaseConc(rawC1, c1Unit, mm),
                  target === 1 ? 0 : v1Unit === "L" ? rawV1 * 1000 : rawV1,
                  target === 2 ? 0 : toBaseConc(rawC2, c2Unit, mm),
                  target === 3 ? 0 : v2Unit === "L" ? rawV2 * 1000 : rawV2,
                ];
                base[target] = solveDilution(target, base);

                const c1Disp =
                  target === 0 ? fromBaseConc(base[0], c1Unit, mm) : rawC1;
                const v1Disp =
                  target === 1
                    ? v1Unit === "L"
                      ? base[1] / 1000
                      : base[1]
                    : rawV1;
                const c2Disp =
                  target === 2 ? fromBaseConc(base[2], c2Unit, mm) : rawC2;
                const v2Disp =
                  target === 3
                    ? v2Unit === "L"
                      ? base[3] / 1000
                      : base[3]
                    : rawV2;

                const solventMl = base[3] - base[1];
                const isValidDilution = base[2] <= base[0] && base[3] >= base[1];
                const solvedVal = [c1Disp, v1Disp, c2Disp, v2Disp][target];
                const solvedUnit = [c1Unit, v1Unit, c2Unit, v2Unit][target];

                return (
                  <div className="space-y-5">
                    {!isValidDilution ? (
                      <div
                        role="status"
                        className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] p-4 text-left space-y-1.5 text-[#991B1B]"
                      >
                        <div className="text-[13px] font-extrabold">
                          Not a valid dilution (C₂ &gt; C₁)
                        </div>
                        <p className="text-[13px] leading-relaxed">
                          Target concentration ({fmt(c2Disp)} {c2Unit}) is higher
                          than your stock ({fmt(c1Disp)} {c1Unit}). You cannot
                          reach a higher concentration by adding solvent —
                          dissolve more solute or use a stronger stock.
                        </p>
                      </div>
                    ) : (
                      <Report
                        label={`Solved ${labels[target]}`}
                        headline={`${fmt(solvedVal)} ${solvedUnit}`}
                        value={`C₁V₁ = C₂V₂\nC₁ = ${fmt(c1Disp)} ${c1Unit}, V₁ = ${fmt(v1Disp)} ${v1Unit}\nC₂ = ${fmt(c2Disp)} ${c2Unit}, V₂ = ${fmt(v2Disp)} ${v2Unit}\nDilution factor (DF) = ${base[1] > 0 ? fmt(base[3] / base[1]) : "—"}×\nSolvent to add (top up to mark) ≈ ${fmt(solventMl)} mL`}
                      />
                    )}

                    {isValidDilution && (
                      <SimpleDilutionDiagram
                        c1Disp={c1Disp}
                        c1Unit={c1Unit}
                        v1Disp={v1Disp}
                        v1Unit={v1Unit}
                        c2Disp={c2Disp}
                        c2Unit={c2Unit}
                        v2Disp={v2Disp}
                        v2Unit={v2Unit}
                        c1Base={base[0]}
                        c2Base={base[2]}
                        v1Ml={base[1]}
                        v2Ml={base[3]}
                        solventMl={solventMl}
                      />
                    )}
                  </div>
                );
              }}
            />
          </div>
        </div>
      )}

      {mode === "Serial dilution" && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
            <div className="lg:col-span-5 space-y-4">
              <div>
                <span className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-text-muted">
                  Quick Serial Presets
                </span>
                <div className="flex flex-wrap gap-2">
                  {SERIAL_PRESETS.map((p) => (
                    <button
                      key={p.name}
                      type="button"
                      onClick={() => {
                        setSDf(p.df);
                        setSSteps(p.steps);
                      }}
                      className="min-h-[40px] rounded-lg border border-border-soft bg-surface/60 px-3 py-1.5 text-[12px] font-bold text-primary transition hover:border-secondary hover:bg-surface"
                    >
                      {p.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <Field
                  label="Starting conc. (C₀)"
                  value={sStartConc}
                  set={setSStartConc}
                />
                <Select
                  label="Conc. unit"
                  options={CONC_UNITS}
                  value={sUnit}
                  set={setSUnit}
                />
                <Field
                  label="Dilution factor per step (DF)"
                  value={sDf}
                  set={setSDf}
                />
                <Field
                  label="Number of steps (1–12)"
                  value={sSteps}
                  set={setSSteps}
                />
                <Field
                  label="Final volume per tube"
                  value={sVol}
                  set={setSVol}
                />
                <Select
                  label="Volume unit"
                  options={SERIAL_VOL_UNITS}
                  value={sVolUnit}
                  set={setSVolUnit}
                />
              </div>
              <p className="text-[12.5px] leading-relaxed text-text-muted">
                Standard bench workflow: add diluent to every tube first, transfer{" "}
                <strong className="text-primary">V ÷ DF</strong> from the previous
                tube, mix gently, and change pipette tips at each step.
              </p>
            </div>

            <div className="lg:col-span-7">
              <Output
                calculate={() => {
                  const c0 = number(sStartConc);
                  const df = number(sDf);
                  const steps = Number(sSteps);
                  const vol = number(sVol);
                  const rows = calculateSerialDilution(c0, df, steps, vol);
                  const transfer = rows[0].transferVol;
                  const diluent = rows[0].diluentVol;
                  const totalDiluent = diluent * rows.length;
                  const finalConc = rows[rows.length - 1].concentration;
                  const totalDf = rows[rows.length - 1].cumulativeDf;

                  const csvText = [
                    `Step,Concentration (${sUnit}),Transfer In (${sVolUnit}),Diluent (${sVolUnit}),Total Vol (${sVolUnit}),Remaining (${sVolUnit}),Cumulative DF`,
                    ...rows.map(
                      (r) =>
                        `${r.label},${fmt(r.concentration)},${fmt(r.transferVol)},${fmt(r.diluentVol)},${fmt(r.totalVol)},${fmt(r.remainingVol)},${fmt(r.cumulativeDf)}`,
                    ),
                  ].join("\n");

                  const copyRecipe = [
                    `Serial Dilution Plan (Start: ${fmt(c0)} ${sUnit}, 1:${fmt(df)} × ${rows.length} steps)`,
                    `Per tube: Transfer ${fmt(transfer)} ${sVolUnit} + Diluent ${fmt(diluent)} ${sVolUnit} = ${fmt(vol)} ${sVolUnit}`,
                    `Total diluent needed: ${fmt(totalDiluent)} ${sVolUnit}`,
                    ...rows.map(
                      (r) =>
                        `${r.label}: ${fmt(r.concentration)} ${sUnit} (1:${fmt(r.cumulativeDf)})`,
                    ),
                  ].join("\n");

                  return (
                    <div className="space-y-4">
                      {/* KPI Summary Strip */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                        <div className="rounded-xl bg-surface p-3 min-w-0">
                          <div className="truncate text-[10.5px] font-bold uppercase tracking-wider text-text-muted">
                            Transfer
                          </div>
                          <div className="mt-0.5 font-display text-[17px] font-black text-primary whitespace-nowrap">
                            {fmt(transfer)} {sVolUnit}
                          </div>
                        </div>
                        <div className="rounded-xl bg-surface p-3 min-w-0">
                          <div className="truncate text-[10.5px] font-bold uppercase tracking-wider text-text-muted">
                            Diluent / tube
                          </div>
                          <div className="mt-0.5 font-display text-[17px] font-black text-primary whitespace-nowrap">
                            {fmt(diluent)} {sVolUnit}
                          </div>
                        </div>
                        <div className="rounded-xl bg-surface p-3 min-w-0">
                          <div className="truncate text-[10.5px] font-bold uppercase tracking-wider text-text-muted">
                            Total diluent
                          </div>
                          <div className="mt-0.5 font-display text-[17px] font-black text-primary whitespace-nowrap">
                            {fmt(totalDiluent)} {sVolUnit}
                          </div>
                        </div>
                        <div className="rounded-xl bg-[#EEF2FF] p-3 min-w-0">
                          <div className="truncate text-[10.5px] font-bold uppercase tracking-wider text-secondary">
                            Final tube
                          </div>
                          <div className="mt-0.5 font-display text-[17px] font-black text-primary break-words">
                            {fmt(finalConc)} {sUnit}
                          </div>
                        </div>
                      </div>

                      {/* Interactive Serial Dilution Ladder Diagram (PNG/SVG Export + Grid Toggle) */}
                      <SerialDilutionDiagram
                        startConc={c0}
                        concUnit={sUnit}
                        stepDf={df}
                        volUnit={sVolUnit}
                        rows={rows}
                      />

                      {/* Actions */}
                      <div className="flex flex-wrap gap-2">
                        <Copy value={copyRecipe} variant="primary" />
                        <button
                          type="button"
                          onClick={() =>
                            download(
                              "serial-dilution-plan.csv",
                              csvText,
                              "text/csv",
                            )
                          }
                          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-border-soft bg-surface px-4 py-2 text-[13px] font-bold text-primary transition hover:border-secondary hover:bg-[#E0E8FF]"
                        >
                          <Download className="h-4 w-4" aria-hidden />
                          Export CSV
                        </button>
                      </div>

                      {/* Mobile Cards (zero horizontal slider!) */}
                      <div className="space-y-2 sm:hidden">
                        {rows.map((r) => (
                          <div
                            key={r.step}
                            className="rounded-xl border border-border-soft bg-white p-3.5"
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-display text-[15px] font-black text-primary">
                                {r.label}
                              </span>
                              <span className="rounded-full bg-surface px-2.5 py-0.5 font-mono text-[11px] font-bold text-secondary">
                                1:{fmt(r.cumulativeDf)}
                              </span>
                            </div>
                            <div className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1 text-[12.5px]">
                              <div>
                                <span className="text-text-muted">Conc: </span>
                                <strong className="font-mono text-primary">
                                  {fmt(r.concentration)} {sUnit}
                                </strong>
                              </div>
                              <div>
                                <span className="text-text-muted">From prev: </span>
                                <strong className="font-mono text-primary">
                                  {fmt(r.transferVol)} {sVolUnit}
                                </strong>
                              </div>
                              <div>
                                <span className="text-text-muted">Diluent: </span>
                                <strong className="font-mono text-primary">
                                  {fmt(r.diluentVol)} {sVolUnit}
                                </strong>
                              </div>
                              <div>
                                <span className="text-text-muted">Leftover: </span>
                                <strong className="font-mono text-primary">
                                  {fmt(r.remainingVol)} {sVolUnit}
                                </strong>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Desktop Table */}
                      <div className="hidden sm:block rounded-xl border border-border-soft overflow-hidden">
                        <table className="w-full border-collapse text-left text-[13px]">
                          <thead>
                            <tr className="bg-surface text-primary">
                              <th className="px-3 py-2.5 font-display font-extrabold">
                                Tube
                              </th>
                              <th className="px-3 py-2.5 font-display font-extrabold">
                                Conc. ({sUnit})
                              </th>
                              <th className="px-3 py-2.5 font-display font-extrabold">
                                Transfer ({sVolUnit})
                              </th>
                              <th className="px-3 py-2.5 font-display font-extrabold">
                                Diluent ({sVolUnit})
                              </th>
                              <th className="px-3 py-2.5 font-display font-extrabold">
                                Cumulative DF
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {rows.map((r) => (
                              <tr
                                key={r.step}
                                className="border-t border-border-soft/70 hover:bg-surface/40"
                              >
                                <td className="px-3 py-2 font-bold text-primary">
                                  {r.label}
                                </td>
                                <td className="px-3 py-2 font-mono font-semibold text-primary">
                                  {fmt(r.concentration)}
                                </td>
                                <td className="px-3 py-2 font-mono text-[#334155]">
                                  {fmt(r.transferVol)}
                                </td>
                                <td className="px-3 py-2 font-mono text-[#334155]">
                                  {fmt(r.diluentVol)}
                                </td>
                                <td className="px-3 py-2 font-mono text-secondary font-semibold">
                                  1:{fmt(r.cumulativeDf)}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  );
                }}
              />
            </div>
          </div>
        </div>
      )}

      {mode === "Reverse dilution" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-[13px] leading-relaxed text-text-muted">
              Already mixed stock solution and solvent? Enter what you added to
              find the exact final concentration, total volume, and dilution
              factor.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <Field
                label="Stock conc. (C₁)"
                value={rC1}
                set={setRC1}
              />
              <Select
                label="Conc. unit"
                options={CONC_UNITS}
                value={rUnit}
                set={setRUnit}
              />
              <Field
                label="Stock volume added (V₁)"
                value={rV1}
                set={setRV1}
              />
              <Field
                label="Solvent volume added"
                value={rVSolv}
                set={setRVSolv}
              />
              <Select
                label="Volume unit"
                options={SERIAL_VOL_UNITS}
                value={rVolUnit}
                set={setRVolUnit}
              />
            </div>
          </div>
          <div className="lg:col-span-6 lg:sticky lg:top-20">
            <Output
              calculate={() => {
                const res = calculateReverseDilution(
                  number(rC1),
                  number(rV1),
                  number(rVSolv),
                );
                return (
                  <div className="space-y-4">
                    <Report
                      label="Final Concentration (C₂)"
                      headline={`${fmt(res.c2)} ${rUnit}`}
                      value={`C₂ = (C₁ × V₁) / (V₁ + V_solvent)\nFinal total volume (V₂) = ${fmt(res.v2)} ${rVolUnit}\nDilution factor (DF) = ${fmt(res.df)}× (1:${fmt(res.df)})\nStock fraction = ${fmt((res.v1 / res.v2) * 100)}%`}
                    />
                    <ReverseDilutionDiagram
                      c1={res.c1}
                      c2={res.c2}
                      v1={res.v1}
                      vs={res.vs}
                      v2={res.v2}
                      concUnit={rUnit}
                      volUnit={rVolUnit}
                      df={res.df}
                    />
                  </div>
                );
              }}
            />
          </div>
        </div>
      )}

      {mode === "Make solution" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-[13px] leading-relaxed text-text-muted">
              Weigh solid powder directly to prepare a primary stock solution
              without diluting an existing liquid stock.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <Field
                label="Target concentration"
                value={mConc}
                set={setMConc}
              />
              <Select
                label="Conc. unit"
                options={MAKE_CONC_UNITS}
                value={mUnit}
                set={setMUnit}
              />
              <Field
                label="Final volume"
                value={mVol}
                set={setMVol}
              />
              <Select
                label="Volume unit"
                options={VOL_UNITS}
                value={mVolUnit}
                set={setMVolUnit}
              />
            </div>
            {makeNeedsMM && (
              <div className="space-y-2.5">
                <Field
                  label="Molar mass (g/mol)"
                  value={mMass}
                  set={setMMass}
                />
                <div className="flex flex-wrap gap-2">
                  {MAKE_REAGENTS.map(([name, mm]) => (
                    <button
                      key={name}
                      type="button"
                      onClick={() => setMMass(mm)}
                      className="min-h-[40px] rounded-lg border border-border-soft bg-surface/60 px-3 py-1.5 text-[12px] font-bold text-primary transition hover:border-secondary hover:bg-surface"
                    >
                      {name}{" "}
                      <span className="font-mono text-text-muted">({mm})</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
          <div className="lg:col-span-6 lg:sticky lg:top-20">
            <Output
              calculate={() => {
                const volMl =
                  mVolUnit === "L" ? number(mVol) * 1000 : number(mVol);
                const massG = calculateMakeSolutionMassG(
                  number(mConc),
                  mUnit,
                  volMl,
                  makeNeedsMM ? number(mMass) : 1,
                );
                const massMg = massG * 1000;
                const displayHeadline =
                  massG < 0.1
                    ? `${fmt(massMg)} mg`
                    : `${fmt(massG)} g`;
                return (
                  <div className="space-y-4">
                    <Report
                      label="Solid Mass to Weigh"
                      headline={displayHeadline}
                      value={`Mass = ${fmt(massG)} g (${fmt(massMg)} mg)\nTarget = ${fmt(number(mConc))} ${mUnit} in ${fmt(number(mVol))} ${mVolUnit}${makeNeedsMM ? `\nMolar mass = ${fmt(number(mMass))} g/mol` : ""}`}
                    />
                    <MakeSolutionDiagram
                      massLabel={displayHeadline}
                      volLabel={`${fmt(number(mVol))} ${mVolUnit}`}
                      concLabel={`${fmt(number(mConc))} ${mUnit}`}
                    />
                    <div className="pt-4 border-t border-border-soft text-left space-y-1.5 text-[13.5px] text-[#334155]">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-secondary">
                        Lab Preparation Steps
                      </div>
                      <p>
                        1. Accurately weigh{" "}
                        <strong className="text-primary">{displayHeadline}</strong>{" "}
                        of dry solute.
                      </p>
                      <p>
                        2. Dissolve completely in a small volume of solvent (sonicate
                        if required for APIs).
                      </p>
                      <p>
                        3. Transfer quantitatively to a{" "}
                        <strong className="text-primary">{fmt(volMl)} mL</strong>{" "}
                        volumetric flask and top up to the mark.
                      </p>
                    </div>
                  </div>
                );
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

const molTargets = ["Mass (g)", "Molarity (M)", "Volume (L)", "Molar mass (g/mol)"];
const REAGENTS = [
  ["NaCl", "58.44"],
  ["NaOH", "40.00"],
  ["KMnO₄", "158.03"],
  ["Glucose (anhydrous)", "180.16"],
  ["Oxalic acid dihydrate", "126.07"],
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
            check(volume > 0, "Volume must be greater than zero.");
            check(molarMass > 0, "Molar mass must be greater than zero.");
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
