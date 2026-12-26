// The film's clock. Voice first: every moment below hangs on a line, so new takes re-time the whole film.
import voice from './voice.json' with { type: 'json' }
import { captions, clock } from './engine/clock.js'

// id, who, silence before it, words (*yellow*), 'cap' under the picture | 'bubble' over the head | 'none'
export const LINES = [
  ['one', 'teller', 0.3, 'This is where the *unfair line* goes.'],
  ['two', 'standin', 0.5, 'and?', 'bubble'],
]
export const { LINE, loud } = clock(LINES, voice)
export const CAPS = captions(LINE, voice)
// Name the moments the picture and the sound share.
export const T = { turn: LINE.two.at - 0.1 }
export const END = LINE.two.end + 0.8
