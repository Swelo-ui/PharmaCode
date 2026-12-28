// Educational RP model v1. All internal times are seconds, response is mAU.
export type Method = {
  flow: number
  temp: number
  organic: number
  endB: number
  minutes: number
  nm: number
  volume: number
  length: number
  diameter: number
  particle: number
  phase: 'C18' | 'C8'
  solvent: 'ACN' | 'MeOH'
  detector: 'UV' | 'PDA'
}
export type Run = {
  id: string
  method: Method
  sample: string
  concentration: number
  fault: string
  seconds: number
  complete: boolean
}
export type Point = { t: number; y: number }
export type Limits = [number, number]
export type Peak = {
  start: number
  end: number
  rt: number
  area: number
  height: number
  plates: number | null
  tailing: number | null
  resolution: number | null
  width: number | null
}

// 0.5 mL mixer dwell; linear gradient followed by a hold.
export function organicAt(m: Method, seconds: number, flow = m.flow) {
  const fraction = Math.max(0, Math.min(1, (seconds - 30 / flow) / (60 * m.minutes)))
  return m.organic + (m.endB - m.organic) * fraction
}

const bands = [
  { name: 'Paracetamol', k: 0.85, strength: 0.06, max: 244, spread: 16, response: 1 },
  { name: 'Caffeine', k: 1.75, strength: 0.074, max: 272, spread: 18, response: 1.65 },
  { name: 'Impurity', k: 3.5, strength: 0.082, max: 259, spread: 15, response: 0.045 },
]
const mixture = bands.slice(0, 2)
const sampleBands = new Map<string, typeof bands>([
  ['Blank', []],
  ['Paracetamol', [bands[0]]],
  ['Caffeine', [bands[1]]],
  ['Standard', mixture],
  ['Unknown', mixture],
  ['Impurity', bands],
])

export function componentName(sample: string, index: number): string {
  return sampleBands.get(sample)?.[index]?.name ?? 'Unassigned'
}

const gauss = (z: number) => Math.exp(-0.5 * z * z)
function model(run: Run) {
  const { method: m, fault, sample } = run
  let seed = 17
  for (const ch of run.id) seed = (Math.imul(seed, 31) + ch.charCodeAt(0)) >>> 0
  // Spread consecutive autosampler IDs around the phase circle.
  const phase = ((Math.imul(seed, 2654435761) >>> 0) / 4294967296) * 2 * Math.PI
  const flow = m.flow * ({ air: 0.72, pump: 0.85, leak: 0.65, blockage: 0.8 }[fault] ?? 1)
  const t0 = (60 * 0.68 * Math.PI * (m.diameter / 2) ** 2 * m.length) / 1000 / flow
  const velocity = flow * (4.6 / m.diameter) ** 2
  const n = (m.length * 1000) / (3 * m.particle) / (0.5 + 0.25 * (velocity + 1 / velocity))
  const residual = sample === 'Blank' && fault === 'carryover'
  const mass = ((sample === 'Blank' ? (residual ? 2 : 0) : run.concentration) * m.volume) / 1000 // µg
  const overload = Math.max(0, mass / (m.diameter / 4.6) ** 2 - 1.2)
  const present = sampleBands.get(residual ? 'Caffeine' : sample) ?? []
  const components = present.map((band) => {
    // Integrate migration (1/(1+k)) through the delayed gradient. K values
    // and spectral bands are illustrative, not experimentally fitted data.
    const k =
      band.k *
      (m.phase === 'C8' ? 0.65 : 1) *
      (m.solvent === 'MeOH' ? 1.45 : 1) *
      Math.exp((30 - m.temp) * 0.021)
    let migrated = 0,
      rt = 0
    const dt = Math.max(0.1, (m.minutes * 60) / 5000)
    while (migrated < t0 && rt <= m.minutes * 60) {
      const b = organicAt(m, rt + dt / 2, flow)
      const speed = 1 / (1 + k * Math.exp((35 - b) * band.strength))
      rt += Math.min(dt, (t0 - migrated) / speed)
      migrated += dt * speed
    }
    if (migrated < t0) rt = Infinity
    rt *= ((1 + 0.0008 * Math.sin(phase)) * (fault === 'drift' ? 1.09 : 1)) / (1 + 0.025 * overload)
    const left = Math.max(0.45, rt / Math.sqrt(n)) * (fault === 'worn' ? 3 : 1) * (1 + overload * 0.4)
    const right = left * (fault === 'worn' ? 3.5 : 1.1 + overload * 0.9)
    const area = (mass * band.response * 1000 * (1 + 0.004 * Math.cos(phase))) / flow
    const amplitude = area / ((left + right) * Math.sqrt(Math.PI / 2))
    return { band, rt, left, right, amplitude }
  })
  return { components, phase }
}
// Runs are immutable acquisition snapshots. Weak references release discarded runs.
const cache = new WeakMap<Run, ReturnType<typeof model>>()
function source(run: Run) {
  let value = cache.get(run)
  if (!value) {
    value = model(run)
    cache.set(run, value)
  }
  return value
}
export function signal(run: Run, seconds: number, nm = run.method.nm): number {
  const { components, phase } = source(run)
  const { fault, method: m } = run
  const wave = m.detector === 'UV' ? m.nm : nm
  const noise = 0.04 * Math.sin(seconds * 13.5 + phase + wave) + 0.06 * Math.sin(seconds * 4.93 + phase)
  let y = noise + 0.001 * seconds + 0.03 * Math.sin(seconds / 8 + phase)
  if (fault === 'air') y += 5 * Math.sin(seconds * 2.7) + noise * 40
  if (fault === 'lamp') y += noise * 24 + 0.04 * seconds
  if (fault === 'drift') y += 0.05 * seconds
  if (fault === 'pump') y += 2 * Math.sin(seconds * 3.8)
  for (const { band, rt, left, right, amplitude } of components) {
    if (!Number.isFinite(rt) || !amplitude) continue
    const z = (seconds - rt) / (seconds < rt ? left : right)
    if (Math.abs(z) > 8) continue
    const absorbance = gauss((wave - band.max) / band.spread) + 0.65 * gauss((wave - 208) / 8)
    y += amplitude * gauss(z) * absorbance * (fault === 'lamp' ? 0.08 : 1)
  }
  return y
}
export function trace(run: Run, nm = run.method.nm): Point[] {
  const end = Math.min(run.seconds, run.method.minutes * 60)
  return Array.from({ length: Math.floor(end * 5) + 1 }, (_, i) => ({
    t: i / 5,
    y: signal(run, i / 5, nm),
  }))
}
export function spectrum(run: Run, time: number): Point[] {
  if (run.method.detector !== 'PDA' || time < 0 || time > Math.min(run.seconds, run.method.minutes * 60))
    return []
  return Array.from({ length: 101 }, (_, i) => ({ t: 200 + 2 * i, y: signal(run, time, 200 + 2 * i) }))
}

// Detect excursions above a local linear background, excluding partial peaks.
function detect(data: Point[]): Limits[] {
  const limits: Limits[] = []
  if (data.length < 11) return limits
  const step = data[1].t - data[0].t
  // Scale the prominence threshold to median point-to-point background noise.
  const changes = data
    .slice(1)
    .map((p, i) => Math.abs(p.y - data[i].y))
    .sort((a, b) => a - b)
  const threshold = Math.max(0.8, 9 * changes[Math.floor(changes.length / 2)])
  const smooth = data.map(({ y }, i) =>
    i < 2 || i + 2 >= data.length
      ? y
      : (data[i - 2].y + data[i - 1].y + 2 * y + data[i + 1].y + data[i + 2].y) / 6,
  )
  for (let i = 3; i < smooth.length - 3; i++) {
    if (smooth[i] < smooth[i - 1] || smooth[i] <= smooth[i + 1]) continue
    const edge = (dir: number) => {
      let j = i,
        best = i
      while (j > 1 && j < smooth.length - 2) {
        j += dir
        if (smooth[j] < smooth[best]) best = j
        if (smooth[j] > smooth[best] + 0.15 || Math.abs(j - best) * step > 1.6) break
      }
      return best
    }
    let a = edge(-1),
      b = edge(1)
    const prominence = smooth[i] - Math.max(smooth[a], smooth[b])
    if (prominence < threshold || b - a < 6 || a < 1 || b >= data.length - 1) continue
    // Limit background to the local footprint even on a long sloping baseline.
    const half = prominence / 2
    let l = i,
      r = i
    while (l > a && smooth[l] > smooth[i] - half) l--
    while (r < b && smooth[r] > smooth[i] - half) r++
    a = Math.max(a, i - 4 * (i - l))
    b = Math.min(b, i + 4 * (r - i))
    if (Math.abs(smooth[a] - smooth[b]) > prominence * 0.6) continue
    limits.push([data[a].t, data[b].t])
    i = b
  }
  return limits
}
export function integrate(data: Point[], limits = detect(data)): Peak[] {
  const peaks: Peak[] = []
  for (const [start, end] of limits) {
    if (!(end > start) || !data.length || start < data[0].t || end > data[data.length - 1].t) continue
    const points = data.filter((p) => p.t >= start && p.t <= end)
    if (points.length < 3) continue
    const a = points[0],
      b = points[points.length - 1]
    const corrected = points.map((p) => p.y - a.y - ((b.y - a.y) * (p.t - a.t)) / (b.t - a.t))
    let area = 0,
      apex = 0
    for (let j = 1; j < points.length; j++) {
      area += ((corrected[j - 1] + corrected[j]) * (points[j].t - points[j - 1].t)) / 2
      if (corrected[j] > corrected[apex]) apex = j
    }
    const height = corrected[apex],
      rt = points[apex].t
    if (height < 0.8 || area <= 0) continue
    const crossing = (direction: number, fraction: number) => {
      let j = apex
      const level = height * fraction
      while (corrected[j] > level) j += direction
      const k = j - direction
      return (
        points[k].t +
        ((points[j].t - points[k].t) * (corrected[k] - level)) / (corrected[k] - corrected[j])
      )
    }
    const width = crossing(1, 0.5) - crossing(-1, 0.5)
    const front = crossing(-1, 0.05)
    const previous = peaks[peaks.length - 1]
    peaks.push({
      start: a.t,
      end: b.t,
      rt,
      area,
      height,
      width,
      plates: width > 0 ? 5.54 * (rt / width) ** 2 : null,
      tailing: rt > front ? (crossing(1, 0.05) - front) / (2 * (rt - front)) : null,
      resolution: previous?.width ? (1.18 * (rt - previous.rt)) / (width + previous.width) : null,
    })
  }
  return peaks
}
const mean = (values: number[]) => values.reduce((sum, x) => sum + x, 0) / values.length
export function rsd(values: number[]) {
  const avg = mean(values)
  return values.length < 2 || !avg
    ? null
    : (100 * Math.sqrt(values.reduce((s, x) => s + (x - avg) ** 2, 0) / (values.length - 1))) /
        Math.abs(avg)
}
export function calibrate(points: Limits[]) {
  if (points.length < 2) return null
  const mx = mean(points.map((p) => p[0])),
    my = mean(points.map((p) => p[1]))
  let xx = 0,
    yy = 0,
    xy = 0
  for (const [x, y] of points) {
    xx += (x - mx) ** 2
    yy += (y - my) ** 2
    xy += (x - mx) * (y - my)
  }
  if (!(xx > 0 && yy > 0 && xy > 0)) return null
  const slope = xy / xx
  return { slope, intercept: my - slope * mx, r2: Math.min(1, xy ** 2 / (xx * yy)) }
}

export type Edits = Record<string, Limits[]>
export function suitability(run: Run, ps: Peak[]) {
  const warnings: string[] = []
  if (!run.complete || run.seconds + 0.2 < run.method.minutes * 60)
    warnings.push('Incomplete acquisition')
  if (run.fault !== 'none') warnings.push('Instrument condition flagged during acquisition')
  if (run.sample === 'Blank') {
    if (ps.length) warnings.push('Residual signal in blank')
  } else {
    const expected = sampleBands.get(run.sample)?.length
    if (expected === undefined) warnings.push('Unrecognized sample')
    else if (ps.length !== expected)
      warnings.push(`Expected ${expected} resolved peak${expected === 1 ? '' : 's'}; observed ${ps.length}`)
    if (ps.some((p) => !p.plates || p.plates < 2000)) warnings.push('Plate count below 2,000')
    if (ps.some((p) => !p.tailing || p.tailing > 2 || p.tailing < 0.8))
      warnings.push('Tailing outside 0.8–2.0')
    if (ps.some((p, i) => i > 0 && (p.resolution ?? 0) < 1.5)) warnings.push('Resolution below 1.5')
  }
  return warnings
}

// Calibrate only the caffeine response, with matching separation and detector settings.
export function review(run: Run, runs: Run[], nm: number, edits: Edits = {}) {
  const data = trace(run, nm)
  const peaks = integrate(data, edits[`${run.id}:${nm}`])
  const warnings = suitability(run, peaks)
  const points: Limits[] = [],
    retention: number[] = []
  const groups = new Map<number, number[]>()
  for (const r of runs) {
    if (r.sample !== 'Standard' || !r.complete || r.fault !== 'none') continue
    if (
      !(Object.keys(run.method) as (keyof Method)[]).every(
        (k) => (k === 'nm' && run.method.detector === 'PDA') || r.method[k] === run.method[k],
      )
    )
      continue
    const ps = r === run ? peaks : integrate(trace(r, nm), edits[`${r.id}:${nm}`])
    if (suitability(r, ps).length) continue
    const area = ps[1].area
    points.push([r.concentration, area])
    retention.push(ps[1].rt)
    const group = groups.get(r.concentration) ?? []
    group.push(area)
    groups.set(r.concentration, group)
  }
  points.sort((a, b) => a[0] - b[0])
  const fit = calibrate(points)
  const spreads = Array.from(groups.values())
    .map(rsd)
    .filter((n): n is number => n !== null)
  const precision = spreads.length ? Math.max(...spreads) : null
  const reference = retention.length ? mean(retention) : null
  if (precision !== null && precision > 2) warnings.push('Replicate RSD above 2%')
  if (fit && fit.r2 < 0.995) warnings.push('Calibration R² below 0.995')
  if (run.sample === 'Unknown' && reference && peaks[1] && Math.abs(peaks[1].rt / reference - 1) > 0.03)
    warnings.push('Caffeine retention differs from standards by over 3%')
  let assay: number | null = null
  if (run.sample === 'Unknown' && fit && !warnings.length && peaks[1]) {
    const value = (peaks[1].area - fit.intercept) / fit.slope
    if (value < points[0][0] || value > points[points.length - 1][0])
      warnings.push('Unknown outside calibration range')
    else assay = value
  }
  return { data, peaks, warnings, points, fit, precision, reference, assay }
}
