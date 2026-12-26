// What is heard and when. Read by tools/mix.py, so everything here is plain data built from the film's clock.
import { END, LINE, T } from './time.js'

// [when, sound, dB, { cut: seconds kept, rate: speed, pan: -1..1 }]. sound is a file in assets/sfx without its ending, or one made by the mixer:
// ['drum', seconds, Hz] ['twang', Hz, seconds] ['swish', seconds, Hz from, Hz to] ['slap'] ['bell', Hz, seconds] ['click', Hz] ['crunch', seconds] ['breath', seconds]
export const CUES = [
  [T.turn - 0.1, ['swish', 0.3, 500, 2000], -16],
  [T.turn, ['bell', 1320, 1.2], -16],
]
// [from, to, loudness 0..1.3, seconds into the song, or 'on' to carry on from where it stopped]. The holes between them are silence, on purpose.
// Empty unless the user asks for a song in the film.
export const MUSIC = []
// One finished soundtrack for each song. Put the files in assets/music and the licence of each in assets/CREDITS.md.
export const SONGS = []
// How each voice sounds: { who: { db, pan } }
export const VOICES = {}
export { END, LINE }
