// A character sheet: one big acting pose, all round, the faces, then the tests: solid black, no gear, phone size. ?who=name, or all for the line-up.
import * as THREE from 'three'
import { INK } from './engine/kit.js'
import { CAST } from './cast.js'

const who = new URLSearchParams(location.search).get('who') || 'all', PI = Math.PI, SW = 2160, SH = 2400
async function go() {
  await document.fonts.load('60px "Fredoka One"')
  const names = who === 'all' ? Object.keys(CAST) : [who], ui = document.getElementById('ui')
  if (names.some((n) => !CAST[n])) throw new Error(`nobody called "${who}" in cast.js`)
  const R = new THREE.WebGLRenderer({ canvas: document.getElementById('gl'), antialias: true, preserveDrawingBuffer: true })
  R.setSize(SW, SH, false); R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap; R.setScissorTest(true)
  const S = new THREE.Scene(), sun = new THREE.DirectionalLight('#fff0d2', 1.9)
  sun.position.set(-7, 15, 13); sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096); sun.shadow.normalBias = 0.05; sun.shadow.bias = -0.0005
  Object.assign(sun.shadow.camera, { left: -40, right: 40, top: 20, bottom: -20, far: 80 })
  const floor = new THREE.Mesh(new THREE.CircleGeometry(80, 60), new THREE.ShadowMaterial({ color: '#5b2d7a', opacity: 0.28 }))
  floor.rotation.x = -PI / 2; floor.receiveShadow = true
  S.add(new THREE.HemisphereLight('#fff6ee', '#c79be0', 1.7), sun, floor)
  const cast = Object.fromEntries(names.map((n) => [n, CAST[n].make()])), cam = new THREE.PerspectiveCamera(22, 1, 0.1, 400), black = new THREE.MeshBasicMaterial({ color: INK })
  for (const n of names) S.add(cast[n])
  const tallest = Math.max(...names.map((n) => cast[n].userData.high)) * 1.2, gap = 6, wide = gap * names.length

  const view = (x, y, w, h, bg, set, span, at, { solid, gear = true, cx = 0 } = {}) => {
    for (const n of names) { const a = cast[n], u = a.userData; a.visible = false; a.position.set(0, 0, 0); a.rotation.set(0, 0, 0); u.gear.forEach((g) => (g.visible = gear)) }
    set(); S.overrideMaterial = solid ? black : null; floor.visible = !solid
    cam.aspect = w / h
    const d = span / 2 / Math.tan(cam.fov * PI / 360)
    cam.position.set(cx, at + 0.06 * d, d); cam.lookAt(cx, at, 0); cam.updateProjectionMatrix()
    R.setViewport(x, SH - y - h, w, h); R.setScissor(x, SH - y - h, w, h); R.setClearColor(bg, 1); R.clear(); R.render(S, cam)
  }
  const text = (t, x, y, s = 40) => { const e = document.createElement('div'); e.textContent = t; e.style.cssText = `position:absolute;left:${x}px;top:${y}px;font-size:${s}px;color:#fff;-webkit-text-stroke:${s * 0.26}px ${INK};paint-order:stroke fill;white-space:nowrap`; ui.append(e) }
  const put = (n, { act, face, turn = 0, x = 0 } = {}) => { const a = cast[n], u = a.userData, c = CAST[n]; a.visible = true; a.rotation.y = turn; a.position.x = x; u.pose(act ? c.act(u) : u.stand); u.face(c.faces[face] ?? {}) }
  const all = (o) => () => names.forEach((n, i) => put(n, { ...o, x: (i - (names.length - 1) / 2) * gap }))
  const fit = (w, h) => Math.max(tallest, wide / (w / h)), mid = tallest * 0.45, paper = CAST[names[0]].bg

  if (who === 'all') {
    view(0, 0, SW, 1300, '#ffe6b0', all({ act: true }), fit(SW, 1300), mid)
    names.forEach((n, i) => text(n, 60 + i * ((SW - 60) / names.length), 1220, 56))
  } else {
    const c = CAST[who], u = cast[who].userData, list = Object.keys(c.faces), cols = Math.max(4, Math.ceil(list.length / 2)), cw = Math.floor(SW / cols), rows = Math.ceil(list.length / cols), rh = Math.floor(500 / rows)
    view(0, 0, 720, 800, paper[1], () => put(who, { act: true, face: list[1], turn: 0.32 }), tallest * 1.1, mid)
    ;[0, PI / 2, PI].forEach((r, i) => view(720 + i * 480, 0, 480, 800, paper[i % 2], () => put(who, { turn: r }), Math.max(tallest * 1.1, 6 / 0.6), mid))
    list.forEach((f, i) => { const x = (i % cols) * cw, y = 800 + Math.floor(i / cols) * rh; view(x, y, cw, rh, paper[(i + Math.floor(i / cols)) % 2], () => put(who, { face: f, turn: i % 2 ? -0.2 : 0.2 }), 4.6, u.eye); text(f, x + 20, y + rh - 60, 38) })
    text(who, 30, 660, 90); text(c.role, 34, 755, 34)
  }
  view(0, 1300, 1080, 640, '#ffffff', all({ act: true }), fit(1080, 640), mid, { solid: true }); text('solid black: who is who?', 24, 1870)
  view(1080, 1300, 1080, 640, '#ffd98a', all({}), fit(1080, 640), mid, { gear: false }); text('without gear: still them?', 1104, 1870)
  view(0, 1940, SW, 460, '#ffe6b0', all({ act: true }), fit(SW, 460) * 2.6, mid); text('phone size: can you name them?', 24, 2330)
}
window.ready = go()
