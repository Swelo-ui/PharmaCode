import { useMemo, useState } from 'react'
import { Activity, ChartSpline } from 'lucide-react'
import { signal, type Run } from './analysis'

export default function Trace({
  run,
  history,
  minutes,
}: {
  run?: Run
  history: number[]
  minutes: number
}) {
  const [pressure, show] = useState(false)
  const duration = (run?.method.minutes || minutes) * 60
  const n = 720

  const series = useMemo(
    () =>
      pressure
        ? history
        : run
          ? Array.from({ length: 1 + Math.floor((n * run.seconds) / duration) }, (_, i) =>
              signal(run, (i * duration) / n),
            )
          : [],
    [pressure, history, run, duration],
  )

  const maxVal = series.length ? Math.max(...series) : 0
  const minVal = series.length ? Math.min(0, ...series) : 0
  const top = Math.max(pressure ? 100 : 12, Math.ceil(maxVal * 1.18))
  const low = pressure ? 0 : Math.floor(minVal * 1.08)
  const spanY = Math.max(1, top - low)

  // Plot geometry inside 820×228 analytical frame
  const left = 60
  const right = 796
  const pTop = 18
  const pBottom = 184
  const w = right - left
  const h = pBottom - pTop

  const toX = (idx: number) =>
    left + (w * idx) / (pressure ? Math.max(1, 149) : n)
  const toY = (v: number) => pBottom - (h * (v - low)) / spanY
  const zeroY = toY(0)

  const linePts = series
    .map((v, i) => `${toX(i).toFixed(2)},${toY(v).toFixed(2)}`)
    .join(' ')

  const areaPath =
    series.length > 1
      ? `M ${toX(0).toFixed(2)},${zeroY.toFixed(2)} L ${linePts} L ${toX(series.length - 1).toFixed(2)},${zeroY.toFixed(2)} Z`
      : ''

  // Detect clear local peak apexes for real-time RT callouts (UV mode only)
  const peaks = useMemo(() => {
    if (pressure || series.length < 15) return []
    const threshold = Math.max(3.5, maxVal * 0.14)
    const found: { idx: number; rtMin: number; value: number }[] = []
    for (let i = 6; i < series.length - 6; i++) {
      const v = series[i]
      if (v < threshold) continue
      let isMax = true
      for (let k = i - 6; k <= i + 6; k++) {
        if (series[k] > v) {
          isMax = false
          break
        }
      }
      if (isMax && (!found.length || i - found[found.length - 1].idx > 26)) {
        found.push({
          idx: i,
          rtMin: ((i * duration) / n) / 60,
          value: v,
        })
      }
    }
    return found.slice(0, 6)
  }, [pressure, series, maxVal, duration])

  const lastVal = series.length ? series[series.length - 1] : null

  return (
    <section className="lab-panel l-trace">
      <div className="l-heading">
        <div className="flex items-center gap-2.5 flex-wrap">
          <h3>
            <ChartSpline size={18} /> {pressure ? 'Pump Pressure Trace' : 'Real-Time Chromatogram'}
          </h3>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F0F4FF] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#1A2B6B]">
            {pressure
              ? `Now: ${lastVal !== null ? lastVal.toFixed(1) : '0.0'} bar`
              : run
                ? `DAD · ${run.method.nm} nm · Max ${maxVal.toFixed(1)} mAU`
                : 'UV/DAD · Ready'}
          </span>
        </div>
        <div className="l-toggle">
          <button aria-pressed={!pressure} onClick={() => show(false)}>
            UV · mAU
          </button>
          <button aria-pressed={pressure} onClick={() => show(true)}>
            Pressure · bar
          </button>
        </div>
      </div>

      <div className="l-plot l-plot-real">
        <svg
          viewBox="0 0 820 228"
          role="img"
          aria-label={pressure ? 'Pressure trend in bar' : 'UV detector response in mAU over retention time in minutes'}
        >
          <defs>
            <linearGradient id="chromArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={pressure ? '#4C6EF5' : '#2563EB'} stopOpacity="0.24" />
              <stop offset="100%" stopColor={pressure ? '#4C6EF5' : '#2563EB'} stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {/* Instrument chart canvas background */}
          <rect x={left} y={pTop} width={w} height={h} fill="#FAFBFD" rx="3" />

          {/* Minor horizontal gridlines */}
          {Array.from({ length: 9 }, (_, i) => {
            const y = pTop + (h * i) / 8
            return (
              <line
                key={`mh-${i}`}
                x1={left}
                x2={right}
                y1={y}
                y2={y}
                stroke={i % 2 === 0 ? '#DDE5F2' : '#EDF2FA'}
                strokeWidth={i % 2 === 0 ? 1 : 0.8}
              />
            )
          })}

          {/* Major vertical gridlines + X ticks */}
          {[0, 1, 2, 3, 4, 5, 6].map((i) => {
            const x = left + (w * i) / 6
            return (
              <g key={`vx-${i}`}>
                <line
                  x1={x}
                  x2={x}
                  y1={pTop}
                  y2={pBottom}
                  stroke="#E2E8F4"
                  strokeWidth="1"
                  strokeDasharray={i === 0 || i === 6 ? undefined : '3 3'}
                />
                <line x1={x} x2={x} y1={pBottom} y2={pBottom + 5} stroke="#64748B" strokeWidth="1" />
                <text x={x} y={pBottom + 18} textAnchor="middle" fill="#475569" fontSize="11" fontWeight="600">
                  {pressure ? `${i * 5}` : ((duration / 360) * i).toFixed(2)}
                </text>
              </g>
            )
          })}

          {/* Y ticks */}
          {[0, 1, 2, 3, 4].map((i) => {
            const y = pTop + (h * i) / 4
            const labelVal = top - (spanY * i) / 4
            return (
              <g key={`vy-${i}`}>
                <line x1={left - 4} x2={left} y1={y} y2={y} stroke="#64748B" strokeWidth="1" />
                <text x={left - 9} y={y + 4} textAnchor="end" fill="#475569" fontSize="11" fontWeight="600">
                  {Math.abs(labelVal) < 0.05 ? '0' : labelVal.toFixed(top < 20 ? 1 : 0)}
                </text>
              </g>
            )
          })}

          {/* Dashed zero baseline */}
          <line
            x1={left}
            x2={right}
            y1={zeroY}
            y2={zeroY}
            stroke="#94A3B8"
            strokeWidth="1"
            strokeDasharray="4 4"
          />

          {/* Plot frame */}
          <rect x={left} y={pTop} width={w} height={h} fill="none" stroke="#94A3B8" strokeWidth="1.2" />

          {/* Area fill + signal trace */}
          {areaPath && <path d={areaPath} fill="url(#chromArea)" />}
          {linePts && (
            <polyline
              fill="none"
              stroke={pressure ? '#4C6EF5' : '#1A2B6B'}
              strokeWidth="2.1"
              strokeLinejoin="round"
              strokeLinecap="round"
              points={linePts}
            />
          )}

          {/* Peak retention time callouts */}
          {peaks.map((pk) => {
            const px = toX(pk.idx)
            const py = toY(pk.value)
            const labelY = Math.max(pTop + 14, py - 12)
            return (
              <g key={pk.idx}>
                <line
                  x1={px}
                  x2={px}
                  y1={py}
                  y2={zeroY}
                  stroke="#4C6EF5"
                  strokeWidth="1"
                  strokeDasharray="2 3"
                  opacity="0.55"
                />
                <circle cx={px} cy={py} r="3.2" fill="#4C6EF5" stroke="#FFFFFF" strokeWidth="1.2" />
                <text
                  x={px}
                  y={labelY}
                  textAnchor="middle"
                  fill="#1A2B6B"
                  fontSize="10.5"
                  fontWeight="700"
                >
                  {pk.rtMin.toFixed(2)} min
                </text>
              </g>
            )
          })}

          {/* Axis labels */}
          <text
            x={left + w / 2}
            y="220"
            textAnchor="middle"
            fill="#1A2B6B"
            fontSize="11.5"
            fontWeight="700"
          >
            {pressure ? 'Elapsed Monitoring Window (s)' : 'Retention Time (min)'}
          </text>
          <text
            x="16"
            y={pTop + h / 2}
            textAnchor="middle"
            fill="#1A2B6B"
            fontSize="11.5"
            fontWeight="700"
            transform={`rotate(-90 16 ${pTop + h / 2})`}
          >
            {pressure ? 'Pressure (bar)' : 'Response (mAU)'}
          </text>
        </svg>

        {!pressure && !run && (
          <span>
            <Activity size={15} /> Baseline standby — inject a sample to acquire live chromatogram
          </span>
        )}
      </div>
    </section>
  )
}
