import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

const cube = new T.BoxGeometry()
const rounded = new RoundedBoxGeometry(1, 1, 1, 1, 0.105)
const cylinder = new T.CylinderGeometry(0.5, 0.5, 1, 16)
const cone = new T.CylinderGeometry(0.3, 0.5, 1, 12)
const sphere = new T.SphereGeometry(0.5, 12, 8)
const rock = new T.DodecahedronGeometry(0.5)
const plane = new T.PlaneGeometry()
const ring = new T.TorusGeometry(0.43, 0.07, 6, 32)
const diffuse = new T.MeshLambertMaterial()
const luminous = new T.MeshBasicMaterial()
const up = new T.Vector3(0, 1, 0)

function texture(width, height, draw) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  draw(canvas.getContext('2d'), width, height)
  const map = new T.CanvasTexture(canvas)
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 4
  return map
}

function falloff(softness) {
  return texture(128, 128, (ctx) => {
    const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
    g.addColorStop(0, '#fff')
    g.addColorStop(0.48, `rgba(255,255,255,${softness})`)
    g.addColorStop(1, '#ffffff00')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, 128, 128)
  })
}
const shine = new T.SpriteMaterial({
  map: falloff(0.15),
  color: 0xffad42,
  transparent: true,
  opacity: 0.55,
  blending: T.AdditiveBlending,
  depthWrite: false,
})
const shadow = new T.MeshBasicMaterial({
  map: falloff(0.7),
  transparent: true,
  opacity: 0.56,
  depthWrite: false,
  color: 0x2b1011,
})

// Compose in local coordinates, then instance repeated shapes across the entire
// miniature. Only parts with motion need their matrices updated after assembly.
export function model() {
  const root = new T.Group(),
    batches = new Map(),
    materials = [],
    movements = []
  let parent = root
  let seed = 24
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  function group(x, y, z, yaw, scale, build) {
    const last = parent
    parent = new T.Group()
    last.add(parent)
    parent.position.set(x, y, z)
    parent.rotation.y = yaw
    parent.scale.setScalar(scale)
    build()
    const result = parent
    parent = last
    return result
  }
  function shape(geo, x, y, z, w, h, d, color, rx = 0, ry = 0, rz = 0, mat = diffuse) {
    const mesh = new T.Mesh(geo, mat)
    mesh.position.set(x, y, z)
    mesh.scale.set(w, h, d)
    mesh.rotation.set(rx, ry, rz, 'YXZ')
    mesh.userData.color = new T.Color(color)
    parent.add(mesh)
    return mesh
  }
  const box = (...p) => shape(cube, ...p)
  const soft = (...p) => shape(rounded, ...p)
  const ball = (...p) => shape(sphere, ...p)
  const gem = (...p) => shape(rock, ...p)
  const hoop = (...p) => shape(ring, ...p)
  const pot = (x, y, z, w, h, color) => shape(cone, x, y, z, w, h, w, color, Math.PI)
  const cyl = (x, y, z, w, h, color, ...p) => shape(cylinder, x, y, z, w, h, w, color, ...p)
  const lit = (x, y, z, w, h, d, color) => box(x, y, z, w, h, d, color, 0, 0, 0, luminous)
  const ao = (x, y, z, w, d) => shape(plane, x, y + 0.008, z, w, d, 1, 0xffffff, -Math.PI / 2, 0, 0, shadow)
  function bulb(x, y, z, size, halo = 6, color = '#fff2be') {
    ball(x, y, z, size, size, size, color, 0, 0, 0, luminous)
    const sprite = new T.Sprite(shine)
    sprite.position.set(x, y, z)
    sprite.scale.setScalar(size * halo)
    parent.add(sprite)
  }
  function rod(from, to, width, color, light = false) {
    const vector = new T.Vector3(...to).sub(new T.Vector3(...from))
    const center = vector
      .clone()
      .multiplyScalar(0.5)
      .add(new T.Vector3(...from))
    const obj = cyl(
      center.x,
      center.y,
      center.z,
      width,
      vector.length(),
      color,
      0,
      0,
      0,
      light ? luminous : diffuse,
    )
    obj.quaternion.setFromUnitVectors(up, vector.normalize())
  }
  function art(x, y, z, w, h, draw, rx = 0, ry = 0) {
    const map = texture(768, Math.max(64, Math.round((768 * h) / w)), draw)
    const material = new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false })
    materials.push(material)
    return shape(plane, x, y, z, w, h, 1, 0xffffff, rx, ry, 0, material)
  }
  function text(x, y, z, width, label, color = '#ffe7a0', ry = 0) {
    return art(
      x,
      y,
      z,
      width,
      width * 0.26,
      (ctx, w, h) => {
        ctx.fillStyle = color
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.font = `900 ${Math.min(165, 1250 / label.length)}px sans-serif`
        ctx.fillText(label, w / 2, h / 2, w * 0.98)
      },
      0,
      ry,
    )
  }
  function animate(part, update) {
    part.userData.moving = true
    movements.push(update)
  }
  function finish() {
    root.updateMatrixWorld()
    function visit(obj, moving = false) {
      moving ||= obj.userData.moving
      if (obj.isMesh) {
        const key = obj.geometry.uuid + obj.material.uuid
        if (!batches.has(key)) batches.set(key, [])
        batches.get(key).push({ obj, moving })
      }
      for (const child of obj.children) visit(child, moving)
    }
    visit(root)
    const display = new T.Group(),
      dynamic = []
    root.traverse((obj) => {
      if (!obj.isSprite) return
      const sprite = obj.clone()
      obj.matrixWorld.decompose(sprite.position, sprite.quaternion, sprite.scale)
      display.add(sprite)
    })
    for (const entries of batches.values()) {
      const { geometry, material } = entries[0].obj
      const batch = new T.InstancedMesh(geometry, material, entries.length)
      batch.castShadow = batch.receiveShadow = material === diffuse
      const parts = []
      entries.forEach(({ obj, moving }, i) => {
        batch.setMatrixAt(i, obj.matrixWorld)
        batch.setColorAt(i, obj.userData.color)
        if (moving) parts.push({ obj, i })
      })
      if (parts.length) dynamic.push({ batch, parts })
      display.add(batch)
    }
    return {
      display,
      tick(t, active) {
        for (const update of movements) update(t, active)
        for (const { batch, parts } of dynamic) {
          for (const { obj, i } of parts) {
            obj.updateWorldMatrix(true, false)
            batch.setMatrixAt(i, obj.matrixWorld)
          }
          batch.instanceMatrix.needsUpdate = true
        }
      },
      dispose() {
        for (const child of display.children) if (child.isInstancedMesh) child.dispose()
        for (const m of materials) {
          m.map.dispose()
          m.dispose()
        }
      },
    }
  }
  return { rnd, group, box, soft, ball, gem, hoop, pot, cyl, lit, ao, bulb, rod, art, text, animate, finish }
}
