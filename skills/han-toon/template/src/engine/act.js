// Acting. Everything here takes the time and gives back a value, so any frame can be drawn on its own.
import { calm } from './face.js'

export const { PI, sin, cos } = Math
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
export const mix = (a, b, k) => a + (b - a) * k
// A steady random number from an index. Math.random would give another film every time.
export const rnd = (i, s = 1) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x) }

// ---- speed ----
export const bez = (x1, y1, x2, y2) => (u) => { // the four handles of a speed graph
  if (u <= 0) return 0
  if (u >= 1) return 1
  const f = (t, a, b) => ((1 - 3 * b + 3 * a) * t + (3 * b - 6 * a)) * t * t + 3 * a * t
  let lo = 0, hi = 1, t = u
  for (let i = 0; i < 24; i++) { t = (lo + hi) / 2; f(t, x1, x2) < u ? (lo = t) : (hi = t) }
  return f(t, y1, y2)
}
export const ease = (u) => u * u * (3 - 2 * u)
export const arrive = bez(0.12, 0.9, 0.2, 1), leave = bez(0.6, 0, 0.9, 0.35), cross = bez(0.62, 0, 0.12, 1)
export const go = (t, a, b, e = ease) => e(clamp((t - a) / (b - a))) // 0 before a, 1 after b
export const bump = (u, h = 1) => (u > 0 && u < 1 ? h * 4 * u * (1 - u) : 0) // up and down once
export const wob = (u, damp = 9, speed = 28) => (u > 0 && u < 1.5 ? Math.exp(-u * damp) * cos(u * speed) : 0) // a shiver after a hit
export const pop = (u) => (u <= 0 ? 0 : 1 - Math.exp(-5 * u) * cos(5.2 * u)) // arrives, goes a little past, settles

// ---- bodies: a list of [when, pose, how long], each taking over from the last ----
const lerpP = (a, b, k) => {
  const o = {}
  for (const q of new Set([...Object.keys(a), ...Object.keys(b)])) {
    const x = a[q], y = b[q]
    o[q] = Array.isArray(x ?? y) ? Array.from({ length: Math.max(x?.length ?? 0, y?.length ?? 0) }, (_, i) => mix(x?.[i] ?? 0, y?.[i] ?? 0, k)) : mix(x ?? 0, y ?? 0, k)
  }
  return o
}
export const poses = (t, list) => {
  let v = list[0][1]
  for (const [at, p, d = 0.26] of list.slice(1)) { if (t <= at) break; v = lerpP(v, p, pop((t - at) / d)) }
  return v
}
// Breathing and small shifts of weight. A different s for each person keeps a crowd out of step.
export const alive = (p, t, k = 1, s = 0) => ({ ...p,
  hip: [p.hip[0] + sin(t * 1.3 + s) * 0.02 * k, p.hip[1] + sin(t * 3.1 + s) * 0.025 * k, p.hip[2]],
  look: [p.look[0] + sin(t * 1.9 + s) * 0.02 * k, p.look[1] + sin(t * 1.4 + s * 2) * 0.035 * k, p.look[2] + sin(t * 1.1 + s) * 0.022 * k],
  sq: (p.sq ?? 0) + sin(t * 3.1 + s) * 0.02 * k })
export const shake = (p, t, k = 1) => ({ ...p,
  hip: [p.hip[0] + sin(t * 61) * 0.035 * k, p.hip[1], p.hip[2]],
  look: [p.look[0], p.look[1] + sin(t * 57) * 0.03 * k, p.look[2] + sin(t * 47) * 0.03 * k],
  hl: [p.hl[0], p.hl[1] + sin(t * 66) * 0.06 * k, ...p.hl.slice(2)], hr: [p.hr[0], p.hr[1] - sin(t * 63) * 0.06 * k, ...p.hr.slice(2)] })
// Feet for someone walking on the spot. Move the actor by `stride` a step. up: how high the knees go.
export const walk = (p, t, { pace = 2, stride = 1.4, up = 0.6 } = {}) => {
  const u = t * pace * PI, foot = (f, w) => [f[0], f[1] + Math.max(0, cos(w)) * up, f[2] + sin(w) * stride / 2, -cos(w) * 0.35]
  return { ...p, hip: [p.hip[0], p.hip[1] - 0.12 + Math.abs(cos(u)) * 0.16, p.hip[2]], roll: (p.roll ?? 0) + sin(u) * 0.05, fl: foot(p.fl, u), fr: foot(p.fr, u + PI),
    hl: [p.hl[0], p.hl[1], p.hl[2] - sin(u) * 0.6, ...p.hl.slice(3)], hr: [p.hr[0], p.hr[1], p.hr[2] + sin(u) * 0.6, ...p.hr.slice(3)] }
}

// ---- faces: the same kind of list. A face is only what differs from calm; l and r change one eye ----
const plain = (f, base) => {
  const m = { ...calm, ...base, ...f }, out = {}
  for (const q in calm) if (q !== 'l' && q !== 'r') out[q] = m[q]
  for (const s of ['l', 'r']) { out[s] = { ...m, ...(m[s] ?? {}) }; delete out[s].l; delete out[s].r }
  return out
}
const lerpF = (a, b, k) => {
  const o = {}
  for (const q in b) {
    if (q === 'l' || q === 'r') o[q] = lerpF(a[q], b[q], k)
    else if (q === 'shut') o[q] = k < 0.5 ? a[q] : b[q]
    else o[q] = typeof b[q] === 'number' ? mix(a[q] ?? b[q], b[q], k) : b[q]
  }
  if (!!a.shut !== !!b.shut) o.eh = (b.shut ? a.eh : b.eh) * Math.max(0.12, Math.abs(k - 0.5) * 2)
  return o
}
export const faces = (actor, t, list) => {
  const base = actor.userData.base
  let v = plain(list[0][1], base)
  for (const [at, f, d = 0.1] of list.slice(1)) { if (t <= at) break; v = lerpF(v, plain(f, base), go(t, at, at + d)) }
  return v
}
export const over = (f, x) => { // change a finished face, both eyes included
  const o = { ...f, ...x }
  for (const s of ['l', 'r']) if (f[s]) o[s] = { ...f[s], ...x, ...(x[s] ?? {}) }
  return o
}
// The mouth follows how loud the voice is. e is loud('line', t), and 0 leaves the acted mouth alone.
export const talk = (f, e, k = 1) => (e <= 0 ? f : over(f, { open: Math.max(f.open * 0.25, 0.05 + e * 0.55 * k), mw: f.mw * (1.06 - e * 0.16) }))
export const blink = (f, t, at) => {
  for (const a of at) {
    const u = (t - a) / 0.13
    if (u > 0 && u < 1) { const k = 0.1 + 0.9 * Math.abs(u - 0.5) * 2; return over(f, { eh: f.eh * k, l: { eh: f.l.eh * k }, r: { eh: f.r.eh * k } }) }
  }
  return f
}
