"use client";
import React from "react";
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
  isSwirling: boolean;
  dropPulse: number; // increments every time a drop lands
  liveY: number;
}

/**
 * Interactive animated SVG titration apparatus:
 * Class A 50 mL burette, funnel, meniscus pointer, rotating stopcock,
 * falling droplets, swirling conical flask with radial color bloom,
 * subtle steam wisps (warm oxalic acid), and white ceramic tile.
 */
export function LabBench({
  exp,
  volumeAdded,
  flaskState,
  isDripping,
  isSwirling,
  dropPulse,
  liveY,
}: LabBenchProps) {
  const clampedVol = clamp(volumeAdded, 0, 50);
  // Burette liquid geometry (0 mL at y=74, 50 mL at y=224 -> 3px per mL)
  const buretteTopY = 74;
  const buretteBottomY = 224;
  const buretteHeight = buretteBottomY - buretteTopY; // 150px
  const meniscusY = buretteTopY + (clampedVol / 50) * buretteHeight;
  const liquidHeight = Math.max(0, buretteBottomY - meniscusY);

  // Conical flask liquid height rises gently with added volume
  const baseFill = 0.42; // 20 mL analyte already inside
  const fillFrac = clamp(baseFill + (clampedVol / 50) * 0.44, 0.38, 0.88);
  const flaskLiquidTopY = 398 - fillFrac * 62; // range ~343..375

  // Transient color bloom when near endpoint
  const flashColor =
    flaskState.phase === "approaching"
      ? exp.indicator.endpointColor
      : exp.titrant.isColored
        ? "rgba(126, 34, 206, 0.55)"
        : exp.indicator.endpointColor;

  const isColoredBurette = exp.titrant.isColored;
  const buretteLiquidFill = isColoredBurette
    ? "url(#kmno4Grad)"
    : "url(#clearBuretteGrad)";

  const meniscusBadgeY = clamp(meniscusY, 80, 218);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-border-soft bg-gradient-to-b from-[#F4F7FF] via-[#F9FBFF] to-[#EEF3FF] p-3 sm:p-4">
      {/* Subtle Top Readout Pills */}
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-border-soft bg-white/90 px-2.5 py-1 text-[11px] font-bold text-primary shadow-sm">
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
          <span className="text-text-muted font-sans font-medium">added</span>
        </div>

        <div className="inline-flex items-center gap-2 rounded-full border border-border-soft bg-white/90 px-2.5 py-1 text-[11px] font-bold text-primary shadow-sm">
          <span className="text-text-muted font-sans font-medium">
            {exp.type === "acid-base" ? "pH" : "E"}:
          </span>
          <span className="font-mono text-secondary">
            {exp.type === "acid-base"
              ? liveY.toFixed(2)
              : `${Math.round(liveY)} mV`}
          </span>
        </div>
      </div>

      {/* Responsive Animated SVG Apparatus */}
      <div className="mx-auto w-full max-w-[330px] select-none">
        <svg
          viewBox="0 0 320 432"
          className="h-auto w-full overflow-visible"
          role="img"
          aria-label={`${exp.title} virtual titration bench showing 50 mL burette at ${clampedVol.toFixed(2)} mL and conical flask`}
        >
          <defs>
            {/* Burette Glass Gradient */}
            <linearGradient id="glassShine" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.65)" />
              <stop offset="28%" stopColor="rgba(255,255,255,0.08)" />
              <stop offset="72%" stopColor="rgba(148,163,184,0.08)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.55)" />
            </linearGradient>

            {/* Clear Liquid Gradient */}
            <linearGradient id="clearBuretteGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#BFDBFE" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#DBEAFE" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#93C5FD" stopOpacity="0.8" />
            </linearGradient>

            {/* KMnO4 Purple Gradient */}
            <linearGradient id="kmno4Grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#581C87" stopOpacity="0.96" />
              <stop offset="45%" stopColor="#9333EA" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#4C1D95" stopOpacity="0.96" />
            </linearGradient>

            {/* Flask Clip Path */}
            <clipPath id="flaskInteriorClip">
              <path d="M148 308 L148 326 L108 389 Q104 398 116 398 L204 398 Q216 398 212 389 L172 326 L172 308 Z" />
            </clipPath>

            {/* Soft Bench Shadow */}
            <filter id="tileShadow" x="-10%" y="-10%" width="120%" height="140%">
              <feDropShadow
                dx="0"
                dy="4"
                stdDeviation="5"
                floodColor="#1A2B6B"
                floodOpacity="0.14"
              />
            </filter>

            <linearGradient id="standMetal" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#334155" />
              <stop offset="50%" stopColor="#64748B" />
              <stop offset="100%" stopColor="#1E293B" />
            </linearGradient>
          </defs>

          {/* ── Retort Stand Base & Vertical Rod ── */}
          <rect x="44" y="405" width="212" height="11" rx="4" fill="#1E293B" opacity="0.92" />
          <rect x="64" y="34" width="8" height="374" rx="3" fill="url(#standMetal)" />
          {/* Clamp Arm & Bosshead */}
          <rect x="59" y="138" width="18" height="14" rx="3" fill="#1A2B6B" />
          <rect x="76" y="142" width="68" height="6" rx="2" fill="#475569" />
          <path
            d="M142 135 C140 135 139 145 142 153 L149 153 L149 135 Z"
            fill="#1A2B6B"
          />
          <path
            d="M178 135 C180 135 181 145 178 153 L171 153 L171 135 Z"
            fill="#1A2B6B"
          />
          {/* Subtle top clamp */}
          <rect x="59" y="88" width="18" height="12" rx="3" fill="#1A2B6B" />
          <rect x="76" y="92" width="68" height="4.5" rx="2" fill="#64748B" />

          {/* ── Burette Funnel ── */}
          <path
            d="M141 20 L179 20 L165 44 L165 56 L155 56 L155 44 Z"
            fill="rgba(226,232,240,0.45)"
            stroke="#64748B"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />

          {/* ── Burette Tube (50 mL Class A) ── */}
          <rect
            x="148"
            y="56"
            width="24"
            height="176"
            rx="2"
            fill="rgba(255,255,255,0.55)"
            stroke="#475569"
            strokeWidth="1.8"
          />

          {/* Burette Liquid Fill */}
          <rect
            x="149.5"
            y={meniscusY}
            width="21"
            height={liquidHeight + 8}
            fill={buretteLiquidFill}
            style={{ transition: "y 160ms ease-out, height 160ms ease-out" }}
          />

          {/* Meniscus Curve at Top of Liquid */}
          {clampedVol < 50 && (
            <path
              d={`M149.5 ${meniscusY} Q160 ${
                exp.titrant.meniscus === "UPPER" ? meniscusY - 4 : meniscusY + 5
              } 170.5 ${meniscusY}`}
              fill="none"
              stroke={isColoredBurette ? "#3B0764" : "#2563EB"}
              strokeWidth="2.2"
              style={{ transition: "d 160ms ease-out" }}
            />
          )}

          {/* Glass Highlight Reflection */}
          <rect
            x="149.5"
            y="58"
            width="21"
            height="172"
            fill="url(#glassShine)"
            pointerEvents="none"
          />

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
                  x2={isMajor ? 160 : isMid ? 156 : 153}
                  y2={y}
                  stroke="#334155"
                  strokeWidth={isMajor ? 1.3 : 0.7}
                  opacity={isMajor ? 0.9 : 0.6}
                />
                {isMajor && (
                  <text
                    x="144"
                    y={y + 3.2}
                    textAnchor="end"
                    fontSize="8.5"
                    fontWeight="700"
                    fill="#334155"
                    stroke="#F6F9FF"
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

          {/* Eye-Level Parallax Guide Line across Burette */}
          <line
            x1="120"
            y1={meniscusY}
            x2="178"
            y2={meniscusY}
            stroke={isColoredBurette ? "#9333EA" : "#4C6EF5"}
            strokeWidth="0.9"
            strokeDasharray="3 2"
            opacity="0.55"
            style={{ transition: "y1 160ms ease-out, y2 160ms ease-out" }}
          />
          {/* Dynamic Meniscus Pointer Callout */}
          <g
            transform={`translate(178, ${meniscusBadgeY})`}
            style={{ transition: "transform 160ms ease-out" }}
          >
            <line
              x1="-6"
              y1="0"
              x2="4"
              y2="0"
              stroke={isColoredBurette ? "#7E22CE" : "#4C6EF5"}
              strokeWidth="1.6"
              strokeDasharray="2 2"
            />
            <rect
              x="4"
              y="-13"
              width="112"
              height="26"
              rx="8"
              fill="#FFFFFF"
              stroke={isColoredBurette ? "#A855F7" : "#93C5FD"}
              strokeWidth="1.3"
            />
            <text
              x="12"
              y="-1.5"
              fontSize="9.5"
              fontWeight="800"
              fill="#1A2B6B"
              fontFamily="var(--font-jetbrains-mono), monospace"
            >
              {clampedVol.toFixed(2)} mL
            </text>
            <text
              x="12"
              y="8.5"
              fontSize="7.4"
              fontWeight="700"
              fill={isColoredBurette ? "#7E22CE" : "#4C6EF5"}
              fontFamily="var(--font-dm-sans), sans-serif"
            >
              READ {exp.titrant.meniscus} MENISCUS
            </text>
          </g>

          {/* ── Stopcock Assembly & Tapered Tip ── */}
          <path
            d="M148 232 L172 232 L164 252 L163 292 L157 292 L156 252 Z"
            fill={isColoredBurette ? "#9333EA" : "rgba(191,219,254,0.85)"}
            stroke="#475569"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Stopcock housing */}
          <rect
            x="146"
            y="258"
            width="28"
            height="10"
            rx="3"
            fill="#1A2B6B"
          />
          {/* Rotating Lever Handle (Horizontal = Closed, Tilted Up/Open = Dripping) */}
          <g
            transform={`rotate(${isDripping ? 0 : -12} 160 263)`}
            style={{ transition: "transform 180ms cubic-bezier(0.22,1,0.36,1)" }}
          >
            <rect
              x="170"
              y="260"
              width="24"
              height="6"
              rx="3"
              fill={isDripping ? "#10B981" : "#EF4444"}
            />
            <circle cx="192" cy="263" r="4" fill="#FFFFFF" stroke="#1A2B6B" strokeWidth="1.2" />
          </g>

          {/* ── Animated Falling Drops ── */}
          {(isDripping || dropPulse > 0) && (
            <g key={isDripping ? "continuous" : dropPulse}>
              <path
                d="M160 294 C160 294 156 300 156 302.5 A4 4 0 0 0 164 302.5 C164 300 160 294 160 294 Z"
                fill={isColoredBurette ? "#9333EA" : "#60A5FA"}
                className={isDripping ? "titration-drop-loop" : "titration-drop-once"}
              />
              {isDripping && (
                <path
                  d="M160 294 C160 294 156.5 299 156.5 301.2 A3.5 3.5 0 0 0 163.5 301.2 C163.5 299 160 294 160 294 Z"
                  fill={isColoredBurette ? "#A855F7" : "#93C5FD"}
                  className="titration-drop-loop-delayed"
                />
              )}
            </g>
          )}

          {/* ── White Ceramic Tile ── */}
          <g filter="url(#tileShadow)">
            <rect
              x="92"
              y="395"
              width="136"
              height="10"
              rx="3"
              fill="#FFFFFF"
              stroke="#CBD5E1"
              strokeWidth="1.2"
            />
            <rect
              x="104"
              y="405"
              width="112"
              height="0"
              fill="none"
            />
          </g>
          <text
            x="160"
            y="402.5"
            textAnchor="middle"
            fontSize="6.5"
            fontWeight="800"
            letterSpacing="1.2"
            fill="#64748B"
          >
            WHITE TILE
          </text>

          {/* ── Optional Steam Wisps (Oxalic Acid 60°C) ── */}
          {exp.analyte.requiresHeating && (
            <g opacity="0.55" pointerEvents="none">
              <path
                d="M142 302 Q138 292 143 282 T141 264"
                fill="none"
                stroke="#94A3B8"
                strokeWidth="1.6"
                strokeLinecap="round"
                className="titration-steam-1"
              />
              <path
                d="M178 302 Q182 292 177 282 T179 266"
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
            style={{ transformOrigin: "160px 395px" }}
          >
            {/* Liquid Inside Clipped to Flask */}
            <g clipPath="url(#flaskInteriorClip)">
              <rect
                x="98"
                y={flaskLiquidTopY}
                width="124"
                height="90"
                fill={flaskState.color}
                style={{
                  transition: "fill 360ms ease, y 220ms ease-out",
                }}
              />
              {/* Animated Liquid Surface Wave */}
              <path
                d={`M98 ${flaskLiquidTopY} Q130 ${flaskLiquidTopY - 3} 160 ${flaskLiquidTopY} T222 ${flaskLiquidTopY} L222 ${flaskLiquidTopY + 12} L98 ${flaskLiquidTopY + 12} Z`}
                fill={flaskState.color}
                opacity="0.92"
                className={isSwirling || isDripping ? "titration-wave" : ""}
                style={{ transition: "fill 360ms ease" }}
              />
              {/* Drop Hit Radial Color Bloom + Surface Ripple */}
              {dropPulse > 0 && (
                <>
                  <ellipse
                    key={`bloom-${dropPulse}`}
                    cx="160"
                    cy={flaskLiquidTopY + 4}
                    rx="24"
                    ry="8"
                    fill={flashColor}
                    className="titration-bloom"
                  />
                  <ellipse
                    key={`ripple-${dropPulse}`}
                    cx="160"
                    cy={flaskLiquidTopY + 2}
                    rx="8"
                    ry="2.5"
                    fill="none"
                    stroke={isColoredBurette ? "#A855F7" : "#FFFFFF"}
                    strokeWidth="1.4"
                    className="titration-ripple"
                  />
                </>
              )}
              {/* Bottom soft meniscus highlight */}
              <ellipse
                cx="160"
                cy={flaskLiquidTopY + 1}
                rx="48"
                ry="3"
                fill="#FFFFFF"
                opacity="0.35"
              />
            </g>

            {/* Flask Glass Outline */}
            <path
              d="M144 306 L176 306 L174 310 L174 326 L214 389 Q218 399 205 399 L115 399 Q102 399 106 389 L146 326 L146 310 Z"
              fill="url(#glassShine)"
              stroke="#475569"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Flask Rim */}
            <rect
              x="142"
              y="303"
              width="36"
              height="4.5"
              rx="2"
              fill="#E2E8F0"
              stroke="#475569"
              strokeWidth="1.2"
            />

            {/* Flask Label Tag */}
            <text
              x="160"
              y="386"
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="800"
              fill="#1A2B6B"
              opacity="0.72"
              fontFamily="var(--font-jetbrains-mono), monospace"
            >
              {exp.analyte.volumeMl.toFixed(0)} mL {exp.analyte.formula}
            </text>
          </g>

          {/* Compact Temperature Pill for Oxalic Acid */}
          {exp.analyte.requiresHeating && (
            <g transform="translate(14, 344)">
              <rect
                x="0"
                y="0"
                width="72"
                height="22"
                rx="11"
                fill="#FFF7ED"
                stroke="#FDBA74"
                strokeWidth="1.1"
              />
              <text
                x="36"
                y="14"
                textAnchor="middle"
                fontSize="8.5"
                fontWeight="800"
                fill="#C2410C"
              >
                Warm {exp.analyte.tempLabel}
              </text>
            </g>
          )}
        </svg>
      </div>

      {/* Context-sensitive Meniscus Tip */}
      <div className="mt-2 rounded-xl border border-border-soft bg-white/90 px-3 py-2 text-[11.5px] leading-snug text-[#334155]">
        <span className="font-bold text-primary">
          Meniscus Rule ({exp.titrant.meniscus} edge):{" "}
        </span>
        {exp.meniscusNote}
      </div>

      <style jsx>{`
        @keyframes dropFallOnce {
          0% {
            transform: translateY(0) scale(0.95);
            opacity: 1;
          }
          80% {
            transform: translateY(56px) scale(1);
            opacity: 0.95;
          }
          100% {
            transform: translateY(62px) scale(0.5);
            opacity: 0;
          }
        }
        @keyframes swirlFlask {
          0%,
          100% {
            transform: rotate(0deg);
          }
          25% {
            transform: rotate(-1.9deg);
          }
          75% {
            transform: rotate(1.9deg);
          }
        }
        @keyframes colorBloom {
          0% {
            transform: scale(0.35);
            opacity: 0.95;
          }
          100% {
            transform: scale(2.1);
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
            transform: translateY(-10px);
            opacity: 0;
          }
        }
        .titration-drop-once {
          animation: dropFallOnce 420ms ease-in forwards;
        }
        .titration-drop-loop {
          animation: dropFallOnce 520ms ease-in infinite;
        }
        .titration-drop-loop-delayed {
          animation: dropFallOnce 520ms ease-in 260ms infinite;
        }
        .titration-flask-swirl {
          animation: swirlFlask 560ms ease-in-out infinite;
        }
        @keyframes surfaceRipple {
          0% {
            transform: scale(0.5);
            opacity: 0.9;
          }
          100% {
            transform: scale(2.8);
            opacity: 0;
          }
        }
        .titration-bloom {
          transform-box: fill-box;
          transform-origin: center;
          animation: colorBloom 680ms ease-out forwards;
        }
        .titration-ripple {
          transform-box: fill-box;
          transform-origin: center;
          animation: surfaceRipple 560ms ease-out forwards;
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
