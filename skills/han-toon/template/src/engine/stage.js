// The camera, the lights and the film itself. draw(t) makes the picture for one moment from t alone, with real motion blur.
import * as THREE from 'three'
import { arrive, clamp, leave, sin, cos, PI } from './act.js'

export const W = 1080, H = 1920, FPS = 60

export function stage() {
  const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('gl'), antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' })
  renderer.setPixelRatio(1); renderer.setSize(W, H, false); renderer.autoClear = false
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.shadowMap.autoUpdate = false
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(30, W / H, 0.1, 600)
  const sky = new THREE.HemisphereLight('#fff', '#a07fe0', 1.6), sun = new THREE.DirectionalLight('#fff', 2)
  sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.05; sun.shadow.radius = 3
  scene.add(sky, sun, sun.target)
  return { renderer, scene, camera, sky, sun }
}

// Light for one place. A shot can give light: (t) => ({...}) to change any of it while the story turns.
export const DAY = { bg: '#9fdcff', sky: '#fff6ee', low: '#c79be0', fill: 1.6, sun: '#fff0d2', pow: 1.9, at: [-7, 16, 13], aim: [0, 2, 0], reach: 20, fog: null }

/* film({ stage, places, actors, shots, END, ... })
   places  { name: { g: Group, ...anything from DAY } }
   actors  { name: rig }, a rig being any Object3D. pose(p), face(f) and wear(...) in its userData are called when a shot gives them.
   shots   in order: { set, from, act(t), cam(t), light?(t) }
     act   returns { name: { x, y, z, rx, ry, rz, piv (turn about this height), k [scale], p (pose), f (face), wear: [...] }, then?: () => void }
           Anyone not returned is hidden. then runs last, for props that follow a hand.
     cam   returns { x, y, z (what it looks at), s (how many studs high the picture is there), az, el, roll (radians), fov }
   whips   [when, across, up]: the camera leaves one place already moving and lands in the next still moving
   jolts   [when, how hard]: a knock felt by the camera
   breaks  extra moments that motion blur must not smear across, such as an instant swap
   ui(t)   words on the glass
   grade   { sat, vignette } */
export function film({ stage: { renderer, scene, camera, sky, sun }, places, actors, shots, END, whips = [], jolts = [], breaks = [], ui, grade = {} }) {
  const SUB = Number(new URLSearchParams(location.search).get('sub') || 8)
  shots.forEach((s, i) => { if (i && s.from <= shots[i - 1].from) throw new Error(`shot ${i} starts at ${s.from}, before the shot in front of it`) })
  for (const k in places) scene.add(places[k].g)
  for (const k in actors) { actors[k].rotation.order = 'YXZ'; scene.add(actors[k]) }
  const clear = new THREE.Color(), fog = new THREE.Fog('#fff', 1, 2), up = new THREE.Vector3(), E = new THREE.Euler(0, 0, 0, 'YXZ')

  const place = (m, s, first) => {
    m.visible = !!s
    if (!s) return
    const c = s.piv ?? 0, u = m.userData
    E.set(s.rx ?? 0, s.ry ?? 0, s.rz ?? 0); m.rotation.copy(E); up.set(0, c, 0).applyEuler(E)
    m.position.set((s.x ?? 0) - up.x, (s.y ?? 0) + c - up.y, (s.z ?? 0) - up.z); m.scale.set(...(s.k ?? [1, 1, 1]))
    if (s.p) u.pose(s.p)
    if (first && s.f) u.face(s.f)
    if (s.wear) u.wear(...s.wear)
  }
  function pose(t, first) {
    const s = shots.reduce((a, q) => (t >= q.from ? q : a), shots[0]), Q = places[s.set]
    if (!Q) throw new Error(`no place called "${s.set}"`)
    for (const k in places) places[k].g.visible = places[k] === Q
    const a = s.act(t)
    for (const k in actors) place(actors[k], a[k], first)
    a.then?.()
    const L = { ...DAY, ...Q, ...s.light?.(t) }
    clear.set(L.bg); scene.fog = L.fog ? fog : null
    if (L.fog) { fog.color.set(L.fog[0]); fog.near = L.fog[1]; fog.far = L.fog[2] }
    sky.color.set(L.sky); sky.groundColor.set(L.low); sky.intensity = L.fill; sun.color.set(L.sun); sun.intensity = L.pow
    sun.position.set(...L.at); sun.target.position.set(...L.aim)
    const r = L.reach, sc = sun.shadow.camera
    if (sc.right !== r) { Object.assign(sc, { left: -r, right: r, top: r, bottom: -r, near: 1, far: r * 5 }); sc.updateProjectionMatrix() }
    const c = { x: 0, y: 4, z: 0, s: 12, el: 0, az: 0, roll: 0, fov: 34, ...s.cam(t) }, far = c.s / 2 / Math.tan(c.fov * PI / 360)
    const j = jolts.reduce((n, [q, k]) => { const u = t - q; return n + (u < 0 || u > 0.45 ? 0 : k * (1 - u / 0.45) ** 2) }, 0)
    let ox = 0, oy = 0
    for (const [at, dx, dy] of whips) {
      const u = t - at, k = u > -0.13 && u < 0 ? leave(1 + u / 0.13) : u >= 0 && u < 0.26 ? arrive(u / 0.26) - 1 : 0
      ox += dx * k * 0.24 * c.s; oy += dy * k * 0.42 * c.s
    }
    const x = c.x + ox * cos(c.az), y = c.y + oy, z = c.z - ox * sin(c.az), J = j * c.s / 14
    camera.position.set(x + sin(c.az) * cos(c.el) * far + sin(t * 71) * J * 0.3, Math.max(c.floor ?? 0.35, y + sin(c.el) * far + sin(t * 83) * J * 0.45), z + cos(c.az) * cos(c.el) * far)
    camera.lookAt(x, y, z); camera.rotateZ(c.roll + sin(t * 53) * j * 0.018); camera.fov = c.fov; camera.updateProjectionMatrix(); camera.updateMatrixWorld()
  }

  // Several moments per frame, added up and shared out: motion blur on everything that moves, camera included.
  const target = new THREE.WebGLRenderTarget(W, H, { samples: 4, type: THREE.HalfFloatType }), sum = new THREE.WebGLRenderTarget(W, H, { type: THREE.FloatType, depthBuffer: false })
  const V = 'varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }', quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)), flatCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), one = new THREE.Scene()
  quad.frustumCulled = false; one.add(quad)
  const addUp = new THREE.ShaderMaterial({ transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, depthTest: false, depthWrite: false, uniforms: { m: { value: target.texture }, k: { value: 1 } }, vertexShader: V,
    fragmentShader: 'uniform sampler2D m; uniform float k; varying vec2 v; void main(){ gl_FragColor = vec4(min(texture2D(m, v).rgb, vec3(1.2)) * k, k); }' })
  const finish = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { m: { value: sum.texture }, sat: { value: grade.sat ?? 1.1 }, dark: { value: grade.vignette ?? 0.2 } }, vertexShader: V,
    fragmentShader: `uniform sampler2D m; uniform float sat, dark; varying vec2 v; void main(){ vec3 c = texture2D(m, v).rgb; float l = dot(c, vec3(.21, .72, .07)); c = max(mix(vec3(l), c, sat), 0.);
      c *= 1. - dark * smoothstep(.35, .85, length((v - .5) * vec2(.8, 1.))); c = clamp(c, 0., 1.); gl_FragColor = vec4(mix(c * 12.92, 1.055 * pow(c, vec3(1. / 2.4)) - .055, step(.0031308, c)), 1.); }` })
  const hard = [...shots.slice(1).map((s) => s.from), ...breaks].sort((a, b) => a - b)
  function draw(time) {
    const t = clamp(time, 0, END - 1 / FPS), lo = hard.reduce((a, b) => (t >= b - 1e-6 ? b : a), 0), hi = hard.find((b) => b > t + 1e-6) ?? 1e9, safe = (q) => clamp(q, lo + 1e-6, hi - 1e-6)
    renderer.setRenderTarget(sum); renderer.setClearColor(0, 0); renderer.clear(); pose(safe(t), true)
    for (let i = 0; i < SUB; i++) {
      pose(safe(t + ((i + 0.5) / SUB - 0.5) * 0.55 / FPS))
      if (i === 0) renderer.shadowMap.needsUpdate = true
      renderer.setRenderTarget(target); renderer.setClearColor(clear, 1); renderer.clear(); renderer.render(scene, camera)
      addUp.uniforms.k.value = 1 / SUB; quad.material = addUp; renderer.setRenderTarget(sum); renderer.render(one, flatCam)
    }
    quad.material = finish; renderer.setRenderTarget(null); renderer.clear(); renderer.render(one, flatCam); renderer.getContext().finish()
    pose(safe(t)); ui?.(t)
  }
  window.__draw = draw; window.__END = END
  draw(0)
}
// Where a hand is, for a prop that must stay in it. Call from then().
export const handAt = (rig, k, down = 0.5) => { rig.updateMatrixWorld(true); return rig.userData.J[k].end.localToWorld(new THREE.Vector3(0, -down, 0)) }
