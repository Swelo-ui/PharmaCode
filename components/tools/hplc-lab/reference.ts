import { integrate, type Point, type Peak } from './analysis'

export type Units = { time: 's' | 'min'; signal: 'mAU' | 'AU' }
export const maxRows = 30000
export const maxBytes = 2 * 1024 * 1024
const numeric = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i

// A deliberately narrow format: two single-line fields, optional doubled quotes.
// Do not guess the signal channel or silently skip malformed measurements.
function fields(line: string, sep: string, row: number) {
  const result: string[] = []
  let value = '', inQuotes = false, closed = false
  for (let i = 0; i < line.length; i++) {
    const ch = line[i]
    if (inQuotes) {
      if (ch !== '"') value += ch
      else if (line[i + 1] === '"') { value += '"'; i++ }
      else { inQuotes = false; closed = true }
    } else if (ch === sep) {
      result.push(value.trim())
      value = ''
      closed = false
    } else if (ch === '"' && !closed && !value.trim()) inQuotes = true
    else if (ch === '"' || (closed && ch.trim())) throw new Error(`Check quotation marks on line ${row}.`)
    else value += ch
  }
  if (inQuotes) throw new Error(`Unclosed field on line ${row}.`)
  result.push(value.trim())
  return result
}

function checkHeader(first: string, second: string, units: Units) {
  if (!/^(?:retention\s*|elapsed\s*)?(?:time|rt|t|min(?:utes?)?|sec(?:onds?)?|s)\b/i.test(first) ||
    !/\b(?:signal|response|absorbance|abs|uv|mau|au|intensity|dad|pda)\b/i.test(second))
    throw new Error('Expected two columns: time, then UV response. Use a trace, not a spectrum or peak table.')
  if (/\b(?:ms|msec|milliseconds?|h|hr|hours?)\b/i.test(first) || /\b(?:m?v|bar|counts?|µau|uau|nmol)\b/i.test(second))
    throw new Error('Unsupported units. Export minutes or seconds and mAU or AU.')
  const time = /\bmin(?:utes?|s)?\b/i.test(first) ? 'min' : /\b(?:s|sec(?:onds?|s)?)\b/i.test(first) ? 's' : null
  const signal = /\bmau\b/i.test(second) ? 'mAU' : /\bau\b/i.test(second) ? 'AU' : null
  if ((time && time !== units.time) || (signal && signal !== units.signal))
    throw new Error(`Header indicates ${time ?? units.time} and ${signal ?? units.signal}. Check the selected units.`)
}

export function parseReference(text: string, units: Units) {
  if (!['s', 'min'].includes(units.time) || !['mAU', 'AU'].includes(units.signal))
    throw new Error('Select time and signal units.')
  if (text.length > maxBytes) throw new Error('File exceeds the 2 MiB limit.')
  const lines = text.replace(/^\uFEFF/, '').split(/\r\n?|\n/)
  let start = lines.findIndex((line) => line.trim())
  if (start < 0) throw new Error('Empty file. Choose a two-column UV trace.')
  const simulated = /^"?ChromatoSim · Training simulation/i.test(lines[start])
  let nm: number | null = null
  if (simulated) {
    // Only our trace export can have a metadata block. Never interpret a report as detector data.
    const end = Math.min(start + 32, lines.length)
    for (; start < end; start++) {
      const [key, value] = fields(lines[start], ',', start + 1)
      if (key === 'Review wavelength (nm)' && numeric.test(value)) nm = Number(value)
      if (key === 'Time (s)' && value === 'Response (mAU)') break
    }
    if (start === end) throw new Error('Select a ChromatoSim trace CSV, not a report or spectrum.')
  }
  const sep = lines[start].includes('\t') ? '\t' : lines[start].includes(';') ? ';' : ','
  const data: Point[] = []
  for (let i = start; i < lines.length; i++) {
    if (!lines[i].trim()) continue
    const cells = fields(lines[i], sep, i + 1)
    if (cells.length !== 2) throw new Error(`Line ${i + 1}: expected two columns. Use decimal points.`)
    const [a, b] = cells
    if (i === start && !numeric.test(a)) {
      const signalHeader = b.replace(/_/g, ' ')
      checkHeader(a.replace(/_/g, ' '), signalHeader, units)
      const wave = signalHeader.match(/\b(\d{3}(?:\.\d+)?)\s*nm\b/i)
      if (wave) nm = Number(wave[1])
      continue
    }
    const t = Number(a) * (units.time === 'min' ? 60 : 1)
    const y = Number(b) * (units.signal === 'AU' ? 1000 : 1)
    if (!numeric.test(a) || !numeric.test(b) || !Number.isFinite(t) || !Number.isFinite(y))
      throw new Error(`Line ${i + 1}: both values must be finite numbers.`)
    if (t < 0 || (data.length && t <= data[data.length - 1].t))
      throw new Error(`Line ${i + 1}: time must be non-negative and strictly increasing.`)
    if (t > 86400 || Math.abs(y) > 1e6) throw new Error(`Line ${i + 1}: check units. Limits: 24 h, ±1,000,000 mAU.`)
    if (data.length >= maxRows) throw new Error(`Trace exceeds the ${maxRows} point limit.`)
    data.push({ t, y })
  }
  if (data.length < 2) throw new Error('At least two time and response pairs are required.')
  // The automatic integrator assumes a fixed sample period. Do not interpolate missing data.
  const steps = data.slice(1).map((p, i) => p.t - data[i].t).sort((a, b) => a - b)
  const step = steps[Math.floor(steps.length / 2)]
  const regular = steps.every((dt) => Math.abs(dt - step) <= 0.1 * step + 1e-9)
  const peaks = regular ? integrate(data) : []
  return { data, simulated, nm, regular, peaks }
}

type Measurement = Pick<Peak, 'rt' | 'area'>
export function difference(sim: Measurement, ref: Measurement) {
  const rt = sim.rt - ref.rt, area = sim.area - ref.area
  return { rt, rtPercent: ref.rt ? 100 * rt / ref.rt : null,
    area, areaPercent: ref.area ? 100 * area / ref.area : null }
}
