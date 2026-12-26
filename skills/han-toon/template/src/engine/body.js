// A blocky person of any build. Units are studs: a grown-up is 7 to 9 high. Feet at 0, facing +z, their left hand at +x.
// Hands and feet are given as places and the elbows and knees work themselves out.
import * as THREE from 'three'
import { NONE, add, ball, box } from './kit.js'
import { face } from './face.js'

const V = (...a) => new THREE.Vector3(...a)

// Hands are one blunt block, no fingers. Each is (group, colour, x) => void, with x > 0 for the left. Pass your own as body.grip for mittens, claws or sleeves.
export const fist = (k) => (g, c) => add(g, box(k, k * 0.86, k * 0.96, 0.16), c, [0, -k * 0.24, 0])
const shoe = (k, sole) => (g, c) => {
  add(g, box(k, k * 0.5, k * 1.5, 0.16), c, [0, -0.02, k * 0.24])
  add(g, box(k * 1.06, k * 0.17, k * 1.58, 0.07), sole, [0, -k * 0.24, k * 0.24])
}

function body(o) {
  const root = new THREE.Group(), torso = new THREE.Group(), neck = new THREE.Group()
  root.add(torso); torso.add(neck); neck.position.y = o.tall + 0.02
  const segment = (w, len, colour, cuff) => {
    const g = new THREE.Group()
    add(g, box(w, len + w * 0.3, w, 0.13), colour, [0, -len / 2, 0])
    if (cuff) add(g, box(w + 0.1, len * 0.5, w + 0.1, 0.1), cuff, [0, -len * 0.72, 0])
    root.add(g)
    return g
  }
  const limb = (x, y, lens, pole, w, [upper, lower, cuff], endColour, end) => {
    const e = new THREE.Group()
    root.add(e); end(e, endColour, x)
    return { at: V(x, y, 0), lens, pole: V(...pole).normalize(), a: segment(w, lens[0], upper), b: segment(w * 0.95, lens[1], lower, cuff), end: e }
  }
  const sx = o.wide / 2 + o.arm * 0.42, sy = o.tall - o.arm * 0.55, lx = o.hips ?? o.wide * 0.27, grip = o.grip ?? fist(o.fist), foot = shoe(o.foot, o.sole)
  const J = {
    hl: limb(sx, sy, o.arms, [0.4, -0.5, -1], o.arm, o.sleeve, o.hand, grip),
    hr: limb(-sx, sy, o.arms, [-0.4, -0.5, -1], o.arm, o.sleeve, o.hand, grip),
    fl: limb(lx, 0.02, o.legs, [0.08, 0, 1], o.leg, [...o.trouser, o.socks?.[0]], o.shoe, foot),
    fr: limb(-lx, 0.02, o.legs, [-0.08, 0, 1], o.leg, [...o.trouser, o.socks?.[1]], o.shoe, foot),
  }
  const a = V(), b = V(), mid = V(), d = V(), s = V(), X = V(), Y = V(), Z = V(), M = new THREE.Matrix4()
  const between = (g, p, q, bend) => {
    Y.copy(p).sub(q).normalize(); X.crossVectors(Y, bend).normalize(); Z.crossVectors(X, Y)
    g.position.copy(p); g.quaternion.setFromRotationMatrix(M.makeBasis(X, Y, Z))
  }
  // hip [x,y,z], lean, turn, roll of the body; look [nod, turn, tilt] of the head; sq squash; sink the head into the shoulders;
  // hl, hr [x,y,z, bend, twist, spin]; fl, fr [x,y,z, toe up, turn out].
  const pose = (p) => {
    const q = p.sq ?? 0
    torso.position.set(...p.hip); torso.rotation.set(p.lean ?? 0, p.turn ?? 0, p.roll ?? 0)
    torso.scale.set(1 + q * 0.3, 1 - q * 0.4, 1 + q * 0.3); torso.updateMatrix()
    neck.rotation.set(...p.look.slice(0, 3)); neck.position.y = o.tall + 0.02 - (p.sink ?? 0)
    for (const k in J) {
      const j = J[k], L = j.lens[0] + j.lens[1], leg = k[0] === 'f', at = p[k]
      a.copy(j.at).applyMatrix4(torso.matrix); b.set(at[0], at[1], at[2]); d.copy(b).sub(a)
      let l = d.length() || 0.001
      d.normalize()
      if (l > L * 0.995) { l = L * 0.995; b.copy(a).addScaledVector(d, l) } // out of reach: the arm goes straight and stops
      s.copy(j.pole).applyQuaternion(torso.quaternion); s.addScaledVector(d, -s.dot(d)).normalize()
      mid.copy(a).add(b).multiplyScalar(0.5).addScaledVector(s, Math.sqrt(Math.max(0, (L / 2) ** 2 - (l / 2) ** 2)))
      const bend = leg ? s : s.clone().negate()
      between(j.a, a, mid, bend); between(j.b, mid, b, bend)
      j.end.position.copy(b)
      if (leg) j.end.rotation.set(at[3] ?? 0, at[4] ?? 0, 0)
      else {
        j.end.quaternion.copy(j.b.quaternion)
        if (at[5]) j.end.rotateY(at[5])
        j.end.rotateX(at[3] ?? 0); j.end.rotateZ(at[4] ?? 0)
      }
    }
  }
  root.userData = { torso, neck, J, pose }
  return root
}

/* person(body, head) returns the rig. Dress it by adding to userData.torso and userData.head.
   body: wide, tall (torso), arm, leg (thickness), arms [upper, lower], legs [upper, lower], fist, foot, hips, hand, shoe, sole,
         sleeve [upper, lower, cuff?], trouser [upper, lower], socks [left, right]?, grip?
   head: size [w, h, d, roundness], y, skin, ears (false for none), nose [colour, [scale], y]?, face { iris, lid, hair, blush, brow, freckles?, base }
   userData: torso, neck, head, J (limbs, J.hl.end is the left hand), pose(p), face(f), stand (a resting pose), hip, eye, high, gear [], base */
export function person(o, h) {
  const r = body({ hand: h.skin, ...o }), u = r.userData, head = new THREE.Group(), [w, tall, d, round] = h.size, skull = box(w, tall, d, round), y = h.y ?? tall * 0.52
  head.position.y = y; u.neck.add(head)
  add(head, skull, h.skin)
  if (h.ears !== false) for (const s of [-1, 1]) add(head, ball, h.skin, [s * (w / 2 + 0.02), -0.12, -0.05], [0.36, 0.52, 0.34])
  const f = face(skull, h.face)
  head.add(f)
  if (h.nose) u.nose = add(head, ball, h.nose[0], [0, h.nose[2] ?? -0.2, d / 2 + 0.1], h.nose[1], NONE, 0.04)
  const hip = o.legs[0] + o.legs[1] + 0.16, reach = hip + o.tall - o.arm * 0.55 - (o.arms[0] + o.arms[1]) * 0.94, sx = o.wide / 2 + o.arm * 0.42 + 0.22, lx = o.hips ?? o.wide * 0.27, foot = o.foot * 0.33
  const stand = { hip: [0, hip, 0], lean: 0, look: [0, 0, 0], hl: [sx, reach, 0.22], hr: [-sx, reach, 0.22], fl: [lx, foot, 0, 0], fr: [-lx, foot, 0, 0] }
  Object.assign(u, { head, face: f.userData.draw, base: h.face.base ?? {}, stand, hip, eye: hip + o.tall + y, high: hip + o.tall + y + tall / 2, gear: [] })
  r.rotation.order = 'YXZ'
  u.pose(stand)
  return r
}
