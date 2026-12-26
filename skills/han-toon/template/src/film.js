import { alive, faces, poses, talk } from './engine/act.js'
import { glass } from './engine/glass.js'
import { H, W, film, stage } from './engine/stage.js'
import { CAST } from './cast.js'
import { PLACES } from './sets.js'
import { CAPS, END, LINE, T, loud } from './time.js'

async function go() {
  await document.fonts.load('60px "Fredoka One"')
  const st = stage(), actors = Object.fromEntries(Object.entries(CAST).map(([k, c]) => [k, c.make()]))
  const u = actors.standin.userData, F = CAST.standin.faces
  const who = (t) => ({
    p: alive(poses(t, [[0, u.stand], [T.turn, { ...u.stand, look: [0, 0.5, 0.14], lean: 0.05 }, 0.3]]), t),
    f: talk(faces(actors.standin, t, [[0, F.calm], [T.turn, F.happy]]), loud('two', t)),
  })
  const shots = [
    { set: 'nowhere', from: 0, act: (t) => ({ standin: who(t) }), cam: (t) => ({ y: 4, s: 15 - t * 0.4, el: 0.12, az: -0.2 }) },
    { set: 'nowhere', from: T.turn, act: (t) => ({ standin: who(t) }), cam: () => ({ y: 5.6, s: 7, el: 0.05, az: 0.3 }) },
  ]
  const ui = glass({ W, H, camera: st.camera, actors, caps: CAPS, LINE, cuts: shots.slice(1).map((s) => s.from) })
  film({ stage: st, places: PLACES, actors, shots, END, ui, whips: [[T.turn, 1, 0]] })
}
window.ready = go()
