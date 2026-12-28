import { useState } from 'react'
import { RotateCcw, Route } from 'lucide-react'
import Bench from './Bench'

type SceneSpec = {
  focus: string
  power?: boolean
  flow?: number
  pressure?: number
  a?: number
  b?: number
  waste?: number
  door?: boolean
  oven?: boolean
  column?: boolean
  purge?: boolean
  lineA?: boolean
  lineB?: boolean
  inlet?: boolean
  outlet?: boolean
  lamp?: boolean
  detector?: 'UV' | 'PDA'
  overlay?: boolean
  slots?: number[]
  captionEn: string
  captionHi: string
}

const specs: Record<string, SceneSpec> = {
  principle: {
    focus: 'home',
    power: true,
    flow: 1,
    pressure: 105,
    column: true,
    inlet: true,
    outlet: true,
    lineA: true,
    lineB: true,
    lamp: true,
    overlay: true,
    slots: [1, 2, 3],
    captionEn: 'Full 3D HPLC stack with live flow path. Drag to rotate and inspect every module.',
    captionHi: 'Poora 3D HPLC stack aur live flow path. Drag karke ghumao aur har module dekho.',
  },
  startup: {
    focus: 'solvents',
    power: true,
    a: 0.85,
    b: 0.82,
    lineA: true,
    lineB: true,
    overlay: true,
    captionEn: 'Solvent reservoirs A (water) and B (ACN/MeOH) feed the vacuum degasser.',
    captionHi: 'Solvent bottle A (water) aur B (ACN/MeOH) vacuum degasser mein jaate hain.',
  },
  prime: {
    focus: 'pump',
    power: true,
    flow: 2,
    pressure: 0,
    purge: true,
    lineA: true,
    lineB: true,
    overlay: true,
    captionEn: 'Purge valve OPEN: solvent bypasses the column to expel trapped air to waste.',
    captionHi: 'Purge valve KHULA: hawa nikalne ke liye solvent column ko bypass karke waste mein jaata hai.',
  },
  column: {
    focus: 'column',
    power: true,
    oven: true,
    column: true,
    inlet: true,
    outlet: true,
    lineA: true,
    lineB: true,
    overlay: true,
    captionEn: 'Open oven showing C18 column with independent left IN and right OUT ferrules.',
    captionHi: 'Khula oven: C18 column aur uske left IN / right OUT blue ferrules.',
  },
  sampler: {
    focus: 'sampler',
    power: true,
    door: true,
    slots: [2, 5, 7],
    captionEn: 'Open autosampler with numbered rack slots and internal preparation tray.',
    captionHi: 'Khula autosampler: numbered rack slots aur internal sample tray.',
  },
  uv: {
    focus: 'detector',
    power: true,
    flow: 1,
    pressure: 105,
    lamp: true,
    detector: 'PDA',
    captionEn: 'PDA detector showing live 200–400 nm diode-array spectrum bars and D₂ lamp ON.',
    captionHi: 'PDA detector par live 200–400 nm spectrum bars aur D₂ lamp ON.',
  },
  shutdown: {
    focus: 'waste',
    power: false,
    waste: 0.72,
    lineA: true,
    lineB: true,
    captionEn: 'Waste container receives pump, injector wash, purge bypass, and detector effluent.',
    captionHi: 'Waste bottle mein pump, needle wash, purge aur detector ka liquid jama hota hai.',
  },
}

export function has3DDiagram(id: string) {
  return id in specs
}

export default function Handbook3D({ id, hindi }: { id: string; hindi: boolean }) {
  const s = specs[id]
  const [flow, setFlow] = useState(!!s?.overlay)
  const [reset, setReset] = useState(0)
  if (!s) return null
  return (
    <figure className="hb-3d-card">
      <div className="hb-3d-stage">
        <Bench
          power={!!s.power}
          flow={s.flow ?? 0}
          pressure={s.pressure ?? 0}
          a={s.a ?? 0.8}
          b={s.b ?? 0.8}
          waste={s.waste ?? 0.25}
          door={!!s.door}
          oven={!!s.oven}
          column={s.column ?? true}
          purge={!!s.purge}
          loaded={!!s.slots?.length}
          running={false}
          elapsed={0}
          overlay={flow}
          focus={s.focus}
          reset={reset}
          lineA={s.lineA ?? true}
          lineB={s.lineB ?? true}
          inlet={s.inlet ?? true}
          outlet={s.outlet ?? true}
          lamp={!!s.lamp}
          detector={s.detector ?? 'UV'}
          slots={s.slots}
          hinglish={hindi}
          onPick={() => {}}
        />
      </div>
      <figcaption className="hb-3d-bar">
        <span>{hindi ? s.captionHi : s.captionEn}</span>
        <div>
          <button type="button" aria-pressed={flow} onClick={() => setFlow((v) => !v)}>
            <Route size={13} /> {hindi ? 'Flow path' : 'Flow path'}
          </button>
          <button type="button" aria-label={hindi ? 'View reset karo' : 'Reset view'} onClick={() => setReset((n) => n + 1)}>
            <RotateCcw size={13} />
          </button>
        </div>
      </figcaption>
    </figure>
  )
}
