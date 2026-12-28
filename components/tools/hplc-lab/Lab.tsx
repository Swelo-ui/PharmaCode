"use client";
import { useEffect, useRef, useState, type ReactNode } from 'react'
import {
  Activity,
  ArrowRight,
  BookOpen,
  Box,
  ChartNoAxesCombined,
  Check,
  ChevronDown,
  Clock3,
  Droplets,
  Gauge,
  GraduationCap,
  History,
  Lightbulb,
  Maximize2,
  Minimize2,
  Minus,
  MousePointer2,
  Pause,
  Play,
  Plus,
  Power,
  RotateCcw,
  Route,
  Settings2,
  Square,
  TestTubes,
  Thermometer,
  Wrench,
  X,
} from 'lucide-react'
import { initial, tick, act, next, applyMethod, type State } from './machine'
import { advance, resume, score } from './session'
import { controls, faults, guide, modes, parts } from './guide'
import { MethodEditor, Vials, type Vial } from './Editors'
import Trace from './Trace'
import './workstation.css'
import Bench from './Bench'
import Results from './Results'
import Handbook from './Handbook'
import RackPanel from './RackPanel'
import { transfer, prepared, occupant, position, complete, retain, type Rack } from './handling'
const storage = 'chromatosim.acquisitions.v1'
const panels: Record<string, string> = {
  '/method': 'Method editor',
  '/injection': 'Sample sequence',
  '/reports': 'Results & reports',
  '/chromatogram': 'Results & reports',
  '/troubleshooting': 'Troubleshooting',
  '/learn': 'HPLC handbook',
  '/reset': 'Reset instrument?',
  '/log': 'Event log',
}
const nav = [
  ['/', 'Instrument', Box],
  ['/method', 'Method', Settings2],
  ['/injection', 'Sequence', TestTubes],
  ['/reports', 'Results', ChartNoAxesCombined],
  ['/troubleshooting', 'Troubleshoot', Wrench],
] as const
const sample: Vial = { slot: 1, sample: 'Standard', concentration: 50 }
const clock = (sec: number) =>
  [Math.floor(sec / 60), Math.floor(sec % 60)].map((x) => String(x).padStart(2, '0')).join(':')
function restore() {
  const s = initial()
  try {
    s.runs = resume(localStorage.getItem(storage))
  } catch {
    /* private session */
  }
  return s
}
function Dialog({ title, close, children }: { title: string; close: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current!
    d.showModal()
    return () => d.close()
  }, [])
  return (
    <dialog
      className="l-dialog"
      ref={ref}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close()
      }}
    >
      <div>
        <div className="l-heading">
          <h2>{title}</h2>
          <button aria-label="Close" onClick={close}>
            <X />
          </button>
        </div>
        <div className="l-body">{children}</div>
      </div>
    </dialog>
  )
}
function describe(s: State, part: string) {
  return (
    {
      home: `${s.method.phase} · ${s.method.length} × ${s.method.diameter} mm · ${s.method.particle} µm`,
      solvents: `A · Water ${s.a.toFixed(1)} mL    B · ${s.method.solvent} ${s.b.toFixed(1)} mL`,
      pump: `Purge ${s.purge ? 'open' : 'closed'} · ${s.primed ? 'Primed' : 'Not primed'} · Set ${s.method.flow} mL/min`,
      sampler: `Door ${s.door ? 'open' : 'closed'} · ${s.loaded ? 'Rack ready' : 'Rack incomplete'}`,
      column: `${s.column ? s.method.phase : 'No column'} · ${Number(s.inlet) + Number(s.outlet)}/2 fittings · Set ${s.method.temp} °C`,
      detector: `${s.method.detector} · ${s.method.nm} nm · Lamp ${s.lamp ? 'on' : 'off'}`,
      waste: `${s.waste.toFixed(1)} / 500 mL`,
    } as Record<string, string>
  )[part]
}
export default function Lab() {
  const [hinglish, setHinglish] = useState(() => {
    try { return !!JSON.parse(localStorage.getItem('chromatosim.handbook.v1') || '{}').hindi } catch { return false }
  })
  const [path, go] = useState('/'),
    close = () => go('/')
  const [s, set] = useState(restore),
    [queue, setQueue] = useState<Vial[]>([sample]),
    [index, select] = useState<number | null>(null)
  const [mode, changeMode] = useState('Beginner'),
    [speed, setSpeed] = useState(10),
    [paused, pause] = useState(false),
    [part, focus] = useState('home'),
    [reset, reframe] = useState(0),
    [zoom, scale] = useState(0),
    [flowPath, overlay] = useState(false),
    [wide, expand] = useState(false),
    [hint, help] = useState(false),
    [showAll, toggle] = useState(false),
    [history, plot] = useState<number[]>([]),
    [examAt, startExam] = useState({ runs: 0, errors: 0 }),
    [problem, choose] = useState('air')
  const [finished, finish] = useState(false),
    [shutdown, clean] = useState(0)
  const [rack, setRack] = useState<Rack>({}),
    [held, hold] = useState<number | null>(null),
    [rackCap, setRackCap] = useState<12 | 24 | 48>(12)
  const pending = prepared(rack, queue)
  const [sessionStart, setSessionStart] = useState(s.runs.length)
  const running = index !== null,
    locked = running || !!s.active,
    exam = mode === 'Exam',
    guided = mode === 'Beginner' || (mode === 'Intermediate' && hint),
    curr = s.active || (s.runs.length > sessionStart ? s.runs[0] : undefined),
    action = next(s) === 'connect' ? (s.lineA ? 'lineB' : 'lineA') : next(s),
    manual = guide(s,hinglish),
    step = manual[action],
    vial = queue[index ?? 0],
    modal = panels[path]
  const stage = !s.power
    ? 0
    : [
        s.power,
        s.connected,
        s.primed && !s.purge,
        s.column && s.inlet && s.outlet && !s.oven,
        s.pumping && s.lamp,
        s.loaded && !s.door,
        s.ready || locked,
      ].filter(Boolean).length
  const cleanup = ['wash', 'flush', 'pump', 'lamp', 'power'][shutdown - 1]
  const heading = s.tripped
    ? 'Pressure trip'
    : s.active
      ? 'Acquiring'
      : !s.power
        ? 'Offline'
        : s.ready
          ? 'Ready'
          : s.pumping
            ? 'Conditioning'
            : 'Standby'
  const stateRef = useRef(s)
  stateRef.current = s
  useEffect(() => {
    if (paused || !s.power) return
    let last = performance.now()
    const id = setInterval(() => {
      const now = performance.now(),
        seconds = Math.min(1, (now - last) / 1000) * speed
      last = now
      set((prev) => tick(prev, seconds))
      plot((h) => [...h.slice(-149), stateRef.current.pressure])
    }, 200)
    return () => clearInterval(id)
  }, [speed, paused, s.power])
  useEffect(() => {
    const exit = (e: KeyboardEvent) => {
      if (e.key === 'Escape') expand(false)
    }
    window.addEventListener('keydown', exit)
    return () => window.removeEventListener('keydown', exit)
  }, [])
  useEffect(() => {
    try {
      localStorage.setItem(storage, JSON.stringify({ active: s.active, runs: s.runs.slice(0, 100) }))
    } catch {
      /* data still available in memory */
    }
  }, [s.active, s.runs])
  const previous = useRef(false)
  useEffect(() => {
    const ended = previous.current && !s.active
    previous.current = !!s.active
    if (index === null || s.active) return
    if (ended) {
      const upcoming = s.runs[0] ? advance(index, queue.length, s.runs[0]) : null
      select(upcoming)
      finish(upcoming === null && !!s.runs[0]?.complete)
      return
    }
    if (!s.pumping || !s.loaded || !vial) {
      select(null)
      return
    }
    if (s.ready && !paused) {
      const started = act({ ...s, sample: vial.sample, concentration: vial.concentration }, 'inject')
      set(started)
      if (!started.active) select(null)
    }
  }, [s, index, queue, vial, paused])
  function feedback(message: string, error = false, nextRack?: Rack) {
    set((prev) => ({
      ...prev,
      message,
      errors: prev.errors + Number(error),
      log: [`${Math.floor(prev.elapsed)} s · ${message}`, ...prev.log].slice(0, 100),
      ...(nextRack ? { loaded: complete(nextRack, queue), ready: false } : {}),
    }))
  }
  function changeRackCap(nextCap: 12 | 24 | 48) {
    if (queue.some(v => v.slot > nextCap)) return feedback('Remove higher vial IDs in Sequence before reducing capacity.', true)
    setRackCap(nextCap)
    const trimmed = retain(rack, queue, queue, nextCap)
    setRack(trimmed)
    set((prev) => ({ ...prev, loaded: complete(trimmed, queue), ready: false }))
    hold(null)
  }
  function toggleLanguage() {
    const nextHi = !hinglish
    setHinglish(nextHi)
    try {
      const saved = JSON.parse(localStorage.getItem('chromatosim.handbook.v1') || '{}')
      localStorage.setItem('chromatosim.handbook.v1', JSON.stringify({ ...saved, hindi: nextHi }))
    } catch {
      /* ignore storage errors */
    }
  }
  function moveVial(source: number, destination: number) {
    const result = transfer(rack, queue, { power: s.power, door: s.door, locked, capacity: rackCap }, source, destination)
    if (result.ok) {
      setRack(result.rack)
      hold(null)
      finish(false)
    }
    feedback(result.message, !result.ok, result.ok ? result.rack : undefined)
  }
  function pickVial(slot: number) {
    if (!s.power || !s.door || locked) {
      feedback('Open the sampler after the needle stops.', true)
      return
    }
    if (held === slot) {
      hold(null)
      feedback('Vial returned to its original position.')
      return
    }
    if (held !== null) {
      moveVial(held, slot)
      return
    }
    const v = slot ? occupant(rack, queue, slot) : prepared(rack, queue)
    if (!v && slot > 0 && pending) {
      moveVial(0, slot)
      return
    }
    if (!v) {
      feedback(
        slot
          ? 'No vial on the tray. Select a loaded vial to move it.'
          : 'No prepared vial left. Open Sequence to prepare more.',
      )
      return
    }
    hold(slot)
    feedback(`Holding V${v.slot} · ${v.sample}. Select a slot or return to tray.`)
  }
  function run(cmd: string) {
    if (locked && cmd !== 'abort') {
      feedback('Stop the sequence before handling the instrument.', true)
      return
    }
    if (held !== null) {
      feedback('Place the vial or return it to the tray first.', true)
      focus('sampler')
      return
    }
    finish(false)
    clean(0)
    if (cmd === 'abort') {
      select(null)
      if (!s.active) return
    }
    if (cmd === 'load') {
      if (!queue.length) {
        go('/injection')
        return
      }
      focus('sampler')
      reframe((n) => n + 1)
      if (!s.door) set((prev) => act(prev, 'door'))
      else feedback('Drag the vial into a slot or use Pick up in Manual loading.')
      return
    }
    if (cmd === 'inject') {
      if (!queue.length) {
        go('/injection')
        return
      }
      if (!complete(rack, queue)) {
        feedback('A scheduled vial is not in the rack. Open the sampler and place it.', true)
        focus('sampler')
        return
      }
      const changed = act({ ...s, sample: queue[0].sample, concentration: queue[0].concentration }, cmd)
      if (changed.active) {
        select(0)
        pause(false)
        focus('sampler')
      }
      set(changed)
      return
    }
    if (cmd === 'door' || cmd === 'oven') focus(cmd === 'door' ? 'sampler' : 'column')
    if (cmd === 'lineA' || cmd === 'lineB') focus('solvents')
    if (cmd === 'prime' || cmd === 'valve' || cmd === 'pump') focus('pump')
    if (cmd === 'lamp') focus('detector')
    if (cmd === 'column') cmd = 'mount'
    set((prev) => act(prev, cmd))
  }
  function pick(id: string, slot?: number) {
    const target =
      (
        {
          fitting: 'column',
          inlet: 'column',
          outlet: 'column',
          power: 'home',
          valve: 'pump',
          motor: 'pump',
          prime: 'pump',
          rack: 'sampler',
          vial: 'sampler',
          wash: 'sampler',
          inject: 'sampler',
          lineA: 'solvents',
          lineB: 'solvents',
          empty: 'waste',
        } as Record<string, string>
      )[id] || id
    if (parts[target]) focus(target)
    if (id === 'vial' || (id === 'rack' && slot !== undefined)) {
      pickVial(slot ?? 0)
      return
    }
    const cmd = (
      {
        inlet: 'inlet',
        outlet: 'outlet',
        fitting: 'column',
        power: 'power',
        valve: 'valve',
        motor: 'pump',
        prime: 'prime',
        inject: 'inject',
        wash: 'wash',
        empty: 'empty',
        lineA: 'lineA',
        lineB: 'lineB',
        rack: 'load',
        sampler: 'door',
        column: 'oven',
        detector: 'lamp',
      } as Record<string, string>
    )[id]
    if (cmd) run(cmd)
  }
  function switchMode(m: string) {
    changeMode(m)
    help(false)
    if (m === 'Exam') startExam({ runs: s.runs.length, errors: s.errors })
    if (m === 'Troubleshooting') go('/troubleshooting')
  }
  const button = (id: string) =>
    manual[id] && (
      <button
        key={id}
        onClick={() => run(id)}
        className={id === 'abort' ? 'danger' : id === action && guided ? 'recommended' : ''}
      >
        {id === 'power' && <Power size={15} />}
        {manual[id][0]}
      </button>
    )
  const metrics = [
    ['Pressure', s.pressure.toFixed(1), 'bar', Gauge],
    ['Flow rate', s.flow.toFixed(2), 'mL/min', Droplets],
    ['Oven', s.temp.toFixed(1), '°C', Thermometer],
    ['Detector', s.lamp ? s.method.nm : '—', 'nm', Lightbulb],
    [
      'Run time',
      clock(curr?.seconds || 0),
      `/ ${clock((curr?.method.minutes || s.method.minutes) * 60)}`,
      Clock3,
    ],
  ] as const
  return (
    <div className="laboratory" data-theme="light">
      <header className="l-header">
        <button className="l-brand" onClick={close}>
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="pcCsLogo" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
                <stop stopColor="#4C6EF5" />
                <stop offset="1" stopColor="#7B9BF7" />
              </linearGradient>
            </defs>
            <rect width="36" height="36" rx="10" fill="url(#pcCsLogo)" />
            <path
              d="M4 25h5l3-9 3 9h2l4-18 4 18 3-6 2 6h2"
              stroke="#FFFFFF"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="l-brand-text">
            <strong>
              Chromato<b>Sim</b>
            </strong>
            <small>by PharmaCode</small>
          </span>
        </button>
        <nav>
          {nav.map(([to, name, Icon]) => (
            <button
              key={name}
              aria-pressed={to === path || (to === '/' && !modal)}
              onClick={() => go(to)}
            >
              <Icon size={17} />
              {name}
            </button>
          ))}
        </nav>
        <div className="l-mode">
          <GraduationCap size={19} />
          <select aria-label="Training mode" value={mode} onChange={(e) => switchMode(e.target.value)}>
            {modes.map((m) => (
              <option key={m}>{m}</option>
            ))}
          </select>
          <ChevronDown size={14} />
        </div>
        <button className="lang-switch" title="Switch English / Hinglish" onClick={toggleLanguage}>
          {hinglish ? 'Hinglish' : 'EN'}
        </button>
        <button className="open-handbook" title="HPLC handbook" onClick={() => go('/learn')}>
          <BookOpen size={18} /> Guide
        </button>
      </header>
      <main className="l-main">
        <div className="l-status lab-panel">
          <div className="l-system">
            <small>System status</small>
            <strong>
              <i className={s.power ? 'on' : ''} />
              {paused ? 'Paused' : heading}
            </strong>
          </div>
          {metrics.map(([name, val, unit, Icon]) => (
            <div key={name}>
              <Icon size={19} />
              <div>
                <small>{name}</small>
                <strong>
                  {val} <em>{unit}</em>
                </strong>
              </div>
            </div>
          ))}
        </div>
        <div className={`l-grid ${locked ? 'acquiring' : ''}`}>
          <section
            className={`l-scene lab-panel ${part !== 'home' ? 'focused' : ''} ${wide ? 'expanded' : ''}`}
          >
            <Bench
              power={s.power}
              flow={s.flow}
              pressure={s.pressure}
              a={s.a / 500}
              b={s.b / 500}
              waste={s.waste / 500}
              door={s.door}
              oven={s.oven}
              column={s.column}
              purge={s.purge}
              loaded={s.loaded}
              running={!!s.active}
              elapsed={s.active?.seconds ?? s.elapsed}
              overlay={flowPath}
              focus={part}
              reset={reset}
              onPick={pick}
              zoom={zoom}
              lamp={s.lamp}
              paused={paused}
              slots={Object.values(rack)}
              slot={vial ? position(rack, vial) : undefined}
              canPlace={!!pending && !locked}
              held={held}
              onTransfer={moveVial}
              lineA={s.lineA}
              lineB={s.lineB}
              inlet={s.inlet}
              outlet={s.outlet}
              detector={s.method.detector}
              columnLength={s.method.length}
              solventB={s.method.solvent}
              rackCapacity={rackCap}
              hinglish={hinglish}
            />

            {part === 'sampler' && s.door && (
              <div className="rack-hint">
                {held !== null
                  ? hinglish
                    ? 'Vial haath mein hai · Khaali slot chuno'
                    : 'Vial in hand · Choose a slot'
                  : pending
                    ? hinglish
                      ? `V${pending.slot} · ${pending.sample} ko slot mein drag karo`
                      : `V${pending.slot} · ${pending.sample} — tap an empty slot or drag from tray`
                    : hinglish
                      ? 'Vial ko wapas tray mein drag karo'
                      : 'Drag a vial back to the tray'}
              </div>
            )}
            {part !== 'home' && (
              <div className="module-tip">
                {
                  (
                    {
                      sampler: s.door
                        ? hinglish
                          ? 'Uthane ke liye tap · Rakhne ke liye tap'
                          : 'Tap to lift · Tap again to place'
                        : hinglish
                          ? 'Door kholne ke liye glass par click karo'
                          : 'Click glass to open the sampler',
                      column: s.oven
                        ? hinglish
                          ? 'Fittings kasne/kholne ke liye click karo'
                          : 'Click the fittings to secure or release'
                        : hinglish
                          ? 'Column dekhne ke liye glass par click karo'
                          : 'Click glass to inspect the column',
                      solvents: hinglish
                        ? 'Line jodne ke liye A ya B par click karo'
                        : 'Select A or B to connect its inlet',
                      pump: 'Click pump heads, prime or purge valve',
                      waste: 'Click the cap to empty waste',
                      detector: 'Click the detector to toggle lamp',
                    } as Record<string, string>
                  )[part]
                }
              </div>
            )}
            <div className="l-caption">
              <span>3D LAB</span>
              <h1>Universal HPLC</h1>
            </div>
            <div className="l-scene-top">
              <button aria-pressed={flowPath} onClick={() => overlay(!flowPath)}>
                <Route size={16} />
                Flow path
              </button>
              <button
                title="Expand instrument"
                aria-label="Expand instrument"
                onClick={() => expand(!wide)}
              >
                {wide ? <Minimize2 size={17} /> : <Maximize2 size={17} />}
              </button>
            </div>
            <div className="l-cameras">
              <button title="Zoom in" aria-label="Zoom in" onClick={() => scale((n) => n + 1)}>
                <Plus />
              </button>
              <button title="Zoom out" aria-label="Zoom out" onClick={() => scale((n) => n - 1)}>
                <Minus />
              </button>
              <button
                title="Reset camera"
                aria-label="Reset camera"
                onClick={() => {
                  focus('home')
                  reframe((n) => n + 1)
                }}
              >
                <RotateCcw size={18} />
              </button>
            </div>
            <div className="l-mouse">
              <MousePointer2 size={15} /> Drag to rotate · Scroll to zoom · Click a part
            </div>
            <div className="l-view">
              <Box size={16} />
              <select value={part} aria-label="Camera focus" onChange={(e) => focus(e.target.value)}>
                {Object.entries(parts).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
              </select>
            </div>
          </section>
          <section className="lab-panel l-console">
            <div className="l-heading">
              <h2>Instrument control</h2>
              <button
                title="Reset instrument"
                aria-label="Reset instrument"
                onClick={() => go('/reset')}
              >
                <RotateCcw size={17} />
              </button>
            </div>
            <div className="l-scroll">
              {part === 'sampler' && s.door && s.power && !locked ? (
                <RackPanel
                  rack={rack}
                  queue={queue}
                  held={held}
                  capacity={rackCap}
                  setCapacity={changeRackCap}
                  hinglish={hinglish}
                  loadPrepared={() => {
                    let nextRack = rack
                    for (let slot = 1; slot <= rackCap && prepared(nextRack, queue); slot++) {
                      if (occupant(nextRack, queue, slot)) continue
                      const result = transfer(nextRack, queue, { power: s.power, door: s.door, locked, capacity: rackCap }, 0, slot)
                      if (result.ok) nextRack = result.rack
                    }
                    setRack(nextRack)
                    feedback('Prepared vials loaded in free positions.', false, nextRack)
                  }}
                  pick={pickVial}
                  edit={() => go('/injection')}
                  close={() => run('door')}
                />
              ) : guided && finished && !locked && s.pumping ? (
                <div className="l-guide">
                  <b>
                    <Check size={16} /> Sequence complete
                  </b>
                  <h3>
                    {curr?.sample} · {curr?.id}
                  </h3>
                  <p>Check the integrated peaks and suitability before reporting.</p>
                  <button className="primary" onClick={() => go('/reports')}>
                    Review results <ArrowRight size={16} />
                  </button>
                  <div>
                    <button onClick={() => finish(false)}>Next run</button>
                    <button
                      onClick={() => {
                        finish(false)
                        clean(1)
                      }}
                    >
                      Wash & shut down
                    </button>
                  </div>
                </div>
              ) : guided && shutdown > 0 && !locked ? (
                <div className="l-guide">
                  <b>Shutdown · {shutdown} / 5</b>
                  <p>{manual[cleanup][1]}</p>
                  <button
                    className="primary"
                    onClick={() => {
                      const changed = act(s, cleanup)
                      set(changed)
                      if (changed.errors === s.errors) clean(shutdown === 5 ? 0 : shutdown + 1)
                    }}
                  >
                    {manual[cleanup][0]}
                  </button>
                  <button onClick={() => clean(0)}>Back to setup</button>
                </div>
              ) : guided && step && !locked ? (
                <div className="l-guide">
                  <div>
                    <b>
                      <GraduationCap size={17} /> Guided practice
                    </b>
                    <small>{stage} / 7</small>
                  </div>
                  <div className="l-steps">
                    {Array.from({ length: 7 }, (_, i) => (
                      <i key={i} className={i < stage ? 'done' : ''} />
                    ))}
                  </div>
                  <h3>{step[0]}</h3>
                  <p>{step[1]}</p>
                  <button className="primary" onClick={() => run(action)}>
                    {action === 'power' ? <Power size={17} /> : <ArrowRight size={17} />}
                    {step[0]}
                  </button>
                </div>
              ) : locked ? (
                <div className="l-guide">
                  <b>
                    Slot {vial && position(rack, vial)} · {vial?.sample} ({(index ?? 0) + 1}/
                    {queue.length})
                  </b>
                  <p>
                    {s.active ? 'Acquiring detector signal' : 'Re-equilibrating before next injection'}
                  </p>
                  <progress max={s.method.minutes * 60} value={s.active?.seconds || 0} />
                  {s.active && (
                    <div className="l-preview">
                      <Trace run={s.active} history={history} minutes={s.method.minutes} />
                    </div>
                  )}
                  <button className="danger" onClick={() => run('abort')}>
                    <Square size={14} />
                    Abort sequence
                  </button>
                </div>
              ) : (
                <div className="l-guide">
                  <b>{mode} mode</b>
                  <p>
                    {exam
                      ? `Run a blank, standard and unknown in order. Score: ${score(s.runs.slice(0, s.runs.length - examAt.runs), s.errors - examAt.errors)}/100`
                      : mode === 'Troubleshooting'
                        ? 'Inspect the trace and pressure. Test a repair, then repeat the run.'
                        : 'Select a module on the instrument or use the controls below.'}
                  </p>
                  {mode === 'Intermediate' && <button onClick={() => help(true)}>Show hint</button>}
                </div>
              )}
              <div className="l-feedback" role="status">
                <Activity size={16} />
                {s.message || 'System idle. Switch on to begin.'}
              </div>
              <div className="l-row">
                <strong>{parts[part]}</strong>
                <button className="l-link" onClick={() => toggle(!showAll)}>
                  {showAll ? 'Selected only' : 'All controls'}
                </button>
              </div>
              <p>
                {describe(s, part)}
                {part === 'sampler' && ` · ${Object.keys(rack).length} placed`}
              </p>
              <div className="l-actions">
                {locked && <span>Controls locked during sequence</span>}
                {(showAll ? [...new Set(Object.values(controls).flat())] : controls[part])
                  .filter(
                    (id) =>
                      !locked && id !== 'abort' && !(guided && !showAll && !finished && id === action),
                  )
                  .map(button)}
              </div>
            </div>
            <div className="l-clock">
              <button
                aria-label={paused ? 'Resume clock' : 'Pause clock'}
                onClick={() => pause(!paused)}
              >
                {paused ? <Play size={16} /> : <Pause size={16} />}
              </button>
              Simulation speed
              <div className="l-toggle">
                {[1, 10, 60].map((n) => (
                  <button key={n} aria-pressed={speed === n} onClick={() => setSpeed(n)}>
                    {n}×
                  </button>
                ))}
              </div>
            </div>
          </section>
          <Trace run={curr} minutes={s.method.minutes} history={history} />
          <section className="lab-panel l-events">
            <div className="l-heading">
              <h3>
                <History size={17} /> Event log
              </h3>
              <button className="l-link" onClick={() => go('/log')}>
                View all
              </button>
            </div>
            <div>
              {s.log.slice(0, 4).map((l, i) => (
                <p key={i}>
                  <i />
                  {l}
                </p>
              ))}
              {!s.log.length && <p>Waiting for instrument startup.</p>}
            </div>
          </section>
        </div>
        <footer>
          Training simulation · RP-HPLC · Not for clinical or QC decisions{' '}
          <button type="button" onClick={() => go('/learn')}>
            <BookOpen size={14} /> HPLC handbook
          </button>
        </footer>
      </main>
      {modal && (
        <Dialog title={modal} close={close}>
          {path === '/method' && (
            <MethodEditor
              method={s.method}
              locked={locked}
              apply={(method) => {
                finish(false)
                clean(0)
                set((prev) => applyMethod(prev, method))
                close()
              }}
            />
          )}
          {path === '/injection' && (
            <Vials
              capacity={rackCap}
              queue={queue}
              locked={locked || (Object.keys(rack).length > 0 && !s.door) || held !== null}
              setQueue={(q) => {
                finish(false)
                const updated = retain(rack, queue, q)
                setRack(updated)
                setQueue(q)
                set((prev) => ({ ...prev, loaded: complete(updated, q), ready: false }))
              }}
            />
          )}
          {path === '/injection' && (
            <p className="l-note">
              {held !== null
                ? 'Return the held vial to the tray first.'
                : Object.keys(rack).length > 0 && !s.door
                  ? 'Open the sampler door to change the rack.'
                  : 'Vial IDs identify prepared samples. Place each vial in the 3D sampler before injection.'}
              <br />
              {queue.map((v, i) => (
                <span key={i}>
                  {i + 1}. V{v.slot} → {rack[v.slot] ? `slot ${rack[v.slot]}` : 'tray'}　
                </span>
              ))}
              <br />
              <button
                className="primary"
                disabled={locked}
                onClick={() => {
                  close()
                  focus('sampler')
                  if (s.power && !s.door) run('door')
                }}
              >
                Go to 3D sampler
              </button>
            </p>
          )}
          {['/reports', '/chromatogram'].includes(path) && (
            <Results runs={s.runs} advanced={exam || mode === 'Professional'} />
          )}
          {path === '/log' && (
            <div className="l-list">
              {s.log.map((l, i) => (
                <p key={i}>{l}</p>
              ))}
              {!s.log.length && 'No events yet.'}
            </div>
          )}
          {path === '/reset' && (
            <>
              <p>
                Return to powered off. Completed runs stay in Results; any active acquisition will be
                marked incomplete.
              </p>
              <button
                className="primary"
                onClick={() => {
                  const stopped = s.active ? act(s, 'abort') : s
                  setRack({})
                  hold(null)
                  setSessionStart(stopped.runs.length)
                  set({ ...initial(), runs: stopped.runs })
                  select(null)
                  finish(false)
                  clean(0)
                  pause(false)
                  plot([])
                  focus('home')
                  startExam({ runs: stopped.runs.length, errors: 0 })
                  close()
                }}
              >
                Reset instrument
              </button>
            </>
          )}
          {path === '/learn' && (
            <Handbook onLanguage={setHinglish}
              onPractice={(target) => {
                focus(target)
                reframe((n) => n + 1)
                close()
              }}
            />
          )}
          {path === '/troubleshooting' && (
            <div className="l-list">
              <p>
                Introduce one simulated fault, inspect instrument readings and try a repair. A clean
                repeat run is the final check.
              </p>
              <button
                disabled={locked || s.fault !== 'none'}
                onClick={() => {
                  changeMode('Troubleshooting')
                  run('fault:' + Object.keys(faults)[Math.floor(Math.random() * 8)])
                  close()
                }}
              >
                Start mystery fault
              </button>
              <label>
                Suspected cause{' '}
                <select value={problem} onChange={(e) => choose(e.target.value)}>
                  {Object.entries(faults).map(([k, v]) => (
                    <option key={k} value={k}>
                      {v[0]}
                    </option>
                  ))}
                </select>
              </label>
              <p>{faults[problem][1]}</p>
              <div className="l-actions">
                <button
                  disabled={locked || s.fault !== 'none'}
                  onClick={() => {
                    run('fault:' + problem)
                    close()
                  }}
                >
                  Simulate fault
                </button>
                <button
                  disabled={locked}
                  className="primary"
                  onClick={() => {
                    run(
                      problem === 'carryover'
                        ? 'wash'
                        : problem === 'air'
                          ? 'prime'
                          : 'repair:' + problem,
                    )
                    close()
                  }}
                >
                  <Check size={16} />
                  Attempt repair
                </button>
              </div>
              <p>{s.message}</p>
            </div>
          )}
        </Dialog>
      )}
    </div>
  )
}
