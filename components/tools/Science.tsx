"use client";
import { useState } from "react";
import {
  number,
  absorbance,
  transmission,
  solve,
  convert,
  units,
} from "@/lib/tools/math";
import { Field, ModeTabs, Select, Output, Report, fmt } from "./Controls";
import { BeerLambertVisual } from "./BeerLambertVisual";
import { Graph, Readings } from "./Graph";

const modes = [
  "Absorbance → %T",
  "%T → Absorbance",
  "Beer–Lambert Law",
  "Specific Absorbance",
  "Calibration Curve",
  "Wavelength Scan",
];
const targets = [
  "Absorbance",
  "Molar absorptivity",
  "Concentration",
  "Path length",
];

export function Science({ beer = false }: { beer?: boolean }) {
  const [mode, set] = useState(modes[0]);
  return beer ? (
    <Law />
  ) : (
    <>
      <ModeTabs
        label="Analysis mode"
        options={modes}
        value={mode}
        set={set}
      />
      {mode === modes[2] ? (
        <Law />
      ) : mode === modes[3] ? (
        <Law key="specific" specific />
      ) : modes.indexOf(mode) >= 4 ? (
        <Readings key={mode} spectrum={mode === modes[5]} />
      ) : (
        <Converter key={mode} reverse={mode === modes[1]} />
      )}
    </>
  );
}

function Converter({ reverse }: { reverse: boolean }) {
  const [v, set] = useState(reverse ? "10" : "0.5");
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-6 space-y-4">
        <div className="rounded-2xl border border-border-soft bg-surface/50 p-4 sm:p-5">
          <Field
            label={reverse ? "Transmittance (%T)" : "Absorbance (A)"}
            value={v}
            set={set}
          />
          <p className="mt-3 text-left text-[12px] text-text-muted">
            {reverse
              ? "Enter a value above 0% and at most 100%. Formula: A = 2 − log₁₀(%T)."
              : "Enter a non-negative absorbance reading. Formula: %T = 100 × 10⁻ᴬ."}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {(reverse ? ["1", "10", "50", "100"] : ["0.1", "0.5", "1", "2"]).map(
              (preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => set(preset)}
                  className="min-h-[38px] rounded-lg border border-border-soft bg-white px-3 py-1 font-mono text-[12px] font-bold text-primary transition hover:border-secondary hover:bg-surface"
                >
                  {preset}
                  {reverse ? "%" : " A"}
                </button>
              ),
            )}
          </div>
        </div>
      </div>

      <div className="lg:col-span-6 space-y-4">
        <Output
          calculate={() => {
            const num = number(v);
            const result = reverse ? absorbance(num) : transmission(num);
            const absVal = reverse ? result : num;
            const text = reverse
              ? `A = 2 − log₁₀(${v}) = ${fmt(result)}`
              : `%T = 100 × 10^(−${v}) = ${fmt(result)}%`;
            return (
              <div className="space-y-4">
                <Report
                  label={reverse ? "Calculated Absorbance" : "Calculated % Transmittance"}
                  headline={reverse ? `${fmt(result)} AU` : `${fmt(result)} %`}
                  value={text}
                />
                <BeerLambertVisual
                  epsilon={500}
                  concentration={absVal / 500}
                  pathLength={1}
                  absorbance={absVal}
                />
              </div>
            );
          }}
        />
      </div>
    </div>
  );
}

function Law({ specific = false }: { specific?: boolean }) {
  const [target, select] = useState(targets[0]),
    [values, set] = useState(["0.5", "500", "0.001", "1"]),
    [unit, switchUnit] = useState(units[0]),
    [mass, weigh] = useState("180.16");
  const i = specific ? 1 : targets.indexOf(target);
  const labels = [
    "AU",
    specific ? "E(1%, 1 cm)" : "L mol⁻¹ cm⁻¹",
    specific ? "g/100 mL" : unit,
    "cm",
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-7 space-y-4">
        {!specific && (
          <ModeTabs
            label="Solve for"
            options={targets}
            value={target}
            set={select}
          />
        )}
        <div className="rounded-2xl border border-border-soft bg-surface/50 p-4 sm:p-5 space-y-4">
          {!specific && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <Select
                label="Concentration unit"
                options={units}
                value={unit}
                set={switchUnit}
              />
              {units.indexOf(unit) > 2 && (
                <Field
                  label="Molar mass (g/mol)"
                  value={mass}
                  set={weigh}
                  placeholder="e.g. 180.16"
                />
              )}
            </div>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {targets.map(
              (t, j) =>
                i !== j && (
                  <Field
                    key={j}
                    label={`${t} (${labels[j]})`}
                    value={values[j]}
                    set={(s) => set(values.map((v, k) => (k === j ? s : v)))}
                  />
                ),
            )}
          </div>
          {specific && (
            <p className="text-left text-[12px] text-text-muted">
              Specific absorbance formula: E(1%, 1 cm) = A / (c × l), where c is
              in g/100 mL and l is path length in cm.
            </p>
          )}
        </div>
      </div>

      <div className="lg:col-span-5 lg:sticky lg:top-20">
        <Output
          calculate={() => {
            const factor = specific
              ? 1
              : convert(1, unit, units.indexOf(unit) > 2 ? number(mass) : 1);
            const v = values.map((s, k) => (i === k ? 0 : number(s)));
            v[2] *= factor;
            v[i] = solve(i, v);
            const [a, e, c, l] = v.map(fmt);
            const formula = [
              `${e} × ${c} × ${l}`,
              `${a} / (${c} × ${l})`,
              `${a} / (${e} × ${l})`,
              `${a} / (${e} × ${c})`,
            ][i];
            const outUnit = i === 2 ? "mol/L" : labels[i];
            const headline =
              i === 2 && factor !== 1
                ? `${fmt(v[i] / factor)} ${unit}`
                : `${fmt(v[i])} ${outUnit}`;
            const reportText = `${
              specific ? "Specific absorbance" : target
            } = ${formula} = ${fmt(v[i])} ${outUnit}${
              i === 2 && factor !== 1 ? ` = ${fmt(v[i] / factor)} ${unit}` : ""
            }`;
            return (
              <div className="space-y-4">
                {!specific && (
                  <div className="inline-flex items-center rounded-lg bg-white border border-border-soft px-3 py-1 font-mono text-[12px] font-semibold text-secondary">
                    1 {unit} = {fmt(factor)} mol/L
                  </div>
                )}
                <Report
                  label={specific ? "Specific Absorbance" : `Solved ${target}`}
                  headline={headline}
                  value={reportText}
                />
                {!specific && (
                  <BeerLambertVisual
                    epsilon={v[1]}
                    concentration={v[2]}
                    pathLength={v[3]}
                    absorbance={v[0]}
                    showSliders
                    onChangeEpsilon={
                      i !== 1
                        ? (val) => set(values.map((old, k) => (k === 1 ? val : old)))
                        : undefined
                    }
                    onChangeConcentration={
                      i !== 2
                        ? (val) => {
                            const converted = Number(val) / (factor || 1);
                            set(
                              values.map((old, k) =>
                                k === 2 ? String(Number(converted.toPrecision(5))) : old,
                              ),
                            );
                          }
                        : undefined
                    }
                    onChangePathLength={
                      i !== 3
                        ? (val) => set(values.map((old, k) => (k === 3 ? val : old)))
                        : undefined
                    }
                  />
                )}
                {v[2] > 0 && (
                  <Graph
                    label={`Concentration (${labels[2]})`}
                    points={[0, 0.25, 0.5, 0.75, 1].map((t) => [
                      (v[2] * t) / factor,
                      v[0] * t,
                    ])}
                  />
                )}
              </div>
            );
          }}
        />
      </div>
    </div>
  );
}
