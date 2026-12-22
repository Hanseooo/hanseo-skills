# Motion

Defaults, each with a reason. The brief, a reference film or a deliberate idea outranks any of them. Numbers assume 1080p.

## Think in handoffs
Before animating, write each scene as a **scene handoff**: what is on screen, what it turns into, and which object carries over. A clock's colon stretches into a voice waveform. A full screen shrinks and turns out to be one card in a stack. The cursor's click opens the next world.

Find the handoff in the product: its nouns, shapes and gestures. If the logo could be swapped for a competitor's and the handoff still worked, look again.

Plan every cut as a pair, the last 6 frames of A with the first 6 of B, sharing an object, a position or a direction. Cut while things move, and open B already in motion.

## Hits and flow
- **Hits**: two to five moments in a film that land exactly with the music, such as the reveal, the turn and the end card.
- **Flow**: everything else. Time it to the move before it, to speech, or to how long a line takes to read. Flow placed on beats is what makes a film look mechanical.

## Speed curves
Choose the curve by the job of the move.

| Job | Feel | Starting curve |
|---|---|---|
| Arrive | fast, then a long settle | `bez(.12,.9,.2,1)`, `expo.out` |
| Leave | gathers speed, gone | `bez(.6,0,.9,.35)`, `power3.in` |
| Cross the frame | slow, very fast, slow | `bez(.62,0,.12,1)` |
| Camera | the same, gentler | `bez(.68,0,.14,1)`, `sine.inOut` for drift |
| Constant speed | only when constancy is the point | `none` |

`bez(x1,y1,x2,y2)` in `ease.js` gives GSAP the same handles as After Effects' speed graph.

Give x, y and scale of a hero move different curves or lengths. The path then bends into an arc.

## Overlap
- Start the next move when the last is about half done.
- Space neighbours unevenly, 20–120 ms apart, in an order that means something: outward from the cause, or in reading order.
- Nest camera groups and let their moves overlap, so speed never reaches zero between beats. Put a slow drift on the outer group and the big move on the inner one.
- Leave one short stillness before the biggest moment. Contrast sells it.

## Starting lengths
| Move | Seconds |
|---|---|
| Small UI change | 0.12–0.3 |
| Entrance | 0.35–0.7 |
| Exit | about half its entrance |
| Fast travel or camera push | 0.4–0.7 |
| Large reveal | 0.8–1.4 |
| Anticipation before a hit | 0.04–0.15 |

A line stays readable for 0.5 s plus 0.3 s a word, counted from when its last word has landed.

## Physical detail
- **Entrances** use two properties or more: move and unmask, scale and focus. Hero objects settle down from slightly oversize.
- **Anticipation and squash** belong on the one or two objects that carry the film.
- **Overshoot** is one visible spring per film. Opacity and colour never overshoot.
- **Blur**: put `data-motion-blur="on"` on the root. Use one blur style per film.
- **Holds**: a landed title is still. Life comes from something with a reason to move, such as a voice, a caret or a value updating.
- **Camera**: move one group holding the whole world. Lay it out at its largest size and scale down, so type stays sharp.

## Working in the engine
Read `hyperframes-core` (contract) and `hyperframes/references/motion.md` before the first build. For a named effect, look in `hyperframes-animation` or `hyperframes-registry` first. Gotchas met here:
- Measure real glyphs inside `document.fonts.load(...).then()`, build the timeline there, and register it on the last line.
- To give a line more reading time, use `tl.shiftChildren(seconds, false, fromTime)`. Everything later moves together.
- Randomness comes from a seeded function of the index, never `Math.random`.
- `hyperframes check` reports overflow and contrast on things that are hidden or mid-flight. Look at the frame before changing anything. `line_unread` is usually right.
