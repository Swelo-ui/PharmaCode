import * as T from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

export interface BenchProps {
  power: boolean
  flow: number
  pressure: number
  a: number
  b: number
  waste: number
  door: boolean
  oven: boolean
  column: boolean
  purge: boolean
  loaded: boolean
  running: boolean
  elapsed: number
  overlay: boolean
  focus: string
  reset: number
  slots?: number[]
  held?: number | null
  canPlace?: boolean
  inlet?: boolean
  outlet?: boolean
  lineA?: boolean
  lineB?: boolean
  detector?: 'UV' | 'PDA'
  columnLength?: number
  solventB?: 'ACN' | 'MeOH'
  rackCapacity?: 12 | 24 | 48
  hinglish?: boolean
  onTransfer?: (source: number, destination: number) => void
  slot?: number
  zoom?: number
  lamp?: boolean
  paused?: boolean
  onPick: (part: string, slot?: number) => void
}

export interface VialGesture {
  source?: number
  over?: number
  point?: T.Vector3
}

export const atRack = (s: BenchProps) => s.focus === 'sampler' && s.door
export const occupied = (s: BenchProps, n: number) =>
  n === 0 ? !!s.canPlace : (s.slots?.includes(n) ?? (s.loaded && n === 1))

// Only used after a ray hits the rack itself, never the surrounding housing.
export function nearestRackWell(rack: T.Object3D, camera: T.Camera, pointer: {x:number; y:number}, width: number, height: number) {
  let closest: number | undefined
  let distance = Infinity
  const center = new T.Vector3()
  for (const well of rack.children) {
    if (!well.visible || !well.userData.slot) continue
    center.set(0, 0.115, 0).applyMatrix4(well.matrixWorld).project(camera)
    const d = ((center.x - pointer.x) * width) ** 2 + ((center.y - pointer.y) * height) ** 2
    if (d < distance) {
      closest = well.userData.slot
      distance = d
    }
  }
  return closest
}

type XYZ = [number, number, number]
const vector = (...p: XYZ) => new T.Vector3(...p)
const paint = (color: number, roughness = 0.45, metalness = 0.1, opacity = 1) =>
  new T.MeshStandardMaterial({
    color,
    roughness,
    metalness,
    opacity,
    transparent: opacity < 1,
    depthWrite: opacity === 1,
  })

function canvasTexture(width: number, height: number) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const texture = new T.CanvasTexture(canvas)
  texture.colorSpace = T.SRGBColorSpace
  texture.anisotropy = 4
  return { ctx: canvas.getContext('2d')!, texture }
}

export function makeInstrument(scene: T.Scene) {
  const ivory = paint(0xe9edf0, 0.34),
    shell = paint(0xc5cfd6),
    trim = paint(0x8d9daa, 0.32, 0.55)
  const rubber = paint(0x19232f),
    steel = paint(0xe1edf5, 0.22, 0.87),
    black = paint(0x101e2a, 0.18, 0.32)
  const blue = paint(0x1968be),
    aqua = paint(0x068e94),
    hose = paint(0x7eafbc),
    amber = paint(0xe99e30)
  const windowMat = paint(0x152d42, 0.12, 0.18, 0.55),
    glass = paint(0xd9fcff, 0.09, 0.3, 0.27)
  const led = new T.MeshBasicMaterial(),
    indicator = new T.MeshBasicMaterial(),
    lamp = new T.MeshBasicMaterial()
  const geometry = new Map<string, T.BufferGeometry>()
  function group(parent: T.Object3D, part: string, ...pos: XYZ) {
    const g = new T.Group()
    g.position.set(...pos)
    g.userData.part = part
    parent.add(g)
    return g
  }
  function mesh(parent: T.Object3D, geo: T.BufferGeometry, material: T.Material, ...pos: XYZ) {
    const obj = new T.Mesh(geo, material)
    obj.position.set(...pos)
    parent.add(obj)
    return obj
  }
  function box(
    g: T.Object3D,
    m: T.Material,
    w: number,
    h: number,
    d: number,
    x: number,
    y: number,
    z: number,
    r = 0.018,
  ) {
    const key = [w, h, d, r].join('/')
    if (!geometry.has(key))
      geometry.set(key, r ? new RoundedBoxGeometry(w, h, d, 2, r) : new T.BoxGeometry(w, h, d))
    return mesh(g, geometry.get(key)!, m, x, y, z)
  }
  function cyl(
    g: T.Object3D,
    m: T.Material,
    r: number,
    height: number,
    x: number,
    y: number,
    z: number,
    axis: 'x' | 'y' | 'z' = 'y',
    n = 32,
  ) {
    const key = `c${r}/${height}/${n}`
    if (!geometry.has(key)) geometry.set(key, new T.CylinderGeometry(r, r, height, n))
    const obj = mesh(g, geometry.get(key)!, m, x, y, z)
    if (axis === 'x') obj.rotation.z = Math.PI / 2
    if (axis === 'z') obj.rotation.x = Math.PI / 2
    return obj
  }
  function decal(g: T.Object3D, map: T.Texture, w: number, h: number, ...pos: XYZ) {
    return mesh(
      g,
      new T.PlaneGeometry(w, h),
      new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false }),
      ...pos,
    )
  }
  function label(
    g: T.Object3D,
    text: string,
    w: number,
    x: number,
    y: number,
    z: number,
    color = '#223543',
    bg = '',
  ) {
    const width = Math.round(Math.max(1.35, text.length * 0.65) * 100)
    const { ctx, texture } = canvasTexture(width, 128)
    if (bg) {
      ctx.fillStyle = bg
      ctx.fillRect(0, 0, width, 128)
    }
    ctx.font = 'bold 94px Arial, sans-serif'
    ctx.fillStyle = color
    ctx.textAlign = 'center'
    ctx.fillText(text, width / 2, 98, width * 0.94)
    return decal(g, texture, w, (w * 128) / width, x, y, z)
  }
  // Baked soft contact shadows stay inexpensive during orbit and when the doors move.
  function shadow(x: number, z: number, w: number, d: number, opacity: number, y = 0.001) {
    const { ctx, texture } = canvasTexture(256, 256)
    ctx.filter = 'blur(19px)'
    ctx.fillStyle = `rgba(23,45,65,${opacity})`
    ctx.fillRect(49, 49, 158, 158)
    const plane = decal(scene, texture, w, d, x, y, z)
    plane.rotation.x = -Math.PI / 2
    plane.renderOrder = -2
    plane.userData.ignore = true
  }
  shadow(0.27, -0.16, 8.4, 6.4, 0.28)
  shadow(0, 0, 6.4, 5.1, 0.68)
  shadow(3.06, 0.82, 2.05, 1.83, 0.41)

  const paths: { curve: T.CatmullRomCurve3; arrows: T.Mesh[]; route: string }[] = []
  const arrowGeo = new T.ConeGeometry(0.076, 0.19, 12)
  const arrowMat = new T.MeshBasicMaterial({
    color: 0x00ffe0,
    depthTest: false,
    depthWrite: false,
    transparent: true,
  })
  function tube(g: T.Object3D, m: T.Material, points: XYZ[], radius = 0.026, route = '') {
    const curve = new T.CatmullRomCurve3(points.map((p) => vector(...p)))
    mesh(g, new T.TubeGeometry(curve, Math.max(24, points.length * 9), radius, 8), m, 0, 0, 0)
    if (route) {
      const arrows = Array.from({ length: Math.ceil(curve.getLength() / 0.92) }, () => {
        const arrow = mesh(g, arrowGeo, arrowMat, 0, 0, 0)
        arrow.renderOrder = 12
        arrow.userData.ignore = true
        return arrow
      })
      paths.push({ curve, arrows, route })
    }
  }
  function housing(part: string, text: string, y: number, h: number) {
    const g = group(scene, part, 0, y, 0)
    if (part === 'sampler') {
      // Leave a real opening between the control fascia and the right wall.
      box(g, shell, 4, h, 2.24, 0, 0, -0.48)
      box(g, ivory, 1.2, h, 0.94, -1.4, 0, 1.11)
      box(g, shell, 0.13, h, 1.34, 1.935, 0, 1.31)
      box(g, black, 2.69, 1.1, 0.04, 0.54, 0, 0.66)
      for (const side of [-1, 1]) {
        box(g, shell, 2.69, 0.16, 1.34, 0.54, side * 0.605, 1.31)
        box(g, trim, 0.05, 0.055, 1.15, 0.54 + side * 1.27, 0.45, 1.32)
      }
      for (let i = 0; i < 9; i++) box(g, trim, 0.42, 0.014, 0.02, -0.4, i * 0.042, 0.69, 0)
    } else {
      box(g, rubber, 3.95, h, 3.11, 0, 0, 0, 0.06)
      box(g, shell, 4, h - 0.05, 2.52, 0, 0, -0.34, 0.065)
      box(g, ivory, 4, h - 0.05, 0.66, 0, 0, 1.23, 0.06)
    }
    box(g, ivory, 1.08, h - 0.075, 0.14, -1.446, 0, 1.58, 0.05)
    box(g, trim, 0.018, h - 0.2, 0.04, -0.897, 0, 1.61)
    box(g, rubber, 0.32, 0.054, 0.025, -1.636, h / 2 - 0.17, 1.653)
    box(g, led, 0.283, 0.028, 0.014, -1.636, h / 2 - 0.17, 1.669)
    label(
      g,
      text,
      part === 'sampler' ? 0.76 : 0.89,
      part === 'sampler' ? -1.53 : -1.444,
      h / 2 - 0.355,
      1.658,
    )
    for (const sign of [-1, 1]) {
      for (let i = 0; i < 14; i++)
        box(g, rubber, 0.012, h * 0.44, 0.035, sign * 2, -h * 0.07, -1.27 + i * 0.086, 0)
      for (const z of [-1.44, 0.74]) cyl(g, trim, 0.033, 0.016, sign * 2, h * 0.29, z, 'x', 8)
    }
    const rear = group(g, part, 0, 0, -1.61)
    rear.rotation.y = Math.PI
    box(rear, trim, 3.78, h - 0.18, 0.06, 0, 0, 0)
    for (let i = 0; i < 7; i++) box(rear, rubber, 0.85, 0.035, 0.04, 1.2, (i - 3) * 0.079, 0.03, 0)
    label(rear, `CS / ${text}`, 1.15, -0.32, 0.03, 0.034, '#172938', '#ecf1f4')
    box(rear, rubber, 0.48, 0.29, 0.07, -1.42, 0, 0.05)
    for (const x of [-1.54, -1.3]) cyl(rear, steel, 0.043, 0.095, x, 0, 0.1, 'z')
    return g
  }
  const pump = housing('pump', 'Binary Pump', 0.87, 1.36)
  for (const x of [-1.66, 1.66]) for (const z of [-1.25, 1.25]) cyl(pump, rubber, 0.2, 0.21, x, -0.77, z)
  function iconButton(parent: T.Object3D, part: string, x: number, y: number, z: number, color: T.Material, draw: (ctx: CanvasRenderingContext2D) => void) {
    const key = group(parent, part, x, y, z)
    box(key, trim, 0.36, 0.24, 0.055, 0, 0, 0, 0.025)
    box(key, color, 0.31, 0.19, 0.072, 0, 0, 0.028, 0.02)
    const { ctx, texture } = canvasTexture(96, 64)
    ctx.strokeStyle = '#ffffff'
    ctx.fillStyle = '#ffffff'
    ctx.lineWidth = 5
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    draw(ctx)
    decal(key, texture, 0.2, 0.133, 0, 0, 0.068)
    return key
  }
  const power = group(pump, 'power', -1.47, -0.353, 1.67)
  cyl(power, trim, 0.195, 0.07, 0, 0, 0, 'z')
  cyl(power, black, 0.166, 0.075, 0, 0, 0.035, 'z')
  mesh(
    power,
    new T.TorusGeometry(0.088, 0.013, 8, 32, Math.PI * 1.67),
    indicator,
    0,
    0,
    0.075,
  ).rotation.z = Math.PI * 0.665
  box(power, indicator, 0.025, 0.106, 0.012, 0, 0.071, 0.075)
  box(pump, black, 2.66, 0.99, 0.13, 0.52, -0.05, 1.58, 0.064)
  iconButton(pump, 'prime', -1.47, 0.09, 1.671, aqua, (ctx) => {
    ctx.beginPath()
    ctx.moveTo(22, 32)
    ctx.lineTo(66, 32)
    ctx.moveTo(52, 18)
    ctx.lineTo(68, 32)
    ctx.lineTo(52, 46)
    ctx.stroke()
  })
  const motorLed = new T.MeshBasicMaterial()
  for (const x of [-0.41, 0.27]) {
    const head = group(pump, 'motor', x, -0.07, 0)
    box(head, trim, 0.49, 0.61, 0.22, 0, 0, 1.71, 0.04)
    cyl(head, steel, 0.229, 0.17, 0, 0, 1.86, 'z')
    cyl(head, rubber, 0.15, 0.095, 0, 0, 1.96, 'z', 8)
    cyl(head, steel, 0.075, 0.12, 0, 0, 2.015, 'z', 6)
    mesh(head, new T.TorusGeometry(0.177, 0.013, 8, 36), motorLed, 0, 0, 1.95)
    for (const dy of [-0.37, 0.37]) cyl(head, steel, 0.084, 0.185, 0, dy, 1.765, 'y', 6)
  }
  tube(pump, hose, [
    [-0.41, -0.07, 2.06],
    [-0.36, -0.36, 2.18],
    [0.22, -0.36, 2.18],
    [0.27, -0.07, 2.06],
  ])
  cyl(pump, steel, 0.128, 0.57, 0.799, -0.065, 1.79)
  for (const dy of [-0.31, 0.18]) cyl(pump, blue, 0.14, 0.075, 0.799, dy, 1.79)
  tube(pump, steel, [
    [0.27, 0.335, 1.76],
    [0.48, 0.46, 1.83],
    [0.75, 0.4, 1.8],
    [0.799, 0.2, 1.79],
  ])
  const valve = group(pump, 'valve', 1.39, -0.06, 1.73)
  cyl(valve, steel, 0.287, 0.18, 0, 0, 0, 'z')
  cyl(valve, blue, 0.223, 0.27, 0, 0, 0.14, 'z', 16)
  cyl(valve, black, 0.17, 0.046, 0, 0, 0.29, 'z')
  box(valve, ivory, 0.047, 0.158, 0.02, 0, 0.075, 0.321)
  const sampler = housing('sampler', 'Autosampler', 2.235, 1.37)
  iconButton(sampler, 'inject', -1.47, 0.0, 1.671, aqua, (ctx) => {
    ctx.beginPath()
    ctx.moveTo(34, 16)
    ctx.lineTo(68, 32)
    ctx.lineTo(34, 48)
    ctx.closePath()
    ctx.fill()
  })
  iconButton(sampler, 'wash', -1.47, -0.33, 1.671, black, (ctx) => {
    ctx.beginPath()
    ctx.moveTo(48, 13)
    ctx.quadraticCurveTo(68, 36, 48, 50)
    ctx.quadraticCurveTo(28, 36, 48, 13)
    ctx.fill()
  })
  const oven = housing('column', 'Column', 3.39, 0.94)
  const detector = housing('detector', 'UV / PDA', 4.37, 1.02)
  function hatch(g: T.Group, h: number) {
    if (g !== sampler) box(g, black, 2.74, h, 0.06, 0.54, 0, 1.57, 0.025)
    const hinge = group(g, g.userData.part, -0.83, 0, 1.98)
    hinge.userData.door = true
    for (const sign of [-1, 1]) {
      box(g, shell, 2.75, 0.069, 0.46, 0.54, (sign * (h - 0.07)) / 2, 1.77)
      box(g, shell, 0.071, h, 0.46, 0.54 + sign * 1.34, 0, 1.77)
      box(hinge, rubber, 2.74, 0.09, 0.09, 1.37, (sign * (h - 0.09)) / 2, 0.045)
      box(hinge, rubber, 0.09, h, 0.09, 1.37 + sign * 1.325, 0, 0.045)
    }
    box(hinge, windowMat, 2.59, h - 0.16, 0.039, 1.37, 0, 0.046).renderOrder = 3
    box(hinge, trim, 0.089, h * 0.56, 0.106, 2.58, 0, 0.107)
    return hinge
  }
  const door = hatch(sampler, 1.18),
    ovenDoor = hatch(oven, 0.79)
  const rack = group(sampler, 'rack', 0.39, -0.436, 1.46)
  const rackBase = box(rack, trim, 2.34, 0.17, 0.94, 0, 0, 0)
  // Front-lip bevel for realistic tray edge
  const rackLip = box(rack, black, 2.32, 0.04, 0.92, 0, 0.072, 0, 0.01)
  // The receiving area spans the label and the well, so a finger can aim at either.
  const hitArea = new T.MeshBasicMaterial({ visible: false })
  const markers: T.MeshBasicMaterial[] = []
  const vials: T.Group[] = []
  function sample(parent: T.Object3D, tint = 0xe99e30) {
    const vial = group(parent, 'vial', 0, 0, 0)
    cyl(vial, glass, 0.074, 0.28, 0, 0.234, 0)
    cyl(vial, paint(tint, 0.22, 0.08, 0.88), 0.06, 0.185, 0, 0.188, 0)
    cyl(vial, ivory, 0.076, 0.092, 0, 0.242, 0)
    cyl(vial, blue, 0.081, 0.078, 0, 0.382, 0)
    cyl(vial, rubber, 0.044, 0.01, 0, 0.424, 0)
    return vial
  }
  // A recessed loading socket beside the rack, not an external drawer.
  const drawer = group(sampler, 'vial', 1.697, -0.436, 1.79)
  drawer.userData.slot = 0
  const trayLed = new T.MeshBasicMaterial()
  cyl(drawer, trayLed, 0.13, 0.18, 0, 0, 0)
  cyl(drawer, black, 0.102, 0.025, 0, 0.09, 0)
  const supply = sample(drawer)
  box(drawer, hitArea, 0.24, 0.44, 0.23, 0, 0.2, 0, 0)
  const lifted = sample(scene)
  lifted.userData.ignore = true
  lifted.scale.setScalar(1)

  // Dynamic rack layout so ALL 12, 24, or 48 vials sit unclipped with clear spacing & visible rows.
  const gridForCap = (cap: number) =>
    cap === 48
      ? { cols: 12, rows: 4, dx: 0.182, dz: 0.185 }
      : cap === 24
        ? { cols: 8, rows: 3, dx: 0.245, dz: 0.205 }
        : { cols: 6, rows: 2, dx: 0.31, dz: 0.22 }
  const slotPos = (slot: number, cap: number): [number, number] => {
    const { cols, rows, dx, dz } = gridForCap(cap)
    const idx = Math.max(0, slot - 1)
    const col = idx % cols
    const row = Math.floor(idx / cols)
    const x = (col - (cols - 1) / 2) * dx
    const z = ((rows - 1) / 2 - row) * dz
    return [x, z]
  }
  const wellTargets: T.Mesh[] = []
  const slotGroups: T.Group[] = []
  const labelPlanes: T.Mesh[] = []
  const vialTints = [0xe99e30, 0x38bdf8, 0x22c55e, 0xa855f7, 0xf97316, 0x06b6d4]
  for (let i = 1; i <= 48; i++) {
    const [ix, iz] = slotPos(i, 48)
    const slot = group(rack, 'vial', ix, 0, iz)
    slot.userData.slot = i
    slotGroups.push(slot)
    const marker = new T.MeshBasicMaterial()
    markers.push(marker)
    cyl(slot, marker, 0.088, 0.026, 0, 0.092, 0)
    cyl(slot, black, 0.072, 0.028, 0, 0.096, 0)
    wellTargets.push(box(slot, hitArea, 0.175, 0.02, 0.165, 0, 0.11, 0, 0))
    const lbl = label(slot, String(i), 0.125, 0, 0.115, 0, '#ffffff', '#1a2b6b')
    lbl.rotation.x = -Math.PI / 2
    labelPlanes.push(lbl)
    vials.push(sample(slot, vialTints[(i - 1) % vialTints.length]))
  }
  // The crossbeam runs between two fixed side rails inside the bay.
  const bridge = group(sampler, 'sampler', 0.54, 0.45, 1.45)
  cyl(bridge, steel, 0.027, 2.56, 0, 0, 0, 'x')
  for (const x of [-1.27, 1.27]) box(bridge, trim, 0.09, 0.1, 0.12, x, 0, 0)
  const needle = group(sampler, 'sampler', 1.69, 0.46, 1.31)
  needle.name = 'sampling-needle'
  const stem = cyl(bridge, steel, 0.026, 1, 0, 0, 0)
  box(needle, ivory, 0.19, 0.12, 0.17, 0, 0, 0, 0.03)
  box(needle, blue, 0.2, 0.025, 0.18, 0, 0.035, 0, 0.01)
  cyl(needle, steel, 0.013, 0.28, 0, -0.195, 0)
  // Tiny stainless septum piercing tip
  cyl(needle, steel, 0.01, 0.08, 0, -0.36, 0)
  const port = group(sampler, 'sampler', 1.699, -0.234, 1.41)
  cyl(port, steel, 0.1, 0.373, 0, 0, 0)
  cyl(port, blue, 0.109, 0.065, 0, 0.165, 0)
  cyl(port, rubber, 0.045, 0.01, 0, 0.2, 0)
  const wash = group(sampler, 'wash', 1.699, -0.234, 1.04)
  cyl(wash, steel, 0.111, 0.373, 0, 0, 0)
  cyl(wash, aqua, 0.119, 0.082, 0, 0.165, 0)
  cyl(wash, black, 0.085, 0.018, 0, 0.206, 0)
  const mount = group(oven, 'fitting', 0.512, 0, 1.723)
  box(mount, trim, 1.26, 0.11, 0.06, 0, -0.05, 0)
  box(mount, rubber, 1.18, 0.06, 0.075, 0, 0.02, 0.02)
  box(mount, hitArea, 1.48, 0.42, 0.24, 0, 0, 0.08, 0)
  const column = group(oven, 'fitting', 0.512, 0, 1.81)
  cyl(column, steel, 0.112, 1.98, 0, 0, 0, 'x')
  cyl(column, ivory, 0.116, 1.14, 0, 0, 0, 'x')
  label(column, 'RP  •  HPLC', 0.72, 0, 0, 0.121)
  const fittings: T.Group[] = []
  const collars: T.Mesh[] = []
  for (const s of [-1, 1]) {
    cyl(column, aqua, 0.118, 0.08, s * 0.59, 0, 0, 'x')
    cyl(column, steel, 0.148, 0.18, s * 0.946, 0, 0, 'x', 6)
    const fitting = group(oven, s < 0 ? 'inlet' : 'outlet', 0.512 + s * 1.111, 0, 1.81)
    fittings.push(fitting)
    box(fitting, hitArea, 0.36, 0.52, 0.06, -s * 0.04, -0.04, 0.164, 0)
    cyl(fitting, blue, 0.121, 0.144, 0, 0, 0, 'x', 6)
    collars.push(cyl(fitting, amber, 0.122, 0.041, -s * 0.056, 0, 0, 'x'))
    box(oven, trim, 0.128, 0.43, 0.16, 0.512 + s * 0.72, 0, 1.68)
  }
  box(detector, black, 2.67, 0.75, 0.156, 0.539, 0, 1.599, 0.06)
  const screen = canvasTexture(640, 200)
  decal(detector, screen.texture, 1.78, 0.557, 0.194, 0, 1.68)
  cyl(detector, trim, 0.247, 0.13, 1.468, 0, 1.709, 'z')
  cyl(detector, black, 0.186, 0.072, 1.468, 0, 1.797, 'z')
  cyl(detector, lamp, 0.069, 0.048, 1.468, 0, 1.841, 'z')
  cyl(detector, lamp, 0.047, 0.025, -1.343, -0.18, 1.657, 'z')
  label(detector, 'D₂', 0.23, -1.606, -0.182, 1.656)
  const tray = group(scene, 'solvents', 0, 5.042, 0)
  box(tray, shell, 4, 0.312, 3.235, 0, 0, 0, 0.067)
  box(tray, black, 3.86, 0.067, 3.084, 0, 0.148, 0)
  box(tray, ivory, 4, 0.39, 0.129, 0, 0.086, 1.574, 0.044)
  label(tray, 'CS   /   HPLC', 1.08, -1.253, 0.086, 1.645)
  label(tray, 'VACUUM DEGASSER', 1.3, 1.157, 0.086, 1.645)
  for (const x of [-1, 1]) box(tray, ivory, 0.098, 0.379, 3.19, x * 1.949, 0.08, 0)
  function bottle(x: number, y: number, z: number, name: string, cap: T.Material, liquid: number) {
    const g = group(scene, name === 'WASTE' ? 'waste' : 'line' + name, x, y, z)
    const lid = group(g, name === 'WASTE' ? 'empty' : 'line' + name, 0, 0, 0)
    const profile = [
      [0, 0],
      [0.42, 0],
      [0.49, 0.037],
      [0.514, 0.118],
      [0.514, 1.154],
      [0.505, 1.229],
      [0.46, 1.303],
      [0.267, 1.431],
      [0.233, 1.475],
      [0.233, 1.61],
    ]
    mesh(
      g,
      new T.LatheGeometry(
        profile.map(([r, h]) => new T.Vector2(r, h)),
        48,
      ),
      glass,
      0,
      0,
      0,
    ).renderOrder = 2
    const fluid = cyl(g, paint(liquid, 0.16, 0.12, 0.72), 0.494, 1.114, 0, 0.59, 0)
    fluid.renderOrder = 1
    for (const dy of [0.064, 1.15])
      mesh(g, new T.TorusGeometry(0.501, 0.014, 8, 48), glass, 0, dy, 0).rotation.x = Math.PI / 2
    cyl(lid, cap, 0.291, 0.198, 0, 1.604, 0, 'y', 32)
    for (let i = 0; i < 24; i++) {
      const t = (Math.PI * i) / 12
      cyl(lid, cap, 0.013, 0.16, 0.289 * Math.sin(t), 1.599, 0.289 * Math.cos(t), 'y', 5)
    }
    cyl(lid, steel, 0.067, 0.13, 0, 1.745, 0, 'y', 6)
    cyl(g, hose, 0.026, 1.59, 0, 0.906, 0)
    cyl(g, steel, 0.076, 0.19, 0, 0.156, 0)
    const text =
      name === 'WASTE'
        ? label(g, name, 0.68, 0, 0.736, 0.531, '#753400', '#ffce6d')
        : label(g, name, 0.422, 0, 0.744, 0.536, '#133451', '#f5fbfd')
    text.renderOrder = 4
    for (let i = 0; i < 9; i++)
      box(g, ivory, i % 2 ? 0.065 : 0.107, 0.012, 0.017, -0.332, 0.27 + 0.094 * i, 0.396, 0).rotation.y =
        -0.68
    return fluid
  }
  const a = bottle(-0.875, 5.226, 0.408, 'A', blue, 0x5ebee5)
  const b = bottle(0.421, 5.226, 0.408, 'B', aqua, 0x31c8bd)
  const waste = bottle(3.059, 0.012, 0.82, 'WASTE', amber, 0xd8a04f)
  const inlets: T.Group[] = []
  const lineRings: T.MeshBasicMaterial[] = []
  for (const [x, c, dx] of [
    [-0.875, blue, 0],
    [0.421, aqua, 0.137],
  ] as const) {
    const part = dx ? 'lineB' : 'lineA'
    const inlet = group(scene, part, 0, 0, 0)
    inlets.push(inlet)
    const ringMat = new T.MeshBasicMaterial({ color: 0x00bfa5 })
    lineRings.push(ringMat)
    const ring = mesh(scene, new T.TorusGeometry(0.305, 0.022, 8, 32), ringMat, x, 6.76, 0.408)
    ring.rotation.x = Math.PI / 2
    ring.userData.ignore = true
    tube(
      inlet,
      c,
      [
        [x, 7.026, 0.408],
        [x, 7.277, 0.33],
        [x + 0.46, 7.368, -0.27],
        [1.34 + dx, 6.83, -0.3],
        [1.56 + dx, 5.26, 0.31],
      ],
      0.032,
      'feed',
    )
    tube(
      scene,
      c,
      [
        [1.84 + dx, 5.092, 0.703],
        [2.157 + dx, 4.93, 1.048],
        [2.163 + dx, 3.5, 1.293],
        [2.18 + dx, 1.618, 1.426],
        [1.48, 1.478, 1.9],
        [dx ? 0.27 : -0.41, 1.26, 1.76],
      ],
      0.03,
      'feed',
    )
  }
  tube(
    scene,
    aqua,
    [
      [0.8, 0.555, 1.803],
      [1.59, 0.366, 1.919],
      [2.097, 0.719, 1.921],
      [2.123, 1.886, 1.904],
      [1.885, 2.113, 1.826],
    ],
    0.028,
    'run',
  )
  tube(
    scene,
    blue,
    [
      [-0.792, 2.466, 1.788],
      [-1.004, 2.663, 1.879],
      [-0.997, 3.234, 1.871],
      [-0.664, 3.39, 1.81],
    ],
    0.027,
    'run',
  )
  tube(
    scene,
    aqua,
    [
      [1.688, 3.39, 1.81],
      [2.015, 3.58, 1.96],
      [1.86, 3.964, 1.945],
      [1.461, 4.172, 1.772],
    ],
    0.026,
    'run',
  )
  tube(
    scene,
    hose,
    [
      [1.664, 4.37, 1.764],
      [2.431, 4.259, 1.79],
      [2.68, 3.189, 1.497],
      [3.064, 2.125, 0.967],
      [3.059, 1.8, 0.82],
    ],
    0.032,
    'run',
  )
  tube(
    scene,
    hose,
    [
      [1.549, 0.708, 1.826],
      [1.973, 0.547, 2.05],
      [2.568, 0.427, 1.75],
      [3.551, 1.812, 0.72],
      [3.28, 2.037, 0.82],
      [3.059, 1.808, 0.82],
    ],
    0.027,
    'purge',
  )

  // Route the teaching arrows through the internal plumbing, not just exposed tubing.
  const internal = new T.MeshBasicMaterial({ visible: false })
  tube(
    scene,
    internal,
    [
      [1.89, 2.11, 1.8],
      [0.4, 2.11, 1.8],
      [-0.79, 2.46, 1.8],
    ],
    0.015,
    'run',
  )
  tube(
    scene,
    internal,
    [
      [-0.66, 3.39, 1.81],
      [0.51, 3.39, 1.81],
      [1.69, 3.39, 1.81],
    ],
    0.015,
    'column',
  )
  tube(
    scene,
    internal,
    [
      [0.8, 0.55, 1.8],
      [1.21, 0.635, 1.85],
      [1.55, 0.708, 1.826],
    ],
    0.015,
    'purge',
  )
  let lastDisplay = ''
  const up = vector(0, 1, 0)
  return (s: BenchProps, dt: number, time: number, gesture: VialGesture) => {
    const ease = 1 - Math.exp(-dt * 10)
    door.rotation.y = T.MathUtils.lerp(door.rotation.y, s.door ? -1.97 : 0, ease)
    ovenDoor.rotation.y = T.MathUtils.lerp(ovenDoor.rotation.y, s.oven ? -1.97 : 0, ease)
    valve.rotation.z = T.MathUtils.lerp(valve.rotation.z, s.purge ? -1.5 : 0, ease)
    mount.visible = !s.column
    column.visible = s.column
    // Reserve space for both ferrules, including the extra travel when disconnected.
    const colScale = T.MathUtils.clamp((s.columnLength ?? 150) / 160, 0.52, 0.98)
    column.scale.x = colScale
    fittings.forEach((fitting, i) => {
      const secure = s.column && ((i ? s.outlet : s.inlet) ?? true)
      const reach = 0.99 * colScale + 0.113
      fitting.position.x = 0.512 + (i ? 1 : -1) * (secure ? reach : reach + 0.11)
      collars[i].material = secure ? aqua : amber
    })
    const manual = atRack(s)
    const cap = s.rackCapacity ?? 12
    const grid = gridForCap(cap)
    const rackDepth = Math.max(0.46, grid.rows * grid.dz + 0.14)
    const rackWidth = Math.max(2.1, grid.cols * grid.dx + 0.07)
    rackBase.scale.set(rackWidth / 2.34, 1, rackDepth / 0.94)
    rackLip.scale.set(rackWidth / 2.32, 1, rackDepth / 0.92)

    const held = manual ? (gesture.source ?? s.held) : null
    const over = manual ? gesture.over : undefined
    drawer.visible = manual
    supply.visible = occupied(s, 0) && held !== 0
    trayLed.color.set(over === 0 ? 0x0088dc : held != null && held > 0 ? 0x098065 : 0x173854)
    lifted.visible = held != null
    if (held != null) {
      if (gesture.point) lifted.position.copy(gesture.point)
      else if (held === 0) lifted.position.set(1.697, 2.04, 1.79)
      else {
        const [lx, lz] = slotPos(held, cap)
        lifted.position.set(0.39 + lx, 2.04, rack.position.z + lz)
      }
    }
    slotGroups.forEach((sg, i) => {
      const n = i + 1
      sg.visible = n <= cap
      if (n <= cap) {
        const [sx, sz] = slotPos(n, cap)
        sg.position.set(sx, 0, sz)
        wellTargets[i].scale.set(grid.dx / 0.175, 1, grid.dz / 0.165)
      }
    })
    labelPlanes.forEach((lp, i) => {
      lp.visible = i < cap
    })
    vials.forEach((vial, i) => {
      const n = i + 1
      const full = n <= cap && occupied(s, n)
      vial.visible = full && held !== n
      labelPlanes[i].position.y = vial.visible ? 0.431 : 0.115
      labelPlanes[i].visible = manual && n <= cap
      markers[i].color.set(
        over === n
          ? full && held != null && held !== n
            ? 0xb33f23
            : 0x007cc3
          : held === n
            ? 0xbc6514
            : full
              ? 0x22509a
              : held != null
                ? 0x00775d
                : 0x192c40,
      )
    })
    inlets.forEach((inlet, i) => {
      const connected = (i ? s.lineB : s.lineA) ?? true
      inlet.visible = connected
      lineRings[i].color.set(connected ? 0x22e8c4 : 0xe98b2c)
    })
    const bMat = b.material as T.MeshStandardMaterial
    bMat.color.set(s.solventB === 'MeOH' ? 0x5f8fe0 : 0x31c8bd)
    motorLed.color.set(s.flow > 0 ? 0x29f1bc : 0x354f68)
    led.color.set(s.power ? 0x39ffd4 : 0x51616c)
    indicator.color.set(s.power ? 0x45ffd4 : 0xe0eaef)
    lamp.color.set(s.power && s.lamp ? 0x41e4ff : 0x445767)
    for (const [fluid, level] of [
      [a, s.a],
      [b, s.b],
      [waste, s.waste],
    ] as const) {
      fluid.visible = level > 0
      fluid.scale.y = T.MathUtils.clamp(level, 0, 1)
      fluid.position.y = 0.04 + 0.557 * fluid.scale.y
    }
    // Sample the actual physical well. Complete each horizontal move before descending.
    const well = slotGroups[(s.slot ?? 1) - 1]
    const t = s.running && well?.visible && occupied(s, s.slot ?? 1) ? s.elapsed : 10
    const travel = (start: number) => T.MathUtils.smoothstep(t, start, start + 1)
    const atVial = travel(0) - travel(3.1)
    const atPort = travel(3.1) - travel(6.2)
    const dip = travel(1) - travel(2.1) + travel(4.1) - travel(5.2) + travel(7.2) - travel(8.3)
    needle.position.set(
      1.699 + ((well?.position.x ?? 0) + rack.position.x - 1.699) * atVial,
      0.45 - 0.26 * dip,
      1.04 + ((well?.position.z ?? 0) + rack.position.z - 1.04) * atVial + 0.37 * atPort,
    )
    bridge.position.z = needle.position.z
    stem.scale.y = Math.max(0.001, 0.45 - needle.position.y)
    stem.position.set(needle.position.x - bridge.position.x, -stem.scale.y / 2, 0)
    const display = `${s.power}/${s.pressure.toFixed(1)}/${s.flow.toFixed(2)}/${s.running}/${s.detector ?? 'UV'}/${s.lamp}`
    if (display !== lastDisplay) {
      lastDisplay = display
      const ctx = screen.ctx
      ctx.fillStyle = '#0c1e29'
      ctx.fillRect(0, 0, 640, 200)
      if (s.power) {
        const isPda = s.detector === 'PDA'
        ctx.fillStyle = '#9ebac8'
        ctx.font = 'bold 28px Arial'
        ctx.fillText('FLOW mL/min', 24, 50)
        ctx.fillText('PRESS bar', 250, 50)
        ctx.fillStyle = isPda ? '#4fe4ff' : '#9ebac8'
        ctx.fillText(isPda ? 'PDA 200–400' : 'UV-Vis', 445, 50)
        ctx.fillStyle = '#53f7d8'
        ctx.font = 'bold 68px monospace'
        ctx.fillText(s.flow.toFixed(2), 24, 146)
        ctx.fillText(s.pressure.toFixed(1), 248, 146)
        if (isPda) {
          for (let i = 0; i < 10; i++) {
            const h = s.lamp ? 22 + Math.round(62 * Math.exp(-((i - 4.2) ** 2) / 6)) : 12
            ctx.fillStyle = s.lamp ? '#39e7ff' : '#355061'
            ctx.fillRect(452 + i * 16, 152 - h, 11, h)
          }
        } else {
          ctx.fillStyle = s.lamp ? '#53f7d8' : '#355061'
          ctx.font = 'bold 48px monospace'
          ctx.fillText(s.lamp ? 'ON' : 'OFF', 455, 142)
        }
      }
      screen.texture.needsUpdate = true
    }
    for (const { curve, arrows, route } of paths) {
      const active =
        s.overlay &&
        (route === 'feed' ||
          route === (s.purge ? 'purge' : 'run') ||
          (route === 'column' && s.column && !s.purge))
      arrows.forEach((obj, i) => {
        obj.visible = active
        if (!active) return
        const u = (i + (s.flow > 0 ? (time * 1.5) % 1 : 0.45)) / arrows.length
        obj.position.copy(curve.getPointAt(u))
        obj.quaternion.setFromUnitVectors(up, curve.getTangentAt(u))
      })
    }
  }
}
