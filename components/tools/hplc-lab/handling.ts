import type { Vial } from './Editors'

// Key = vial ID from preparation. Value = where that vial physically sits now.
export type Rack = Record<number, number>
export const position = (rack: Rack, v: Vial) => rack[v.slot]
export const prepared = (rack: Rack, queue: Vial[]) => queue.find((v) => !position(rack, v))
export const complete = (rack: Rack, queue: Vial[]) => queue.length > 0 && !prepared(rack, queue)
export const occupant = (rack: Rack, queue: Vial[], slot: number) =>
  queue.find((v) => position(rack, v) === slot)
export function retain(rack: Rack, old: Vial[], queue: Vial[], maxSlot = 48): Rack {
  const next: Rack = {}
  for (const v of queue) {
    const pos = rack[v.slot]
    if (
      pos &&
      pos <= maxSlot &&
      old.some((p) => p.slot === v.slot && p.sample === v.sample && p.concentration === v.concentration)
    ) {
      next[v.slot] = pos
    }
  }
  return next
}
export function transfer(
  rack: Rack,
  queue: Vial[],
  gate: { power: boolean; door: boolean; locked: boolean; capacity?: number },
  source: number,
  destination: number,
) {
  const cap = gate.capacity ?? 12
  const reject = (message: string) => ({ ok: false, rack, message })
  if (gate.locked) return reject('Wait for the needle to park before handling vials.')
  if (!gate.power || !gate.door) return reject('Switch on and open the sampler first.')
  if (![source, destination].every((n) => Number.isInteger(n) && n >= 0 && n <= cap) || source === destination)
    return reject('Choose a different numbered slot or return the vial to the tray.')
  const v = source ? occupant(rack, queue, source) : prepared(rack, queue)
  if (!v) return reject('No vial here. Prepare samples in Sequence first.')
  if (destination && occupant(rack, queue, destination))
    return reject(`Slot ${destination} is occupied. Remove that vial first.`)
  const next = { ...rack }
  if (destination) next[v.slot] = destination
  else delete next[v.slot]
  return {
    ok: true,
    rack: next,
    message: `${v.sample} V${v.slot} ${destination ? `placed in slot ${destination}` : 'returned to tray'}.`,
  }
}
