// A painted face that can act. It is drawn on a canvas wrapped over the front of the head, so eyes bend round the corners.
import * as THREE from 'three'
import { INK } from './kit.js'
const N = 1024
// Every dial of a face, at rest. Sizes are studs, x to the character's left, y up from the middle of the head.
// ew eh eye size, gap half the space between, ey height, px py look, ps pupil size (small is fear, big is love), top low lids 0 to 1, tilt of the upper lid,
// shut 1 resting, 2 laughing or asleep, 3 squeezed. by ba bc bl brow height, angle, arch, length. mx my mw mouth place and half width, open, curve (minus is sad),
// wave wobble, teeth, tongue, gap2 a gap in the teeth, blush, cheek its distance out, tear. l and r: what is different about the left or right eye.
export const calm = { ew: .3, eh: .4, gap: .5, ey: .08, top: 0, low: 0, tilt: 0, px: 0, py: 0, ps: 1, shut: 0, by: .62, ba: 0, bc: .1, bl: .3, mx: 0, my: -.52, mw: .34, open: 0, curve: .3, teeth: 1, tongue: 1, wave: 0, blush: .5, cheek: .8, tear: 0, l: null, r: null }
export function face(head, o) {
  head.computeBoundingBox(); const size = head.boundingBox.getSize(new THREE.Vector3()), SPAN = Math.max(size.x, size.y), S = N / SPAN
  const cv = document.createElement('canvas'); cv.width = cv.height = N; const c = cv.getContext('2d'), map = new THREE.CanvasTexture(cv); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8
  const g = head.clone(), p = g.attributes.position, n = g.attributes.normal, uv = new Float32Array(p.count * 2)
  for (let i = 0; i < p.count; i++) { uv[i * 2] = p.getX(i) / SPAN + .5; uv[i * 2 + 1] = p.getY(i) / SPAN + .5; p.setXYZ(i, p.getX(i) + n.getX(i) * .014, p.getY(i) + n.getY(i) * .014, p.getZ(i) + n.getZ(i) * .014) }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2))
  const ix = [...g.index?.array ?? Array.from({ length: p.count }, (_, i) => i)], keep = []; for (let i = 0; i < ix.length; i += 3) if (n.getZ(ix[i]) + n.getZ(ix[i + 1]) + n.getZ(ix[i + 2]) > .35) keep.push(ix[i], ix[i + 1], ix[i + 2]); g.setIndex(keep)
  const mesh = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false })); mesh.renderOrder = 2
  const oval = (x, y, a, b) => { c.beginPath(); c.ellipse(x, y, Math.max(.001, a), Math.max(.001, b), 0, 0, 7) }
  function eye(s, q) {
    c.save(); c.translate(s * q.gap, q.ey); c.lineWidth = .075; c.strokeStyle = INK
    if (q.shut) { const k = q.shut, w = q.ew * 1.15; c.lineWidth = .1; c.beginPath(); if (k === 3) { c.moveTo(s * w, .22); c.lineTo(-s * w * .8, 0); c.lineTo(s * w, -.22) } else { c.moveTo(-w, 0); c.quadraticCurveTo(0, k === 1 ? .5 : -.32, w, 0) } c.stroke(); c.restore(); return }
    oval(0, 0, q.ew, q.eh); c.fillStyle = '#fffdf6'; c.fill(); c.save(); c.clip()
    const r = Math.min(q.ew, q.eh) * .74 * q.ps, x = q.px * q.ew * .75, y = q.py * q.eh * .75
    oval(x, y, r, r * 1.12); c.fillStyle = o.iris; c.fill(); oval(x, y, r * .74, r * .86); c.fillStyle = '#171726'; c.fill()
    oval(x + r * .34, y + r * .46, r * .34, r * .36); c.fillStyle = '#fff'; c.fill(); oval(x - r * .36, y - r * .42, r * .17, r * .17); c.fill()
    const lid = (k, up) => { if (k <= 0) return; const h = up * (q.eh - k * q.eh * 2), t = up > 0 ? s * q.tilt : 0; c.beginPath(); c.moveTo(-1, h - t); c.lineTo(1, h + t); c.lineTo(1, up * 2); c.lineTo(-1, up * 2); c.closePath(); c.fillStyle = o.lid; c.fill(); c.lineWidth = .085; c.beginPath(); c.moveTo(-1, h - t); c.lineTo(1, h + t); c.stroke() }
    lid(q.top, 1); lid(q.low, -1); c.restore(); c.save(); { const a = q.top > 0 ? q.eh - q.top * q.eh * 2 : 1, b = q.low > 0 ? -q.eh + q.low * q.eh * 2 : -1, k = q.top > 0 ? s * q.tilt : 0; c.beginPath(); c.moveTo(-1, a - k); c.lineTo(1, a + k); c.lineTo(1, b); c.lineTo(-1, b); c.closePath(); c.clip() } oval(0, 0, q.ew, q.eh); c.stroke(); c.restore()
    if (q.tear) { c.fillStyle = '#7fdcff'; c.lineWidth = .045; oval(s * q.ew * .45, -q.eh * .95, .13 * q.tear, .17 * q.tear); c.fill(); c.stroke(); oval(s * q.ew * .45 - .03, -q.eh * .9, .035, .045); c.fillStyle = '#fff'; c.fill() }
    c.restore()
  }
  function brow(s, q) { c.save(); c.translate(s * (q.gap + .02), q.ey + q.by); c.rotate(s * q.ba); c.lineWidth = o.brow ?? .12; c.lineCap = 'round'; c.strokeStyle = o.hair; c.beginPath(); c.moveTo(-q.bl, 0); c.quadraticCurveTo(0, q.bc * 2, q.bl, 0); c.stroke(); c.restore() }
  function mouth(q) {
    c.save(); c.translate(q.mx, q.my); c.lineJoin = c.lineCap = 'round'; c.lineWidth = .08; c.strokeStyle = INK; const w = q.mw, k = q.curve * .5, h = q.open
    if (h < .03) { c.beginPath(); if (q.wave) { for (let i = 0; i <= 24; i++) { const u = i / 24; c.lineTo(-w + 2 * w * u, k * (2 * u - 1) ** 2 + Math.sin(u * Math.PI * 5) * q.wave * .09) } } else { c.moveTo(-w, k); c.quadraticCurveTo(0, -k, w, k) } c.stroke(); c.restore(); return }
    const lips = () => { c.beginPath(); c.moveTo(-w, k * .5); c.bezierCurveTo(-w * .6, k * .5 - k + h * .5, w * .6, k * .5 - k + h * .5, w, k * .5); c.bezierCurveTo(w * 1.05, -k - h * 1.05, -w * 1.05, -k - h * 1.05, -w, k * .5); c.closePath() }; lips(); c.fillStyle = '#6d1730'; c.fill(); c.save(); c.clip()
    if (q.tongue) { oval(0, -k * .75 - h * .78, w * .62, h * .42); c.fillStyle = '#ff7d95'; c.fill() } if (q.teeth) { c.fillStyle = '#fffdf6'; c.beginPath(); c.roundRect(-w * .74, h * .06 - k * .3, w * 1.48, 1, .05); c.fill() }
    if (q.gap2 && q.teeth) { c.fillStyle = '#6d1730'; c.fillRect(-.022, h * .06 - k * .3, .044, 1) } c.restore(); lips(); c.stroke(); c.restore()
  }
  mesh.userData.draw = (f = {}) => {
    const q = { ...calm, ...o.base, ...f }; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, N, N); c.setTransform(S, 0, 0, -S, N / 2, N / 2)
    c.globalAlpha = q.blush; c.fillStyle = o.blush; for (const s of [-1, 1]) { oval(s * q.cheek, q.my + .22, .21, .13); c.fill() } c.globalAlpha = 1
    if (o.freckles) { c.fillStyle = o.freckles; for (const s of [-1, 1]) for (const [x, y] of [[.66, -.27], [.82, -.36], [.98, -.26], [.74, -.45], [.92, -.47]]) { oval(s * x, y, .036, .036); c.fill() } }
    for (const s of [-1, 1]) { const e = { ...q, ...(s < 0 ? q.r : q.l) }; eye(s, e); brow(s, e) } mouth(q); map.needsUpdate = true
  }
  mesh.userData.draw(); return mesh
}
