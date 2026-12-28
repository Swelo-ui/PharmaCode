import type { Method, Run } from './analysis'

export interface State {
  power: boolean
  door: boolean
  oven: boolean
  column: boolean
  inlet: boolean
  outlet: boolean
  purge: boolean
  loaded: boolean
  primed: boolean
  lineA: boolean
  lineB: boolean
  connected: boolean
  needleDirty: boolean
  pumping: boolean
  lamp: boolean
  ready: boolean
  pressure: number
  flow: number
  temp: number
  a: number
  b: number
  waste: number
  elapsed: number
  warm: number
  stable: number
  leaked: number
  tripped: boolean
  method: Method
  sample: string
  concentration: number
  fault: string
  active: Run | null
  runs: Run[]
  message: string
  log: string[]
  errors: number
}

const faults = ['air', 'leak', 'blockage', 'pump', 'lamp', 'carryover', 'worn', 'drift']
const capacity = 500,
  trip = 400,
  ambient = 22
export function initial(): State {
  return {
    power: false,
    door: false,
    oven: false,
    column: false,
    inlet: false,
    outlet: false,
    purge: false,
    loaded: false,
    primed: false,
    lineA: false,
    lineB: false,
    connected: false,
    needleDirty: false,
    pumping: false,
    lamp: false,
    ready: false,
    pressure: 0,
    flow: 0,
    temp: ambient,
    a: capacity,
    b: capacity,
    waste: 0,
    elapsed: 0,
    stable: 0,
    warm: 0,
    leaked: 0,
    tripped: false,
    method: {
      flow: 1,
      temp: 30,
      organic: 35,
      endB: 65,
      minutes: 6,
      nm: 254,
      volume: 10,
      length: 150,
      diameter: 4.6,
      particle: 5,
      phase: 'C18',
      solvent: 'ACN',
      detector: 'UV',
    },
    sample: 'Blank',
    concentration: 50,
    fault: 'none',
    active: null,
    runs: [],
    message: 'Switch on the instrument to begin.',
    log: [],
    errors: 0,
  }
}

// Illustrative mixture curves at 30 °C, not measured solvent property tables.
// Excess viscosity peaks earlier in water/ACN than in water/methanol.
function mixture(solvent: Method['solvent'], x: number) {
  const water = 0.8 * (1 - x)
  return solvent === 'MeOH'
    ? water + 0.51 * x + 3 * x * (1 - x)
    : water + 0.31 * x + 1.65 * x * (1 - x) ** 3
}
const reference = mixture('ACN', 0.35)
export function pressureFor(m: Method, organic = m.organic): number {
  const viscosity = (mixture(m.solvent, organic / 100) / reference) * Math.exp(0.021 * (30 - m.temp))
  return 105 * m.flow * (m.length / 150) * (4.6 / m.diameter) ** 2 * (5 / m.particle) ** 2 * viscosity
}

// Three hold-up volumes at assumed 68% total porosity. All clock values in seconds.
export function equilibriumSeconds(m: Method): number {
  return Math.ceil((((3 * 0.68 * Math.PI * (m.diameter / 2) ** 2 * m.length) / 1000) * 60) / m.flow)
}
function bothLines(s: State) {
  return s.lineA && s.lineB && s.connected
}
function secured(s: State) {
  return s.column && s.inlet && s.outlet
}
function ready(s: State) {
  return (
    !s.active &&
    s.power &&
    bothLines(s) &&
    s.primed &&
    secured(s) &&
    !s.purge &&
    s.pumping &&
    s.lamp &&
    s.warm >= 60 &&
    !s.oven &&
    !s.door &&
    s.loaded &&
    Math.abs(s.temp - s.method.temp) < 0.5 &&
    s.stable >= equilibriumSeconds(s.method) &&
    s.a > 0 &&
    s.b > 0 &&
    s.waste < capacity
  )
}
function event(s: State, message: string, patch: Partial<State> = {}): State {
  const state = {
    ...s,
    ...patch,
    message,
    log: [`${Math.floor(s.elapsed)} s · ${message}`, ...s.log].slice(0, 100),
  }
  state.ready = ready(state)
  return state
}
function reject(s: State, message: string) {
  return event(s, message, { errors: s.errors + 1 })
}
function locked(s: State) {
  return s.pumping || s.pressure > 1
}
const stop = { pumping: false, flow: 0, stable: 0 }

export function applyMethod(s: State, m: Method): State {
  if (s.active) return reject(s, 'Abort or finish acquisition before changing the method.')
  const limits = [
    [m.flow, 0.05, 5],
    [m.temp, 15, 80],
    [m.organic, 0, 100],
    [m.endB, 0, 100],
    [m.minutes, 0.5, 60],
    [m.nm, 200, 400],
    [m.volume, 0.1, 100],
    [m.length, 25, 300],
    [m.diameter, 1, 10],
    [m.particle, 1, 10],
  ]
  if (
    limits.some(([v, min, max]) => !Number.isFinite(v) || v < min || v > max) ||
    !['UV', 'PDA'].includes(m.detector) ||
    !['ACN', 'MeOH'].includes(m.solvent) ||
    !['C18', 'C8'].includes(m.phase) ||
    !Number.isInteger(m.nm)
  )
    return reject(s, 'Method outside the simulated instrument range.')
  const old = s.method
  const hardware =
    old.length !== m.length ||
    old.diameter !== m.diameter ||
    old.particle !== m.particle ||
    old.phase !== m.phase
  if ((hardware || m.solvent !== old.solvent) && locked(s))
    return reject(s, 'Stop flow and wait below 1 bar before changing column or solvent.')
  return event(s, 'Method applied. Check equilibrium before injecting.', {
    method: { ...m },
    stable: 0,
    primed: s.primed && old.solvent === m.solvent,
    flow: s.pumping ? m.flow : 0,
    tripped: s.tripped && (s.fault === 'blockage' || pressureFor(m) >= trip),
  })
}

export function next(s: State): string {
  if (!s.power) return 'power'
  if (s.active) return 'abort'
  if (!bothLines(s)) return 'connect'
  if (s.waste >= capacity || (!s.primed && s.waste > capacity - 5)) return s.pumping ? 'pump' : 'empty'
  if (Math.min(s.a, s.b) <= (s.primed ? 0 : 2.5)) return s.pumping ? 'pump' : 'refill'
  if (!s.primed) return s.pressure > 1 ? 'equilibrate' : s.purge ? 'prime' : 'valve'
  if (s.purge) return 'valve'
  if (!secured(s)) {
    if (!s.oven) return 'oven'
    if (!s.column) return 'mount'
    return s.inlet ? 'outlet' : 'inlet'
  }
  if (s.oven) return 'oven'
  if (!s.pumping) return 'pump'
  if (!s.lamp) return 'lamp'
  if (!s.loaded) return s.door ? 'load' : 'door'
  if (s.door) return 'door'
  return ready(s) ? 'inject' : 'equilibrate'
}

function finish(s: State, complete: boolean): State {
  if (!s.active) return s
  const run = { ...s.active, complete }
  return event(s, `${run.sample} ${complete ? 'complete' : 'interrupted'}.`, {
    active: null,
    runs: [run, ...s.runs],
    stable: run.method.organic === run.method.endB ? s.stable : 0,
  })
}

export function act(s: State, action: string): State {
  if (action === 'abort') return s.active ? finish(s, false) : reject(s, 'No acquisition in progress.')
  if (s.active)
    return reject(s, 'Acquisition in progress. Finish or abort before changing the instrument.')
  if (action.startsWith('fault:')) {
    const fault = action.slice(6)
    if (!faults.includes(fault) || s.fault !== 'none')
      return reject(s, 'Resolve the current challenge before setting another.')
    return event(s, 'Challenge started. Inspect readings and compare a test injection.', { fault })
  }
  if (action === 'power') {
    if (locked(s)) return reject(s, 'Stop the pump and wait for pressure to fall before shutdown.')
    return s.power
      ? event(s, 'Instrument off.', { power: false, lamp: false, warm: 0, stable: 0 })
      : event(s, 'Power on.', { power: true })
  }
  if (!s.power) return reject(s, 'Switch on power first.')
  if (action.startsWith('repair:')) {
    if (action.slice(7) !== s.fault || s.fault === 'none')
      return reject(s, 'That intervention did not address the cause. Recheck the symptoms.')
    if (s.fault === 'carryover') return act(s, 'wash')
    if (s.fault === 'air') return act(s, 'prime')
    if (s.fault === 'drift')
      return event(s, 'Baseline reset. Re-equilibrate and verify with a standard.', {
        fault: 'none',
        stable: 0,
      })
    if (s.fault === 'lamp')
      return s.lamp
        ? reject(s, 'Turn the lamp off before replacing it.')
        : event(s, 'Lamp replaced. Switch it on and allow warm-up.', { fault: 'none', warm: 0 })
    if (locked(s)) return reject(s, 'Stop flow and wait below 1 bar before service.')
    if (s.fault === 'worn' && (!s.oven || !s.column))
      return reject(s, 'Open the oven with the worn column in place for simulated replacement.')
    const reprime = s.fault === 'leak' || s.fault === 'pump'
    return event(s, reprime ? 'Service complete. Reprime both lines and retest.' : 'Part replaced. Equilibrate and retest.', {
      fault: 'none',
      primed: s.primed && !reprime,
      stable: 0,
      tripped: false,
    })
  }
  if (['lineA', 'lineB', 'connect', 'refill', 'empty', 'valve', 'oven', 'column', 'mount', 'inlet', 'outlet', 'prime'].includes(action) && locked(s))
    return reject(s, 'Stop flow and wait below 1 bar before accessing the fluid path.')
  switch (action) {
    case 'lineA':
    case 'lineB': {
      const lineA = action === 'lineA' ? !s.lineA : s.lineA
      const lineB = action === 'lineB' ? !s.lineB : s.lineB
      const connected = lineA && lineB
      const message = connected
        ? 'Both inlets connected and degassed. Prime both lines.'
        : `Inlet ${action.slice(-1)} ${s[action] ? 'disconnected' : 'connected'}. Both lines required.`
      return event(s, message, { lineA, lineB, connected, primed: false, stable: 0 })
    }
    case 'connect':
      return event(s, 'A and B connected and degassed.', {
        lineA: true, lineB: true, connected: true, primed: bothLines(s) && s.primed,
      })
    case 'refill':
      return event(s, 'Fresh solvents fitted. Reprime both lines.', {
        a: capacity,
        b: capacity,
        primed: false,
      })
    case 'empty':
      return event(s, 'Waste emptied.', { waste: 0 })
    case 'valve':
      return event(s, s.purge ? 'Purge closed.' : 'Purge open to waste.', { purge: !s.purge })
    case 'prime':
      if (!bothLines(s) || !s.purge)
        return reject(s, 'Connect both lines and open the purge valve first.')
      if (s.a <= 2.5 || s.b <= 2.5 || s.waste > capacity - 5)
        return reject(s, 'Check reservoirs and space for 5 mL waste.')
      return event(s, 'Primed 2.5 mL per line to waste. Prime pump stopped.', {
        a: s.a - 2.5,
        b: s.b - 2.5,
        waste: s.waste + 5,
        primed: true,
        fault: s.fault === 'air' ? 'none' : s.fault,
      })
    case 'oven':
      return event(s, s.oven ? 'Oven closed.' : 'Oven open.', { oven: !s.oven })
    case 'mount':
      if (!s.oven) return reject(s, 'Open the oven to access the column.')
      if (s.inlet || s.outlet) return reject(s, 'Disconnect both fittings before removing the column.')
      return event(s, s.column ? 'Column removed.' : 'Column seated. Secure inlet and outlet.', {
        column: !s.column, inlet: false, outlet: false, stable: 0,
      })
    case 'inlet':
    case 'outlet':
      if (!s.oven || !s.column) return reject(s, 'Open the oven and seat the column first.')
      return event(s, `Column ${action} ${s[action] ? 'disconnected' : 'secured'}.`, {
        [action]: !s[action], stable: 0,
      })
    case 'column':
      if (!s.oven) return reject(s, 'Open the oven to access the column.')
      return event(s, s.column ? 'Column removed.' : 'Column installed and fittings secured.', {
        column: !s.column,
        inlet: !s.column,
        outlet: !s.column,
        stable: 0,
      })
    case 'door':
      return event(s, s.door ? 'Sampler closed.' : 'Sampler open.', { door: !s.door })
    case 'load':
      if (!s.door) return reject(s, 'Open the sampler to load a vial.')
      return event(s, `${s.sample} loaded.`, { loaded: true })
    case 'pump':
      if (s.pumping) return event(s, 'Flow stopped. Pressure decaying.', stop)
      if (!s.primed || !bothLines(s) || s.purge || !secured(s) || s.oven)
        return reject(s, 'Prime, close purge, secure both column fittings and close the oven.')
      if (s.a <= 0 || s.b <= 0 || s.waste >= capacity)
        return reject(s, 'Check solvent and waste levels.')
      if (s.tripped)
        return reject(s, 'Pressure lockout. Resolve restriction or apply a lower pressure method.')
      if (s.pressure >= trip) return reject(s, 'Wait for pressure to decay before restarting.')
      return event(s, 'Flow started. Equilibrating.', { pumping: true, flow: s.method.flow })
    case 'lamp':
      return event(s, s.lamp ? 'Lamp off.' : 'Lamp warming.', { lamp: !s.lamp, warm: 0 })
    case 'equilibrate':
      if (!s.pumping) return s.pressure > 1 ? tick(s, 30) : reject(s, 'Start flow before equilibrating.')
      return tick(
        s,
        Math.max(
          1,
          equilibriumSeconds(s.method) - s.stable,
          60 - s.warm,
          Math.abs(s.temp - s.method.temp) * 4,
        ),
      )
    case 'inject': {
      if (!ready(s)) return reject(s, `Not ready. Next: ${next(s)}.`)
      if (!Number.isFinite(s.concentration) || s.concentration < 0)
        return reject(s, 'Check vial concentration.')
      const active: Run = {
        id: `R${1 + Math.max(s.runs.length, Number(s.runs[0]?.id.slice(1)) || 0)}`,
        method: { ...s.method },
        sample: s.sample,
        concentration: s.concentration,
        fault: s.sample === 'Blank' && s.needleDirty && s.fault === 'none' ? 'carryover' : s.fault,
        seconds: 0,
        complete: false,
      }
      // Training threshold only: mg/L × µL gives ng. Residue follows injection even if aborted.
      const highMass = s.sample !== 'Blank' && s.concentration * s.method.volume > 1200
      return event(s, `Acquiring ${s.sample}.`, { active, needleDirty: s.needleDirty || highMass })
    }
    case 'flush': {
      if (!s.pumping || !secured(s) || s.purge || s.oven)
        return reject(s, 'Run flow through the installed column before rinsing.')
      if (s.fault !== 'none') return reject(s, 'Resolve the instrument challenge before rinsing.')
      // Training-only rinse for this buffer-free binary RP system. Advance by three hold-up volumes.
      const method = { ...s.method, organic: 80, endB: 80 }
      const rinsed = tick({ ...s, method }, equilibriumSeconds(method))
      const restored = { ...rinsed, method: s.method, stable: 0, ready: false }
      return rinsed.pumping
        ? event(restored, 'Column rinse complete (80% B). Stop flow or re-equilibrate.')
        : restored
    }
    case 'wash':
      if (!bothLines(s) || !s.primed || s.door || s.b <= 1 || s.waste > capacity - 1)
        return reject(s, 'Close sampler, check solvent B, prime and check waste.')
      return event(s, 'Needle washed with 1 mL B. Verify with a blank.', {
        b: s.b - 1,
        waste: s.waste + 1,
        needleDirty: false,
        fault: s.fault === 'carryover' ? 'none' : s.fault,
      })
    default:
      return reject(s, 'Unknown instrument command.')
  }
}

function alarm(s: State, reason: string): State {
  return event(finish(s, false), reason, stop)
}

// Step at most one second under flow. The mixer draws a linear ramp immediately;
// downstream pressure sees it only after the 0.5 mL dwell volume.
export function tick(input: State, seconds: number): State {
  if (!Number.isFinite(seconds) || seconds <= 0) return input
  let s = { ...input, active: input.active && { ...input.active } }
  if (s.pumping && !bothLines(s)) {
    s = alarm({ ...s, connected: false, primed: false }, 'Inlet disconnected. Reconnect and prime both lines.')
  }
  if (s.pumping && !secured(s)) {
    s = alarm(s, 'Column path open. Stop and check both fittings before restarting.')
  }
  const m = s.method,
    duration = m.minutes * 60
  while (seconds > 0) {
    const t = s.active?.seconds ?? 0
    let dt = s.pumping ? Math.min(seconds, 1, s.active ? duration - t : Infinity) : seconds
    if (s.pumping) {
      const rate =
        m.flow *
        (s.fault === 'pump' ? 0.85 : s.fault === 'air' ? 0.72 : s.fault === 'blockage' ? 0.8 : 1)
      const delivered = s.fault === 'leak' ? rate * 0.65 : rate
      const slope = s.active ? (m.endB - m.organic) / duration : 0
      const drawB = (d: number) => (((rate * d) / 60) * (m.organic + slope * (t + d / 2))) / 100
      const fits = (d: number) =>
        drawB(d) < s.b && (rate * d) / 60 - drawB(d) < s.a && (delivered * d) / 60 + s.waste < capacity
      const limited = !fits(dt)
      if (limited) {
        let low = 0,
          high = dt
        for (let i = 0; i < 40; i++) {
          const mid = (low + high) / 2
          if (fits(mid)) low = mid
          else high = mid
        }
        dt = low
      }
      const b = drawB(dt),
        volume = (rate * dt) / 60
      s.a -= volume - b
      s.b -= b
      s.waste += (delivered * dt) / 60
      s.flow = delivered
      s.leaked += ((rate - delivered) * dt) / 60
      s.stable += dt
      if (s.active) s.active.seconds += dt
      const ripple = Math.sin(3 * (s.elapsed + dt))
      const factor =
        s.fault === 'leak'
          ? 0.45
          : s.fault === 'air'
            ? 0.65 + 0.25 * ripple
            : s.fault === 'pump'
              ? 1 + 0.15 * ripple
              : 1
      const organic = m.organic + slope * Math.max(0, t + dt - 30 / delivered)
      const target =
        s.fault === 'blockage' ? 550 : factor * pressureFor({ ...m, temp: s.temp, flow: rate }, organic)
      s.pressure += (target - s.pressure) * (1 - Math.exp(-dt / 2))
      if (limited) {
        const full = capacity - s.waste < 1e-8
        if (full) s.waste = capacity
        else {
          s.primed = false
          if (s.a < 1e-8) s.a = 0
          if (s.b < 1e-8) s.b = 0
        }
        s = alarm(
          s,
          full
            ? 'Waste full. Empty before restarting.'
            : 'Solvent exhausted. Refill and prime both lines.',
        )
      } else if (s.pressure >= trip) {
        s.tripped = true
        s.pressure = trip
        s = alarm(s, 'Pressure trip at 400 bar. Check restriction, column and flow.')
      } else if (s.active && s.active.seconds >= duration - 1e-8) {
        s.active.seconds = duration
        s = finish(s, true)
      }
    } else {
      s.pressure *= Math.exp(-dt / 3)
      if (s.pressure < 0.01) s.pressure = 0
    }
    const target = s.power && !s.oven ? m.temp : ambient
    s.temp += Math.sign(target - s.temp) * Math.min(Math.abs(target - s.temp), dt / 4)
    if (s.lamp) s.warm += dt
    s.elapsed += dt
    seconds -= dt
  }
  if (!s.ready && ready(s)) return event(s, 'Ready for injection.')
  s.ready = ready(s)
  return s
}
