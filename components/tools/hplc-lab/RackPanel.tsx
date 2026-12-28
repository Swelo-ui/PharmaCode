import type { Vial } from './Editors'
import { occupant, prepared, complete, type Rack } from './handling'
import { Hand, TestTubes } from 'lucide-react'

type Props = {
  rack: Rack
  queue: Vial[]
  held: number | null
  capacity: 12 | 24 | 48
  setCapacity: (c: 12 | 24 | 48) => void
  hinglish: boolean
  loadPrepared: () => void
  pick: (slot: number) => void
  close: () => void
  edit: () => void
}
const label = (v: Vial) =>
  `V${v.slot} · ${v.sample}${['Blank', 'Unknown'].includes(v.sample) ? '' : ` · ${v.concentration} mg/L`}`

export default function RackPanel({
  rack,
  queue,
  held,
  capacity,
  setCapacity,
  hinglish,
  loadPrepared,
  pick,
  close,
  edit,
}: Props) {
  const t = (en: string, hn: string) => (hinglish ? hn : en)
  const pending = prepared(rack, queue),
    ready = complete(rack, queue)
  const current = held ? occupant(rack, queue, held) : pending
  return (
    <div className="rack-manual">
      <div>
        <strong>
          <Hand size={15} /> {t('Manual loading', 'Haath se lagao')}
        </strong>
        <button className="l-link" onClick={edit}>
          <TestTubes size={14} /> {t('Prepare vials', 'Vials banao')}
        </button>
      </div>
      <div className="rack-cap-row">
        <span>{t('Rack size', 'Rack capacity')}</span>
        <div className="l-toggle">
          {([12, 24, 48] as const).map((c) => (
            <button key={c} aria-pressed={capacity === c} onClick={() => setCapacity(c)}>
              {c}
            </button>
          ))}
        </div>
      </div>
      <p>
        {held !== null
          ? t('Select an empty position or return to tray.', 'Khaali slot chuno ya tray mein wapas rakho.')
          : ready
            ? t('Rack loaded. Close the door when ready.', 'Rack lag gaya. Door band karo.')
            : pending
              ? t('Tap an empty slot or drag the vial from the tray.', 'Khaali slot tap karo ya vial ko tray se drag karo.')
              : t('Prepare at least one sample in Sequence.', 'Pehle Sequence mein sample banao.')}
      </p>
      <button
        className="rack-source"
        aria-pressed={held === 0}
        disabled={!pending && held === null}
        onClick={() => pick(0)}
      >
        {held === null
          ? t('Pick up', 'Uthao')
          : held === 0
            ? t('Put back', 'Wapas rakho')
            : t('Return to tray', 'Tray mein rakho')}
        {current ? ` · ${label(current)}` : ''}
      </button>
      {pending && held === null && <button onClick={loadPrepared}>{t('Load all prepared vials', 'Sabhi tayar vials lagao')}</button>}
      <div className="rack-positions" data-dense={capacity > 12}>
        {Array.from({ length: capacity }, (_, i) => {
          const slot = i + 1,
            placed = occupant(rack, queue, slot)
          return (
            <button
              key={slot}
              data-filled={!!placed}
              aria-pressed={slot === held}
              aria-label={`Rack slot ${slot}: ${placed ? label(placed) : 'empty'}`}
              title={placed ? label(placed) : `Empty slot ${slot}`}
              onClick={() => pick(slot)}
            >
              {slot}
              <small>{placed ? `V${placed.slot}` : '–'}</small>
            </button>
          )
        })}
      </div>
      <button className={ready ? 'primary' : ''} disabled={held !== null} onClick={close}>
        {t('Close sampler', 'Door band karo')} · {Object.keys(rack).length} /{' '}
        {new Set(queue.map((v) => v.slot)).size}
      </button>
    </div>
  )
}
