"use client";
import { useMemo } from "react";

interface BeerLambertVisualProps {
  epsilon: number;
  concentration: number; // mol/L
  pathLength: number; // cm
  absorbance: number;
  onChangeEpsilon?: (val: string) => void;
  onChangeConcentration?: (val: string) => void;
  onChangePathLength?: (val: string) => void;
  showSliders?: boolean;
}

const PARTICLES = [
  [16, 22], [38, 16], [62, 26], [84, 20], [26, 40], [52, 42],
  [76, 46], [18, 60], [42, 64], [68, 58], [86, 68], [30, 78],
  [56, 80], [78, 84], [22, 86], [46, 28], [66, 36], [34, 52],
  [60, 70], [82, 34], [14, 44], [50, 90], [72, 16], [28, 68],
];

export function BeerLambertVisual({
  epsilon,
  concentration,
  pathLength,
  absorbance,
  onChangeEpsilon,
  onChangeConcentration,
  onChangePathLength,
  showSliders = false,
}: BeerLambertVisualProps) {
  const safeA = Number.isFinite(absorbance) && absorbance >= 0 ? absorbance : 0;
  const transmittance = useMemo(
    () => Math.max(0, Math.min(100, 100 * 10 ** -safeA)),
    [safeA],
  );
  const absorbedPct = 100 - transmittance;
  const exitOpacity = Math.max(0.05, transmittance / 100);
  void absorbedPct;

  // Scale optical path width smoothly (0.2 cm .. 5 cm -> 54px .. 144px)
  const w = Math.round(
    Math.max(54, Math.min(144, 48 + Math.min(5, Math.max(0.2, pathLength)) * 19)),
  );
  const left = Math.round(230 - w / 2);
  const right = left + w;
  const wall = 6; // fused-quartz wall thickness
  const topY = 38;
  const botY = 148;
  const baseH = 12; // solid quartz base
  const liqTop = 58; // liquid meniscus height
  const depthX = 16; // 3D perspective skew X
  const depthY = 10; // 3D perspective skew Y

  // Solution optical depth increases with absorbance
  const solAlpha = Math.max(
    0.18,
    Math.min(0.92, 0.18 + 0.74 * (1 - 10 ** (-safeA * 0.8))),
  );
  const activeCount = Math.max(
    4,
    Math.min(
      PARTICLES.length,
      Math.round(4 + (1 - transmittance / 100) * (PARTICLES.length - 4)),
    ),
  );

  // Slider helper ranges
  const eMax = Math.max(1000, Math.ceil((epsilon || 500) / 500) * 1000);
  const cMax = Math.max(
    0.005,
    Number(((concentration || 0.001) * 3).toPrecision(1)),
  );

  return (
    <div className="pt-4 border-t border-border-soft text-primary overflow-hidden">
      {/* Top header */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
        <div className="min-w-0">
          <div className="text-[11px] font-bold uppercase tracking-wider text-secondary">
            Live Quartz Cuvette Simulator
          </div>
          <div className="mt-0.5 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 font-mono text-[13px] font-bold text-primary">
            <span>
              A = <span className="text-secondary">{safeA.toFixed(3)}</span> AU
            </span>
            <span className="text-border-soft">|</span>
            <span>
              %T ={" "}
              <span className="text-[#15803D]">{transmittance.toFixed(1)}%</span>
            </span>
          </div>
        </div>
        <span className="shrink-0 rounded-full bg-surface px-2.5 py-1 font-mono text-[11px] font-bold text-primary">
          l = {Number.isFinite(pathLength) ? pathLength.toFixed(2) : "1.00"} cm
        </span>
      </div>

      {/* Clean borderless 3D Quartz Cuvette Chamber SVG */}
      <svg
        viewBox="0 0 460 198"
        role="img"
        aria-label={`3D quartz cuvette simulation. Absorbance ${safeA.toFixed(3)} AU, transmittance ${transmittance.toFixed(1)} percent, path length ${Number.isFinite(pathLength) ? pathLength.toFixed(2) : "1.00"} cm.`}
        className="w-full h-auto rounded-xl bg-gradient-to-b from-[#F8FAFF] via-[#F1F5FF] to-[#E6EEFF]"
      >
        <defs>
          {/* Incident light beam (warm golden amber) */}
          <linearGradient id="cuvBeamIn" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.95" />
            <stop offset="65%" stopColor="#FBBF24" stopOpacity="0.62" />
            <stop offset="100%" stopColor="#FDE047" stopOpacity="0.48" />
          </linearGradient>
          {/* Transmitted beam */}
          <linearGradient id="cuvBeamOut" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F59E0B" stopOpacity={exitOpacity * 0.9} />
            <stop offset="100%" stopColor="#FDE047" stopOpacity={exitOpacity * 0.12} />
          </linearGradient>
          {/* Liquid front face */}
          <linearGradient id="cuvLiquidFront" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity={Math.min(0.95, solAlpha + 0.08)} />
            <stop offset="50%" stopColor="#2563EB" stopOpacity={solAlpha} />
            <stop offset="100%" stopColor="#1E3A8A" stopOpacity={Math.min(0.96, solAlpha + 0.12)} />
          </linearGradient>
          {/* Liquid side face (darker for 3D depth) */}
          <linearGradient id="cuvLiquidSide" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0EA5E9" stopOpacity={Math.min(0.95, solAlpha + 0.12)} />
            <stop offset="100%" stopColor="#1E3A8A" stopOpacity={Math.min(0.96, solAlpha + 0.16)} />
          </linearGradient>
          {/* Liquid top surface */}
          <linearGradient id="cuvLiquidTop" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#BAE6FD" stopOpacity={Math.min(0.95, solAlpha + 0.18)} />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity={solAlpha} />
          </linearGradient>
          {/* Glass specular vertical highlight */}
          <linearGradient id="cuvGlassShine" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.82" />
            <stop offset="25%" stopColor="#FFFFFF" stopOpacity="0.18" />
            <stop offset="78%" stopColor="#DBEAFE" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.58" />
          </linearGradient>
          {/* Soft floor shadow */}
          <radialGradient id="cuvShadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#1A2B6B" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#1A2B6B" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Subtle lab bench surface */}
        <line x1="20" y1="158" x2="440" y2="158" stroke="#CBD5E1" strokeWidth="1.5" />
        <ellipse
          cx={230 + depthX / 2}
          cy={158}
          rx={w * 0.68}
          ry="8"
          fill="url(#cuvShadow)"
          style={{ transition: "all 240ms ease-out" }}
        />

        {/* ── Light Source (UV-Vis Lamp Housing) ──────────── */}
        <g transform="translate(18, 86)">
          <rect
            x="0"
            y="0"
            width="42"
            height="34"
            rx="7"
            fill="#1A2B6B"
            stroke="#334155"
            strokeWidth="1"
          />
          <rect x="6" y="6" width="12" height="4" rx="2" fill="#4C6EF5" />
          <rect x="6" y="13" width="8" height="3" rx="1.5" fill="#93C5FD" opacity="0.6" />
          {/* Optical lens barrel */}
          <polygon points="42,7 54,2 54,32 42,27" fill="#475569" />
          <rect x="53" y="3" width="5" height="28" rx="2" fill="#FDE047" stroke="#F59E0B" strokeWidth="0.8" />
          <text
            x="24"
            y="-8"
            textAnchor="middle"
            fill="#1A2B6B"
            fontSize="10"
            fontWeight="800"
          >
            LAMP (I₀)
          </text>
        </g>

        {/* Incident Beam */}
        <polygon
          points={`76,90 ${left},80 ${left},128 76,116`}
          fill="url(#cuvBeamIn)"
          style={{ transition: "all 220ms ease-out" }}
        />

        {/* Transmitted Beam (right side, exiting from right optical face) */}
        <polygon
          points={`${right + depthX},80 412,74 412,126 ${right + depthX},120`}
          fill="url(#cuvBeamOut)"
          style={{ transition: "all 220ms ease-out" }}
        />

        {/* ── 3D REAL QUARTZ CUVETTE ───────────────────────── */}
        <g style={{ transition: "all 240ms ease-out" }}>
          {/* Back-top inner rim of quartz cuvette */}
          <polygon
            points={`${left},${topY} ${left + depthX},${topY - depthY} ${right + depthX},${topY - depthY} ${right},${topY}`}
            fill="#E0E8FF"
            fillOpacity="0.65"
            stroke="#64748B"
            strokeWidth="1"
            strokeOpacity="0.55"
          />

          {/* Liquid right 3D side face */}
          <polygon
            points={`${right - wall},${liqTop} ${right + depthX - 2},${liqTop - depthY + 2} ${right + depthX - 2},${botY - baseH - depthY + 2} ${right - wall},${botY - baseH}`}
            fill="url(#cuvLiquidSide)"
          />

          {/* Liquid front face */}
          <rect
            x={left + wall}
            y={liqTop}
            width={w - wall * 2}
            height={botY - baseH - liqTop}
            fill="url(#cuvLiquidFront)"
          />

          {/* Internal beam passing through liquid */}
          <rect
            x={left + wall}
            y={82}
            width={w - wall * 2}
            height={42}
            fill="#FDE047"
            opacity={Math.max(0.04, 0.3 * (transmittance / 100))}
            style={{ transition: "all 220ms ease-out" }}
          />

          {/* Animated floating solute molecules inside solution */}
          {PARTICLES.slice(0, activeCount).map(([px, py], idx) => {
            const cx = left + wall + 4 + ((w - wall * 2 - 8) * px) / 100;
            const cy = liqTop + 6 + ((botY - baseH - liqTop - 12) * py) / 100;
            return (
              <circle
                key={idx}
                cx={cx}
                cy={cy}
                r={idx % 3 === 0 ? 2.1 : 1.4}
                fill="#E0F2FE"
                opacity={0.45 + 0.45 * solAlpha}
              >
                <animate
                  attributeName="cy"
                  values={`${cy};${Math.max(liqTop + 4, cy - 4.5)};${cy}`}
                  dur={`${2.5 + (idx % 5) * 0.4}s`}
                  repeatCount="indefinite"
                />
              </circle>
            );
          })}

          {/* Liquid top meniscus plane (3D parallelogram) */}
          <polygon
            points={`${left + wall},${liqTop} ${left + wall + depthX - 3},${liqTop - depthY + 2} ${right + depthX - 2},${liqTop - depthY + 2} ${right - wall},${liqTop}`}
            fill="url(#cuvLiquidTop)"
            stroke="#BAE6FD"
            strokeWidth="1"
          />

          {/* Thick fused-quartz left & right optical walls */}
          <rect
            x={left}
            y={topY}
            width={wall}
            height={botY - topY}
            fill="#E2E8F0"
            fillOpacity="0.6"
            stroke="#94A3B8"
            strokeWidth="0.7"
          />
          <rect
            x={right - wall}
            y={topY}
            width={wall}
            height={botY - topY}
            fill="#CBD5E1"
            fillOpacity="0.55"
            stroke="#94A3B8"
            strokeWidth="0.7"
          />

          {/* Solid fused-quartz bottom base */}
          <rect
            x={left}
            y={botY - baseH}
            width={w}
            height={baseH}
            rx="1.5"
            fill="#CBD5E1"
            fillOpacity="0.7"
            stroke="#94A3B8"
            strokeWidth="0.8"
          />

          {/* Right outer frosted 3D side glass face */}
          <polygon
            points={`${right},${topY} ${right + depthX},${topY - depthY} ${right + depthX},${botY - depthY} ${right},${botY}`}
            fill="#94A3B8"
            fillOpacity="0.22"
            stroke="#64748B"
            strokeWidth="1"
            strokeOpacity="0.65"
          />

          {/* Front clear quartz face with specular glass reflection */}
          <rect
            x={left}
            y={topY}
            width={w}
            height={botY - topY}
            fill="url(#cuvGlassShine)"
            stroke="#475569"
            strokeWidth="1.2"
            strokeOpacity="0.65"
          />

          {/* Sharp vertical glass reflection stripe */}
          <rect
            x={left + wall + 4}
            y={topY + 4}
            width={Math.max(4, w * 0.08)}
            height={botY - topY - baseH - 8}
            rx="2"
            fill="#FFFFFF"
            opacity="0.45"
          />

          {/* Small etched "Q" quartz mark & mm scale on upper corner */}
          <text
            x={right - wall - 5}
            y={topY + 13}
            textAnchor="end"
            fill="#334155"
            fontSize="8.5"
            fontWeight="800"
            opacity="0.65"
          >
            Q · {Math.round(pathLength * 10)}mm
          </text>
          {/* Fine etched graduation ticks on left outer wall */}
          {[0, 1, 2, 3, 4].map((tick) => {
            const ty = liqTop + 10 + tick * 15;
            return ty < botY - baseH - 4 ? (
              <line
                key={tick}
                x1={left + wall + 2}
                y1={ty}
                x2={left + wall + (tick % 2 === 0 ? 10 : 6)}
                y2={ty}
                stroke="#FFFFFF"
                strokeWidth="1.2"
                opacity="0.65"
              />
            ) : null;
          })}
          {/* Live photon wave rays passing through solution */}
          {[89, 103, 117].map((ry, rIdx) => (
            <line
              key={ry}
              x1={left + wall + 2}
              y1={ry}
              x2={right - wall - 2}
              y2={ry}
              stroke="#FEF08A"
              strokeWidth={rIdx === 1 ? "2" : "1.2"}
              strokeDasharray="6 5"
              opacity={Math.max(0.12, 0.72 * (transmittance / 100))}
            >
              <animate
                attributeName="stroke-dashoffset"
                from="22"
                to="0"
                dur={`${0.9 + rIdx * 0.15}s`}
                repeatCount="indefinite"
              />
            </line>
          ))}
        </g>

        {/* Path length dimension bracket */}
        <g style={{ transition: "all 240ms ease-out" }}>
          <line x1={left} y1="173" x2={right} y2="173" stroke="#4C6EF5" strokeWidth="1.5" />
          <line x1={left} y1="168" x2={left} y2="178" stroke="#4C6EF5" strokeWidth="1.5" />
          <line x1={right} y1="168" x2={right} y2="178" stroke="#4C6EF5" strokeWidth="1.5" />
          <text
            x="230"
            y="189"
            textAnchor="middle"
            fill="#1A2B6B"
            fontSize="10.5"
            fontWeight="800"
          >
            Optical path length (l = {Number.isFinite(pathLength) ? pathLength.toFixed(2) : "1.00"} cm)
          </text>
        </g>

        {/* ── Photodiode Detector (right side) ────────────── */}
        <g transform="translate(412, 76)">
          <rect
            x="0"
            y="0"
            width="30"
            height="48"
            rx="6"
            fill="#FFFFFF"
            stroke="#94A3B8"
            strokeWidth="1.3"
          />
          <rect
            x="3"
            y="9"
            width="6"
            height="30"
            rx="2"
            fill="#10B981"
            opacity={Math.max(0.18, exitOpacity)}
          />
          <rect x="13" y="12" width="11" height="4" rx="1.5" fill="#E2E8F0" />
          <rect x="13" y="20" width="11" height="16" rx="2" fill="#F0FDF4" stroke="#86EFAC" strokeWidth="0.8" />
          <text
            x="18"
            y="31"
            textAnchor="middle"
            fill="#15803D"
            fontSize="7.5"
            fontWeight="800"
          >
            {Math.round(transmittance)}
          </text>
          <text
            x="15"
            y="-8"
            textAnchor="middle"
            fill="#15803D"
            fontSize="9.5"
            fontWeight="800"
          >
            {transmittance.toFixed(0)}%T
          </text>
        </g>
      </svg>

      {/* Live Absorbed vs Transmitted Energy Bar */}
      <div className="mt-3 space-y-1.5">
        <div className="flex items-center justify-between text-[11px] font-bold">
          <span className="text-[#15803D]">
            Transmitted: {transmittance.toFixed(1)}%
          </span>
          <span className="text-[#B45309]">
            Absorbed: {(100 - transmittance).toFixed(1)}%
          </span>
        </div>
        <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-surface">
          <div
            className="h-full bg-[#10B981] transition-all duration-200"
            style={{ width: `${transmittance}%` }}
          />
          <div
            className="h-full bg-[#F59E0B] transition-all duration-200"
            style={{ width: `${100 - transmittance}%` }}
          />
        </div>
      </div>

      {/* Interactive Sliders (flat, no extra box border) */}
      {showSliders && (onChangeEpsilon || onChangeConcentration || onChangePathLength) && (
        <div className="mt-3.5 space-y-3">
          {onChangeEpsilon && (
            <label className="block">
              <div className="flex justify-between gap-2 text-[12px] font-bold mb-1">
                <span className="text-primary">Molar absorptivity (ε)</span>
                <span className="font-mono text-secondary shrink-0">
                  {Number.isFinite(epsilon) ? epsilon.toFixed(0) : 0} L/(mol·cm)
                </span>
              </div>
              <input
                type="range"
                min="0"
                max={eMax}
                step="10"
                value={Math.min(eMax, Math.max(0, epsilon || 0))}
                onChange={(e) => onChangeEpsilon(e.target.value)}
                className="w-full h-2 cursor-pointer accent-[#4C6EF5]"
              />
            </label>
          )}
          {onChangeConcentration && (
            <label className="block">
              <div className="flex justify-between gap-2 text-[12px] font-bold mb-1">
                <span className="text-primary">Concentration (c)</span>
                <span className="font-mono text-[#0284C7] shrink-0">
                  {Number.isFinite(concentration)
                    ? Number(concentration.toPrecision(4))
                    : 0}{" "}
                  mol/L
                </span>
              </div>
              <input
                type="range"
                min="0"
                max={cMax}
                step={cMax / 200}
                value={Math.min(cMax, Math.max(0, concentration || 0))}
                onChange={(e) => onChangeConcentration(e.target.value)}
                className="w-full h-2 cursor-pointer accent-[#0284C7]"
              />
            </label>
          )}
          {onChangePathLength && (
            <label className="block">
              <div className="flex justify-between gap-2 text-[12px] font-bold mb-1">
                <span className="text-primary">Path length (l)</span>
                <span className="font-mono text-[#15803D] shrink-0">
                  {Number.isFinite(pathLength) ? pathLength.toFixed(2) : "1.00"} cm
                </span>
              </div>
              <input
                type="range"
                min="0.2"
                max="5"
                step="0.1"
                value={Math.min(5, Math.max(0.2, pathLength || 1))}
                onChange={(e) => onChangePathLength(e.target.value)}
                className="w-full h-2 cursor-pointer accent-[#10B981]"
              />
            </label>
          )}
        </div>
      )}
    </div>
  );
}
