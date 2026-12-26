// Words on the glass, in front of the picture: captions, speech bubbles, and anything you add to #ui yourself.
import * as THREE from 'three'
import { arrive, clamp, wob } from './act.js'

export function glass({ W, H, camera, actors, caps, LINE, cuts, above = {}, colours = {} }) {
  const ui = document.getElementById('ui'), v = new THREE.Vector3()
  const el = (c, h) => { const e = document.createElement('div'); e.className = c; e.innerHTML = h; ui.append(e); return e }
  const rich = (s) => s.split('*').map((x, i) => (i % 2 ? `<b>${x}</b>` : x)).join('')
  // Words leave with the picture they belong to when a cut comes just after them.
  const until = (from, to) => { const k = cuts.find((q) => q > from + 0.2 && q >= to - 0.45 && q < to); return k ?? to }
  const says = caps.map((c) => ({ ...c, to: until(c.from, c.to), el: el('cap', rich(c.text)) }))
  const bubbles = Object.values(LINE).filter((l) => l.how === 'bubble').map((l) => {
    const e = el('bubble', `<span>${rich(l.text)}</span><i></i>`)
    if (colours[l.who]) e.style.background = colours[l.who]
    return { ...l, to: until(l.at, l.end + 0.4), el: e, w: e.offsetWidth, h: e.offsetHeight, tail: e.lastChild }
  })
  return (t) => {
    for (const c of says) {
      const u = t - c.from, on = u >= 0 && t < c.to
      c.el.style.display = on ? '' : 'none'
      if (on) c.el.style.transform = `translateY(${26 * (1 - arrive(clamp(u / 0.14)))}px) scale(${1 + 0.09 * wob(u - 0.04, 12, 34)})`
    }
    for (const s of bubbles) {
      const u = t - s.at, on = u >= 0 && t < s.to
      s.el.style.display = on ? '' : 'none'
      if (!on) continue
      const m = actors[s.who]
      if (m?.visible && m.userData.head) { m.updateMatrixWorld(true); m.userData.head.getWorldPosition(v); v.y += above[s.who] ?? 1.8 } else v.set(...(above[s.who]?.length ? above[s.who] : [0, 5, 0]))
      v.project(camera)
      const px = (v.x + 1) * W / 2, py = (1 - v.y) * H / 2, x = clamp(px, s.w / 2 + 50, W - s.w / 2 - 60), y = clamp(py, 200 + s.h, H * 0.68)
      s.el.style.transform = `translate(${x - s.w / 2}px, ${y}px) translateY(-100%) scale(${arrive(clamp((u + 0.02) / 0.13)) * (1 + 0.1 * wob(u - 0.05, 11, 32))})`
      s.tail.style.left = clamp(px - x + s.w / 2, 70, s.w - 70) + 'px'
    }
  }
}
