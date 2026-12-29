"use client";
import React, { useMemo } from "react";
import {
  type TitrationExperiment,
  computeCurveY,
  computeEquivalenceVolume,
} from "@/lib/tools/titration";

interface TitrationCurveProps {
  exp: TitrationExperiment;
  analyteMolarity: number;
  volumeAdded: number;
  showFullCurve: boolean; // false in Exam Mode until endpoint reached
}

export function TitrationCurve({
  exp,
  analyteMolarity,
  volumeAdded,
  showFullCurve,
}: TitrationCurveProps) {
  const vEq = computeEquivalenceVolume(exp, analyteMolarity);
  const xMax = Math.max(40, Math.min(50, Math.ceil((vEq + 12) / 5) * 5));
  const { min: yMin, max: yMax, label: yLabel, unit } = exp.yAxis;

  // Chart Dimensions (SVG viewBox)
  const W = 420;
  const H = 220;
  const padL = 48;
  const padR = 16;
  const padT = 16;
  const padB = 34;
  const innerW = W - padL - padR;
  const innerH = H - padT - padB;

  const toX = (v: number) => padL + (Math.min(v, xMax) / xMax) * innerW;
  const toY = (y: number) => padT + (1 - (y - yMin) / (yMax - yMin)) * innerH;

  const { fullPath, livePath, currentY } = useMemo(() => {
    const mapX = (v: number) => padL + (Math.min(v, xMax) / xMax) * innerW;
    const mapY = (y: number) => padT + (1 - (y - yMin) / (yMax - yMin)) * innerH;
    const step = 0.25;
    const ptsAll: string[] = [];
    const ptsLive: string[] = [];
    const clampedVol = Math.min(volumeAdded, xMax);

    for (let v = 0; v <= xMax; v += step) {
      const yVal = computeCurveY(exp, v, analyteMolarity);
      const px = mapX(v).toFixed(1);
      const py = mapY(yVal).toFixed(1);
      ptsAll.push(`${v === 0 ? "M" : "L"}${px},${py}`);
      if (v <= clampedVol) {
        ptsLive.push(`${v === 0 ? "M" : "L"}${px},${py}`);
      }
    }

    const curY = computeCurveY(exp, clampedVol, analyteMolarity);
    if (clampedVol > 0) {
      ptsLive.push(`L${mapX(clampedVol).toFixed(1)},${mapY(curY).toFixed(1)}`);
    }

    return {
      fullPath: ptsAll.join(" "),
      livePath: ptsLive.join(" "),
      currentY: curY,
    };
  }, [exp, analyteMolarity, volumeAdded, xMax, innerW, innerH, yMin, yMax]);

  const yTicks = useMemo(() => {
    const count = 4;
    return Array.from({ length: count + 1 }).map((_, i) => {
      const val = yMin + ((yMax - yMin) / count) * i;
      return val;
    });
  }, [yMin, yMax]);

  const xTicks = useMemo(() => {
    const step = xMax <= 40 ? 10 : 10;
    const arr: number[] = [];
    for (let v = 0; v <= xMax; v += step) arr.push(v);
    if (arr[arr.length - 1] !== xMax) arr.push(xMax);
    return arr;
  }, [xMax]);

  const band = exp.indicator.yBand;
  const cx = toX(Math.min(volumeAdded, xMax));
  const cy = toY(currentY);

  return (
    <div className="rounded-2xl border border-border-soft bg-white p-3.5 sm:p-4 shadow-sm">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-display text-[14px] font-extrabold text-primary leading-tight">
            {exp.type === "acid-base"
              ? "Live pH Titration Curve"
              : "Live Redox Potential Curve"}
          </h3>
          <p className="text-[11px] text-text-muted">
            {showFullCurve
              ? "Shaded zone shows indicator color transition range"
              : "Curve traces live as you dispense titrant (Exam Mode)"}
          </p>
        </div>
        <span className="rounded-lg bg-surface px-2 py-1 font-mono text-[11px] font-bold text-secondary">
          {volumeAdded.toFixed(2)} mL →{" "}
          {exp.type === "acid-base"
            ? `pH ${currentY.toFixed(2)}`
            : `${Math.round(currentY)} mV`}
        </span>
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="h-auto w-full"
        role="img"
        aria-label={`${yLabel} versus volume curve for ${exp.title}`}
      >
        {/* Indicator Transition Band */}
        {band && (
          <rect
            x={padL}
            y={toY(band[1])}
            width={innerW}
            height={Math.max(4, toY(band[0]) - toY(band[1]))}
            fill={exp.id === "na2co3-hcl" ? "#FED7AA" : "#FBCFE8"}
            opacity="0.45"
          />
        )}

        {/* Horizontal Gridlines & Y Ticks */}
        {yTicks.map((val) => {
          const y = toY(val);
          return (
            <g key={val}>
              <line
                x1={padL}
                y1={y}
                x2={padL + innerW}
                y2={y}
                stroke="#E2E8F0"
                strokeWidth="1"
              />
              <text
                x={padL - 6}
                y={y + 3.5}
                textAnchor="end"
                fontSize="9.5"
                fill="#64748B"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                {exp.type === "acid-base" ? val.toFixed(1) : Math.round(val)}
              </text>
            </g>
          );
        })}

        {/* Vertical Gridlines & X Ticks */}
        {xTicks.map((val) => {
          const x = toX(val);
          return (
            <g key={val}>
              <line
                x1={x}
                y1={padT}
                x2={x}
                y2={padT + innerH}
                stroke="#E2E8F0"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
              <text
                x={x}
                y={padT + innerH + 14}
                textAnchor="middle"
                fontSize="9.5"
                fill="#64748B"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                {val}
              </text>
            </g>
          );
        })}

        {/* Equivalence Point Line (only when allowed) */}
        {showFullCurve && (
          <g>
            <line
              x1={toX(vEq)}
              y1={padT}
              x2={toX(vEq)}
              y2={padT + innerH}
              stroke="#10B981"
              strokeWidth="1.4"
              strokeDasharray="4 3"
            />
            <rect
              x={toX(vEq) - 28}
              y={padT - 13}
              width="56"
              height="14"
              rx="4"
              fill="#ECFDF5"
              stroke="#6EE7B7"
              strokeWidth="0.9"
            />
            <text
              x={toX(vEq)}
              y={padT - 3}
              textAnchor="middle"
              fontSize="8.2"
              fontWeight="800"
              fill="#047857"
              fontFamily="var(--font-jetbrains-mono), monospace"
            >
              Eq {vEq.toFixed(1)} mL
            </text>
          </g>
        )}

        {/* Axes */}
        <line
          x1={padL}
          y1={padT}
          x2={padL}
          y2={padT + innerH}
          stroke="#94A3B8"
          strokeWidth="1.4"
        />
        <line
          x1={padL}
          y1={padT + innerH}
          x2={padL + innerW}
          y2={padT + innerH}
          stroke="#94A3B8"
          strokeWidth="1.4"
        />

        {/* Ghost Full Theoretical Curve (Practice Mode) */}
        {showFullCurve && (
          <path
            d={fullPath}
            fill="none"
            stroke="#CBD5E1"
            strokeWidth="2"
            strokeDasharray="4 3"
          />
        )}

        {/* Active Traced Curve */}
        {livePath && (
          <path
            d={livePath}
            fill="none"
            stroke="#4C6EF5"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        {/* Current Position Marker */}
        <circle cx={cx} cy={cy} r="7" fill="#4C6EF5" opacity="0.2" />
        <circle
          cx={cx}
          cy={cy}
          r="4.2"
          fill="#4C6EF5"
          stroke="#FFFFFF"
          strokeWidth="1.6"
        />

        {/* Axis Labels */}
        <text
          x={padL + innerW / 2}
          y={H - 5}
          textAnchor="middle"
          fontSize="10"
          fontWeight="700"
          fill="#1A2B6B"
        >
          Volume of {exp.titrant.formula} Added (mL)
        </text>
        <text
          x="12"
          y={padT + innerH / 2}
          textAnchor="middle"
          fontSize="10"
          fontWeight="700"
          fill="#1A2B6B"
          transform={`rotate(-90 12 ${padT + innerH / 2})`}
        >
          {yLabel} ({unit})
        </text>
      </svg>
    </div>
  );
}
