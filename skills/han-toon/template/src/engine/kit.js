// The drawn look: flat colour in three steps, a thick ink line round everything, soft rounded shapes.
import * as THREE from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { Font } from 'three/addons/loaders/FontLoader.js'
import { TextGeometry } from 'three/addons/geometries/TextGeometry.js'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import letters from './fredoka.json'

export const INK = '#243043'
export const ONE = [1, 1, 1], NONE = [0, 0, 0]

const ramp = new THREE.DataTexture(new Uint8Array([128, 128, 128, 255, 210, 210, 210, 255, 255, 255, 255, 255]), 3, 1)
ramp.minFilter = ramp.magFilter = THREE.NearestFilter
ramp.needsUpdate = true

const colours = new Map()
export function toon(c) {
  if (!colours.has(c)) colours.set(c, new THREE.MeshToonMaterial({ color: c, gradientMap: ramp }))
  return colours.get(c)
}
// Toon shading for a picture painted with paint().
export const toonMap = (map, more = {}) => new THREE.MeshToonMaterial({ map, gradientMap: ramp, ...more })

// The ink line is the same mesh turned inside out and pushed outwards, by the same width at any scale.
const lines = new Map()
function line(width, colour = INK) {
  const id = colour + width
  if (!lines.has(id)) {
    const m = new THREE.MeshBasicMaterial({ color: colour, side: THREE.BackSide })
    m.onBeforeCompile = (s) => {
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aSoft;').replace('#include <begin_vertex>',
        `vec3 transformed = position;
         vec3 big = vec3(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz), length(modelMatrix[2].xyz));
         transformed += normalize(normalize(aSoft + 1e-5) / big) * ${width.toFixed(3)} / big;`)
    }
    m.customProgramCacheKey = () => 'line' + width
    lines.set(id, m)
  }
  return lines.get(id)
}

// Any geometry of your own needs this once, or its outline splits open at the corners.
export function soften(g) {
  const at = g.attributes.position, n = g.attributes.normal, sums = new Map()
  const k = (i) => [at.getX(i), at.getY(i), at.getZ(i)].map((v) => Math.round(v * 1000)).join()
  for (let i = 0; i < at.count; i++) {
    const s = sums.get(k(i)) ?? [0, 0, 0]
    s[0] += n.getX(i); s[1] += n.getY(i); s[2] += n.getZ(i)
    sums.set(k(i), s)
  }
  const out = new Float32Array(at.count * 3)
  for (let i = 0; i < at.count; i++) out.set(sums.get(k(i)), i * 3)
  g.setAttribute('aSoft', new THREE.BufferAttribute(out, 3))
  return g
}

export function part(g, m, outline = 0.055, ink = INK) {
  const mesh = new THREE.Mesh(g, m)
  mesh.castShadow = mesh.receiveShadow = true
  if (outline) {
    if (!g.attributes.aSoft) soften(g)
    mesh.add(new THREE.Mesh(g, line(outline, ink)))
  }
  return mesh
}
// add(parent, shape, colour or material, [x,y,z], [scale], [turn], outline width). Returns the mesh.
export function add(to, g, c, at = NONE, size = ONE, turn = NONE, outline = 0.055) {
  const m = part(g, typeof c === 'string' ? toon(c) : c, outline)
  m.position.set(...at); m.scale.set(...size); m.rotation.set(...turn)
  to.add(m)
  return m
}

// ---- shapes ----
export const ball = soften(new THREE.SphereGeometry(0.5, 40, 28))
export const rod = soften(new THREE.CylinderGeometry(0.5, 0.5, 1, 28))
export const cone = soften(new THREE.ConeGeometry(0.5, 1, 28))
export const box = (x, y, z, r = 0.1) => soften(new RoundedBoxGeometry(x, y, z, 5, Math.min(r, x / 2, y / 2, z / 2)))
export const ring = (r, thick, arc = Math.PI * 2) => soften(new THREE.TorusGeometry(r, thick, 12, 40, arc))
// A flat THREE.Shape given thickness and round edges.
export const slab = (shape, depth, bevel = 0.08) => {
  const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 5, curveSegments: 18 })
  g.translate(0, 0, -depth / 2)
  return soften(g)
}
// A tube through points, for scarves, cables, tails and noodles.
export const tube = (points, r) => soften(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p))), 48, r, 12))
// A lock of hair, a leaf, a flame: fat at the root, pointed at the end, bent.
export function lock(len, w, bend = 0) {
  const g = new THREE.LatheGeometry(Array.from({ length: 13 }, (_, i) => {
    const u = i / 12
    return new THREE.Vector2(i < 12 ? Math.max(0.001, w * Math.sin(Math.PI * Math.min(1, u * 0.55 + 0.32)) ** 0.9 * (1 - u ** 3)) : 0, u * len)
  }), 16)
  const p = g.attributes.position
  for (let i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) * 0.62 + bend * (p.getY(i) / len) ** 2)
  g.computeVertexNormals()
  return soften(g)
}

// ---- pictures and words ----
// paint(512, 512, (c) => ...) gives a texture drawn with canvas: signs, posters, skies, fabric.
export function paint(w, h, draw) {
  const v = document.createElement('canvas')
  v.width = w; v.height = h
  draw(v.getContext('2d'), w, h)
  const t = new THREE.CanvasTexture(v)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 8
  return t
}
// A flat picture that light does not touch.
export const flat = (map, more = {}) => new THREE.MeshBasicMaterial(typeof map === 'string' ? { color: map, ...more } : { map, transparent: true, ...more })
let font
// Solid letters standing in the world.
export function word(text, size, depth, c, outline = 0.06) {
  font ??= new Font(letters)
  const g = new TextGeometry(text, { font, size, depth, curveSegments: 14, bevelEnabled: true, bevelSize: size * 0.025, bevelThickness: size * 0.03, bevelSegments: 4 })
  g.computeBoundingBox()
  const b = g.boundingBox
  g.translate(-(b.min.x + b.max.x) / 2, -(b.min.y + b.max.y) / 2, -depth / 2)
  return part(g, toon(c), outline)
}

// ---- models made elsewhere (Blender, a CC0 pack), redrawn in this look ----
// const get = await models('assets/models/kit.glb'); const chair = get('Chair')   one unit big, standing on y = 0
export async function models(...files) {
  const shelf = new Map()
  for (const { scene } of await Promise.all(files.map((f) => new GLTFLoader().loadAsync(f)))) {
    scene.updateMatrixWorld(true)
    for (const node of [...scene.children]) {
      const parts = [], bounds = new THREE.Box3()
      node.traverse((o) => {
        if (!o.isMesh) return
        const g = o.geometry.clone().applyMatrix4(o.matrixWorld)
        g.computeBoundingBox(); bounds.union(g.boundingBox); parts.push([g, o.material])
      })
      if (parts.length) shelf.set(node.name, { parts, bounds })
    }
  }
  return (name, outline = 0.055) => {
    if (!shelf.has(name)) throw new Error(`no model "${name}". There is: ${[...shelf.keys()].join(', ')}`)
    const { parts, bounds } = shelf.get(name), c = bounds.getCenter(new THREE.Vector3()), s = bounds.getSize(new THREE.Vector3()), most = Math.max(s.x, s.y, s.z), g = new THREE.Group()
    for (const [geo, m] of parts) {
      g.add(part(geo.clone().translate(-c.x, -bounds.min.y, -c.z).scale(1 / most, 1 / most, 1 / most), new THREE.MeshToonMaterial({ map: m.map, color: m.map ? '#fff' : m.color, gradientMap: ramp }), outline))
    }
    return g
  }
}
