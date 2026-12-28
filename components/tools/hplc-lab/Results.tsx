import { useMemo, useState } from 'react'
import { ChartNoAxesCombined, Download, FileText, RotateCcw } from 'lucide-react'
import {
  componentName,
  integrate,
  review,
  spectrum,
  type Edits,
  type Limits,
  type Peak,
  type Point,
  type Run,
} from './analysis'
import { difference, maxBytes, maxRows, parseReference, type Units } from './reference'
import './results.css'

const fmt = (x: number | null, n = 2) => (x === null ? '—' : x.toFixed(n))
const knownConcentration = ['Standard', 'Impurity', 'Paracetamol', 'Caffeine']
type ImportedTrace = ReturnType<typeof parseReference> & { name: string; units: Units }
const levels = Array.from({ length: 101 }, (_, i) => 200 + 2 * i)
function csv(file: string, rows: (number | string | null)[][]) {
  const text = rows
    .map((row) => row.map((v) => `"${String(v ?? 'Unavailable').replace(/"/g, '""')}"`).join(','))
    .join('\r\n')
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob(['\ufeff', text], { type: 'text/csv;charset=utf-8' }))
  a.download = `ChromatoSim-${file}.csv`
  a.click()
  window.setTimeout(() => URL.revokeObjectURL(a.href), 1000)
}

function Plot({
  data,
  peaks = [],
  imported,
  label,
  fit,
}: {
  data: Point[]
  peaks?: Peak[]
  imported?: ImportedTrace
  label: string
  fit?: { slope: number; intercept: number } | null
}) {
  const small = label !== 'Time (min)',
    w = small ? 410 : 810,
    h = 176
  const start = label === 'Wavelength (nm)' ? 200 : 0
  const other = imported?.data ?? []
  const span = Math.max(data[data.length - 1]?.t ?? 0, other[other.length - 1]?.t ?? 0) - start || 1
  let lo = 0,
    hi = 1
  for (const series of [data, other]) {
    for (const p of series) {
      lo = Math.min(lo, p.y)
      hi = Math.max(hi, p.y)
    }
  }
  hi = Math.ceil(hi * 1.15)
  lo = Math.floor(lo)
  const x = (t: number) => 50 + ((w - 74) * (t - start)) / span
  const y = (v: number) => h - ((h - 12) * (v - lo)) / (hi - lo)
  const point = (p: Point) => `${x(p.t).toFixed(2)},${y(p.y).toFixed(2)}`
  const line = data.map(point).join(' ')
  return (
    <svg
      className="csr-plot"
      viewBox={`0 0 ${w} 214`}
      role="img"
      aria-label={`${label} versus ${fit ? 'area in mAU seconds' : 'absorbance in mAU'}${imported ? ', solid simulation and orange imported reference' : ''}`}
    >
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <path
            stroke="#e0e9ed"
            d={`M50 ${y(lo + ((hi - lo) * i) / 4)}H${w - 24} M${x(start + (span * i) / 4)} 12V${h}`}
          />
          <text x="43" textAnchor="end" y={y(lo + ((hi - lo) * i) / 4) + 4}>
            {+fmt(lo + ((hi - lo) * i) / 4, 1)}
          </text>
          <text textAnchor="middle" x={x(start + (span * i) / 4)} y={h + 16}>
            {+fmt((start + (span * i) / 4) / (small ? 1 : 60))}
          </text>
        </g>
      ))}
      <text x={w / 2} y="211" textAnchor="middle">
        {label}
      </text>
      {peaks.map((p, i) => (
        <g key={i}>
          <rect x={x(p.start)} y="12" width={x(p.end) - x(p.start)} height={h - 12} fill="#007d7415" />
          <text
            x={x(p.rt)}
            y={Math.max(16, y(data[Math.round(p.rt * 5)]?.y ?? 0) - 6)}
            textAnchor="middle"
          >
            {i + 1}
          </text>
        </g>
      ))}
      {imported && (
        <g stroke="#b45115" fill="none" strokeWidth="1.8" >
          {imported.regular ? (
            <polyline points={other.map(point).join(' ')} strokeDasharray="5 4" />
          ) : (
            <path d={other.map((p) => `M${point(p)}h.1`).join('')} strokeLinecap="round" />
          )}
          {imported.peaks.slice(0, 50).map((p, i) => (
            <g key={i}>
              <path d={`M${x(p.rt)} ${h}v-9`} />
              <text x={x(p.rt)} y={h - 12} textAnchor="middle" stroke="none" fill="#a54810">R{i + 1}</text>
            </g>
          ))}
        </g>
      )}
      {fit ? (
        <>
          <line
            x1={x(data[0].t)}
            x2={x(span)}
            y1={y(fit.intercept + fit.slope * data[0].t)}
            y2={y(fit.intercept + fit.slope * span)}
            stroke="#007d74"
            strokeWidth="2"
          />
          {data.map(({ t, y: v }, i) => (
            <circle key={i} cx={x(t)} cy={y(v)} r="4" fill="#23456b">
              <title>
                {t} mg/L · {fmt(v)} mAU·s
              </title>
            </circle>
          ))}
        </>
      ) : (
        <polyline
          fill="none"
          stroke="#007d74"
          strokeWidth="1.8"
          vectorEffect="non-scaling-stroke"
          points={line}
        />
      )}
    </svg>
  )
}

function Boundaries({
  peaks,
  data,
  onApply,
}: {
  peaks: Peak[]
  data: Point[]
  onApply: (v: Limits[]) => void
}) {
  const [error, setError] = useState('')
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        const input = new FormData(event.currentTarget)
        const next: Limits[] = peaks.map((_, i) => [
          Number(input.get(`left${i}`)),
          Number(input.get(`right${i}`)),
        ])
        if (
          next.some(
            ([a, b], i) =>
              a >= b || (i > 0 && a < next[i - 1][1]) || a >= peaks[i].rt || b <= peaks[i].rt,
          ) ||
          integrate(data, next).length !== peaks.length
        ) {
          setError(
            'Use non-overlapping intervals around each apex, with measurable signal above baseline.',
          )
          return
        }
        onApply(next)
        setError('')
      }}
      className="csr-row"
    >
      {peaks.map((p, i) => (
        <fieldset key={i}>
          <legend>Peak {i + 1} · seconds</legend>
          <label>
            Start
            <input
              name={`left${i}`}
              type="number"
              min={0}
              max={data[data.length - 1].t}
              step="0.2"
              required
              defaultValue={p.start}
            />
          </label>
          <label>
            End
            <input
              name={`right${i}`}
              type="number"
              min={0}
              max={data[data.length - 1].t}
              step="0.2"
              required
              defaultValue={p.end}
            />
          </label>
        </fieldset>
      ))}
      <button type="submit" className="csr-primary">
        Apply limits
      </button>
      {error && <p role="alert">{error}</p>}
    </form>
  )
}

type Props = { runs: Run[]; advanced?: boolean }
export default function Results({ runs, advanced = false }: Props) {
  const [selected, setSelected] = useState('')
  const [edits, setEdits] = useState<Edits>({})
  const run = runs.find((r) => r.id === selected) ?? runs[0]
  if (!run)
    return (
      <div className="cs-results csr-empty">
        <ChartNoAxesCombined size={32} />
        <strong>No acquisitions yet</strong>
        <p>
          Run a blank, standards at two or more levels, then a blind sample to calculate the caffeine
          assay.
        </p>
      </div>
    )
  return (
    <div className="cs-results">
      <label className="csr-run">
        Acquisition
        <select value={run.id} onChange={(e) => setSelected(e.target.value)}>
          {runs.map((r) => (
            <option key={r.id} value={r.id}>
              {r.id} · {r.sample}{' '}
              {knownConcentration.includes(r.sample) ? `${r.concentration} mg/L` : ''} ·{' '}
              {r.method.detector} {r.method.nm} nm{!r.complete ? ' · Interrupted' : ''}
            </option>
          ))}
        </select>
      </label>
      <Review key={run.id} run={run} runs={runs} advanced={advanced} edits={edits} setEdits={setEdits} />
    </div>
  )
}

function Review({
  run,
  runs,
  advanced,
  edits,
  setEdits,
}: Props & { run: Run; edits: Edits; setEdits: (v: Edits) => void }) {
  const m = run.method,
    pda = m.detector === 'PDA',
    blind = run.sample === 'Unknown'
  const [nm, setNm] = useState(m.nm)
  const [peak, setPeak] = useState(0)
  const [assignment, assign] = useState('')
  const [answer, submit] = useState<number | null>(null)
  const { data, peaks, warnings, points, fit, precision, reference, assay } = useMemo(
    () => review(run, runs, nm, edits),
    [run, runs, nm, edits],
  )
  const key = `${run.id}:${nm}`,
    apex = peaks[peak] ?? peaks[0]
  const spec = apex ? spectrum(run, apex.rt) : []
  const total = peaks.reduce((s, p) => s + p.area, 0)
  const method = `${m.phase} · ${m.length} × ${m.diameter} mm · ${m.particle} µm · ${m.temp} °C · ${m.flow} mL/min · ${m.organic} → ${m.endB}% ${m.solvent} in water · ${m.minutes} min · ${m.volume} µL · ${m.detector} ${m.nm} nm`
  const status = warnings.length
    ? `Failed: ${warnings.join('; ')}`
    : run.sample === 'Blank'
      ? 'Blank clear'
      : 'Peak suitability passed'
  const hide = advanced && blind && assignment !== '1'
  const rows = peaks.map((p, i) => [
    i + 1,
    advanced && blind
      ? assignment === String(i)
        ? 'Caffeine (manual)'
        : 'Unassigned'
      : run.sample === 'Blank' || warnings.length
        ? 'Unassigned'
        : componentName(run.sample, i),
    fmt(p.rt / 60, 3),
    fmt(p.area),
    fmt((100 * p.area) / total),
    fmt(p.height),
    fmt(p.plates, 0),
    fmt(p.tailing),
    fmt(p.resolution),
    p.start,
    p.end,
  ])
  const headings = [
    'Peak',
    'Suggested ID',
    'RT (min)',
    'Area (mAU·s)',
    'Area %',
    'Height (mAU)',
    'Plates',
    'Tailing',
    'Rs',
    'Start (s)',
    'End (s)',
  ]
  const meta = [
    ['ChromatoSim · Training simulation v1 · Not for QC'],
    ['Run', run.id, run.sample],
    ['Method', method],
    ['Review wavelength (nm)', nm],
    ['Acquired (s)', run.seconds],
    ['Suitability', status],
    ['Integration', edits[key] ? 'Manual' : 'Automatic'],
  ]
  const report = () =>
    csv(`${run.id}-report`, [
      ...meta,
      ...(knownConcentration.includes(run.sample) ? [[`${run.sample} (mg/L)`, run.concentration]] : []),
      headings,
      ...rows,
      [],
      ['Caffeine calibration'],
      ['Standard (mg/L)', 'Area (mAU·s)'],
      ...points,
      ['Slope', fit?.slope ?? null],
      ['Intercept', fit?.intercept ?? null],
      ['R²', fit?.r2 ?? null],
      ['Max replicate RSD (%)', precision],
      ['Assay (mg/L)', hide || (advanced && answer === null) ? null : assay],
      ...(answer !== null
        ? [
            ['Submitted (mg/L)', answer],
            ['Expected (mg/L)', run.concentration],
          ]
        : []),
    ])
  return (
    <>
      <div className="csr-row csr-tools">
        {pda && (
          <label>
            Review wavelength
            <select
              value={nm}
              onChange={(e) => {
                setNm(+e.target.value)
                setPeak(0)
                assign('')
              }}
            >
              {[...new Set([...levels, m.nm])]
                .sort((a, b) => a - b)
                .map((n) => (
                  <option value={n} key={n}>
                    {n} nm
                  </option>
                ))}
            </select>
          </label>
        )}
        <button
          onClick={() =>
            csv(`${run.id}-trace`, [
              ...meta,
              ['Time (s)', 'Response (mAU)'],
              ...data.map((p) => [p.t, p.y]),
            ])
          }
        >
          <Download size={16} />
          Trace CSV
        </button>
        <button className="csr-primary" onClick={report}>
          <FileText size={16} />
          Report CSV
        </button>
      </div>
      <p>{method}</p>
      <div className={warnings.length ? 'csr-warn' : 'csr-good'} role="status">
        {status}
      </div>
      <section>
        <div className="csr-row">
          <strong>Absorbance · {nm} nm</strong>
          <span>mAU · shaded integration windows</span>
        </div>
        <ReferenceComparison key={nm} data={data} peaks={peaks} nm={nm} />
        {peaks.length ? (
          <>
            <div className="csr-scroll" tabIndex={0}>
              <table>
                <thead>
                  <tr>
                    {headings.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row, i) => (
                    <tr key={i}>
                      {row.map((cell, j) => (
                        <td key={j}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <details>
              <summary>Edit integration limits · {edits[key] ? 'Manual' : 'Automatic'}</summary>
              <Boundaries
                key={JSON.stringify([key, edits[key]])}
                peaks={peaks}
                data={data}
                onApply={(v) => setEdits({ ...edits, [key]: v })}
              />
              {edits[key] && (
                <button
                  onClick={() => {
                    const next = { ...edits }
                    delete next[key]
                    setEdits(next)
                  }}
                >
                  <RotateCcw size={15} />
                  Restore automatic limits
                </button>
              )}
            </details>
          </>
        ) : (
          <p>No measurable peaks in the acquired interval at {nm} nm.</p>
        )}
      </section>
      <div className="csr-grid">
        <section>
          <strong>Caffeine calibration</strong>
          <p>
            {points.length} matching standard injections · Highest replicate RSD:{' '}
            {precision === null ? 'unavailable' : `${fmt(precision)}%`}
          </p>
          {fit ? (
            <>
              <p>
                Area (mAU·s) = {fmt(fit.slope, 3)} × concentration {fit.intercept < 0 ? '−' : '+'}{' '}
                {fmt(Math.abs(fit.intercept), 3)} · R² {fmt(fit.r2, 5)}
              </p>
              <Plot data={points.map(([t, y]) => ({ t, y }))} fit={fit} label="Concentration (mg/L)" />
            </>
          ) : (
            <p>
              Acquire suitable standards at two or more concentrations using this method. Repeat a level
              to calculate precision.
            </p>
          )}
        </section>
        {pda && (
          <section>
            <strong>Apex spectrum · mAU</strong>
            {spec.length ? (
              <>
                <div className="csr-row">
                  <label>
                    Peak
                    <select value={peaks.indexOf(apex)} onChange={(e) => setPeak(+e.target.value)}>
                      {peaks.map((p, i) => (
                        <option key={i} value={i}>
                          {i + 1} · {fmt(p.rt / 60, 3)} min
                        </option>
                      ))}
                    </select>
                  </label>
                  <button
                    onClick={() =>
                      csv(`${run.id}-spectrum`, [
                        ...meta,
                        ['Apex (s)', apex.rt],
                        ['Wavelength (nm)', 'Response (mAU)'],
                        ...spec.map((p) => [p.t, p.y]),
                      ])
                    }
                  >
                    <Download size={16} />
                    Spectrum CSV
                  </button>
                </div>
                <Plot data={spec} label="Wavelength (nm)" />
              </>
            ) : (
              <p>Select a wavelength with a measurable peak to view the apex spectrum.</p>
            )}
          </section>
        )}
        {blind && (
          <section>
            <strong>Blind caffeine assay</strong>
            {reference !== null && <p>Mean caffeine RT in standards: {fmt(reference / 60, 3)} min.</p>}
            {advanced && (
              <label>
                Assign caffeine
                <select value={assignment} onChange={(e) => assign(e.target.value)}>
                  <option value="">Select peak</option>
                  {peaks.map((p, i) => (
                    <option key={i} value={i}>
                      Peak {i + 1} · {fmt(p.rt / 60, 3)} min
                    </option>
                  ))}
                </select>
              </label>
            )}
            {assay === null ? (
              <p>Assay unavailable. Check suitability, calibration range and matching standards.</p>
            ) : hide ? (
              <p>Match a peak to the caffeine reference before submitting.</p>
            ) : (
              <>
                {!advanced && (
                  <p>
                    Calculated from peak area: <b>{fmt(assay)} mg/L</b>
                  </p>
                )}
                {answer === null ? (
                  <form
                    className="csr-row"
                    onSubmit={(e) => {
                      e.preventDefault()
                      submit(Number(new FormData(e.currentTarget).get('answer')))
                    }}
                  >
                    <label>
                      Your result (mg/L)
                      <input type="number" required min="0" step="any" name="answer" />
                    </label>
                    <button className="csr-primary">Submit assay</button>
                  </form>
                ) : (
                  <p role="status">
                    Submitted {answer} mg/L · Calculated {fmt(assay)} mg/L · Expected {run.concentration}{' '}
                    mg/L · Error {fmt(100 * (answer / run.concentration - 1))}%
                  </p>
                )}
              </>
            )}
          </section>
        )}
      </div>
      <details>
        <summary>Training limits and model assumptions</summary>
        <p>
          Educational simulation only. Approximate RP migration uses 68% column porosity, a 0.5 mL
          gradient delay and illustrative solvent-strength coefficients. Split Gaussian peaks, estimated
          UV bands and repeatable run-specific noise are simulated at 5 Hz. PDA spectra cover 200–400 nm
          in 2 nm steps.
        </p>
        <p>
          Expect one peak for pure compounds, two for the standard mixture, three for impurity samples.
          Limits: ≥2,000 plates, 0.8–2.0
          tailing, Rs ≥1.5, R² ≥0.995, replicate RSD ≤2%. RSD needs repeated standards. Integration uses
          local straight baselines and trapezoid areas. Area % is not mass %. A dash means unavailable.
          Not a validated QC method.
        </p>
      </details>
    </>
  )
}

function ReferenceComparison({ data, peaks, nm }: { data: Point[]; peaks: Peak[]; nm: number }) {
  const [imported, setImported] = useState<ImportedTrace>()
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [pairs, setPairs] = useState<Record<number, string>>({})
  const references = imported?.peaks ?? []
  const mismatch = imported?.nm != null && imported.nm !== nm
  function clear() {
    setImported(undefined)
    setPairs({})
    setError('')
  }
  async function load(form: HTMLFormElement) {
    clear()
    const values = new FormData(form)
    const file = values.get('file')
    if (!(file instanceof File) || !file.size) return setError('Choose a non-empty CSV file.')
    if (file.size > maxBytes) return setError('File exceeds the 2 MiB limit. Export a shorter trace.')
    const units = { time: values.get('time'), signal: values.get('signal') } as Units
    setLoading(true)
    try {
      const trace = parseReference(await file.text(), units)
      setImported({ ...trace, name: file.name, units })
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not read this file.')
    } finally {
      setLoading(false)
    }
  }
  return (
    <>
      {imported && (
        <div className="csr-legend">
          <span>Simulation · {nm} nm</span>
          <span className={imported.regular ? '' : 'csr-dots'}>
            R · Imported {imported.simulated ? 'simulation' : 'reference'}
            {imported.nm !== null ? ` · ${imported.nm} nm` : ''}
          </span>
        </div>
      )}
      <div className="csr-scroll">
        <Plot data={data} peaks={peaks} label="Time (min)" imported={imported} />
      </div>
      <details className="csr-reference">
        <summary>Compare with a reference CSV{imported ? ` · ${imported.name}` : ''}</summary>
        <p>
          Use two columns: time, then UV response. Optional header, decimal points and comma, tab or
          semicolon separators. Up to {maxRows.toLocaleString()} points or 2 MiB. Processed locally;
          the file is not saved or included in calibration, suitability or report exports.
        </p>
        <form className="csr-row" onSubmit={(event) => {
          event.preventDefault()
          void load(event.currentTarget)
        }}>
          <label>Reference CSV
            <input name="file" type="file" accept=".csv,.tsv,.txt,text/csv" required disabled={loading} onChange={clear} />
          </label>
          <label>Time unit
            <select name="time" disabled={loading} onChange={clear}>
              <option value="s">Seconds</option>
              <option value="min">Minutes</option>
            </select>
          </label>
          <label>Signal unit
            <select name="signal" disabled={loading} onChange={clear}>
              <option>mAU</option><option>AU</option>
            </select>
          </label>
          <button type="submit" className="csr-primary" disabled={loading}>{loading ? 'Reading…' : 'Import trace'}</button>
          {imported && <button type="reset" onClick={clear}>Remove</button>}
        </form>
        {error && <p role="alert">{error}</p>}
        {imported && (
          <>
            <p role="status">
              {imported.simulated ? 'ChromatoSim export, not a lab measurement' : 'External reference · source not verified'}
              {' · '}{imported.data.length.toLocaleString()} points · {imported.units.time}, {imported.units.signal}
              {' · '}{references.length} automatically integrated peaks
            </p>
            <p>
              Compare only the same analyte and method, including wavelength, concentration and injection
              volume. Check detector response and integration limits independently. Peaks are not identified
              by retention time alone. This comparison does not validate the simulation or the lab method.
            </p>
            {mismatch ? (
              <p className="csr-warn">Wavelength mismatch. Select the {imported.nm} nm channel and reimport to compare peaks.</p>
            ) : !imported.regular ? (
              <p className="csr-warn">Sample spacing varies by more than 10%. Points only; no interpolation or reference integration.</p>
            ) : !references.length ? (
              <p>No reference peaks met the automatic integration threshold. Check units and sampling density.</p>
            ) : references.length > 50 ? (
              <p className="csr-warn">Only 50 reference peaks are marked. Export a shorter, less noisy interval to pair peaks.</p>
            ) : (
              <>
                <p>Pair each reference peak with the corresponding simulation peak below. Δ = simulation minus reference. Percentages use the reference value.</p>
                <div className="csr-scroll" tabIndex={0}>
                  <table aria-label="Reference peak comparisons">
                    <thead><tr>
                      <th>Reference</th><th>RT (min)</th><th>Area (mAU·s)</th><th>Simulation peak</th>
                      <th>Δ RT (s)</th><th>Δ RT (%)</th><th>Δ area (mAU·s)</th><th>Δ area (%)</th>
                    </tr></thead>
                    <tbody>{references.map((ref, i) => {
                      const selected = pairs[i] ?? ''
                      const sim = selected === '' ? null : peaks[Number(selected)]
                      const diff = sim ? difference(sim, ref) : null
                      return <tr key={i}>
                        <td>R{i + 1}</td><td>{fmt(ref.rt / 60, 4)}</td><td>{fmt(ref.area, 3)}</td>
                        <td>
                          <select aria-label={`Simulation peak for reference R${i + 1}`} value={selected}
                            disabled={!peaks.length} onChange={(e) => setPairs({ ...pairs, [i]: e.target.value })}>
                            <option value="">{peaks.length ? 'Unpaired' : 'No peaks'}</option>
                            {peaks.map((p, j) => (
                              <option key={j} value={j} disabled={selected !== String(j) && Object.values(pairs).includes(String(j))}>
                                {j + 1} · {fmt(p.rt / 60, 3)} min
                              </option>
                            ))}
                          </select>
                        </td>
                        <td>{fmt(diff?.rt ?? null, 3)}</td><td>{fmt(diff?.rtPercent ?? null)}</td>
                        <td>{fmt(diff?.area ?? null, 3)}</td><td>{fmt(diff?.areaPercent ?? null)}</td>
                      </tr>
                    })}</tbody>
                  </table>
                </div>
              </>
            )}
          </>
        )}
      </details>
    </>
  )
}
