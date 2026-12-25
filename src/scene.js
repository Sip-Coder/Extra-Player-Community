import * as T from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { makeWorld } from './worlds.js'
import { paintSky } from './sky.js'
import { stages } from './stages.js'

const atmospheres = [
  ['#fff9f0', '#dbcae5', 1.72, '#fff4de', 2.24, '#b4dbff', 0.82],
  ['#ffe2c1', '#ffc1bd', 1.36, '#ffda92', 2.48, '#ffbb87', 1.07],
  ['#b5c6ff', '#a888bf', 1.06, '#bdc7ff', 1.3, '#ff954a', 1.55],
]
const clamp = T.MathUtils.clamp
const compact = () => matchMedia('(max-aspect-ratio:11/10), (max-width:759px) and (min-height:561px)').matches
const reduced = matchMedia('(prefers-reduced-motion: reduce)')

export function scene(canvas, onMove) {
  const context = canvas.getContext('webgl2', { antialias: true, alpha: true })
  if (!context) return readingView()
  const renderer = new T.WebGLRenderer({ canvas, context, antialias: true, alpha: true })
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.PCFShadowMap
  renderer.shadowMap.autoUpdate = false
  const space = new T.Scene()
  const camera = new T.PerspectiveCamera(30, 1, 0.1, 180)
  const controls = new OrbitControls(camera, canvas)
  controls.enablePan = false
  controls.minPolarAngle = 0.09
  controls.maxPolarAngle = Math.PI * 0.495
  controls.enableDamping = true
  controls.dampingFactor = 0.095
  controls.rotateSpeed = 0.61
  controls.minDistance = 4
  controls.maxDistance = 92
  const fill = new T.HemisphereLight(),
    sun = new T.DirectionalLight(),
    rim = new T.DirectionalLight()
  const warmth = new T.PointLight('#ffab54', 6, 9, 1.7)
  sun.position.set(-7, 11, 6)
  rim.position.set(4, 4, -6)
  warmth.position.set(0.15, 3.4, 0)
  sun.castShadow = true
  Object.assign(sun.shadow.camera, { left: -11, right: 11, bottom: -11, top: 11, near: 0.1, far: 36 })
  sun.shadow.mapSize.set(2048, 2048)
  sun.shadow.normalBias = 0.022
  sun.shadow.bias = -0.00022
  sun.shadow.radius = 3
  space.add(fill, sun, rim, warmth)
  const sky = document.querySelector('#sky')
  let world,
    index = 0,
    active = -1,
    mood = 1,
    pins = [],
    flight,
    transition,
    hidden = false,
    pitching = false,
    framing = 0
  let last = 0,
    dirty = true,
    elapsed = 0
  const projected = new T.Vector3()
  function atmosphere(value) {
    mood = value
    const [top, bottom, ambient, key, power, edge, strength] = atmospheres[mood]
    fill.color.set(top)
    fill.groundColor.set(bottom)
    fill.intensity = ambient
    sun.color.set(key)
    sun.intensity = power
    rim.color.set(edge)
    rim.intensity = strength
    warmth.intensity = [3, 7, 12][mood]
    paintSky(sky, mood)
    dirty = true
  }
  let centerY = 0
  function frame(y) {
    centerY = y
    const x = hidden || compact() ? 0 : innerWidth * (pitching ? 0.2 : 0.088)
    camera.setViewOffset(innerWidth, innerHeight, -x, -y, innerWidth, innerHeight)
  }
  function resize() {
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.8))
    renderer.setSize(innerWidth, innerHeight, false)
    paintSky(sky, mood)
    if (framing !== null) fly(framing, true)
    else
      frame(
        hidden
          ? 0
          : pitching && compact()
            ? -innerHeight * 0.24
            : active >= 0 && compact()
              ? -innerHeight * 0.16
              : 0,
      )
    dirty = true
  }
  function fly(view = 0, snap = false) {
    framing = view
    const focus = view < 0
    const point = focus ? stages[index].stories[-view - 1][1] : [0, index < 3 ? 1.74 : 1.12, 0]
    const target = new T.Vector3(...point)
    // Leave room below a close-up for the phone's story card, and a little
    // context on either side of the café's two outermost story anchors.
    const y = hidden
      ? 0
      : pitching && compact()
        ? -innerHeight * 0.24
        : innerHeight * (compact() ? (focus ? -0.16 : 0.009) : pitching ? -0.02 : -0.034)
    if (focus && index === 0) target.x *= 0.69
    const width = [13.1, 15.6, 18.6, 15.7, 16.6][index]
    const aspect = innerWidth / innerHeight
    const height = focus ? (index > 2 ? 8.1 : index === 0 ? 7.39 : 6.45) : width * (view === 2 ? 1.08 : 0.821)
    const room = hidden ? 0.83 : compact() ? (focus ? 0.45 : 0.52) : 0.701
    const horizontal = hidden ? 0.945 : compact() ? 0.944 : 0.637
    const distance =
      Math.max(height / room, (focus ? 9.35 : width) / (horizontal * aspect)) / (2 * Math.tan(Math.PI / 12))
    const angle = focus ? (point[0] < -2 ? 0.35 : 0.24) : [index > 2 ? 0.251 : 0.621, 0.035, 0.45][view]
    const pitch = focus ? (point[2] < 0 ? 0.64 : 0.472) : [index < 2 ? 0.506 : 0.615, 0.278, 1.269][view]
    const start = new T.Spherical().setFromVector3(camera.position.clone().sub(controls.target))
    if (Math.abs(start.theta - angle) > Math.PI) start.theta += Math.sign(angle - start.theta) * Math.PI * 2
    const end = new T.Spherical(distance, Math.PI / 2 - pitch, angle)
    controls.maxDistance = Math.max(distance * 1.7, 92)
    if (snap || reduced.matches || !world) {
      flight = null
      frame(y)
      controls.target.copy(target)
      camera.position.setFromSpherical(end).add(target)
      controls.update()
    } else
      flight = {
        time: performance.now(),
        start,
        end,
        from: controls.target.clone(),
        target,
        fromY: centerY,
        y,
      }
    dirty = true
  }
  function install(stage) {
    if (world) {
      space.remove(world.display)
      world.dispose()
    }
    index = stage
    world = makeWorld(stage)
    space.add(world.display)
    renderer.shadowMap.needsUpdate = true
    fly(0, true)
  }
  function change(stage, buttons) {
    pins = buttons
    active = -1
    flight = null
    if (!world || reduced.matches) {
      install(stage)
      transition = null
    } else {
      transition = { time: performance.now(), stage, swapped: false }
      pins.forEach((pin) => (pin.hidden = true))
    }
    dirty = true
  }
  function story(id) {
    active = id
    if (transition) {
      if (!transition.swapped) install(transition.stage)
      transition = null
      world.display.scale.setScalar(1)
      world.display.rotation.y = 0
      renderer.shadowMap.needsUpdate = true
    }
    fly(id < 0 ? 0 : -id - 1)
  }
  function interrupt() {
    flight = null
    framing = null
    onMove()
  }
  controls.addEventListener('start', interrupt)
  controls.addEventListener('change', () => {
    dirty = true
  })
  function zoom(step) {
    interrupt()
    const distance = clamp(controls.getDistance() * step, controls.minDistance, controls.maxDistance)
    camera.position.sub(controls.target).setLength(distance).add(controls.target)
    controls.update()
    dirty = true
  }
  function positionPins() {
    if (transition || hidden) return
    const placed = []
    pins.forEach((pin, i) => {
      projected.set(...stages[index].stories[i][1]).project(camera)
      const x = ((projected.x + 1) * innerWidth) / 2,
        y = ((1 - projected.y) * innerHeight) / 2
      pin.hidden =
        projected.z > 1 ||
        projected.z < 0 ||
        (active >= 0 && i !== active) ||
        placed.some((p) => Math.hypot(p.x - x, p.y - y) < 44)
      if (!pin.hidden) {
        placed.push({ x, y })
        pin.style.transform = `translate3d(${x}px,${y}px,0)`
      }
    })
  }
  function render(now) {
    const dt = now - last
    if (!dirty && !transition && !flight && (reduced.matches || dt < 33)) return
    last = now
    elapsed += Math.min(dt, 100) * 0.001
    if (transition) {
      const f = clamp((now - transition.time) / 775, 0, 1)
      if (f >= 0.5 && !transition.swapped) {
        install(transition.stage)
        transition.swapped = true
      }
      const v = Math.cos(Math.PI * f)
      world.display.scale.setScalar(Math.abs(v))
      world.display.rotation.y = Math.sign(v) * (1 - Math.abs(v)) * 0.94
      if (f === 1) transition = null
      renderer.shadowMap.needsUpdate = true
    }
    if (flight) {
      const { time, from, start, end, target, fromY, y } = flight
      const f = clamp((now - time) / 1060, 0, 1)
      const t = f * f * (3 - 2 * f),
        mix = (a, b) => T.MathUtils.lerp(a, b, t)
      frame(mix(fromY, y))
      controls.target.lerpVectors(from, target, t)
      camera.position
        .setFromSphericalCoords(
          mix(start.radius, end.radius),
          mix(start.phi, end.phi),
          mix(start.theta, end.theta),
        )
        .add(controls.target)
      if (f === 1) flight = null
    }
    controls.update()
    if (!reduced.matches) world.tick(elapsed, active)
    renderer.render(space, camera)
    positionPins()
    sky.style.transform = `translateX(${-Math.sin(controls.getAzimuthalAngle() - 0.621) * 3.6}%)`
    dirty = false
  }
  window.addEventListener('resize', resize)
  resize()
  atmosphere(mood)
  renderer.setAnimationLoop(render)
  return {
    atmosphere,
    change,
    story,
    fly,
    zoom,
    present(value) {
      hidden = value
      resize()
    },
    deck(value) {
      pitching = value
      resize()
    },
  }
}

// A projector or managed browser may have hardware acceleration turned off.
// Keep the director, stage facts and story navigation usable in that case.
function readingView() {
  document.body.classList.add('reading')
  const atmosphere = (mood) => paintSky(document.querySelector('#sky'), mood)
  atmosphere(1)
  return {
    atmosphere,
    change(index, pins) {
      pins.forEach((pin, i) => {
        pin.textContent = stages[index].stories[i][0]
      })
    },
    story() {},
    fly() {},
    zoom() {},
    present() {},
    deck() {},
  }
}
