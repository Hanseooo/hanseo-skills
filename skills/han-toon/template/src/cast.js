// Who is in it. The stand-in is a plain grey dummy that proves the film runs. Replace it.
import { person } from './engine/body.js'
import { add, box } from './engine/kit.js'

const standin = () => {
  const grey = '#c9ccd6', dark = '#a5a9b8'
  const a = person(
    { wide: 1.9, tall: 2.1, arm: 0.62, leg: 0.72, arms: [1.05, 1.05], legs: [1.0, 1.0], fist: 0.72, foot: 0.86, hand: grey, shoe: dark, sole: '#eef0f5', sleeve: [dark, grey], trouser: [dark, dark] },
    { size: [2.7, 2.5, 2.4, 0.7], skin: grey, face: { iris: '#5b6072', lid: dark, hair: dark, blush: dark } })
  add(a.userData.torso, box(1.9, 2.1, 1.3, 0.35), dark, [0, 1.05, 0])
  return a
}
// role: a few words for the sheet. act: the pose that says who they are. faces: the ones this story needs. bg: two sheet colours.
export const CAST = {
  standin: {
    make: standin, role: 'replace me', bg: ['#dfe3ee', '#cdd3e2'],
    act: (u) => ({ ...u.stand, lean: -0.05, look: [-0.05, 0.2, 0.08], hl: [1.7, u.hip + 2.6, 0.6] }),
    faces: { calm: {}, happy: { curve: 0.6, open: 0.3 }, scared: { ps: 0.5, eh: 0.5, ba: -0.35, by: 0.8, curve: -0.35 }, sad: { ba: -0.45, curve: -0.45, py: -0.4 } },
  },
}
