import type { Run } from './analysis'
export function resume(raw: string | null): Run[] {
  try {
    const { active, runs } = JSON.parse(raw || '{}')
    if (!Array.isArray(runs)) return []
    return active ? [{ ...active, complete: false }, ...runs] : runs
  } catch {
    return []
  }
}
export function advance(index: number, length: number, last: Run) {
  return last.complete && index + 1 < length ? index + 1 : null
}
export function score(runs: Run[], errors: number) {
  let stage = 0
  for (const r of runs.slice().reverse())
    if (r.complete && r.fault === 'none' && r.sample === ['Blank', 'Standard', 'Unknown'][stage]) stage++
  return Math.max(0, [0, 25, 60, 100][stage] - 5 * errors)
}
