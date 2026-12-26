# Acting, camera and cuts

Everything is a function of `t`. A frame that remembers the last one breaks the render, and `node tools/toon.mjs same` finds it.

## Acting

- **Think, then move.** Eyes go first, then the head, then the body. A reaction starts 3 to 8 frames after its cause, and the gap is where the joke lives.
- **Hold the pose.** One clear pose for one thought, held long enough to read. `poses` takes `[when, pose, how long]`.
- **Someone listening is acting too.** Give everyone on screen a thought. `alive` with a different `s` keeps a crowd out of step.
- **The mouth follows the voice**: `talk(face, loud('line', t))`. The brows and eyes follow the meaning.
- **Weight.** Dip before a jump, squash on landing, let hands, ears and hair arrive late.
- **Stillness is the loudest move.** Keep one real one, before the biggest moment.

## Movement

| Movement | Curve |
| --- | --- |
| comes in | `arrive`: fast, then settles |
| goes out | `leave`: slow, then gone |
| crosses the picture | `cross` |
| lands with life | `pop`, `wob` |

Space things unevenly, 20 to 120 ms apart. Two moves on one property never overlap: the second starts from where the first ended. Two to five **hits** in a film, where picture, sound and camera land on the same frame. The rest is **flow**.

## Camera

- Every shot has a reason: what does the viewer know after it that they did not before?
- Mix sizes. A wide shot that shows how big the world is, then a face that fills the phone.
- `cam(t)` takes a target, a size in studs, two angles, a roll and a lens. A low angle gives power, a high one takes it away, and a long lens (small `fov`) makes a crowd press in. Follow, lose, and find people again.
- `whips` throw the camera from one place into the next. `jolts` let it feel a hit.

## Cuts

**Plan the handoff before the shots**: what carries the eye from A into B? A shape, a direction, a colour, a sound that starts early, a look. Cut while something is moving. `node tools/toon.mjs strip <seconds>` shows the 30 frames around a cut: the last six of A and the first six of B should feel like one movement.

Open on something already happening. The first two seconds must work with the sound off.

Props held in a hand are placed in the shot's `then`, with `handAt`. An instant swap (a costume, a broken thing) goes in `breaks`, so that blur does not smear across it.
