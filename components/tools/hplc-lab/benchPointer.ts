import * as T from 'three'
import type { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { atRack, nearestRackWell, occupied, type BenchProps, type VialGesture } from './benchModel'

interface Pick {
  part: string
  slot?: number
}

interface TipInfo {
  title: string
  status?: string
  action: string
  tone?: 'ok' | 'warn' | 'idle'
}

function describeTip(s: BenchProps, hit: Pick, source?: number): TipInfo {
  const hi = !!s.hinglish
  const { part, slot } = hit
  const t = (en: string, hn: string) => (hi ? hn : en)

  if (part === 'lineA' || part === 'lineB') {
    const ch = part.slice(-1)
    const isA = ch === 'A'
    const connected = !!s[part]
    const solventName = isA ? t('Water', 'Water (Paani)') : s.solventB === 'MeOH' ? 'Methanol (MeOH)' : 'Acetonitrile (ACN)'
    const pct = Math.round((isA ? s.a : s.b) * 100)
    return {
      title: `${t('Solvent Bottle', 'Solvent Bottle')} ${ch} · ${solventName}`,
      status: `${connected ? t('Connected', 'Juda hua') : t('Disconnected', 'Alag hai')} · ${pct}%`,
      action: connected
        ? t('Click to disconnect inlet line', 'Inlet line alag karne ke liye click karo')
        : t('Click to connect inlet line to degasser', 'Inlet line degasser se jodne ke liye click karo'),
      tone: pct < 10 ? 'warn' : connected ? 'ok' : 'idle',
    }
  }

  if (slot !== undefined) {
    const held = source ?? s.held
    if (slot === 0) {
      return {
        title: t('Preparation Tray', 'Sample Tray'),
        status: held != null && held > 0 ? t('Drop zone active', 'Wapas rakhne ki jagah') : s.canPlace ? t('Prepared vial ready', 'Vial tayar hai') : t('Empty tray', 'Tray khaali hai'),
        action:
          held != null && held > 0
            ? t('Release or click to return vial here', 'Vial wapas rakhne ke liye chhodo ya click karo')
            : s.canPlace
              ? t('Drag vial to a rack slot · or tap to pick up', 'Vial drag karke slot mein rakho · ya tap karo')
              : t('Prepare samples in Sequence first', 'Pehle Sequence mein sample banao'),
        tone: s.canPlace || (held != null && held > 0) ? 'ok' : 'idle',
      }
    }
    const full = occupied(s, slot)
    if (slot === held) {
      return {
        title: `${t('Rack Slot', 'Rack Slot')} ${slot}`,
        status: t('Currently lifted', 'Uthaya hua hai'),
        action: t('Click to place back in this slot', 'Wapas isi slot mein rakhne ke liye click karo'),
        tone: 'warn',
      }
    }
    if (full) {
      return {
        title: `${t('Rack Slot', 'Rack Slot')} ${slot}`,
        status: t('Occupied', 'Bhara hua'),
        action:
          held != null
            ? t('Choose an empty slot instead', 'Koi khaali slot chuno')
            : t('Drag to move/return · or tap to pick up', 'Move karne ke liye drag ya tap karo'),
        tone: held != null ? 'warn' : 'ok',
      }
    }
    return {
      title: `${t('Rack Slot', 'Rack Slot')} ${slot}`,
      status: t('Empty', 'Khaali'),
      action:
        held != null
          ? t('Release or click to place vial here', 'Vial rakhne ke liye chhodo ya click karo')
          : s.canPlace ? t('Tap to place the prepared vial', 'Vial rakhne ke liye tap karo') : t('Tray empty', 'Tray khaali hai'),
      tone: held != null ? 'ok' : 'idle',
    }
  }

  switch (part) {
    case 'power':
      return {
        title: t('Main Power Switch', 'Main Power Button'),
        status: s.power ? t('System ON', 'Chalu hai') : t('System OFF', 'Band hai'),
        action: s.power
          ? t('Stop pump & lamp before switching off', 'Band karne se pehle pump aur lamp roko')
          : t('Click to power on the HPLC stack', 'HPLC chalu karne ke liye click karo'),
        tone: s.power ? 'ok' : 'idle',
      }
    case 'prime':
      return {
        title: t('Pump Prime Button', 'Pump Prime Button'),
        status: s.purge ? t('Purge open · Ready', 'Purge khula · Ready') : t('Open purge valve first', 'Pehle purge valve kholo'),
        action: t('Click to purge trapped air (5 mL to waste)', 'Phansi hawa nikalne ke liye click karo (5 mL waste)'),
        tone: s.purge ? 'ok' : 'warn',
      }
    case 'motor':
      return {
        title: t('Binary Pump Head', 'Binary Pump Head'),
        status: s.flow > 0 ? `${s.flow.toFixed(2)} mL/min · ${s.pressure.toFixed(1)} bar` : t('Flow stopped', 'Flow ruka hua'),
        action: s.flow > 0
          ? t('Click to stop solvent flow', 'Flow rokne ke liye click karo')
          : t('Click to start analytical flow', 'Flow shuru karne ke liye click karo'),
        tone: s.flow > 0 ? 'ok' : 'idle',
      }
    case 'valve':
      return {
        title: t('Purge / Bypass Valve', 'Purge Valve'),
        status: s.purge ? t('OPEN → Waste bypass', 'KHULA → Waste bypass') : t('CLOSED → Column path', 'BAND → Column path'),
        action: s.purge
          ? t('Click to close after priming', 'Priming ke baad band karne ke liye click karo')
          : t('Click to open before priming', 'Priming se pehle kholne ke liye click karo'),
        tone: s.purge ? 'warn' : 'ok',
      }
    case 'inject':
      return {
        title: t('Run Sequence Key', 'Run / Inject Key'),
        status: s.running ? t('Acquiring…', 'Run chal raha hai…') : t('Idle', 'Ruka hua'),
        action: t('Click to start the prepared vial sequence', 'Tayar sequence inject karne ke liye click karo'),
        tone: s.running ? 'ok' : 'idle',
      }
    case 'wash':
      return {
        title: t('Needle Wash Port', 'Needle Wash Port'),
        status: t('Carries solvent B rinse', 'Solvent B rinse port'),
        action: t('Click to rinse needle (1 mL B) to prevent carryover', 'Carryover hatane ke liye needle wash karo (1 mL B)'),
        tone: 'idle',
      }
    case 'sampler':
      return {
        title: t('Autosampler Compartment', 'Autosampler Door'),
        status: s.door ? t('Door open', 'Door khula hai') : t('Door closed', 'Door band hai'),
        action: s.door
          ? t('Click door handle to close before injection', 'Injection se pehle door band karo')
          : t('Click to open door and load vials manually', 'Vials haath se lagane ke liye door kholo'),
        tone: s.door ? 'warn' : 'ok',
      }
    case 'rack':
      return {
        title: t('Vial Rack', 'Sample Vial Rack'),
        status: `${s.slots?.length ?? 0} / ${s.rackCapacity ?? 12} ${t('loaded', 'lage hain')}`,
        action: t('Open the sampler door to handle vials', 'Vials lagane ke liye door kholo'),
        tone: 'idle',
      }
    case 'column':
      return {
        title: t('Column Oven Door', 'Column Oven'),
        status: s.oven ? t('Door open', 'Door khula hai') : t('Door closed', 'Door band hai'),
        action: s.oven
          ? t('Click to close oven for stable temperature', 'Stable temperature ke liye oven band karo')
          : t('Click to open oven and access column/fittings', 'Column lagane ke liye oven kholo'),
        tone: s.oven ? 'warn' : 'ok',
      }
    case 'fitting':
      return {
        title: t('Column Cradle / Cartridge', 'Column Cradle'),
        status: s.column
          ? `${s.columnLength ?? 150} mm ${t('installed', 'laga hai')}`
          : t('Empty cradle', 'Khaali cradle'),
        action: s.column
          ? t('Release both fittings at 0 bar to remove', 'Hataane se pehle 0 bar par dono fittings kholo')
          : t('Click to seat the analytical column', 'Column bithane ke liye click karo'),
        tone: s.column ? 'ok' : 'warn',
      }
    case 'inlet':
    case 'outlet': {
      const isIn = part === 'inlet'
      const fastened = !!(isIn ? s.inlet : s.outlet)
      return {
        title: isIn ? t('Column Inlet Fitting (Left)', 'Inlet Fitting (Left)') : t('Column Outlet Fitting (Right)', 'Outlet Fitting (Right)'),
        status: fastened ? t('Secured', 'Kasa hua') : t('Disconnected', 'Khula hua'),
        action: fastened
          ? t('Click at 0 bar to loosen ferrule', '0 bar par ferrule kholne ke liye click karo')
          : t('Click to finger-tighten ferrule to column', 'Column par fitting kasne ke liye click karo'),
        tone: fastened ? 'ok' : 'warn',
      }
    }
    case 'detector':
      return {
        title: s.detector === 'PDA' ? 'PDA Diode-Array Detector' : 'UV-Vis Detector',
        status: s.lamp && s.power ? t('D₂ lamp ON', 'D₂ lamp ON') : t('D₂ lamp OFF', 'D₂ lamp OFF'),
        action: t('Click to toggle D₂ lamp', 'D₂ lamp ON/OFF karne ke liye click karo'),
        tone: s.lamp && s.power ? 'ok' : 'idle',
      }
    case 'empty':
    case 'waste': {
      const pct = Math.round(s.waste * 100)
      return {
        title: t('Waste Bottle', 'Waste Bottle'),
        status: `${pct}% ${t('full', 'bhara hua')}`,
        action: t('Click cap to empty waste safely', 'Waste khaali karne ke liye cap par click karo'),
        tone: pct > 80 ? 'warn' : 'idle',
      }
    }
    case 'solvents':
      return {
        title: t('Solvent Tray & Vacuum Degasser', 'Solvent Tray & Degasser'),
        status: `${s.lineA && s.lineB ? t('Both lines connected', 'Dono lines judi hain') : t('Connect A & B', 'A aur B jodo')}`,
        action: t('Click Bottle A or B to connect/disconnect lines', 'Bottle A ya B par click karke line jodo/alag karo'),
        tone: s.lineA && s.lineB ? 'ok' : 'warn',
      }
    case 'pump':
      return {
        title: t('Binary Pump Module', 'Binary Pump Module'),
        status: s.flow > 0 ? `${s.pressure.toFixed(1)} bar` : t('Standby', 'Standby'),
        action: t('Use pump heads, purge valve, or prime button', 'Pump heads, purge knob ya prime button use karo'),
        tone: s.flow > 0 ? 'ok' : 'idle',
      }
    default:
      return { title: part, action: t('Click to inspect', 'Dekhne ke liye click karo') }
  }
}

export function bindBenchPointer(
  canvas: HTMLCanvasElement,
  scene: T.Scene,
  camera: T.Camera,
  controls: OrbitControls,
  current: () => BenchProps,
  gesture: VialGesture,
  invalidate: () => void,
) {
  const tip = document.createElement('div')
  tip.className = 'bench-hover-card'
  tip.setAttribute('role', 'tooltip')
  tip.style.cssText =
    'position:absolute;display:none;z-index:6;pointer-events:none;width:236px;max-width:calc(100% - 16px);padding:9px 11px;border-radius:9px;color:#f3f8fb;background:rgba(14,34,48,0.95);border:1px solid rgba(130,220,210,0.28);font:500 12px/1.4 Inter,system-ui,sans-serif;box-shadow:0 8px 24px rgba(8,22,34,0.28);backdrop-filter:blur(6px);'
  const tipTitle = document.createElement('div')
  tipTitle.style.cssText = 'font-weight:700;font-size:12.5px;color:#ffffff;margin-bottom:3px;'
  const tipStatus = document.createElement('div')
  tipStatus.style.cssText = 'font-size:11px;font-weight:600;margin-bottom:4px;display:flex;align-items:center;gap:5px;'
  const tipDot = document.createElement('span')
  tipDot.style.cssText = 'width:7px;height:7px;border-radius:50%;display:inline-block;flex-shrink:0;'
  const tipStatusText = document.createElement('span')
  tipStatus.append(tipDot, tipStatusText)
  const tipAction = document.createElement('div')
  tipAction.style.cssText = 'font-size:11.5px;color:#c7d9e4;line-height:1.35;'
  tip.append(tipTitle, tipStatus, tipAction)
  canvas.parentElement!.appendChild(tip)

  const pointer = new T.Vector2(),
    ray = new T.Raycaster()
  // Drag across the rack plane; keep the preview inside the compartment.
  const lift = new T.Plane(new T.Vector3(0, 1, 0), -1.91)
  function pick(e: PointerEvent): Pick | undefined {
    const rect = canvas.getBoundingClientRect()
    pointer.set(
      ((e.clientX - rect.left) * 2) / rect.width - 1,
      1 - ((e.clientY - rect.top) * 2) / rect.height,
    )
    ray.setFromCamera(pointer, camera)
    for (const hit of ray.intersectObjects(scene.children)) {
      let part = '',
        slot: number | undefined,
        skip = false,
        door = false
      for (let node: T.Object3D | null = hit.object; node; node = node.parent) {
        if (!node.visible || node.userData.ignore) {
          skip = true
          break
        }
        door ||= !!node.userData.door
        part ||= node.userData.part
        slot ??= node.userData.slot
      }
      if (skip || !part) continue
      if (part === 'rack' && slot == null && atRack(current())) {
        let rack: T.Object3D | null = hit.object
        while (rack && rack.userData.part !== 'rack') rack = rack.parent
        if (rack) slot = nearestRackWell(rack, camera, pointer, rect.width, rect.height)
        if (slot != null) return { part: 'vial', slot }
      }
      if (part === 'sampler' && atRack(current()) && !door) return
      if (part === 'vial' && !atRack(current())) return { part: 'sampler' }
      return { part, slot }
    }
  }
  let press: { id: number; x: number; y: number; slot?: number; drag: boolean } | undefined
  function hover(e: PointerEvent, hit?: Pick) {
    if (gesture.over !== hit?.slot) {
      gesture.over = hit?.slot
      invalidate()
    }
    const s = current()
    const dragging = gesture.source != null
    canvas.style.cursor = dragging
      ? 'grabbing'
      : hit?.slot != null && occupied(s, hit.slot)
        ? 'grab'
        : hit
          ? 'pointer'
          : 'grab'
    if (!hit && !dragging) {
      tip.style.display = 'none'
      return
    }
    const info: TipInfo =
      dragging && hit?.slot == null
        ? {
            title: s.hinglish ? 'Vial haath mein hai' : 'Moving vial',
            action: s.hinglish
              ? 'Kisi khaali slot ya tray par chhodo'
              : 'Release over an empty slot or tray',
            tone: 'ok',
          }
        : describeTip(s, hit!, gesture.source)
    tipTitle.textContent = info.title
    if (info.status) {
      tipStatus.style.display = 'flex'
      tipStatusText.textContent = info.status
      const color = info.tone === 'ok' ? '#3be2c5' : info.tone === 'warn' ? '#f5b74c' : '#8ea8ba'
      tipDot.style.background = color
      tipStatusText.style.color = color
    } else {
      tipStatus.style.display = 'none'
    }
    tipAction.textContent = info.action
    tip.style.display = 'block'
    const bounds = canvas.getBoundingClientRect()
    if (bounds.width < 540) {
      // Compact centered banner on narrow mobile screens so tooltip never hides the rack or controls
      tip.style.width = 'auto'
      tip.style.maxWidth = 'calc(100% - 68px)'
      tip.style.left = '8px'
      tip.style.right = 'auto'
      tip.style.top = '54px'
    } else {
      tip.style.width = '236px'
      tip.style.maxWidth = 'calc(100% - 16px)'
      const x = e.clientX - bounds.left
      // Dock card to the outer left or right edge so it never overlaps the 3D instrument.
      if (x < bounds.width / 2) {
        tip.style.left = '14px'
        tip.style.right = 'auto'
        tip.style.top = '60px'
      } else {
        tip.style.left = 'auto'
        tip.style.right = '62px'
        tip.style.top = '60px'
      }
    }
  }
  function start(e: PointerEvent) {
    if (!e.isPrimary || e.button !== 0) {
      if (press?.slot != null) e.stopImmediatePropagation()
      else press = undefined
      return
    }
    const hit = pick(e)
    press = { id: e.pointerId, x: e.clientX, y: e.clientY, slot: hit?.slot, drag: false }
    if (hit?.slot != null) {
      // Capture before OrbitControls' target listener; it must never start this gesture.
      e.stopImmediatePropagation()
      controls.enabled = false
      canvas.setPointerCapture(e.pointerId)
      hover(e, hit)
    } else tip.style.display = 'none'
  }
  function move(e: PointerEvent) {
    if (!press) {
      if (e.pointerType === 'mouse' && !e.buttons) hover(e, pick(e))
      return
    }
    if (e.pointerId !== press.id) return
    if (Math.hypot(e.clientX - press.x, e.clientY - press.y) > 5) press.drag = true
    const s = current()
    if (press.slot == null || !press.drag || !atRack(s)) return
    const source = s.held ?? press.slot
    if (s.held == null && !occupied(s, source)) return
    const hit = pick(e)
    gesture.source = source
    const p = ray.ray.intersectPlane(lift, new T.Vector3())
    if (p) {
      p.set(T.MathUtils.clamp(p.x, -0.65, 1.7), 2.04, T.MathUtils.clamp(p.z, 1.1, 1.81))
      gesture.point = p
    }
    hover(e, hit)
    invalidate()
  }
  function cancel() {
    const id = press?.id
    press = undefined
    controls.enabled = true
    if (id != null && canvas.hasPointerCapture(id)) canvas.releasePointerCapture(id)
    gesture.source = gesture.point = gesture.over = undefined
    tip.style.display = 'none'
    canvas.style.cursor = 'grab'
    invalidate()
  }
  function end(e: PointerEvent) {
    if (!press || press.id !== e.pointerId) return
    const s = current(),
      hit = pick(e),
      from = gesture.source,
      { slot, drag } = press
    cancel()
    if (e.type !== 'pointerup') return
    if (slot != null) {
      if (!atRack(s) || hit?.slot == null) return
      if (drag) {
        if (from != null && from !== hit.slot) s.onTransfer?.(from, hit.slot)
      } else if (slot === hit.slot) s.onPick('vial', slot)
      return
    }
    if (!drag && hit && hit.slot == null) s.onPick(hit.part)
  }
  function leave() {
    if (!press) {
      gesture.over = undefined
      tip.style.display = 'none'
      invalidate()
    }
  }
  function lost(e: PointerEvent) {
    if (press?.id === e.pointerId && press.slot != null) cancel()
  }
  canvas.addEventListener('pointerdown', start, true)
  canvas.addEventListener('pointermove', move)
  canvas.addEventListener('pointerup', end)
  canvas.addEventListener('pointercancel', end)
  canvas.addEventListener('pointerleave', leave)
  canvas.addEventListener('lostpointercapture', lost)
  window.addEventListener('blur', cancel)
  return () => {
    window.removeEventListener('blur', cancel)
    canvas.removeEventListener('pointerdown', start, true)
    canvas.removeEventListener('pointermove', move)
    canvas.removeEventListener('pointerup', end)
    canvas.removeEventListener('pointercancel', end)
    canvas.removeEventListener('pointerleave', leave)
    canvas.removeEventListener('lostpointercapture', lost)
    tip.remove()
  }
}
