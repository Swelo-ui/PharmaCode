"use client";
import { useRef, useState } from "react";
import { Download, Plus, Trash2, Upload } from "lucide-react";
import {
  fit,
  inverse,
  number,
  parsePairs,
  peak,
  type Pair,
} from "@/lib/tools/math";
import { download, Field, fmt, Output, Report } from "./Controls";

export function Graph({
  points,
  label,
  line,
}: {
  points: Pair[];
  label: string;
  line?: Pair[];
}) {
  const ref = useRef<SVGSVGElement>(null);
  const all = points.concat(line ?? []);
  const xs = all.map((p) => p[0]),
    ys = all.map((p) => p[1]);
  const min = Math.min(...xs),
    max = Math.max(...xs),
    low = Math.min(0, ...ys),
    high = Math.max(...ys) || 1;
  const x = (n: number) => 70 + (390 * (n - min)) / (max - min || 1);
  const y = (n: number) => 190 - (160 * (n - low)) / (high - low);
  return (
    <div className="rounded-xl border border-border-soft bg-white p-3">
      <svg
        ref={ref}
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 520 250"
        role="img"
        aria-label={"Absorbance versus " + label}
        fill="#1A2B6B"
        fontSize="14"
        className="w-full h-auto"
      >
        <rect width="520" height="250" fill="white" />
        <text x="10" y="18" fontWeight="700" fontSize="13">
          Absorbance (AU)
        </text>
        {[0, 0.25, 0.5, 0.75, 1].map((t) => (
          <g key={t}>
            <path d={"M70 " + (30 + 160 * t) + "h390"} stroke="#DDE6FF" />
            <text x="64" y={35 + 160 * t} textAnchor="end" fill="#6B7FA3">
              {Number((high - t * (high - low)).toPrecision(3))}
            </text>
          </g>
        ))}
        <polyline
          fill="none"
          stroke="#4C6EF5"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={(line ?? points).map(([a, b]) => x(a) + "," + y(b)).join(" ")}
        />
        {points.map(([a, b], i) => (
          <circle
            key={i}
            cx={x(a)}
            cy={y(b)}
            r="4.5"
            fill="#1A2B6B"
            stroke="white"
            strokeWidth="1.5"
          >
            <title>{`${fmt(a)}, A = ${fmt(b)}`}</title>
          </circle>
        ))}
        <text x="70" y="212" fill="#6B7FA3">
          {fmt(min)}
        </text>
        <text x="460" y="212" textAnchor="end" fill="#6B7FA3">
          {fmt(max)}
        </text>
        <text x="265" y="238" textAnchor="middle" fontWeight="700" fontSize="13">
          {label}
        </text>
      </svg>
      <div className="mt-2 flex flex-wrap justify-end gap-2">
        <button
          type="button"
          onClick={() =>
            download("absorbance-graph.svg", ref.current!.outerHTML, "image/svg+xml")
          }
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-border-soft bg-surface px-3 py-1.5 text-[12px] font-bold text-primary transition hover:border-secondary hover:bg-[#E0E8FF]"
        >
          <Download className="h-3.5 w-3.5" aria-hidden />
          Export SVG Graph
        </button>
      </div>
    </div>
  );
}

export function Readings({ spectrum }: { spectrum: boolean }) {
  const [rows, set] = useState(() =>
    (spectrum
      ? [
          [240, 0.2],
          [250, 0.6],
          [260, 0.3],
        ]
      : [
          [2, 0.1],
          [4, 0.2],
          [6, 0.3],
          [8, 0.4],
          [10, 0.5],
        ]
    ).map((r) => r.map(String)),
  );
  const [unknown, change] = useState("0.25"),
    [error, warn] = useState("");
  const label = spectrum ? "Wavelength (nm)" : "Concentration (µg/mL)";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-6 space-y-4">
        <div className="rounded-2xl border border-border-soft bg-surface/50 p-4 sm:p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-left text-[12px] text-text-muted">
              Illustrative readings. Edit rows or import a 2-column CSV (max 100 KB).
            </p>
            <label className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-xl border border-border-soft bg-white px-3.5 py-2 text-[12px] font-bold text-primary transition hover:border-secondary hover:bg-surface">
              <Upload className="h-3.5 w-3.5 text-secondary" aria-hidden />
              Import CSV
              <input
                type="file"
                accept=".csv"
                className="sr-only"
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  e.target.value = "";
                  try {
                    if (file.size > 100000)
                      throw new Error("CSV file exceeds the 100 KB limit.");
                    set(parsePairs(await file.text()).map((r) => r.map(String)));
                    warn("");
                  } catch (err) {
                    const reason =
                      err instanceof Error && err.message
                        ? " " + err.message
                        : " Check CSV format and size (100 KB maximum).";
                    warn("Import failed. Previous readings retained." + reason);
                  }
                }}
              />
            </label>
          </div>
          {error && (
            <p
              role="status"
              className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 text-[12px] font-semibold text-[#991B1B]"
            >
              {error}
            </p>
          )}
          <div className="space-y-2.5">
            {rows.map((row, i) => (
              <div
                key={i}
                className="flex items-end gap-2 rounded-xl border border-border-soft bg-white p-2.5"
              >
                {row.map((v, j) => (
                  <div key={j} className="flex-1 min-w-0">
                    <Field
                      label={`${j ? "Absorbance" : label} #${i + 1}`}
                      value={v}
                      set={(s) =>
                        set(
                          rows.map((r, k) =>
                            k === i ? r.map((a, b) => (b === j ? s : a)) : r,
                          ),
                        )
                      }
                    />
                  </div>
                ))}
                <button
                  type="button"
                  aria-label={`Remove reading ${i + 1}`}
                  disabled={rows.length <= 2}
                  onClick={() => set(rows.filter((_, k) => k !== i))}
                  className="inline-flex h-[48px] w-[44px] shrink-0 items-center justify-center rounded-xl border border-border-soft bg-surface/60 text-[#64748B] transition hover:border-[#FCA5A5] hover:bg-[#FEF2F2] hover:text-[#DC2626] disabled:opacity-40"
                >
                  <Trash2 className="h-4 w-4" aria-hidden />
                </button>
              </div>
            ))}
          </div>
          <button
            type="button"
            disabled={rows.length >= 1000}
            onClick={() => set([...rows, ["", ""]])}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-secondary/60 bg-white px-4 py-2 text-[13px] font-bold text-secondary transition hover:bg-surface disabled:opacity-40"
          >
            <Plus className="h-4 w-4" aria-hidden />
            Add reading row
          </button>
        </div>

        {!spectrum && (
          <div className="rounded-2xl border border-border-soft bg-surface/50 p-4 sm:p-5">
            <Field
              label="Unknown sample absorbance (AU)"
              value={unknown}
              set={change}
            />
          </div>
        )}
      </div>

      <div className="lg:col-span-6 lg:sticky lg:top-20">
        <Output
          calculate={() => {
            const points = parsePairs(
              rows.map((r) => r.join(",")).join("\n"),
            ).sort((a, b) => a[0] - b[0]);
            const min = points[0][0],
              max = points[points.length - 1][0];
            const line = spectrum ? null : fit(points);
            return (
              <div className="space-y-4">
                {line ? (
                  <>
                    <div className="grid grid-cols-3 gap-2.5">
                      {[
                        ["Slope", fmt(line.slope)],
                        ["Intercept", fmt(line.intercept)],
                        ["R²", fmt(line.r2)],
                      ].map(([k, val]) => (
                        <div
                          key={k}
                          className="rounded-xl border border-border-soft bg-white p-3 text-center"
                        >
                          <div className="text-[11px] font-bold uppercase tracking-wider text-text-muted">
                            {k}
                          </div>
                          <div className="mt-0.5 font-mono text-[16px] sm:text-[18px] font-black text-primary">
                            {val}
                          </div>
                        </div>
                      ))}
                    </div>
                    <Report
                      value={`A = ${fmt(line.slope)} × c + (${fmt(line.intercept)})\nSlope = ${fmt(line.slope)} · Intercept = ${fmt(line.intercept)} · R² = ${fmt(line.r2)}`}
                    />
                    <Output
                      calculate={() => {
                        const c = inverse(line, number(unknown));
                        const extrapolated = c < min || c > max;
                        return (
                          <p
                            role="status"
                            className={`text-left text-[13px] font-bold ${
                              extrapolated ? "text-[#B45309]" : "text-primary"
                            }`}
                          >
                            Unknown concentration: {fmt(c)} µg/mL{" "}
                            {extrapolated
                              ? "· Extrapolated outside standards. Do not rely on this estimate."
                              : "· Within standard range."}
                          </p>
                        );
                      }}
                    />
                  </>
                ) : (
                  <Report
                    label="Measured Peak Absorbance"
                    headline={`λmax = ${peak(points).join(", ")} nm`}
                    value={`Measured λmax = ${peak(points).join(", ")} nm · Peak A = ${Math.max(...points.map((p) => p[1]))} AU`}
                  />
                )}
                <Graph
                  points={points}
                  label={label}
                  line={
                    line
                      ? [min, max].map((x) => [
                          x,
                          x * line.slope + line.intercept,
                        ])
                      : undefined
                  }
                />
                <button
                  type="button"
                  onClick={() =>
                    download(
                      "uv-vis-readings.csv",
                      [label + ",Absorbance", ...points.map((p) => p.join(","))].join(
                        "\n",
                      ),
                      "text/csv",
                    )
                  }
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-border-soft bg-white px-4 py-2 text-[13px] font-bold text-primary transition hover:border-secondary hover:bg-surface"
                >
                  <Download className="h-4 w-4 text-secondary" aria-hidden />
                  Export CSV
                </button>
              </div>
            );
          }}
        />
      </div>
    </div>
  );
}
