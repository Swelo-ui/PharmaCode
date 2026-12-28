import { useEffect, useRef, useState } from 'react'
import * as T from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { atRack, makeInstrument, type BenchProps, type VialGesture } from './benchModel'
import { bindBenchPointer } from './benchPointer'

// Target, framing height, framing width, azimuth and elevation (radians).
const views: Record<string, [number, number, number, number, number, number, number]> = {
  home: [0.39, 3.52, 0, 8.94, 7.32, 0.39, 0.202],
  solvents: [0, 6.1, 0.3, 4, 5.5, 0.22, 0.26],
  pump: [0, 0.93, 1.62, 2.6, 5.25, 0.18, 0.16],
  sampler: [0.13, 2.23, 1.85, 2.42, 5.13, 0.24, 0.11],
  rack: [0.54, 2.1, 1.51, 2.23, 3.65, 0, 0.55],
  column: [0.13, 3.39, 1.85, 2.12, 5.17, 0.2, 0.09],
  detector: [0, 4.37, 1.56, 2.45, 5.05, 0.24, 0.14],
  waste: [3.06, 1.12, 0.81, 3.02, 2.3, 0.31, 0.23],
  valve: [1.32, 0.81, 1.79, 1.84, 2.46, 0.27, 0.18],
  power: [-1.47, 0.65, 1.65, 1.68, 1.87, -0.14, 0.15],
}

function disposeScene(scene: T.Scene) {
  const resources = new Set<T.BufferGeometry | T.Material | T.Texture>()
  scene.traverse((obj) => {
    if (!(obj instanceof T.Mesh)) return
    resources.add(obj.geometry)
    for (const mat of Array.isArray(obj.material) ? obj.material : [obj.material]) {
      resources.add(mat)
      if (mat.map) resources.add(mat.map)
    }
  })
  resources.forEach((r) => r.dispose())
}

function mount(
  host: HTMLDivElement,
  renderer: T.WebGLRenderer,
  current: () => BenchProps,
  failed: () => void,
) {
  const canvas = renderer.domElement
  canvas.style.cssText = 'width:100%;height:100%;display:block;cursor:grab;touch-action:none'
  canvas.setAttribute(
    'aria-label',
    '3D HPLC. Drag to orbit, right-drag to pan, pinch or scroll to zoom. Select a module to inspect it.',
  )
  host.appendChild(canvas)
  const scene = new T.Scene()
  scene.background = new T.Color(0xe8eef2)
  const room = new RoomEnvironment()
  const pmrem = new T.PMREMGenerator(renderer)
  const env = pmrem.fromScene(room, 0.04, 0.1, 100, { size: 128 })
  scene.environment = env.texture
  scene.environmentIntensity = 0.66
  room.dispose()
  pmrem.dispose()
  const key = new T.DirectionalLight(0xfffcf5, 1.57)
  key.position.set(-4, 7, 5)
  const rim = new T.DirectionalLight(0xd7ecff, 1.38)
  rim.position.set(2, 3, -5)
  scene.add(key, rim, new T.HemisphereLight(0xf5fbff, 0xc0d7ec, 0.67))
  const gesture: VialGesture = {}
  const update = makeInstrument(scene)
  const camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.01, 80)
  const controls = new OrbitControls(camera, canvas)
  controls.enableDamping = true
  controls.dampingFactor = 0.125
  controls.minPolarAngle = 0.06
  controls.maxPolarAngle = Math.PI / 2 - 0.015
  controls.minZoom = 0.48
  controls.maxZoom = 15
  controls.zoomSpeed = 0.82
  const target = new T.Vector3(),
    destination = new T.Vector3()
  let wantedZoom = 1,
    moving = false,
    lastFocus = '',
    lastReset = -1,
    lastZoom = 0
  let frame = 0,
    changed = true,
    lastTime = 0,
    settling = 0,
    previous: BenchProps | undefined
  let flowTime = 0,
    needleTime = 0
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  let width = 0, height = 0, pixelRatio = 0
  controls.addEventListener('start', () => {
    moving = false
  })
  controls.addEventListener('change', () => {
    changed = true
  })
  function animate(now: number) {
    frame = requestAnimationFrame(animate)
    const w = host.clientWidth, h = host.clientHeight
    const ratio = Math.min(2, window.devicePixelRatio)
    if (!w || !h) {
      width = 0
      return
    }
    // Resizing clears WebGL. Resize and paint in the same animation frame.
    if (w !== width || h !== height || ratio !== pixelRatio) {
      width = w
      height = h
      pixelRatio = ratio
      renderer.setDrawingBufferSize(w, h, ratio)
      camera.top = 4.5
      camera.bottom = -4.5
      camera.right = (camera.top * w) / h
      camera.left = -camera.right
      camera.updateProjectionMatrix()
      lastFocus = ''
      changed = true
    }
    const s = current()
    const dt = Math.min(0.1, Math.max(0, (now - lastTime) / 1000))
    lastTime = now
    const view = atRack(s) ? 'rack' : s.focus
    // Keep the loading bay face-on while placing vials. Orbit elsewhere.
    controls.enableRotate = controls.enablePan = view !== 'rack'
    if (lastFocus !== view || lastReset !== s.reset) {
      const [x, y, z, h, w, azimuth, elevation] = views[view] ?? views.home
      target.set(x, y, z)
      destination.setFromSphericalCoords(20, Math.PI / 2 - elevation, azimuth).add(target)
      wantedZoom = Math.min(9 / h, (2 * camera.right) / w)
      if (!lastFocus || reduced) {
        camera.position.copy(destination)
        controls.target.copy(target)
        camera.zoom = wantedZoom
      }
      moving = true
      lastFocus = view
      lastReset = s.reset
      lastZoom = s.zoom ?? 0
    }
    if (lastZoom !== (s.zoom ?? 0)) {
      camera.zoom = T.MathUtils.clamp(
        camera.zoom * 1.22 ** ((s.zoom ?? 0) - lastZoom),
        controls.minZoom,
        controls.maxZoom,
      )
      lastZoom = s.zoom ?? 0
      camera.updateProjectionMatrix()
      moving = false
      changed = true
    }
    if (moving) {
      const step = 1 - Math.exp(-dt * 9)
      controls.target.lerp(target, step)
      camera.position.lerp(destination, step)
      camera.zoom = T.MathUtils.lerp(camera.zoom, wantedZoom, step)
      camera.updateProjectionMatrix()
      moving =
        camera.position.distanceToSquared(destination) > 1e-5 ||
        Math.abs(camera.zoom - wantedZoom) > 0.0005
      changed = true
    }
    controls.update()
    if (previous?.door !== s.door || previous?.oven !== s.oven || previous?.purge !== s.purge)
      settling = 1
    const showFlow = s.overlay && s.flow > 0 && !reduced && !s.paused
    // Even with an accelerated training clock, keep the brief needle stroke visible.
    if (!s.running || !previous?.running || previous.slot !== s.slot || s.elapsed < previous.elapsed) needleTime = 0
    const needleMoving = s.running && !s.paused && !reduced && needleTime < 10
    if (needleMoving) needleTime = Math.min(s.elapsed, needleTime + dt * 4)
    if (!changed && previous === s && settling <= 0 && !showFlow && !needleMoving) return
    settling -= dt
    if (showFlow) flowTime += dt
    update(
      s.running && !reduced ? { ...s, elapsed: needleTime } : s,
      reduced ? 1 : dt,
      flowTime,
      gesture,
    )
    renderer.render(scene, camera)
    previous = s
    changed = false
  }
  frame = requestAnimationFrame(animate)
  const unbind = bindBenchPointer(canvas, scene, camera, controls, current, gesture, () => {
    changed = true
  })
  canvas.addEventListener('webglcontextlost', failed)
  return () => {
    cancelAnimationFrame(frame)
    controls.dispose()
    canvas.removeEventListener('webglcontextlost', failed)
    unbind()
    disposeScene(scene)
    env.dispose()
    renderer.dispose()
    canvas.remove()
  }
}

function Schematic({ onPick, power, pressure, flow, door, oven, purge, waste }: BenchProps) {
  const items = [
    ['solvents', 'Solvents A + B'],
    ['pump', `Pump · ${flow.toFixed(2)} mL/min · ${pressure.toFixed(1)} bar`],
    ['valve', `Purge valve · ${purge ? 'open' : 'closed'}`],
    ['sampler', `Autosampler · ${door ? 'open' : 'closed'}`],
    ['rack', 'Sample rack'],
    ['column', `Column oven · ${oven ? 'open' : 'closed'}`],
    ['detector', 'UV / PDA detector'],
    ['waste', `Waste · ${Math.round(100 * waste)}%`],
  ]
  return (
    <div
      style={{
        height: '100%',
        overflow: 'auto',
        background: '#e8eef2',
        textAlign: 'center',
        padding: '3%',
        color: '#233846',
      }}
    >
      <p>WebGL unavailable · 2D flow schematic</p>
      <button type="button" onClick={() => onPick('power')}>
        Power {power ? 'off' : 'on'}
      </button>
      {items.map(([part, text], i) => (
        <div key={part}>
          {i > 0 && <div aria-hidden>↓</div>}
          <button
            type="button"
            style={{
              border: '1px solid #99acbd',
              color: '#164353',
              background: 'white',
              width: '80%',
              maxWidth: 320,
              borderRadius: 6,
              padding: '8px',
              cursor: 'pointer',
            }}
            onClick={() => onPick(part)}
          >
            {text}
          </button>
        </div>
      ))}
    </div>
  )
}

export default function Bench(props: BenchProps) {
  const host = useRef<HTMLDivElement>(null)
  const latest = useRef(props)
  const [unavailable, setUnavailable] = useState(false)
  useEffect(() => {
    latest.current = props
  }, [props])
  useEffect(() => {
    if (!host.current || unavailable) return
    let renderer: T.WebGLRenderer
    try {
      renderer = new T.WebGLRenderer({ antialias: true, alpha: false })
    } catch {
      setUnavailable(true)
      return
    }
    return mount(
      host.current,
      renderer,
      () => latest.current,
      () => setUnavailable(true),
    )
  }, [unavailable])
  return unavailable ? (
    <Schematic {...props} />
  ) : (
    <div
      ref={host}
      style={{
        position: 'absolute',
        inset: 0,
        height: '100%',
        width: '100%',
        minHeight: 0,
        overflow: 'hidden',
        background: '#e8eef2',
      }}
    />
  )
}
