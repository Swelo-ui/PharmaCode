"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Download, FileImage, LayoutGrid, MoveHorizontal, RotateCcw } from "lucide-react";
import type { SerialStep } from "@/lib/tools/math";
import {
  dilutionParticleCount,
  formatDilutionRatio,
  formatSmartConc,
  liquidAlpha,
  simpleFillMetrics,
} from "@/lib/tools/dilutionVisual";
import { fmt } from "./Controls";

/* ─── SVG Export Helpers ─────────────────────────────────── */

function downloadBlob(filename: string, blob: Blob) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

function exportSvgFile(svg: SVGSVGElement | null, filename: string) {
  if (!svg) return;
  const clone = svg.cloneNode(true) as SVGSVGElement;
  clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  clone.setAttribute("xmlns:xlink", "http://www.w3.org/1999/xlink");
  // Remove transient CSS animation attributes that confuse static viewers
  clone.querySelectorAll("animateMotion").forEach((el) => el.remove());
  const xml = new XMLSerializer().serializeToString(clone);
  downloadBlob(filename, new Blob([xml], { type: "image/svg+xml;charset=utf-8" }));
}

function exportPngFile(svg: SVGSVGElement | null, filename: string) {
  if (!svg) return;
  const viewBox = svg.viewBox.baseVal;
  const w = Math.max(320, Math.round(viewBox?.width || svg.clientWidth || 640));
  const h = Math.max(180, Math.round(viewBox?.height || svg.clientHeight || 240));
  const scale = 2; // crisp retina export

  const clone = svg.cloneNode(true) as SVGSVGElement;
  clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  clone.setAttribute("width", String(w));
  clone.setAttribute("height", String(h));
  clone.querySelectorAll("animateMotion").forEach((el) => el.remove());

  const xml = new XMLSerializer().serializeToString(clone);
  const svgBlob = new Blob([xml], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(svgBlob);
  const img = new Image();
  img.onload = () => {
    const canvas = document.createElement("canvas");
    canvas.width = w * scale;
    canvas.height = h * scale;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      canvas.toBlob((blob) => {
        if (blob) downloadBlob(filename, blob);
      }, "image/png");
    }
    URL.revokeObjectURL(url);
  };
  img.onerror = () => URL.revokeObjectURL(url);
  img.src = url;
}

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);
  return reduced;
}

/* ─── Reusable Realistic Microcentrifuge Tube ─────────────── */

const TUBE_BODY_PATH =
  "M 14 26 L 46 26 L 46 70 Q 46 80 41 90 L 32 108 Q 30 112 28 108 L 19 90 Q 14 80 14 70 Z";
const TUBE_INNER_TOP = 28;
const TUBE_INNER_BOTTOM = 110;
const TUBE_INNER_HEIGHT = TUBE_INNER_BOTTOM - TUBE_INNER_TOP;

const DOT_COORDS: [number, number][] = [
  [24, 0.22],
  [36, 0.16],
  [29, 0.34],
  [20, 0.44],
  [40, 0.38],
  [32, 0.54],
  [24, 0.62],
  [36, 0.68],
  [30, 0.78],
  [28, 0.88],
];

function EppendorfTube({
  x,
  y,
  clipId,
  gradId,
  fillPct,
  alpha,
  particles = 0,
  tint = "violet",
  title,
  subtitle,
  extraLine,
  scale = 1,
  showTicks = true,
}: {
  x: number;
  y: number;
  clipId: string;
  gradId: string;
  fillPct: number; // 0..100
  alpha: number; // 0..1
  particles?: number;
  tint?: "violet" | "solvent" | "blue";
  title: string;
  subtitle?: string;
  extraLine?: string;
  scale?: number;
  showTicks?: boolean;
}) {
  const safeFill = Math.max(0, Math.min(92, fillPct));
  const liqH = (safeFill / 100) * TUBE_INNER_HEIGHT;
  const liqY = TUBE_INNER_BOTTOM - liqH;
  // Width at meniscus height narrows in the conical lower section
  const meniscusHalfW =
    liqY <= 70 ? 15.2 : Math.max(3, 15.2 * (1 - (liqY - 70) / 44));

  const stops =
    tint === "solvent"
      ? ["#BAE6FD", "#38BDF8"]
      : tint === "blue"
        ? ["#60A5FA", "#2563EB"]
        : ["#9333EA", "#5B21B6"];
  const meniscusColor =
    tint === "solvent" ? "#E0F2FE" : tint === "blue" ? "#BFDBFE" : "#E9D5FF";

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <defs>
        <clipPath id={clipId}>
          <path d={TUBE_BODY_PATH} />
        </clipPath>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={stops[0]} stopOpacity={Math.max(0.14, alpha * 0.88)} />
          <stop offset="100%" stopColor={stops[1]} stopOpacity={Math.max(0.18, alpha)} />
        </linearGradient>
      </defs>

      {/* Soft ground shadow beneath conical tip */}
      <ellipse cx="30" cy="114.5" rx="11" ry="2.2" fill="#1A2B6B" opacity="0.08" />

      {/* Back glass tint */}
      <path d={TUBE_BODY_PATH} fill="#F8FAFC" />

      {/* Hinged Snap Cap + Open Hinge Tab */}
      <path
        d="M 10 15 Q 5 11 4 6 Q 3 2 7 3 Q 11 5 12 13 Z"
        fill="#E2E8F0"
        stroke="#0F172A"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <rect
        x="10"
        y="12.5"
        width="40"
        height="7.5"
        rx="2.5"
        fill="#F1F5F9"
        stroke="#0F172A"
        strokeWidth="2"
      />
      <rect
        x="12"
        y="20"
        width="36"
        height="6"
        rx="1"
        fill="#FFFFFF"
        stroke="#0F172A"
        strokeWidth="1.9"
      />
      {/* Cap grip highlight */}
      <line
        x1="15"
        y1="15.2"
        x2="45"
        y2="15.2"
        stroke="#FFFFFF"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.9"
      />

      {/* Clipped liquid & solute dots */}
      <g clipPath={`url(#${clipId})`}>
        {liqH > 0.5 && (
          <>
            <rect
              x="12"
              y={liqY}
              width="36"
              height={liqH + 4}
              fill={`url(#${gradId})`}
              style={{
                transition: "y 380ms cubic-bezier(0.22, 1, 0.36, 1), height 380ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            />
            {/* Top meniscus ellipse */}
            <ellipse
              cx="30"
              cy={liqY}
              rx={meniscusHalfW}
              ry="2.6"
              fill={meniscusColor}
              opacity={Math.max(0.45, Math.min(0.9, alpha + 0.15))}
              style={{
                transition: "cy 380ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            />
            <ellipse
              cx="30"
              cy={liqY}
              rx={meniscusHalfW}
              ry="2.6"
              fill="none"
              stroke={stops[1]}
              strokeWidth="0.9"
              opacity={Math.max(0.25, alpha * 0.7)}
              style={{
                transition: "cy 380ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            />
            {/* Suspended solute micro-particles */}
            {particles > 0 &&
              DOT_COORDS.slice(0, particles).map(([dx, fracY], idx) => (
                <circle
                  key={idx}
                  cx={dx}
                  cy={liqY + 4 + Math.max(0, liqH - 10) * fracY}
                  r={idx % 3 === 0 ? 1.55 : 1.1}
                  fill="#FFFFFF"
                  opacity={Math.max(0.45, Math.min(0.88, alpha + 0.12))}
                />
              ))}
          </>
        )}

        {/* Specular vertical glass reflection streak */}
        <path
          d="M 18 28 L 18 70 Q 18 78 23 88 L 28.5 103"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.6"
          strokeLinecap="round"
          opacity="0.55"
        />
        <line
          x1="42.5"
          y1="29"
          x2="42.5"
          y2="68"
          stroke="#FFFFFF"
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.35"
        />
      </g>

      {/* Graduation tick marks */}
      {showTicks && (
        <g stroke="#475569" strokeWidth="1.15" strokeLinecap="round" opacity="0.72">
          <line x1="15" y1="38" x2="21.5" y2="38" />
          <line x1="15" y1="49" x2="19.5" y2="49" />
          <line x1="15" y1="60" x2="22" y2="60" />
          <line x1="15" y1="71" x2="19.5" y2="71" />
        </g>
      )}

      {/* Crisp outer glass contour */}
      <path
        d={TUBE_BODY_PATH}
        fill="none"
        stroke="#0F172A"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Top collar rim lip */}
      <line
        x1="10"
        y1="26"
        x2="50"
        y2="26"
        stroke="#0F172A"
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* Labels beneath tube */}
      <text
        x="30"
        y="130"
        textAnchor="middle"
        fill="#1A2B6B"
        fontSize="11.5"
        fontWeight="800"
        fontFamily="var(--font-display), Nunito, system-ui, sans-serif"
      >
        {title}
      </text>
      {subtitle && (
        <text
          x="30"
          y="144.5"
          textAnchor="middle"
          fill="#475569"
          fontSize="10.2"
          fontWeight="600"
          fontFamily="var(--font-mono), JetBrains Mono, monospace"
        >
          {subtitle}
        </text>
      )}
      {extraLine && (
        <text
          x="30"
          y="158"
          textAnchor="middle"
          fill="#64748B"
          fontSize="9.3"
          fontWeight="600"
          fontFamily="var(--font-sans), DM Sans, system-ui, sans-serif"
        >
          {extraLine}
        </text>
      )}
    </g>
  );
}

/* ─── Curved Transfer Arrow with Animated Droplet ────────── */

function TransferArrow({
  id,
  x1,
  x2,
  y,
  label,
  sublabel = "transferred",
  animate,
  delaySec = 0,
}: {
  id: string;
  x1: number;
  x2: number;
  y: number;
  label: string;
  sublabel?: string;
  animate: boolean;
  delaySec?: number;
}) {
  const midX = (x1 + x2) / 2;
  const ctrlY = y - 22;
  const pathD = `M ${x1} ${y} Q ${midX} ${ctrlY} ${x2 - 4} ${y}`;

  return (
    <g>
      <text
        x={midX}
        y={ctrlY + 2}
        textAnchor="middle"
        fill="#1A2B6B"
        fontSize="10.2"
        fontWeight="800"
        fontFamily="var(--font-mono), JetBrains Mono, monospace"
      >
        {label}
      </text>
      <path
        id={id}
        d={pathD}
        fill="none"
        stroke="#1A2B6B"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <polygon
        points={`${x2 - 8},${y - 4.2} ${x2 + 1},${y} ${x2 - 8},${y + 4.2}`}
        fill="#1A2B6B"
      />
      {animate && (
        <circle r="3.2" fill="#7C3AED" stroke="#FFFFFF" strokeWidth="0.9" opacity="0">
          <set attributeName="opacity" to="1" begin={`${delaySec}s`} />
          <animateMotion
            dur="1.8s"
            begin={`${delaySec}s`}
            repeatCount="indefinite"
            path={pathD}
          />
        </circle>
      )}
      <text
        x={midX}
        y={y + 15}
        textAnchor="middle"
        fill="#64748B"
        fontSize="9"
        fontWeight="600"
        fontStyle="italic"
        fontFamily="var(--font-sans), DM Sans, system-ui, sans-serif"
      >
        {sublabel}
      </text>
    </g>
  );
}

/* ─── Diagram Card Header Toolbar ────────────────────────── */

function DiagramToolbar({
  title,
  badge,
  onReplay,
  onDownloadPng,
  onDownloadSvg,
  extraControl,
}: {
  title: string;
  badge?: string;
  onReplay?: () => void;
  onDownloadPng: () => void;
  onDownloadSvg: () => void;
  extraControl?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-soft bg-[#F8FAFF] px-3 py-2 sm:px-3.5 sm:py-2.5">
      <div className="flex items-center gap-1.5 min-w-0">
        <span className="truncate text-[10.5px] sm:text-[11px] font-extrabold uppercase tracking-wider text-secondary">
          {title}
        </span>
        {badge && (
          <span className="shrink-0 rounded-full bg-[#EEF2FF] px-2 py-0.5 font-mono text-[10.5px] font-bold text-primary">
            {badge}
          </span>
        )}
      </div>
      <div className="flex items-center gap-1 shrink-0">
        {extraControl}
        {onReplay && (
          <button
            type="button"
            onClick={onReplay}
            aria-label="Replay dilution animation"
            title="Replay animation"
            className="inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-lg border border-border-soft bg-white text-primary transition hover:border-secondary hover:bg-surface"
          >
            <RotateCcw className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden />
          </button>
        )}
        <button
          type="button"
          onClick={onDownloadPng}
          aria-label="Download diagram as PNG image"
          title="Download PNG"
          className="inline-flex h-8 sm:h-9 items-center gap-1 rounded-lg border border-border-soft bg-white px-2 text-[11px] font-bold text-primary transition hover:border-secondary hover:bg-surface"
        >
          <FileImage className="h-3.5 w-3.5" aria-hidden />
          <span className="hidden sm:inline">PNG</span>
        </button>
        <button
          type="button"
          onClick={onDownloadSvg}
          aria-label="Download diagram as SVG vector"
          title="Download SVG"
          className="inline-flex h-8 sm:h-9 items-center gap-1 rounded-lg border border-border-soft bg-white px-2 text-[11px] font-bold text-primary transition hover:border-secondary hover:bg-surface"
        >
          <Download className="h-3.5 w-3.5" aria-hidden />
          <span className="hidden sm:inline">SVG</span>
        </button>
      </div>
    </div>
  );
}

/* ─── 1. Simple C1V1 = C2V2 Diagram ──────────────────────── */

export function SimpleDilutionDiagram({
  c1Disp,
  c1Unit,
  v1Disp,
  v1Unit,
  c2Disp,
  c2Unit,
  v2Disp,
  v2Unit,
  c1Base,
  c2Base,
  v1Ml,
  v2Ml,
  solventMl,
}: {
  c1Disp: number;
  c1Unit: string;
  v1Disp: number;
  v1Unit: string;
  c2Disp: number;
  c2Unit: string;
  v2Disp: number;
  v2Unit: string;
  c1Base: number;
  c2Base: number;
  v1Ml: number;
  v2Ml: number;
  solventMl: number;
}) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const uid = useId().replace(/:/g, "");
  const reduced = usePrefersReducedMotion();
  const [animKey, setAnimKey] = useState(0);

  const metrics = simpleFillMetrics(v1Ml, v2Ml, c1Base, c2Base);
  const ratio = c1Base > 0 ? Math.max(0, Math.min(1, c2Base / c1Base)) : 0;
  const stockDots = dilutionParticleCount(1, 10);
  const finalDots = dilutionParticleCount(ratio, 10);

  return (
    <div className="overflow-hidden rounded-2xl border border-border-soft bg-white shadow-sm">
      <DiagramToolbar
        title="Live Dilution Diagram"
        badge={metrics.df > 0 ? `DF = ${fmt(metrics.df)}×` : undefined}
        onReplay={() => setAnimKey((k) => k + 1)}
        onDownloadPng={() => exportPngFile(svgRef.current, "pharmacode-dilution-diagram.png")}
        onDownloadSvg={() => exportSvgFile(svgRef.current, "pharmacode-dilution-diagram.svg")}
      />
      <div className="p-3 sm:p-4">
        <svg
          ref={svgRef}
          key={animKey}
          viewBox="0 0 360 194"
          role="img"
          aria-label={`Dilute ${fmt(v1Disp)} ${v1Unit} of ${fmt(c1Disp)} ${c1Unit} stock with ${fmt(Math.max(0, solventMl))} mL solvent to make ${fmt(v2Disp)} ${v2Unit} of ${fmt(c2Disp)} ${c2Unit}`}
          className="w-full h-auto max-w-[440px] mx-auto block"
        >
          {/* Left: Stock microcentrifuge tube */}
          <EppendorfTube
            x={32}
            y={10}
            clipId={`${uid}-s-clip`}
            gradId={`${uid}-s-grad`}
            fillPct={metrics.stockFillPct}
            alpha={metrics.stockAlpha}
            particles={stockDots}
            tint="violet"
            title={`C₁ = ${fmt(c1Disp)} ${c1Unit}`}
            subtitle={`V₁ = ${fmt(v1Disp)} ${v1Unit}`}
            extraLine="Stock solution"
          />

          {/* Middle: Transfer arrow + solvent badge */}
          <TransferArrow
            id={`${uid}-s-arr`}
            x1={108}
            x2={232}
            y={76}
            label={`+ ${fmt(Math.max(0, solventMl))} mL`}
            sublabel="add solvent to mark"
            animate={!reduced}
          />
          <text
            x="170"
            y="106"
            textAnchor="middle"
            fill="#4C6EF5"
            fontSize="11.5"
            fontWeight="800"
            fontFamily="var(--font-display), Nunito, system-ui, sans-serif"
          >
            =
          </text>
          <text
            x="170"
            y="121"
            textAnchor="middle"
            fill="#64748B"
            fontSize="9.2"
            fontWeight="700"
            fontFamily="var(--font-mono), JetBrains Mono, monospace"
          >
            C₁V₁ = C₂V₂
          </text>

          {/* Right: Diluted target microcentrifuge tube */}
          <EppendorfTube
            x={252}
            y={10}
            clipId={`${uid}-f-clip`}
            gradId={`${uid}-f-grad`}
            fillPct={metrics.finalFillPct}
            alpha={metrics.finalAlpha}
            particles={finalDots}
            tint="violet"
            title={`C₂ = ${fmt(c2Disp)} ${c2Unit}`}
            subtitle={`V₂ = ${fmt(v2Disp)} ${v2Unit}`}
            extraLine="Final solution"
          />
        </svg>
        <p className="mt-2 text-center text-[11.5px] font-medium text-text-muted">
          Liquid height scales with volume; color shade &amp; particles scale with concentration.
        </p>
      </div>
    </div>
  );
}

/* ─── 2. Serial Dilution Ladder Diagram ──────────────────── */

export function SerialDilutionDiagram({
  startConc,
  concUnit,
  stepDf,
  volUnit,
  rows,
}: {
  startConc: number;
  concUnit: string;
  stepDf: number;
  volUnit: string;
  rows: SerialStep[];
}) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const uid = useId().replace(/:/g, "");
  const reduced = usePrefersReducedMotion();
  const [animKey, setAnimKey] = useState(0);
  const [layout, setLayout] = useState<"ladder" | "grid">("ladder");
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(max-width: 639px)");
    setIsMobile(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const totalTubes = rows.length + 1;
  // Auto-wrap rows so there is NEVER a horizontal scrollbar on PC or Android
  const maxPerRow = isMobile ? (totalTubes <= 3 ? totalTubes : 3) : Math.min(totalTubes, 6);
  const colStep = isMobile ? 104 : 112;
  const rowStep = 186;
  const padX = 12;
  const numRows = Math.ceil(totalTubes / maxPerRow);
  const colsInFirstRow = Math.min(totalTubes, maxPerRow);
  const svgW = Math.max(300, padX * 2 + (colsInFirstRow - 1) * colStep + 60);
  const svgH = numRows * rowStep + 10;
  const totalDf = rows[rows.length - 1]?.cumulativeDf ?? 1;
  const transferVol = rows[0]?.transferVol ?? 0;

  const allTubes = [
    {
      step: 0,
      ratio: "Initial",
      conc: formatSmartConc(startConc, concUnit).text,
      diluent: "",
      alpha: liquidAlpha(1, 0.14),
      dots: dilutionParticleCount(1, 9),
    },
    ...rows.map((r) => {
      const frac = startConc > 0 ? r.concentration / startConc : 0;
      return {
        step: r.step,
        ratio: formatDilutionRatio(stepDf, r.step, r.cumulativeDf),
        conc: formatSmartConc(r.concentration, concUnit).text,
        diluent: `${fmt(r.diluentVol)} ${volUnit} diluent`,
        alpha: liquidAlpha(frac, 0.14),
        dots: dilutionParticleCount(frac, 9),
      };
    }),
  ];

  return (
    <div className="overflow-hidden rounded-2xl border border-border-soft bg-white shadow-sm">
      <DiagramToolbar
        title="Serial Ladder"
        badge={`Final 1:${fmt(totalDf)}`}
        onReplay={() => setAnimKey((k) => k + 1)}
        onDownloadPng={() => exportPngFile(svgRef.current, "pharmacode-serial-dilution.png")}
        onDownloadSvg={() => exportSvgFile(svgRef.current, "pharmacode-serial-dilution.svg")}
        extraControl={
          <button
            type="button"
            onClick={() => setLayout((l) => (l === "ladder" ? "grid" : "ladder"))}
            aria-label={layout === "ladder" ? "Switch to wrapped card view" : "Switch to connected ladder view"}
            title={layout === "ladder" ? "Card grid" : "Connected ladder"}
            className="inline-flex h-8 sm:h-9 items-center gap-1 rounded-lg border border-border-soft bg-white px-2 text-[11px] font-bold text-primary transition hover:border-secondary hover:bg-surface"
          >
            {layout === "ladder" ? (
              <>
                <LayoutGrid className="h-3.5 w-3.5" aria-hidden />
                <span className="hidden sm:inline">Grid</span>
              </>
            ) : (
              <>
                <MoveHorizontal className="h-3.5 w-3.5" aria-hidden />
                <span className="hidden sm:inline">Ladder</span>
              </>
            )}
          </button>
        }
      />

      {layout === "ladder" ? (
        <div className="px-2 py-3 sm:px-3.5 sm:py-4">
          <svg
            ref={svgRef}
            key={`${animKey}-${maxPerRow}`}
            viewBox={`0 0 ${svgW} ${svgH}`}
            role="img"
            aria-label={`Serial dilution ladder from Initial ${formatSmartConc(startConc, concUnit).text} through ${rows.length} steps to 1:${fmt(totalDf)}`}
            className="w-full h-auto block mx-auto"
          >
            {allTubes.map((t, i) => {
              const r = Math.floor(i / maxPerRow);
              const c = i % maxPerRow;
              const itemsInRow = Math.min(maxPerRow, totalTubes - r * maxPerRow);
              const rowWidth = (itemsInRow - 1) * colStep + 60;
              const rowStartX = (svgW - rowWidth) / 2;
              const x = rowStartX + c * colStep;
              const y = 8 + r * rowStep;
              const hasNextInSameRow = i < allTubes.length - 1 && c < maxPerRow - 1;
              const continuesToNextRow = i < allTubes.length - 1 && c === maxPerRow - 1;

              return (
                <g key={t.step}>
                  <EppendorfTube
                    x={x}
                    y={y}
                    clipId={`${uid}-ser-clip-${t.step}`}
                    gradId={`${uid}-ser-grad-${t.step}`}
                    fillPct={76}
                    alpha={t.alpha}
                    particles={t.dots}
                    tint="violet"
                    title={t.ratio}
                    subtitle={t.conc}
                    extraLine={t.diluent || undefined}
                  />
                  {hasNextInSameRow && (
                    <TransferArrow
                      id={`${uid}-ser-arr-${t.step}`}
                      x1={x + 52}
                      x2={x + colStep + 2}
                      y={y + 62}
                      label={`${fmt(transferVol)} ${volUnit}`}
                      sublabel="transferred"
                      animate={!reduced}
                      delaySec={i * 0.24}
                    />
                  )}
                  {continuesToNextRow && (
                    <g>
                      <path
                        d={`M ${x + 52} ${y + 62} Q ${svgW - 6} ${y + 62} ${svgW - 6} ${y + 116} L ${svgW - 6} ${y + 170} Q ${svgW - 6} ${y + 180} ${svgW - 18} ${y + 180} L 18 ${y + 180} Q 6 ${y + 180} 6 ${y + 190} L 6 ${y + rowStep + 56} Q 6 ${y + rowStep + 62} 14 ${y + rowStep + 62}`}
                        fill="none"
                        stroke="#94A3B8"
                        strokeWidth="1.5"
                        strokeDasharray="4 4"
                      />
                      <text
                        x={svgW / 2}
                        y={y + 176}
                        textAnchor="middle"
                        fill="#4C6EF5"
                        fontSize="9"
                        fontWeight="700"
                        fontFamily="var(--font-mono), JetBrains Mono, monospace"
                      >
                        ↳ transfer {fmt(transferVol)} {volUnit} to next row
                      </text>
                    </g>
                  )}
                </g>
              );
            })}
          </svg>
        </div>
      ) : (
        <div className="p-3.5 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {allTubes.map((t) => (
            <div
              key={t.step}
              className="flex flex-col items-center rounded-xl border border-border-soft bg-[#F8FAFF] p-2.5"
            >
              <svg
                viewBox="0 0 60 120"
                className="w-16 h-28 block"
                aria-hidden
              >
                <EppendorfTube
                  x={0}
                  y={2}
                  clipId={`${uid}-grid-clip-${t.step}`}
                  gradId={`${uid}-grid-grad-${t.step}`}
                  fillPct={76}
                  alpha={t.alpha}
                  particles={t.dots}
                  tint="violet"
                  title=""
                />
              </svg>
              <span className="mt-1 font-display text-[13px] font-black text-primary">
                {t.ratio}
              </span>
              <span className="font-mono text-[11.5px] font-bold text-secondary">
                {t.conc}
              </span>
              {t.diluent ? (
                <span className="mt-0.5 text-[10.5px] text-text-muted text-center">
                  {fmt(transferVol)} {volUnit} + {t.diluent}
                </span>
              ) : (
                <span className="mt-0.5 text-[10.5px] text-text-muted">
                  Starting stock
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─── 3. Reverse Dilution Visual Diagram ─────────────────── */

export function ReverseDilutionDiagram({
  c1,
  c2,
  v1,
  vs,
  v2,
  concUnit,
  volUnit,
  df,
}: {
  c1: number;
  c2: number;
  v1: number;
  vs: number;
  v2: number;
  concUnit: string;
  volUnit: string;
  df: number;
}) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const uid = useId().replace(/:/g, "");
  const maxV = Math.max(v2, 1e-9);
  const stockH = Math.max(18, Math.min(82, (v1 / maxV) * 82));
  const solvH = vs <= 0 ? 0 : Math.max(16, Math.min(82, (vs / maxV) * 82));
  const finalAlpha = liquidAlpha(c1 > 0 ? c2 / c1 : 0, 0.16);

  return (
    <div className="overflow-hidden rounded-2xl border border-border-soft bg-white shadow-sm">
      <DiagramToolbar
        title="Mixture Visualization"
        badge={`DF = ${fmt(df)}×`}
        onDownloadPng={() => exportPngFile(svgRef.current, "pharmacode-reverse-dilution.png")}
        onDownloadSvg={() => exportSvgFile(svgRef.current, "pharmacode-reverse-dilution.svg")}
      />
      <div className="p-3 sm:p-4">
        <svg
          ref={svgRef}
          viewBox="0 0 380 184"
          role="img"
          aria-label={`Mixing ${fmt(v1)} ${volUnit} stock with ${fmt(vs)} ${volUnit} solvent gives ${fmt(v2)} ${volUnit} at ${fmt(c2)} ${concUnit}`}
          className="w-full h-auto max-w-[440px] mx-auto block"
        >
          <EppendorfTube
            x={16}
            y={8}
            clipId={`${uid}-r1`}
            gradId={`${uid}-rg1`}
            fillPct={stockH}
            alpha={0.9}
            particles={8}
            tint="violet"
            title="Stock"
            subtitle={`${fmt(v1)} ${volUnit}`}
            extraLine={`${fmt(c1)} ${concUnit}`}
          />
          <text x="102" y="80" textAnchor="middle" fill="#4C6EF5" fontSize="22" fontWeight="800">
            +
          </text>
          <EppendorfTube
            x={128}
            y={8}
            clipId={`${uid}-r2`}
            gradId={`${uid}-rg2`}
            fillPct={solvH}
            alpha={0.62}
            tint="solvent"
            title="Solvent"
            subtitle={`${fmt(vs)} ${volUnit}`}
            extraLine="Diluent"
          />
          <text x="218" y="80" textAnchor="middle" fill="#1A2B6B" fontSize="20" fontWeight="800">
            →
          </text>
          <EppendorfTube
            x={250}
            y={8}
            clipId={`${uid}-r3`}
            gradId={`${uid}-rg3`}
            fillPct={82}
            alpha={finalAlpha}
            particles={dilutionParticleCount(c1 > 0 ? c2 / c1 : 0, 9)}
            tint="violet"
            title="Final"
            subtitle={`${fmt(v2)} ${volUnit}`}
            extraLine={`${fmt(c2)} ${concUnit}`}
          />
        </svg>
      </div>
    </div>
  );
}

/* ─── 4. Make Solution Visual Diagram ────────────────────── */

export function MakeSolutionDiagram({
  massLabel,
  volLabel,
  concLabel,
}: {
  massLabel: string;
  volLabel: string;
  concLabel: string;
}) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const uid = useId().replace(/:/g, "");

  return (
    <div className="overflow-hidden rounded-2xl border border-border-soft bg-white shadow-sm">
      <DiagramToolbar
        title="Preparation Diagram"
        badge={concLabel}
        onDownloadPng={() => exportPngFile(svgRef.current, "pharmacode-make-solution.png")}
        onDownloadSvg={() => exportSvgFile(svgRef.current, "pharmacode-make-solution.svg")}
      />
      <div className="p-3 sm:p-4">
        <svg
          ref={svgRef}
          viewBox="0 0 380 176"
          role="img"
          aria-label={`Dissolve ${massLabel} solid solute in solvent up to ${volLabel} to obtain ${concLabel}`}
          className="w-full h-auto max-w-[440px] mx-auto block"
        >
          {/* Weigh boat with solid powder */}
          <g transform="translate(20, 42)">
            <path
              d="M 4 38 L 16 62 L 64 62 L 76 38 Z"
              fill="#F1F5F9"
              stroke="#0F172A"
              strokeWidth="2.1"
              strokeLinejoin="round"
            />
            <path
              d="M 20 50 Q 40 28 60 50 Z"
              fill="#DDD6FE"
              stroke="#6D28D9"
              strokeWidth="1.6"
            />
            <circle cx="34" cy="44" r="1.4" fill="#6D28D9" />
            <circle cx="44" cy="42" r="1.2" fill="#7C3AED" />
            <circle cx="40" cy="47" r="1.1" fill="#6D28D9" />
            <text
              x="40"
              y="88"
              textAnchor="middle"
              fill="#1A2B6B"
              fontSize="11.5"
              fontWeight="800"
            >
              Solid solute
            </text>
            <text
              x="40"
              y="103"
              textAnchor="middle"
              fill="#475569"
              fontSize="10.2"
              fontWeight="700"
              fontFamily="var(--font-mono), JetBrains Mono, monospace"
            >
              {massLabel}
            </text>
          </g>

          <text x="118" y="88" textAnchor="middle" fill="#4C6EF5" fontSize="22" fontWeight="800">
            +
          </text>

          {/* Solvent tube */}
          <EppendorfTube
            x={140}
            y={8}
            clipId={`${uid}-m1`}
            gradId={`${uid}-mg1`}
            fillPct={78}
            alpha={0.62}
            tint="solvent"
            title="Solvent"
            subtitle={`to ${volLabel}`}
            extraLine="Top up mark"
          />

          <text x="226" y="88" textAnchor="middle" fill="#1A2B6B" fontSize="20" fontWeight="800">
            →
          </text>

          {/* Dissolved primary stock */}
          <EppendorfTube
            x={256}
            y={8}
            clipId={`${uid}-m2`}
            gradId={`${uid}-mg2`}
            fillPct={80}
            alpha={0.86}
            particles={10}
            tint="violet"
            title="Prepared Stock"
            subtitle={concLabel}
            extraLine={volLabel}
          />
        </svg>
      </div>
    </div>
  );
}
