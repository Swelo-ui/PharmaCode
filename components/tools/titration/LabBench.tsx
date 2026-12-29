"use client";
import React from "react";
import { Volume2, VolumeX } from "lucide-react";
import {
  type FlaskVisualState,
  type TitrationExperiment,
  clamp,
} from "@/lib/tools/titration";

interface LabBenchProps {
  exp: TitrationExperiment;
  volumeAdded: number; // 0 to 50 mL
  flaskState: FlaskVisualState;
  isDripping: boolean;
  dripSpeed: 1 | 2 | 4;
  isSwirling: boolean;
  dropPulse: number; // increments every time a drop lands
  liveY: number;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

/**
 * High-detail animated SVG volumetric titration bench:
 * - Beveled cast-iron retort stand, chrome rod, rubber-lined bosshead & jaws
 * - Glass funnel + 50 mL Class A burette with inner/outer wall highlights
 * - Interactive 2.5x Optical Meniscus Loupe (LOWER vs UPPER edge hairline)
 * - Rotating PTFE stopcock plug with visible bore hole + hanging tip droplet
 * - Dynamic drop fall distance landing precisely on rising liquid surface
 * - Continuous glistening stream at 4x drip speed
 * - Conical flask with tilted vortex, impact splash crown, expanding ripple,
 *   transient downward color plume near endpoint, and CO2 effervescence bubbles
 * - Warm steam wisps for heated oxalic acid (60–70°C)
 */
export function LabBench({
  exp,
  volumeAdded,
  flaskState,
  isDripping,
  dripSpeed,
  isSwirling,
  dropPulse,
  liveY,
  soundEnabled,
  onToggleSound,
}: LabBenchProps) {
  const clampedVol = clamp(volumeAdded, 0, 50);

  // Burette geometry: 0 mL at y=74, 50 mL at y=224 (3 px per mL)
  const buretteTopY = 74;
  const buretteBottomY = 224;
  const buretteHeight = buretteBottomY - buretteTopY;
  const meniscusY = buretteTopY + (clampedVol / 50) * buretteHeight;
  const liquidHeight = Math.max(0, buretteBottomY - meniscusY);

  // Conical flask liquid height rises realistically with added volume
  const baseFill = 0.4;
  const fillFrac = clamp(baseFill + (clampedVol / 50) * 0.44, 0.38, 0.86);
  const flaskLiquidTopY = 398 - fillFrac * 62; // ~345..374
  const flaskHalfWidth = clamp(
    26 + ((flaskLiquidTopY - 326) / 72) * 28,
    24,
    54
  );

  // Exact drop fall distance from nozzle tip (y=295) to liquid surface
  const tipY = 295;
  const fallDist = Math.max(38, Math.round(flaskLiquidTopY - tipY));

  const isColoredBurette = exp.titrant.isColored;
  const buretteLiquidFill = isColoredBurette
    ? "url(#kmno4Grad)"
    : "url(#clearBuretteGrad)";
  const dropColor = isColoredBurette ? "#9333EA" : "#60A5FA";
  const plumeColor =
    flaskState.phase === "approaching"
      ? exp.indicator.endpointColor
      : isColoredBurette
        ? "rgba(126, 34, 206, 0.68)"
        : exp.indicator.endpointColor;

  // Show effervescence CO2 bubbles for Na2CO3 + HCl and Oxalic Acid + KMnO4
  const showBubbles =
    (exp.id === "na2co3-hcl" || exp.id === "oxalic-kmno4") &&
    clampedVol > 0.1 &&
    flaskState.phase !== "over";

  // Keep meniscus loupe smoothly inside vertical bounds
  const loupeY = clamp(meniscusY, 92, 212);
  const isStream = isDripping && dripSpeed === 4;

  // Meniscus curve depth (positive = concave lower, negative = convex/dark upper)
  const curveDepth = exp.titrant.meniscus === "UPPER" ? -4.2 : 5.2;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-border-soft bg-gradient-to-b from-[#F1F5FF] via-[#F9FBFF] to-[#E8EFFD] p-3 sm:p-4 shadow-sm">
      {/* Subtle Top Readout Pills + Audio Toggle */}
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-border-soft bg-white/95 px-2.5 py-1 text-[11px] font-bold text-primary shadow-sm">
          <span
            className={`h-2 w-2 rounded-full ${
              flaskState.phase === "endpoint"
                ? "bg-[#10B981] animate-pulse"
                : flaskState.phase === "over"
                  ? "bg-[#DC2626]"
                  : flaskState.phase === "approaching"
                    ? "bg-[#F59E0B] animate-pulse"
                    : "bg-secondary"
            }`}
          />
          <span className="font-mono">{clampedVol.toFixed(2)} mL</span>
          <span className="font-sans font-medium text-text-muted">added</span>
        </div>

        <div className="flex items-center gap-1.5">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-border-soft bg-white/95 px-2.5 py-1 text-[11px] font-bold text-primary shadow-sm">
            <span className="font-sans font-medium text-text-muted">
              {exp.type === "acid-base" ? "pH" : "E"}:
            </span>
            <span className="font-mono text-secondary">
              {exp.type === "acid-base"
                ? liveY.toFixed(2)
                : `${Math.round(liveY)} mV`}
            </span>
          </div>
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? "Mute drop sound" : "Enable drop sound"}
            title={soundEnabled ? "Drop sound ON" : "Drop sound OFF"}
            className={`inline-flex h-7 w-7 items-center justify-center rounded-full border transition ${
              soundEnabled
                ? "border-secondary bg-secondary text-white shadow-sm"
                : "border-border-soft bg-white/95 text-text-muted hover:border-secondary hover:text-primary"
            }`}
          >
            {soundEnabled ? (
              <Volume2 className="h-3.5 w-3.5" aria-hidden />
            ) : (
              <VolumeX className="h-3.5 w-3.5" aria-hidden />
            )}
          </button>
        </div>
      </div>

      {/* High-Detail Responsive Animated SVG Apparatus */}
      <div className="mx-auto w-full max-w-[360px] select-none">
        <svg
          viewBox="0 0 340 436"
          className="h-auto w-full overflow-visible"
          role="img"
          aria-label={`${exp.title} virtual titration bench showing 50 mL burette at ${clampedVol.toFixed(2)} mL and conical flask`}
        >
          <defs>
            {/* Layered Glass Reflection */}
            <linearGradient id="glassWall" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.82)" />
              <stop offset="16%" stopColor="rgba(255,255,255,0.18)" />
              <stop offset="48%" stopColor="rgba(255,255,255,0.04)" />
              <stop offset="82%" stopColor="rgba(148,163,184,0.12)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.72)" />
            </linearGradient>

            <linearGradient id="clearBuretteGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.82" />
              <stop offset="32%" stopColor="#E0F2FE" stopOpacity="0.65" />
              <stop offset="68%" stopColor="#DBEAFE" stopOpacity="0.58" />
              <stop offset="100%" stopColor="#60A5FA" stopOpacity="0.84" />
            </linearGradient>

            <linearGradient id="kmno4Grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3B0764" stopOpacity="0.98" />
              <stop offset="35%" stopColor="#9333EA" stopOpacity="0.92" />
              <stop offset="65%" stopColor="#A855F7" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#4C1D95" stopOpacity="0.98" />
            </linearGradient>

            <linearGradient id="standChrome" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#334155" />
              <stop offset="35%" stopColor="#94A3B8" />
              <stop offset="65%" stopColor="#475569" />
              <stop offset="100%" stopColor="#0F172A" />
            </linearGradient>

            <linearGradient id="baseCast" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#334155" />
              <stop offset="100%" stopColor="#0F172A" />
            </linearGradient>

            <radialGradient id="plumeGrad" cx="50%" cy="15%" r="85%">
              <stop offset="0%" stopColor={plumeColor} stopOpacity="0.95" />
              <stop offset="60%" stopColor={plumeColor} stopOpacity="0.45" />
              <stop offset="100%" stopColor={plumeColor} stopOpacity="0" />
            </radialGradient>

            {/* Bench Ambient Shadow */}
            <radialGradient id="benchGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#1A2B6B" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#1A2B6B" stopOpacity="0" />
            </radialGradient>

            <filter id="tileShadow" x="-12%" y="-20%" width="124%" height="160%">
              <feDropShadow
                dx="0"
                dy="4"
                stdDeviation="5"
                floodColor="#1A2B6B"
                floodOpacity="0.16"
              />
            </filter>

            <filter id="loupeShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow
                dx="0"
                dy="3"
                stdDeviation="4"
                floodColor="#1A2B6B"
                floodOpacity="0.18"
              />
            </filter>

            {/* Clip Path for Conical Flask Liquid */}
            <clipPath id="flaskInteriorClip">
              <path d="M148 308 L148 326 L108 389 Q104 398 116 398 L204 398 Q216 398 212 389 L172 326 L172 308 Z" />
            </clipPath>

            {/* Clip Path for Meniscus Optical Loupe */}
            <clipPath id="loupeClip">
              <circle cx="236" cy={loupeY} r="28" />
            </clipPath>
          </defs>

          {/* Soft Ground Reflection */}
          <ellipse cx="160" cy="418" rx="118" ry="8" fill="url(#benchGlow)" />

          {/* ── Cast-Iron Retort Stand Base & Vertical Chrome Rod ── */}
          <path
            d="M36 406 L256 406 L262 415 Q262 418 258 418 L34 418 Q30 418 30 415 Z"
            fill="url(#baseCast)"
          />
          <line x1="38" y1="408" x2="254" y2="408" stroke="#64748B" strokeWidth="1" opacity="0.5" />
          {/* Rod collar nut */}
          <rect x="57" y="399" width="16" height="8" rx="2" fill="#334155" />
          <rect x="61" y="28" width="8" height="372" rx="3" fill="url(#standChrome)" />
          <circle cx="65" cy="28" r="4" fill="#64748B" />

          {/* Lower Rubber-Lined Burette Clamp (positioned cleanly at y=156, between 20 & 30 mL) */}
          <rect x="55" y="152" width="20" height="16" rx="3" fill="#1A2B6B" />
          <rect x="49" y="158" width="6" height="4" rx="1" fill="#94A3B8" />
          <rect x="75" y="157" width="69" height="6" rx="2" fill="url(#standChrome)" />
          {/* Rubber grip jaws */}
          <path
            d="M142 150 C139 150 139 169 142 169 L149 169 L149 150 Z"
            fill="#0F172A"
          />
          <path
            d="M178 150 C181 150 181 169 178 169 L171 169 L171 150 Z"
            fill="#0F172A"
          />
          {/* Jaw tension ring highlight */}
          <line x1="145" y1="152" x2="145" y2="167" stroke="#475569" strokeWidth="1" />
          <line x1="175" y1="152" x2="175" y2="167" stroke="#475569" strokeWidth="1" />

          {/* Upper Stabilizer Clamp */}
          <rect x="56" y="88" width="18" height="12" rx="3" fill="#1A2B6B" />
          <rect x="74" y="92" width="70" height="4.5" rx="2" fill="#64748B" />

          {/* ── Glass Funnel on Top ── */}
          <path
            d="M139 16 L181 16 L165 43 L165 56 L155 56 L155 43 Z"
            fill="url(#glassWall)"
            stroke="#475569"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <ellipse cx="160" cy="16" rx="21" ry="3.2" fill="rgba(241,245,249,0.7)" stroke="#64748B" strokeWidth="1.2" />

          {/* ── Class A 50 mL Burette Body ── */}
          <rect
            x="148"
            y="56"
            width="24"
            height="176"
            rx="2"
            fill="rgba(255,255,255,0.62)"
            stroke="#334155"
            strokeWidth="1.8"
          />

          {/* Liquid Column */}
          <rect
            x="149.5"
            y={meniscusY}
            width="21"
            height={liquidHeight + 8}
            fill={buretteLiquidFill}
            style={{ transition: "y 160ms ease-out, height 160ms ease-out" }}
          />

          {/* Real Curved Meniscus Edge */}
          {clampedVol < 50 && (
            <path
              d={`M149.5 ${meniscusY} Q160 ${meniscusY + curveDepth} 170.5 ${meniscusY}`}
              fill={isColoredBurette ? "rgba(88,28,135,0.45)" : "rgba(191,219,254,0.55)"}
              stroke={isColoredBurette ? "#3B0764" : "#2563EB"}
              strokeWidth="2.1"
              style={{ transition: "d 160ms ease-out" }}
            />
          )}

          {/* Crisp Left & Right Glass Specular Highlights */}
          <rect x="151.5" y="58" width="3" height="172" fill="#FFFFFF" opacity="0.45" pointerEvents="none" />
          <rect x="167.5" y="58" width="1.6" height="172" fill="#FFFFFF" opacity="0.32" pointerEvents="none" />
          <rect x="149.5" y="58" width="21" height="172" fill="url(#glassWall)" pointerEvents="none" />

          {/* Graduation Marks (0 to 50 mL) */}
          {Array.from({ length: 51 }).map((_, ml) => {
            const y = buretteTopY + (ml / 50) * buretteHeight;
            const isMajor = ml % 10 === 0;
            const isMid = ml % 5 === 0 && !isMajor;
            return (
              <g key={ml}>
                <line
                  x1="149"
                  y1={y}
                  x2={isMajor ? 160.5 : isMid ? 156 : 153}
                  y2={y}
                  stroke={isColoredBurette && y >= meniscusY ? "#FAF5FF" : "#1E293B"}
                  strokeWidth={isMajor ? 1.25 : 0.65}
                  opacity={isMajor ? 0.92 : 0.62}
                />
                {isMajor && (
                  <text
                    x="144"
                    y={y + 3.1}
                    textAnchor="end"
                    fontSize="8.5"
                    fontWeight="800"
                    fill="#1E293B"
                    stroke="#F4F7FF"
                    strokeWidth="2.8"
                    paintOrder="stroke"
                    fontFamily="var(--font-jetbrains-mono), monospace"
                  >
                    {ml}
                  </text>
                )}
              </g>
            );
          })}

          {/* Eye-Level Parallax Guide Line */}
          <line
            x1="112"
            y1={meniscusY}
            x2="208"
            y2={meniscusY}
            stroke={isColoredBurette ? "#9333EA" : "#4C6EF5"}
            strokeWidth="1.05"
            strokeDasharray="3 2"
            opacity="0.7"
            style={{ transition: "y1 160ms ease-out, y2 160ms ease-out" }}
          />

          {/* ── 2.5× Optical Meniscus Loupe (Live Reading Aid) ── */}
          <g filter="url(#loupeShadow)" style={{ transition: "transform 160ms ease-out" }}>
            {/* Connecting pointer */}
            <line
              x1="173"
              y1={meniscusY}
              x2="209"
              y2={loupeY}
              stroke={isColoredBurette ? "#9333EA" : "#4C6EF5"}
              strokeWidth="1.2"
              strokeDasharray="2 2"
            />
            {/* Loupe background */}
            <circle
              cx="236"
              cy={loupeY}
              r="28"
              fill="#FFFFFF"
              stroke={isColoredBurette ? "#9333EA" : "#4C6EF5"}
              strokeWidth="2"
            />
            {/* Magnified inside view */}
            <g clipPath="url(#loupeClip)">
              {/* Zoomed glass tube */}
              <rect x="218" y={loupeY - 30} width="36" height="60" fill="#F8FAFC" />
              {/* Zoomed liquid below meniscus */}
              <rect
                x="218"
                y={loupeY}
                width="36"
                height="34"
                fill={isColoredBurette ? "#7E22CE" : "#93C5FD"}
                opacity={isColoredBurette ? 0.88 : 0.72}
              />
              {/* Zoomed curve */}
              <path
                d={`M218 ${loupeY} Q236 ${loupeY + (exp.titrant.meniscus === "UPPER" ? -10 : 11)} 254 ${loupeY}`}
                fill={isColoredBurette ? "#581C87" : "#BFDBFE"}
                stroke={isColoredBurette ? "#3B0764" : "#1D4ED8"}
                strokeWidth="2.4"
              />
              {/* Zoomed tick lines */}
              {[-18, -9, 0, 9, 18].map((dy) => (
                <line
                  key={dy}
                  x1="218"
                  y1={loupeY + dy}
                  x2={dy === 0 ? 236 : 228}
                  y2={loupeY + dy}
                  stroke={dy >= 0 && isColoredBurette ? "#FFFFFF" : "#334155"}
                  strokeWidth={dy === 0 ? 1.4 : 0.9}
                  opacity="0.7"
                />
              ))}
              {/* Exact horizontal eye-level hairline */}
              <line
                x1="208"
                y1={loupeY + (exp.titrant.meniscus === "UPPER" ? -5 : 5.5)}
                x2="264"
                y2={loupeY + (exp.titrant.meniscus === "UPPER" ? -5 : 5.5)}
                stroke="#DC2626"
                strokeWidth="1.2"
                strokeDasharray="3 1.5"
              />
            </g>
            {/* Outer gloss rim */}
            <circle
              cx="236"
              cy={loupeY}
              r="28"
              fill="none"
              stroke={isColoredBurette ? "#9333EA" : "#4C6EF5"}
              strokeWidth="2"
            />
            {/* Compact numeric badge under loupe */}
            <rect
              x="202"
              y={loupeY + 23}
              width="68"
              height="19"
              rx="6"
              fill="#1A2B6B"
            />
            <text
              x="236"
              y={loupeY + 35.5}
              textAnchor="middle"
              fontSize="8.8"
              fontWeight="800"
              fill="#FFFFFF"
              fontFamily="var(--font-jetbrains-mono), monospace"
            >
              {clampedVol.toFixed(2)} mL
            </text>
            <text
              x="236"
              y={loupeY + 51}
              textAnchor="middle"
              fontSize="6.8"
              fontWeight="800"
              fill={isColoredBurette ? "#7E22CE" : "#4C6EF5"}
            >
              {exp.titrant.meniscus} EDGE
            </text>
          </g>

          {/* ── PTFE Stopcock Assembly & Tapered Glass Tip ── */}
          <path
            d="M148 232 L172 232 L164 252 L163 293 L157 293 L156 252 Z"
            fill={isColoredBurette ? "#7E22CE" : "rgba(191,219,254,0.88)"}
            stroke="#334155"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Stopcock glass barrel */}
          <rect x="145" y="257" width="30" height="12" rx="4" fill="#1A2B6B" stroke="#0F172A" strokeWidth="1" />
          {/* Inner white PTFE plug bore indicator */}
          <circle cx="160" cy="263" r="4.2" fill="#E2E8F0" />
          <line
            x1="160"
            y1="259.5"
            x2="160"
            y2="266.5"
            stroke={isDripping ? dropColor : "#475569"}
            strokeWidth="2.4"
            strokeLinecap="round"
            transform={`rotate(${isDripping ? 0 : 90} 160 263)`}
            style={{ transition: "transform 180ms cubic-bezier(0.22,1,0.36,1)" }}
          />
          {/* Lever handle */}
          <g
            transform={`rotate(${isDripping ? 0 : -14} 160 263)`}
            style={{ transition: "transform 180ms cubic-bezier(0.22,1,0.36,1)" }}
          >
            <rect
              x="171"
              y="260"
              width="24"
              height="6"
              rx="3"
              fill={isDripping ? "#10B981" : "#EF4444"}
            />
            <circle cx="193" cy="263" r="4" fill="#FFFFFF" stroke="#1A2B6B" strokeWidth="1.2" />
          </g>

          {/* Hanging pending micro-droplet at tip when paused */}
          {!isDripping && clampedVol < 50 && (
            <ellipse
              cx="160"
              cy="295"
              rx="2.6"
              ry="3.1"
              fill={dropColor}
              opacity="0.88"
            />
          )}

          {/* ── Dynamic Falling Drops / Continuous Stream ── */}
          {isStream ? (
            <g>
              <line
                x1="160"
                y1="294"
                x2="160"
                y2={flaskLiquidTopY + 3}
                stroke={dropColor}
                strokeWidth="2.2"
                strokeDasharray="10 4"
                opacity="0.88"
                className="titration-stream"
              />
              <line
                x1="160.5"
                y1="294"
                x2="160.5"
                y2={flaskLiquidTopY + 3}
                stroke="#FFFFFF"
                strokeWidth="0.6"
                opacity="0.45"
              />
            </g>
          ) : (
            (isDripping || dropPulse > 0) && (
              <g
                key={isDripping ? `loop-${dripSpeed}` : dropPulse}
                style={{ ["--fall-dist" as string]: `${fallDist}px` }}
              >
                <path
                  d="M160 293 C160 293 156.2 299.5 156.2 302 A3.8 3.8 0 0 0 163.8 302 C163.8 299.5 160 293 160 293 Z"
                  fill={dropColor}
                  className={isDripping ? "titration-drop-loop" : "titration-drop-once"}
                />
                {isDripping && (
                  <path
                    d="M160 293 C160 293 156.8 298.8 156.8 301 A3.2 3.2 0 0 0 163.2 301 C163.2 298.8 160 293 160 293 Z"
                    fill={dropColor}
                    opacity="0.8"
                    className="titration-drop-loop-delayed"
                  />
                )}
              </g>
            )
          )}

          {/* ── White Ceramic Tile ── */}
          <g filter="url(#tileShadow)">
            <rect
              x="92"
              y="395"
              width="136"
              height="10.5"
              rx="3"
              fill="#FFFFFF"
              stroke="#CBD5E1"
              strokeWidth="1.2"
            />
            <line x1="94" y1="396.5" x2="226" y2="396.5" stroke="#F8FAFC" strokeWidth="1" />
          </g>
          <text
            x="160"
            y="403"
            textAnchor="middle"
            fontSize="6.5"
            fontWeight="800"
            letterSpacing="1.3"
            fill="#64748B"
          >
            WHITE TILE
          </text>

          {/* ── Soft Heat Steam Wisps (Oxalic Acid 60–70°C) ── */}
          {exp.analyte.requiresHeating && (
            <g opacity="0.6" pointerEvents="none">
              <path
                d="M140 302 Q135 290 142 278 T139 258"
                fill="none"
                stroke="#94A3B8"
                strokeWidth="1.6"
                strokeLinecap="round"
                className="titration-steam-1"
              />
              <path
                d="M180 302 Q185 290 178 278 T181 260"
                fill="none"
                stroke="#94A3B8"
                strokeWidth="1.6"
                strokeLinecap="round"
                className="titration-steam-2"
              />
            </g>
          )}

          {/* ── Swirling Conical Flask (Erlenmeyer) ── */}
          <g
            className={isSwirling || isDripping ? "titration-flask-swirl" : ""}
            style={{ transformOrigin: "160px 396px" }}
          >
            <g clipPath="url(#flaskInteriorClip)">
              {/* Main Liquid Body */}
              <rect
                x="98"
                y={flaskLiquidTopY}
                width="124"
                height="92"
                fill={flaskState.color}
                style={{ transition: "fill 360ms ease, y 220ms ease-out" }}
              />

              {/* Animated Slosh Wave Surface */}
              <path
                d={`M98 ${flaskLiquidTopY} Q130 ${flaskLiquidTopY - 3.5} 160 ${flaskLiquidTopY} T222 ${flaskLiquidTopY} L222 ${flaskLiquidTopY + 14} L98 ${flaskLiquidTopY + 14} Z`}
                fill={flaskState.color}
                opacity="0.92"
                className={isSwirling || isDripping ? "titration-wave" : ""}
                style={{ transition: "fill 360ms ease" }}
              />

              {/* Swirling Surface Ellipse */}
              <ellipse
                cx="160"
                cy={flaskLiquidTopY + 1}
                rx={flaskHalfWidth}
                ry="4"
                fill="#FFFFFF"
                opacity="0.34"
              />

              {/* Iconic Downward Plume & Surface Ripple on Drop Impact */}
              {(dropPulse > 0 || isDripping) && (
                <g key={isDripping ? `plume-loop-${dripSpeed}` : `plume-${dropPulse}`}>
                  <ellipse
                    cx="160"
                    cy={flaskLiquidTopY + 14}
                    rx="18"
                    ry="18"
                    fill="url(#plumeGrad)"
                    className="titration-plume"
                  />
                  <ellipse
                    cx="160"
                    cy={flaskLiquidTopY + 1.5}
                    rx="7"
                    ry="2.2"
                    fill="none"
                    stroke={isColoredBurette ? "#A855F7" : "#FFFFFF"}
                    strokeWidth="1.5"
                    className="titration-ripple"
                  />
                  {/* Mini Splash Micro-Droplets */}
                  <circle cx="152" cy={flaskLiquidTopY - 2} r="1.4" fill={flaskState.color} className="titration-splash-l" />
                  <circle cx="168" cy={flaskLiquidTopY - 2} r="1.4" fill={flaskState.color} className="titration-splash-r" />
                </g>
              )}

              {/* Subtle CO2 Effervescence Bubbles */}
              {showBubbles && (
                <g fill="#FFFFFF" opacity="0.7">
                  <circle cx="144" cy="390" r="1.6" className="titration-bubble-1" />
                  <circle cx="162" cy="392" r="1.2" className="titration-bubble-2" />
                  <circle cx="176" cy="389" r="1.5" className="titration-bubble-3" />
                  <circle cx="153" cy="386" r="1.1" className="titration-bubble-2" />
                </g>
              )}
            </g>

            {/* Layered Flask Glass Shell */}
            <path
              d="M144 306 L176 306 L174 310 L174 326 L214 389 Q218 399 205 399 L115 399 Q102 399 106 389 L146 326 L146 310 Z"
              fill="url(#glassWall)"
              stroke="#334155"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Crisp curved highlight on left flask shoulder */}
            <path
              d="M148 330 L118 380 Q114 387 119 390"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2.4"
              strokeLinecap="round"
              opacity="0.58"
            />
            {/* Glass Rim */}
            <rect
              x="141"
              y="302.5"
              width="38"
              height="4.8"
              rx="2.4"
              fill="#E2E8F0"
              stroke="#334155"
              strokeWidth="1.2"
            />

            {/* Flask Volume Etching */}
            <text
              x="160"
              y="386"
              textAnchor="middle"
              fontSize="8.2"
              fontWeight="800"
              fill="#1A2B6B"
              opacity="0.72"
              fontFamily="var(--font-jetbrains-mono), monospace"
            >
              {exp.analyte.volumeMl.toFixed(0)} mL {exp.analyte.formula}
            </text>
          </g>

          {/* Warm Sample Badge */}
          {exp.analyte.requiresHeating && (
            <g transform="translate(8, 344)">
              <rect
                x="0"
                y="0"
                width="78"
                height="22"
                rx="11"
                fill="#FFF7ED"
                stroke="#FDBA74"
                strokeWidth="1.1"
              />
              <text
                x="39"
                y="14"
                textAnchor="middle"
                fontSize="8.3"
                fontWeight="800"
                fill="#C2410C"
              >
                Warm {exp.analyte.tempLabel}
              </text>
            </g>
          )}
        </svg>
      </div>

      {/* Meniscus Reading Tip */}
      <div className="mt-2 rounded-xl border border-border-soft bg-white/95 px-3 py-2 text-[11.5px] leading-snug text-[#334155]">
        <span className="font-bold text-primary">
          Meniscus Rule ({exp.titrant.meniscus} edge):{" "}
        </span>
        {exp.meniscusNote}
      </div>

      <style jsx>{`
        @keyframes dropFallDynamic {
          0% {
            transform: translateY(0) scale(0.95, 1.05);
            opacity: 1;
          }
          85% {
            transform: translateY(var(--fall-dist, 64px)) scale(0.92, 1.18);
            opacity: 0.96;
          }
          100% {
            transform: translateY(calc(var(--fall-dist, 64px) + 6px)) scale(1.2, 0.45);
            opacity: 0;
          }
        }
        @keyframes streamFlow {
          0% {
            stroke-dashoffset: 0;
          }
          100% {
            stroke-dashoffset: -28;
          }
        }
        @keyframes swirlFlask {
          0%,
          100% {
            transform: rotate(0deg);
          }
          25% {
            transform: rotate(-2.1deg);
          }
          75% {
            transform: rotate(2.1deg);
          }
        }
        @keyframes waveSlosh {
          0%,
          100% {
            transform: translateX(0);
          }
          50% {
            transform: translateX(-4px);
          }
        }
        @keyframes plumeBloom {
          0% {
            transform: scale(0.35, 0.25);
            opacity: 0.95;
          }
          55% {
            transform: scale(1.15, 1.45);
            opacity: 0.65;
          }
          100% {
            transform: scale(1.85, 1.75);
            opacity: 0;
          }
        }
        @keyframes surfaceRipple {
          0% {
            transform: scale(0.5);
            opacity: 0.95;
          }
          100% {
            transform: scale(3.4);
            opacity: 0;
          }
        }
        @keyframes splashUpL {
          0% {
            transform: translate(0, 0) scale(1);
            opacity: 0.9;
          }
          100% {
            transform: translate(-8px, -11px) scale(0.3);
            opacity: 0;
          }
        }
        @keyframes splashUpR {
          0% {
            transform: translate(0, 0) scale(1);
            opacity: 0.9;
          }
          100% {
            transform: translate(8px, -11px) scale(0.3);
            opacity: 0;
          }
        }
        @keyframes bubbleRise {
          0% {
            transform: translateY(0);
            opacity: 0.8;
          }
          100% {
            transform: translateY(-28px);
            opacity: 0;
          }
        }
        @keyframes steamRise {
          0% {
            transform: translateY(4px);
            opacity: 0;
          }
          40% {
            opacity: 0.65;
          }
          100% {
            transform: translateY(-11px);
            opacity: 0;
          }
        }
        .titration-drop-once {
          animation: dropFallDynamic 400ms ease-in forwards;
        }
        .titration-drop-loop {
          animation: dropFallDynamic 480ms ease-in infinite;
        }
        .titration-drop-loop-delayed {
          animation: dropFallDynamic 480ms ease-in 240ms infinite;
        }
        .titration-stream {
          animation: streamFlow 240ms linear infinite;
        }
        .titration-flask-swirl {
          animation: swirlFlask 540ms ease-in-out infinite;
        }
        .titration-wave {
          animation: waveSlosh 540ms ease-in-out infinite;
        }
        .titration-plume {
          transform-box: fill-box;
          transform-origin: center top;
          animation: plumeBloom 820ms ease-out forwards;
        }
        .titration-ripple {
          transform-box: fill-box;
          transform-origin: center;
          animation: surfaceRipple 600ms ease-out forwards;
        }
        .titration-splash-l {
          animation: splashUpL 360ms ease-out forwards;
        }
        .titration-splash-r {
          animation: splashUpR 360ms ease-out forwards;
        }
        .titration-bubble-1 {
          animation: bubbleRise 1.6s ease-out infinite;
        }
        .titration-bubble-2 {
          animation: bubbleRise 2.1s ease-out 0.4s infinite;
        }
        .titration-bubble-3 {
          animation: bubbleRise 1.8s ease-out 0.9s infinite;
        }
        .titration-steam-1 {
          animation: steamRise 2.2s ease-in-out infinite;
        }
        .titration-steam-2 {
          animation: steamRise 2.2s ease-in-out 1.1s infinite;
        }
      `}</style>
    </div>
  );
}
