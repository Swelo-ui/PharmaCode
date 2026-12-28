import { useState } from 'react'
import { ArrowDown, ArrowUp, Copy, Save, Trash2 } from 'lucide-react'
import type { Method } from './analysis'
import './editors.css'

const fields = {
  flow: ['Flow (mL/min)', 0.05, 10],
  temp: ['Oven (°C)', 22, 90],
  organic: ['Start B (%)', 0, 100],
  endB: ['End B (%)', 0, 100],
  minutes: ['Run time (min)', 0.1, 180],
  nm: ['Wavelength (nm)', 190, 600],
  volume: ['Injection (µL)', 0.1, 200],
  length: ['Length (mm)', 10, 500],
  diameter: ['Inner Ø (mm)', 1, 10],
  particle: ['Particle (µm)', 1, 20],
} as const
const choices = { phase: ['C18', 'C8'], solvent: ['ACN', 'MeOH'], detector: ['UV', 'PDA'] }
type Numeric = keyof typeof fields
type Saved = { name: string; method: Method }
const key = 'chromatosim.methods.v1'
function limits(m: Method, k: Numeric) {
  return k === 'nm' && m.detector === 'PDA' ? ([fields.nm[0], 200, 400] as const) : fields[k]
}
function valid(m: Method, k: Numeric) {
  const [, min, max] = limits(m, k)
  return Number.isFinite(m[k]) && m[k] >= min && m[k] <= max && (k !== 'nm' || Number.isInteger(m[k]))
}
function validMethod(m: Method) {
  return (
    !!m &&
    (Object.keys(fields) as Numeric[]).every((k) => valid(m, k)) &&
    (Object.keys(choices) as (keyof typeof choices)[]).every((k) => choices[k].includes(m[k]))
  )
}
function readSaved(): Saved[] {
  try {
    const data = JSON.parse(localStorage.getItem(key) || '[]')
    return data.filter((s: Saved) => typeof s?.name === 'string' && validMethod(s.method))
  } catch {
    return []
  }
}

export function MethodEditor({
  method,
  apply,
  locked,
}: {
  method: Method
  apply: (m: Method) => void
  locked: boolean
}) {
  const [draft, setDraft] = useState(method)
  const [saved, setSaved] = useState(readSaved)
  const [name, setName] = useState('')
  const [notice, setNotice] = useState('')
  const allowed = validMethod(draft)
  const update = (change: Partial<Method>) => {
    setDraft({ ...draft, ...change })
    setNotice('')
  }
  const preset = (organic: number, endB: number) => {
    update({
      phase: 'C18',
      length: 150,
      diameter: 4.6,
      particle: 5,
      temp: 30,
      solvent: 'ACN',
      flow: 1,
      detector: 'UV',
      nm: 254,
      volume: 10,
      minutes: 10,
      organic,
      endB,
    })
    setName('')
  }
  function save() {
    if (!allowed || !name.trim() || locked) return
    const next = [{ name: name.trim(), method: draft }, ...saved.filter((s) => s.name !== name.trim())]
    try {
      localStorage.setItem(key, JSON.stringify(next))
      setSaved(next)
      setNotice(`Saved “${name.trim()}” on this device.`)
    } catch {
      setNotice('Could not save. Check browser storage permissions and space.')
    }
  }
  function number(k: Numeric) {
    const [label, min, max] = limits(draft, k)
    return (
      <label>
        {label}
        <input
          type="number"
          min={min}
          max={max}
          step={k === 'nm' ? 1 : 'any'}
          aria-invalid={!valid(draft, k)}
          value={Number.isFinite(draft[k]) ? draft[k] : ''}
          onChange={(e) => update({ [k]: e.target.valueAsNumber })}
        />
        {!valid(draft, k) && (
          <small>
            {k === 'nm' ? 'Whole number ' : ''}
            {min}–{max}
          </small>
        )}
      </label>
    )
  }
  function select(k: keyof typeof choices, label: string) {
    return (
      <label>
        {label}
        <select value={draft[k]} onChange={(e) => update({ [k]: e.target.value })}>
          {choices[k].map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </label>
    )
  }
  const { organic, endB, minutes } = draft
  const preview = valid(draft, 'organic') && valid(draft, 'endB') && valid(draft, 'minutes')
  return (
    <div className="cs-edit">
      {locked && <p role="status">Method editing is locked during operation.</p>}
      <fieldset disabled={locked}>
        <div className="cse-row">
          <strong>Draft</strong>
          <button onClick={() => preset(35, 35)}>Isocratic</button>
          <button onClick={() => preset(15, 75)}>Linear gradient</button>
          <button
            onClick={() => {
              setDraft(method)
              setName('')
              setNotice('')
            }}
          >
            Reset to applied
          </button>
          {!!saved.length && (
            <select
              aria-label="Load saved method"
              value=""
              onChange={(e) => {
                const item = saved[Number(e.target.value)]
                setDraft(item.method)
                setName(item.name)
                setNotice('')
              }}
            >
              <option value="" disabled>
                Load saved…
              </option>
              {saved.map((s, i) => (
                <option key={s.name} value={i}>
                  {s.name}
                </option>
              ))}
            </select>
          )}
        </div>
        <div className="cse-split">
          <div>
            <strong>Mobile phase · A: Water</strong>
            <div className="cse-grid">
              {select('solvent', 'Solvent B')}
              {number('flow')}
              {number('minutes')}
              {number('organic')}
              {number('endB')}
              {number('temp')}
            </div>
          </div>
          <div className="cse-profile">
            <strong>{organic === endB ? 'Isocratic' : 'Linear gradient'} · % B</strong>
            {preview ? (
              <>
                <div className="cse-row">
                  {organic}%<span>{endB}%</span>
                </div>
                <svg
                  viewBox="0 0 240 100"
                  preserveAspectRatio="none"
                  role="img"
                  aria-label={`B: ${organic}% to ${endB}% over ${minutes} minutes`}
                >
                  <path
                    d="M0 25H240 M0 50H240 M0 75H240 M60 0V100 M120 0V100 M180 0V100"
                    stroke="#d8e5ec"
                  />
                  <path d={`M0 ${100 - organic} L240 ${100 - endB} V100 H0 Z`} fill="#007d741f" />
                  <path
                    d={`M0 ${100 - organic} L240 ${100 - endB}`}
                    stroke="#007d74"
                    strokeWidth="2.5"
                  />
                </svg>
                <div className="cse-row">
                  0 min<span>{minutes} min</span>
                </div>
              </>
            ) : (
              <p>Check composition and run time.</p>
            )}
          </div>
        </div>
        <div>
          <strong>Column</strong>
          <div className="cse-grid">
            {select('phase', 'Phase')}
            {number('length')}
            {number('diameter')}
            {number('particle')}
          </div>
        </div>
        <div>
          <strong>Acquisition</strong>
          <div className="cse-grid">
            {select('detector', 'Detector')}
            {number('nm')}
            {number('volume')}
          </div>
        </div>
        <div className="cse-row cse-footer">
          <input
            aria-label="Method name"
            placeholder="Method name"
            maxLength={48}
            value={name}
            onChange={(e) => {
              setName(e.target.value)
              setNotice('')
            }}
          />
          <button disabled={!allowed || !name.trim()} onClick={save}>
            <Save size={15} />
            {saved.some((s) => s.name === name.trim()) ? 'Overwrite saved' : 'Save locally'}
          </button>
          <button className="cse-primary" disabled={!allowed} onClick={() => apply(draft)}>
            Apply method
          </button>
        </div>
        {notice && <p role="status">{notice}</p>}
      </fieldset>
    </div>
  )
}

export type Vial = { sample: string; concentration: number; slot: number }

const blind = 42
const demo: Vial[] = [
  { slot: 1, sample: 'Blank', concentration: 0 },
  ...[10, 25, 50, 75].map((concentration, i) => ({ slot: i + 2, sample: 'Standard', concentration })),
  { slot: 6, sample: 'Unknown', concentration: blind },
]
function amount(v: Vial) {
  return v.sample === 'Unknown' ? 'Blind' : `${Number(v.concentration.toPrecision(6))} mg/L`
}
export function Vials({
  capacity,
  queue,
  setQueue,
  locked,
}: {
  capacity: number
  queue: Vial[]
  setQueue: (q: Vial[]) => void
  locked: boolean
}) {
  const slots = Array.from({ length: capacity }, (_, i) => i + 1)
  const [sample, setSample] = useState('Standard')
  const [stock, setStock] = useState('100')
  const [aliquot, setAliquot] = useState('5')
  const [final, setFinal] = useState('10')
  const [copies, setCopies] = useState('1')
  const n = Number(copies)
  const diluted = sample !== 'Blank' && sample !== 'Unknown'
  const concentration = diluted
    ? (Number(stock) * Number(aliquot)) / Number(final)
    : sample === 'Blank'
      ? 0
      : blind
  const validMix =
    !diluted ||
    (Number(stock) > 0 &&
      Number(aliquot) > 0 &&
      Number(final) >= Number(aliquot) &&
      Number.isFinite(concentration) &&
      concentration > 0)
  const validCount = Number.isInteger(n) && n >= 1 && n <= 10
  function move(i: number, j: number) {
    const next = queue.slice()
    next.splice(j, 0, ...next.splice(i, 1))
    setQueue(next)
  }
  function place(slot: number, vial?: Vial) {
    if (locked || !validCount || (!vial && !validMix)) return
    setQueue([
      ...queue,
      ...Array.from({ length: n }, () => ({ ...(vial ?? { sample, concentration, slot }) })),
    ])
  }
  return (
    <div className="cs-edit">
      {locked && <p role="status">Vial preparation is locked during operation.</p>}
      <fieldset disabled={locked}>
        <div>
          <strong>Prepare a vial</strong>
          <div className="cse-grid">
            <label style={{ gridColumn: '1 / -1' }}>
              Sample
              <select value={sample} onChange={(e) => setSample(e.target.value)}>
                <option value="Blank">Blank</option>
                <optgroup label="Single compound">
                  <option>Paracetamol</option>
                  <option>Caffeine</option>
                </optgroup>
                <optgroup label="Training mixtures">
                  <option value="Standard">Standard · Paracetamol + caffeine</option>
                  <option value="Unknown">Unknown · Blind mixture</option>
                  <option value="Impurity">Impurity · Standard + impurity</option>
                </optgroup>
              </select>
            </label>
            {diluted && (
              <>
                <label>
                  Stock (mg/L)
                  <input
                    type="number"
                    min="0"
                    step="any"
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                  />
                </label>
                <label>
                  Aliquot (mL)
                  <input
                    type="number"
                    min="0"
                    step="any"
                    value={aliquot}
                    onChange={(e) => setAliquot(e.target.value)}
                  />
                </label>
                <label>
                  Final vol. (mL)
                  <input
                    type="number"
                    min="0"
                    step="any"
                    value={final}
                    onChange={(e) => setFinal(e.target.value)}
                  />
                </label>
              </>
            )}
            <label>
              Injections
              <input
                type="number"
                min={1}
                max={10}
                value={copies}
                aria-invalid={!validCount}
                onChange={(e) => setCopies(e.target.value)}
              />
            </label>
          </div>
          <p aria-live="polite">
            {!validCount
              ? 'Choose 1–10 injections.'
              : !validMix
                ? 'Use positive values. Final volume must be at least the aliquot volume.'
                : sample === 'Unknown'
                  ? 'Blind sample · Determine concentration from calibration.'
                  : `Prepared ${sample.toLowerCase()}: ${amount({ sample, concentration, slot: 0 })}`}
            {validCount && validMix && sample === 'Standard' &&
              ' · Training mixture: this concentration applies to each compound.'}
          </p>
        </div>
        <div>
          <strong>Vial preparation tray</strong>
          <p>
            These numbers are vial IDs, not rack positions. Choose an unused ID to prepare a vial or
            select a prepared vial to repeat its injection. Then place each vial in the 3D autosampler rack.
          </p>
          <div className="cse-rack">
            {slots.map((slot) => {
              const v = queue.find((item) => item.slot === slot)
              const title = v ? `Repeat ${v.sample}, ${amount(v)}` : `Prepare ${sample}`
              return (
                <button
                  key={slot}
                  title={title}
                  aria-label={`Vial ${slot}: ${title}`}
                  data-type={v?.sample}
                  disabled={!validCount || (!v && !validMix)}
                  onClick={() => place(slot, v)}
                >
                  {slot}
                </button>
              )
            })}
          </div>
        </div>
        <div className="cse-row">
          <strong aria-live="polite">Sequence ({queue.length})</strong>
          <button onClick={() => setQueue(demo.map((v) => ({ ...v })))}>
            Replace with demo sequence
          </button>
        </div>
        {!queue.length && <p>Prepare a vial to begin the sequence.</p>}
        <ol className="cse-list">
          {queue.map((v, i) => (
            <li key={i}>
              <span>{i + 1}</span>
              <span>Vial {v.slot}</span>
              <b>{v.sample}</b>
              <span>{amount(v)}</span>
              <div className="cse-tools">
                <button
                  aria-label={`Move injection ${i + 1} up`}
                  title="Move up"
                  disabled={!i}
                  onClick={() => move(i, i - 1)}
                >
                  <ArrowUp size={16} />
                </button>
                <button
                  aria-label={`Move injection ${i + 1} down`}
                  title="Move down"
                  disabled={i === queue.length - 1}
                  onClick={() => move(i, i + 1)}
                >
                  <ArrowDown size={16} />
                </button>
                <button
                  aria-label={`Repeat injection ${i + 1}`}
                  title="Repeat injection"
                  onClick={() => setQueue([...queue.slice(0, i + 1), { ...v }, ...queue.slice(i + 1)])}
                >
                  <Copy size={15} />
                </button>
                <button
                  aria-label={`Remove injection ${i + 1}`}
                  title="Remove injection"
                  onClick={() => setQueue(queue.filter((_, j) => i !== j))}
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </li>
          ))}
        </ol>
      </fieldset>
    </div>
  )
}
