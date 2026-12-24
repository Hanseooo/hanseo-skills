# Code-made motion and sound: craft, engines, licences, listening tools

Retrieved 2026-12-21. Input for `skills/han-reel/`.

> **Read with care.** This was written to repair an older home-made engine, before the second study (`claude-video-skills.md`) and before a test clip. Overtaken since: the advice in Q2 to keep that engine (han-reel uses HyperFrames), the numeric quotas in Q6 and Q7 (used as questions, never as gates), and `music.py` as a fallback (recordings only). "Engine" and paths under `motion-reel (old)` mean that earlier tool, which is not in this repo. The craft numbers, licence table and listening notes still stand. Check a licence again on its own page before a public release.

Problem: the last 30 s 16:9 reel's motion was "too linear and robotic and it follows the beat", and its audio "sounds like AI slop". Every claim below links a primary source. *inferred* marks a claim backed only by a secondary source or by my own judgement. Installed skills are cited by skill name and file.

## Ranked summary (highest leverage first)

1. **Stop synthesizing the score by default.** Use a supplied track, or a licensed track with a known licence (brag's bundled CC BY Sascha Ende tracks, Pixabay, ElevenLabs Music on a paid plan). Cut it to downbeats and sections found by `allin1`, and enter at its strongest bar. This is the single biggest "slop" signal (Q4).
2. **Make SFX sample-based.** Draw from CC0 libraries (Kenney, Sonniss GDC, Freesound CC0). Layer each sound, rotate 2–3 takes, put everything through one shared room or reverb, and keep hits 3–6 dB over the bed. Keep code synthesis only as a fallback (Q4).
3. **Add a keyframe track with per-key cubic-bezier handles** (the Lottie and After Effects model) beside springs. Give each role its own ease: arrive `expo.out`, exit `power3.in`, camera `power2.inOut`. Springs become one option, not the only one (Q1).
4. **Free the beat lock.** Only cuts and one primary hit per bar sit on the grid. Everything else is offset (anticipation 2–4 frames before, follow-through after, stagger 40–120 ms). Add a review metric for the share of motion onsets on beat, targeting at most 35%, *inferred* (Q1, Q6).
5. **Choreograph several properties with overlap.** Move, scale, rotation, blur and colour each get their own curve. The next element starts when the current one is 30–50% done. Add anticipation, overshoot and settle helpers, and parent/child counter-motion (Q1).
6. **Cap repetition.** Build an entrance vocabulary of at least 8 moves and allow no signature more than 3 times per film. Rotate the six title entrances from hyperframes `motion.md`. Enforce the cap in `review.py` from a timeline trace (Q1, Q6).
7. **Use a 2.5D camera.** Put layers on a z axis with `perspective` and drive a camera that moves them at different rates (parallax). Camera moves are 0.4–0.6 s with `inOut` easing. The existing sub-frame blur then has real velocity to work with (Q1).
8. **Give every transition a cause.** Velocity-matched cuts at the fastest frame, zoom-through-element, object-becomes-world, carry-across. Use 3–5 kinds per film, with hard cuts at most a third of seams (Q1, Q3).
9. **Add a motion trace to `review.py`.** Sample `put()` props per frame, then report velocity and jerk, concurrency, repetition, on-beat share, ease variety and the exit/enter duration ratio. Turn hyperframes' "defaults that look generated" list into checks (Q6, Q7).
10. **Critique the audio with measures, not vibes.** Use EBU R128 loudness, Audiobox Aesthetics PQ/CE against a reference track, and CLAP similarity to a brief. Optionally add a Gemini audio pass for timestamped notes. Claude cannot hear audio, so never let it score the sound unaided (Q5).

---

## Q1. AE-grade motion craft, translated to a seek(t) engine

### What the tools do
- **Speed and value graphs.** In After Effects, the Graph Editor's speed graph sets how fast a property changes between keyframes. You shape it by dragging the direction handles ([Adobe Learn](https://www.adobe.com/learn/after-effects/web/adjusting-keyframes-dynamic-movement)).
- **Influence.** Temporal ease is set as a speed plus an influence, the share of the segment the handle reaches into. Easy Ease defaults to 33.33% influence and 0 speed (*inferred*, because Adobe helpx returned 403).
- **The portable form is Lottie's.** Each keyframe stores an out handle `o` and an in handle `i`, with x = time fraction and y = value fraction. That is exactly a CSS `cubic-bezier(o.x, o.y, i.x, i.y)` per segment. `h: 1` means hold, and spatial position keys carry tangents `ti`/`to` for curved motion paths ([Lottie docs, properties](https://lottiefiles.github.io/lottie-docs/properties/)).
- **Influence maps onto bezier handles.** A zero-speed AE ease with out influence p and in influence q equals `cubic-bezier(p, 0, 1-q, 1)` (*inferred*, derived from the Lottie mapping above). Easy Ease is therefore roughly `cubic-bezier(.333,0,.667,1)`, a soft ease-in-out. Professional "snappy" curves push one handle to 70–90% influence.
- **Named curves worth shipping.**
  - Material 3 tokens ([material-web tokens](https://raw.githubusercontent.com/material-components/material-web/main/tokens/versions/v0_192/_md-sys-motion.scss)):
    - emphasized: `cubic-bezier(.2,0,0,1)`
    - emphasized-decelerate: `(.05,.7,.1,1)`
    - emphasized-accelerate: `(.3,0,.8,.15)`
    - standard-decelerate: `(0,0,0,1)`
    - standard-accelerate: `(.3,0,1,1)`
    - durations from 50 to 1000 ms
  - GSAP families: power0–4, back, circ, elastic, expo, sine and steps, plus CustomEase built from SVG path data or `cubic-bezier()` strings, CustomWiggle and CustomBounce ([GSAP Eases](https://gsap.com/docs/v3/Eases/), [CustomEase](https://gsap.com/docs/v3/Eases/CustomEase/)).
- **The principles.** Lasseter's paper lists the classical principles: squash and stretch, timing, anticipation, staging, follow-through and overlapping action, straight-ahead and pose-to-pose, slow in and out, arcs, exaggeration, secondary action and appeal ([DOI 10.1145/37401.37407](https://doi.org/10.1145/37401.37407); [record](https://isgwww.cs.uni-magdeburg.de/~stefans/npr/entry-Lasseter-1987-PTA.html)). The current engine implements only slow-out, which matches the "robotic" verdict: ease-out-only springs, one property, no anticipation.
- **Motion blur and shutter angle.**
  - Exposure = 1/(fps × 360/angle), so 180° at 24 fps is 1/48 s. 180° is the cinema default. Wider angles smear, narrower ones stutter ([RED shutter tutorial](http://www.red.com/learn/red-101/shutter-angle-tutorial); [RED Shutter menu](https://docs.red.com/955-0219/955-0219_V2.0%20Rev-B%20RED%20PS,%20KOMODO-X%20Operation%20Guide%20HTML/Content/4_Menus/01_Image_LUT/Shutter.htm)).
  - `render.mjs` already does adaptive 180° sub-frame accumulation (2–24 samples) and never straddles `window.CUTS` (`motion-reel (old)/scripts\render.mjs` lines 169–195).
  - Blur is therefore not missing. The moves are too slow and too uniform for it to read (*inferred*).
- **Measured craft numbers** (local, `hyperframes\references\motion.md`):
  - Durations and blur: fast moves take 0.3–0.6 s, with 6–12 px blur on text and 15–20 px full-frame.
  - Arrive slow, leave clean.
  - Exits are 40–50% shorter than entrances.
  - Overlap: the next element starts when the current one is 30–50% done.
  - Stagger: letters 1 frame apart, words 60–120 ms, list items 40–80 ms.
  - Cuts: cut at the fastest frame, with direction and speed matched across the cut.
  - Stillness: a landed title is dead still.
  - Holds last 0.5 s + 0.3 s per word.
  - Its verdict on the flat default: "The same power2.out at 0.5 s on everything is the flat default that makes a film feel generated."
- **Depth** (`hyperframes-keyframes\SKILL.md`):
  - "Scale alone is fake depth". Real depth needs perspective, z and occlusion.
  - "Smoothness means continuous velocity on the same subject."
- **Match cuts and transitions with a cause:** zoom through a button, an object becomes the world, a morph, carry across, colour flood, whip, iris from a click. Use 3–5 kinds per film, with hard cuts at most a third of seams (hyperframes `motion.md`).

### Recommendations for the engine
1. **`C.key(t, keys)`: a keyframe track.**
   - Each key is `[beatOrSec, value, ease]`.
   - `ease` is a `cubic-bezier` 4-tuple, a named token, `'hold'`, or `{spring}`.
   - Evaluate in closed form with a bezier solver (Newton plus bisection, about 30 lines). This is pure and deterministic under seek.
   - Accept Lottie-style `{o:{x,y}, i:{x,y}}` so curves can be copied from AE or LottieFiles.
2. **An ease library keyed by role.** Use the Material tokens plus `expo.out` and `power3.in` as beziers:
   - `arrive`: `(.16,1,.3,1)`, an expo-out approximation (*inferred*)
   - `exit`: `(.7,0,.84,0)`
   - `camera`: `(.65,0,.35,1)`
   - `emphasized`: the Material tokens above

   Lint at most 2 tweens per scene sharing one ease. That is hyperframes-creative's guardrail (`hyperframes-creative\references\motion-principles.md`).
3. **`C.move(el, {from, to, at, dur, role})` writes several props together.**
   - Example: a y rise of 100% with blur 12→0 px, scale .96→1, rotate -2°→0 and opacity limited to the first 20% of the time.
   - Each prop gets its own offset (y starts at 0, scale +1 frame, rotate +2 frames), giving overlapping action in one call.
4. **Anticipation and follow-through as defaults.**
   - `anticipate: 0.08` adds a counter-move of 8% of travel, 3–5 frames before the main move.
   - `settle` uses an underdamped spring with damping 0.7–0.85, which hyperframes calls "premium".
   - Children lag their parent by 1–3 frames. Secondary action: a card lands, then its icon pops 80 ms later.
5. **Beat lock becomes `snap: 'cut'|'hit'|'free'`.**
   - Only cuts and one primary hit per bar snap.
   - Inner events use humanized offsets: a seeded `mulberry32` jitter of ±1–2 frames, and leads tuned to the property (`spHit` already leads by half-travel time).
   - Replace the RULES.md line "inner events on beats or half-beats, never in hard-coded seconds" with "phrases on bars, gestures free".
6. **A 2.5D camera.**
   - `CAM = {x, y, z, rx, ry, fov}` is applied as `perspective(fov) translate3d(...)` on a stage wrapper. Each layer has a `z`, and parallax follows from projection.
   - RULES.md bans `translate3d` because composited layers broke determinism. Verify a single 3D transform on the stage root plus per-layer `translateZ` with the existing `--verify` probe before adopting it.
   - Fallback: compute the projection in JS (x' = x·f/(f+z)) and write 2D transforms. This is deterministic by construction.
7. **A transition kit.**
   - `T.zoomThrough(el)`, `T.carry(el, nextScene)`, `T.whip(dir)` with exit `power2.in` + blur and enter `power2.out`, fastest frames meeting at the cut (hyperframes-animation `techniques.md`), and `T.matchCut(elA, elB)` using `rectOf`.
   - Each transition registers a cut in `window.CUTS` so blur stays correct.
8. **Spatial arcs.** Position keys accept `ti`/`to` tangents (the Lottie model) so moves travel on curves, not straight lines.
9. **A tempo map per scene.** Each scene has build, breathe and resolve phases, and the slowest scene is about 3× slower than the fastest (hyperframes-creative `motion-principles.md`).

## Q2. Engines and libraries

| Engine | Adds over the current engine | Determinism under seek | Licence |
|---|---|---|---|
| GSAP 3.13+ | The richest ease set, CustomEase from SVG or bezier, timelines with labels and nesting, SplitText, MorphSVG, MotionPath | `timeline.seek(t)` jumps without changing paused state, and suppressEvents defaults to true ([seek](https://gsap.com/docs/v3/GSAP/Timeline/seek())). With a paused master timeline and `seek(t)` per frame, motion is a pure function of t. Hyperframes ships this as its default runtime (`hyperframes-animation\SKILL.md`). | Free "Standard No Charge" licence. Commercial use is OK and all plugins are included, "freely available on npm" ([licensing](https://gsap.com/licensing/), [install](https://gsap.com/docs/v3/Installation/)). It prohibits only no-code visual builders that compete with Webflow. |
| Remotion | React compositions, `spring()` (mass, damping, stiffness, overshootClamping), and `interpolate()` with per-segment easing and extrapolation ([spring](https://www.remotion.dev/docs/spring), [interpolate](https://www.remotion.dev/docs/interpolate)) | Frame-based by design. Every value is f(frame). | Free for individuals and companies of up to 3 people. Otherwise a Company License: Creators $25/month per seat, Automators $0.01 per render with a $100/month minimum ([pricing](https://www.remotion.dev/docs/license/pricing)). It would replace the whole pipeline. |
| Motion Canvas | Generator-scripted scenes, tweens, `spring` with presets, and an editor with a timeline ([tweening](https://motioncanvas.io/docs/tweening)) | Frame-stepped renderer. Seek is deterministic by design (*inferred*). | MIT ([repo](https://github.com/motion-canvas/motion-canvas)). Canvas only, so the real-DOM product capture would need porting. |
| Theatre.js | A visual keyframe and graph editor for any JS values. `sheet.sequence.position = t` seeks in seconds ([API](https://www.theatrejs.com/docs/latest/api/core)). | Position-driven, so deterministic (*inferred*). | `@theatre/core` is Apache-2.0. `@theatre/studio` is AGPL-3.0 and design-time only. Public development is paused for 1.0 ([repo](https://github.com/theatre-js/theatre)). |
| lottie-web | Plays AE exports (Bodymovin) and LottieFiles assets. `goToAndStop(frame, true)` | Frame-addressed, so deterministic. Image sequences, video and audio are unsupported ([repo](https://github.com/airbnb/lottie-web)). | MIT |
| anime.js v4 | Timelines, `seek()`, and cubic-bezier, steps, irregular and spring easings ([docs](https://animejs.com/documentation/)) | `seek()` exists. Spring determinism is unverified. | MIT ([licence](https://raw.githubusercontent.com/juliangarnier/anime/master/LICENSE.md)) |
| Rive | State machines and vector rigs | An explicit time-advance API is not verified, so *inferred* risky for seek | Runtimes MIT ([runtimes](https://rive.app/docs/runtimes/getting-started)). The editor is proprietary. |

**Recommendation.** Do not switch engines.
- Borrow GSAP for eases only: use `CustomEase.create()` output, or the GSAP ease functions called as pure f(p), inside `seek(t)`. Its licence and determinism are both fine. The alternative is about 40 lines of bezier code in `core.js`. Both work, so take the 40 lines (no new dependency) and keep GSAP as the documented upgrade path.
- Add `lottie-web` as an optional asset layer (`goToAndStop`) so a brand's AE-made logo sting or icon set can drop in.
- Skip Remotion (licence plus rewrite), Rive (seek unverified) and Theatre studio (AGPL; a design-time editor is not needed in an agent loop).

## Q3. Existing skills on this machine

| Skill | Does better than motion-reel | Borrow or delegate |
|---|---|---|
| `hyperframes` (`hyperframes\references\motion.md`, `sound.md`, `review.md`) | Measured craft numbers (Q1); the transitions-with-a-cause table; the "defaults that look generated" list; six title entrances (blur-in per word, grey→ink, line blur, per-letter, behind subject, slot roll); and in `sound.md`, "Do not spend the run building an audio chain or writing music in code: nobody can hear whether it is good" and "No synthesised tones, chimes or dings". Review: P0/P1/P2 notes, because "a score finds nothing to fix". | Copy the numbers into RULES.md. Port the six title entrances into `TYPE`. Replace 1–10 scoring in CRITIQUE.md with P0/P1/P2 notes, or keep the scores but require each one under 9 to cite a P-note. |
| `hyperframes-animation` | GSAP runtime; 48 atomic rules; about 24 blueprints; velocity-matched transitions (`techniques.md`); motion blur only on 1–3 fast snaps (`references/motion-blur.md`); `scripts/animation-map.mjs`, which flags degenerate, offscreen, invisible, too-fast and too-slow (>2 s) moves, collisions, uneven staggers and dead zones | Port the `animation-map.mjs` checks into `review.py` (Q6). Read its blueprints as a move vocabulary. |
| `hyperframes-keyframes` | Pose-ladder keyframes; per-segment eases; ordered offsets for repeated elements; real 3D (perspective + z + occlusion); ghost spacing to reveal easing | Adopt the pose-ladder model as `C.key`. Add a "ghost" contact-sheet mode to `review.py` that onion-skins one element. |
| `hyperframes-creative` | Guardrails: at most 2 tweens per ease per scene, slowest scene 3× slower than the fastest, varied entrance directions, never starting at t=0, total stagger under 500 ms | Turn each guardrail into a lint. |
| `hyperframes-audio` | A Web Audio mix chain; automation lanes; a voiceover carve (six peaking bands 250 Hz–2.5 kHz, about 7 dB each, 15 dB at 1.6 kHz, slow-release envelope); `diagnosis.md`; "compare against something inside the same file" | Replace the plain sidechain duck with the spectral VO carve. |
| `media-use` | BGM from the HeyGen catalog when signed in, else Lyria RealTime, else MusicGen-small; picks the strongest five-second entrance; SFX from Openverse (CC0 and CC BY only) with credits written, else 21 bundled Pixabay files, never generated | Delegate "get music" and "get SFX" to it, or mirror its order of sources (Q4). |
| `brag` | Bundled CC BY 4.0 Sascha Ende tracks with precomputed beats and cues (`brag\assets\music`); a Kenney CC0 SFX library with `sfx-analysis.md`, which ranks picks by brightness and transient risk; 32 CC0 keypress takes randomized per character; tone→SFX-density tables; accenting only the first, last or strongest item of a stagger | Use brag's tracks and cue files as the default bed when no track is supplied. Reuse its SFX picks and density table directly. |
| `brag-slim` | "Effects in the same key and the same space as the music"; poster baked as frame 0 | Add a rule: SFX pitched to the track key and sent to one shared reverb. |

**Delegation boundary.** motion-reel keeps capture, the style guide, the seek engine and the render. Music and SFX acquisition goes to `media-use`, or to the brag assets offline. Craft rules come from hyperframes and are cited, not copied wholesale (*inferred* recommendation).

## Q4. Music and SFX that do not sound like slop

### Why the current audio reads as slop (*inferred* from the code)
- `scripts/music.py` is rule-based: one chord per bar, a fixed seed, no swing, no velocity humanization, "no pads". That is a quantized grid with no arrangement arc.
- `scripts/sfx.mjs` makes single-layer sine and noise blips with no room, so they sit outside the music's space.
- Hyperframes reached the same conclusion: "nobody can hear whether it is good" (`hyperframes\references\sound.md`).

### Licensed libraries
| Source | Terms |
|---|---|
| Pixabay (music and SFX) | Free, commercial use OK, no attribution, modification allowed. Do not sell or redistribute standalone or unchanged, and no trademark or misleading use ([licence summary](https://pixabay.com/service/license-summary/)). Content ID claims are not addressed, so check before YouTube upload (*inferred*). |
| Freesound | Licence per sound: CC0, CC BY 4.0 (credit title, uploader, link, licence), CC BY-NC 4.0 (no commercial use), legacy Sampling+ (no ads) ([FAQ](https://freesound.org/help/faq/)). The API is free only for non-commercial use; ask them for commercial ([API terms](https://freesound.org/docs/api/terms_of_use.html)). Download by hand or filter to CC0. |
| Sonniss GDC bundles | Commercial use, no attribution, unlimited projects. No resale as-is, and AI training prohibited ([licence](https://sonniss.com/gdc-bundle-license/)). The best free pro-grade SFX. |
| Kenney audio packs | CC0 ([interface sounds](https://kenney.nl/assets/interface-sounds), [UI audio](https://kenney.nl/assets/ui-audio)). Already bundled in brag. |
| YouTube Audio Library | Standard-licence tracks need no credit; CC tracks need credit in the description. Use off YouTube is not addressed ([help](https://support.google.com/youtube/answer/3376882)). Treat it as YouTube-only. |
| Incompetech | The CC option requires credit. A paid Standard License removes it ([licences](https://incompetech.com/music/royalty-free/licenses/)). |
| ccMixter | CC BY tracks are usable commercially with credit. dig.ccMixter has a "free for commercial projects" filter ([how to attribute](https://ccmixter.org/how-to-attribute-ccmixter-tracks)). |
| Free Music Archive | Licence per track, mixing CC BY, NC and ND (*inferred*: the FMA licence page returned 404). Read each track page. |
| ZapSplat | The free tier requires credit; Premium needs none (*inferred*, secondary; the site returned 403). |
| BBC Sound Effects | Personal, educational and research use only. Commercial use goes through Pro Sound Effects (*inferred*, secondary). Do not use. |
| Sascha Ende (bundled in brag) | CC BY 4.0. Credit "Music: Sascha Ende, ende.app (CC BY 4.0)" (`brag\SKILL.md`). |

### Generative options
| Option | Terms and API |
|---|---|
| ElevenLabs Music | Paid plans only, 3 s to 10 min, section-by-section composition ([docs](https://elevenlabs.io/docs/overview/capabilities/music)). Starter through Business allow commercial use "except film, TV, radio, and Studio Games". Starter, Creator and Pro are for individual use only. Starter bars streaming distribution. No music-library use, no attribution on paid plans ([music terms](https://elevenlabs.io/eleven-music-model-specific-terms)). The free plan is non-commercial with attribution (*inferred*, help-centre search result). |
| ElevenLabs SFX | `POST /v1/sound-generation` with `text`, `duration_seconds` 0.5–30, `prompt_influence` 0–1 (default 0.3), `loop`, `model_id` `eleven_text_to_sound_v2`/`v3`. WAV at 44.1 kHz needs Pro ([API](https://elevenlabs.io/docs/api-reference/text-to-sound-effects/convert)). Generated SFX conflict with media-use's "never generated" rule, so use them only for a sound no library has. |
| Stable Audio Open 1.0 | Up to 47 s stereo at 44.1 kHz. Trained on CC0, CC BY and Sampling+ audio from Freesound and FMA. No realistic vocals; better at SFX than music ([model card](https://huggingface.co/stabilityai/stable-audio-open-1.0)). Stability Community License: free below $1M annual revenue ([licence](https://stability.ai/license)). |
| MusicGen / AudioCraft | Code MIT, weights CC-BY-NC 4.0 ([repo](https://github.com/facebookresearch/audiocraft)), so not for commercial reels. media-use's MusicGen fallback carries that restriction. |
| Suno | Pro and Premier assign output rights to the user. Free and Basic are "personal and non-commercial". Commercial rights apply only to output downloaded through an approved channel, and remixes are never commercial ([terms](https://suno.com/terms), revised 10 Aug 2026). No API is documented there. |
| Udio | Downloads were disabled after the October 2025 UMG settlement ("walled garden") (*inferred*, press reports, e.g. [Digital Music News](https://www.digitalmusicnews.com/2025/10/31/udio-downloads-disabled-umg-deal/)). Not usable. |

### Picking and cutting a track to a film
- **Analyse the track.** Run `allin1` for BPM, beats, downbeats and functional segments (intro, verse, chorus, bridge, outro); it is MIT-licensed ([repo](https://github.com/mir-aidj/all-in-one)). It needs madmom and NATTEN, which must be built from source on Windows, so the fallback is the current `beats.py` grid plus a novelty curve (*inferred*).
- **Choose the window.**
  - Start the film's hook on the track's strongest downbeat, a section boundary into a chorus or drop (media-use: "check the opening against later five-second sections").
  - End on a bar line at a phrase end (hyperframes `sound.md`).
  - For 30 s, cut out one 4- or 8-bar phrase rather than fading (*inferred*).
- **Make the edits.** Edit only at downbeats, with a 10–30 ms equal-power crossfade at each splice (*inferred*). Let the shotlist follow the track's sections: the build becomes the feature run, the drop becomes the hero reveal.

### Rules for professional SFX
- **Layer each hit:** a transient (click), a body (low thump) and a tail (air or room). Mix layers from different samples (*inferred*).
- **Rotate takes.** Use 2–3 takes of any repeated sound, plus pitch ±3–6% (hyperframes `sound.md`; `sync.mjs` already jitters).
- **Keep levels below the bed.** Hits sit 3–6 dB over the bed and primary gains are well under the current 0.7–0.9 (hyperframes `sound.md`; media-use's default is 0.35).
- **Use one space.** Send every SFX to the same short reverb as the music and pitch tonal SFX to the track key (brag-slim).
- **Time hits to picture.** The SFX peak lands 1 frame after its picture (hyperframes `sound.md`). Whooshes peak at the measured velocity peak of the move, not at the beat.
- **Keep density low.** Accent only the first, last or strongest item of a stagger (brag). Use about 1 SFX per 1–2 s for a calm tone (brag's tone tables).
- **Finish to a target.**
  - Loudness: -14 LUFS integrated, true peak ≤ -1 dBTP, as the skill already does.
  - EBU R128 itself specifies -23 LUFS plus the Loudness Range and Maximum True Peak descriptors ([EBU R128](https://tech.ebu.ch/publications/r128)), so -14 is a streaming convention, not R128 (*inferred*).
  - Duck the music under VO with the spectral carve, not broadband ducking (hyperframes-audio).

### Recommendations
1. **Choose the music source in this order:**
   1. a user-supplied track
   2. media-use or HeyGen
   3. brag's Ende tracks with their cue files
   4. Pixabay, picked by hand
   5. ElevenLabs Music on the user's paid key, the only generator with a clean commercial licence here
   6. `music.py` as the last resort, labelled "draft only"
2. **Rewrite AUDIO.md around sample SFX.** Bundle or link a Kenney + Sonniss starter set with a `sfx-analysis.md`-style ranking. Keep `sfx.mjs` for tick and click fallbacks only.
3. **Add a `credits.txt` writer** whenever a CC BY source is used.

## Q5. Can an AI listen?

- **Claude.** Current Claude models "support text and image input, text output" ([models overview](https://platform.claude.com/docs/en/models/overview)). The API has no audio input. Claude can judge audio only through measurements or spectrogram images, and a spectrogram is not hearing (*inferred*).
- **Gemini.**
  - Understands audio: describe, answer questions, transcribe, recognize non-speech sounds, and detect emotion in speech and music. It references sections in `MM:SS` format.
  - Cost and limits: 32 tokens per second (1,920 per minute), up to 9.5 h per prompt, WAV, MP3, FLAC and other formats ([Gemini audio docs](https://aistudio.google.com/docs/audio)).
  - Usable as a timestamped critic, for example: "where does the music feel generic or clash with the SFX?" (*inferred*, quality not verified).
- **OpenAI.** The audio guide supports "answers to questions about a recording" through the Responses API but says nothing about music analysis ([guide](https://developers.openai.com/api/docs/guides/audio)). Unverified for music critique.
- **Local measures.**
  - EBU R128 loudness and loudness range via ffmpeg `ebur128`, already in `review.py`.
  - Audiobox Aesthetics predicts four axes, CE (Content Enjoyment), CU (Content Usefulness), PC (Production Complexity) and PQ (Production Quality). CLI: `audio-aes input.jsonl`, segments allowed through `start_time`/`end_time`. Code is CC-BY 4.0 with parts MIT; the weights licence is not stated ([repo](https://github.com/facebookresearch/audiobox-aesthetics)). The scale is 1–10 (*inferred* from the annotation range).
  - LAION CLAP gives audio-text contrastive embeddings. `pip install laion-clap`, CC0 licence, music checkpoints such as `music_audioset_epoch_15_esc_90.14.pt` ([repo](https://github.com/LAION-AI/CLAP)).
  - librosa: onset strength, beat tracking and spectral features. Its docs URLs returned 404 here and it is not installed locally, so the API is unverified in this run.
- **Proposed `audio_review.py` step:**
  1. Loudness: integrated LUFS, true peak and LRA against the targets.
  2. Audiobox Aesthetics PQ and CE per 5 s window, for the mix and for a reference track the user likes or a library track in the same genre. Flag windows more than 1 point below the reference (threshold *inferred*).
  3. CLAP cosine between the mix and the brief text ("warm minimal electronic, confident"), plus the inverse against "cheap synthesized video game music". Flag if the slop prompt wins.
  4. SFX masking: per cue, the SFX band energy vs the music in a ±50 ms window. Flag cues under 3 dB.
  5. Optional Gemini pass on the final mix with the cue list. Return timestamped P0/P1 notes, and Claude turns them into fixes.
- **Limits.**
  - Aesthetic predictors were trained on human ratings of general audio, not on product reels.
  - CLAP measures similarity to a description, not quality.
  - Gemini's taste is unvalidated.
  - None replaces a human listen. Report the audio as "unverified by ear" until the user listens (*inferred*).

## Q6. Judging motion without watching

Add `--trace` to the render. On each frame, `commit()` appends `{t, id, x, y, s, sx, sy, r, o, blur, clip}` per element to `trace.jsonl`. Analyse it in `review.py`.

| Metric | Definition | Target (*inferred* unless cited) |
|---|---|---|
| On-beat onset share | Share of motion onsets (speed crosses 5% of peak) within ±1 frame of a beat | ≤ 35%. Cuts and primary hits excluded. |
| Property concurrency | Mean count of props changing at once per moving element | ≥ 2.0 |
| Signature repetition | Signature = (prop set, ease class, direction, distance bucket). Max count per film. | ≤ 3, at least 8 distinct |
| Ease variety | Distinct ease classes per scene, and tweens sharing one ease | At most 2 tweens per ease per scene (hyperframes-creative) |
| Exit/enter ratio | Exit duration ÷ entrance duration | 0.5–0.6 (hyperframes `motion.md`) |
| Anticipation share | Share of primary moves with a counter-move in the prior 6 frames | ≥ 30% |
| Settle quality | Overshoot % and settle time per landing | Overshoot 2–8%, no residual jitter after landing ("dead still") |
| Normalized jerk | Mean squared third derivative of position, normalized by duration⁵/distance² (the minimum-jerk literature, *inferred*) | Flag outliers above 3× the median |
| Velocity at cuts | Speed of the outgoing and incoming subjects at the cut frame | Both at or near their peak, directions within 30° (hyperframes `motion.md`) |
| Stagger evenness, dead zones, collisions, offscreen | Port of `animation-map.mjs` (`hyperframes-animation\scripts\animation-map.mjs`) | No flags |
| Scene tempo ratio | Mean speed of the slowest scene ÷ the fastest | ≥ 3× slower (hyperframes-creative) |
| Camera depth | Share of runtime with a moving camera or parallax (more than one z layer moving at different rates) | ≥ 40% |

Fallback without a trace: dense optical flow on the MP4 (OpenCV Farnebäck) gives a flow-magnitude histogram per shot. A single-peaked, uniform histogram suggests one repeated move (*inferred*).

## Q7. Anti-slop checklist (positive targets)

**Motion**
- Each scene uses at least 2 ease classes, chosen by role: arrive decelerates hard, exit accelerates, camera eases in-out.
- Primary moves animate at least 2 properties with offset starts, and at least 30% carry anticipation.
- Landings settle with 2–8% overshoot, then hold dead still.
- Only cuts and one hit per bar sit on the grid. Everything else breathes around it.
- At least 8 distinct entrance signatures, none used more than 3 times. Title entrances rotate across at least 3 of the six hyperframes variants.
- The camera moves in depth for at least 40% of runtime, with parallax between at least 2 z layers.
- Transitions use 3–5 kinds, each with a visible cause. Hard cuts are at most a third of seams, and velocity matches across cuts.
- Exits are 40–50% shorter than entrances. The slowest scene is at least 3× slower than the fastest.

**Sound**
- The music is a real recording or licensed track, or a generated track with a commercial licence, cut on downbeats, entering at its strongest bar and ending on a phrase.
- SFX come from samples: at least 2 layers on primary hits, 2–3 rotating takes, one shared space, pitched to the key.
- Hits sit 3–6 dB over the bed, peak 1 frame after picture, and fall only on the first, last or strongest item of a stagger.
- Loudness is -14 LUFS with true peak ≤ -1 dBTP. The VO carve is spectral, and the credits file is present for CC BY.

**Review**
- The trace metrics in Q6 pass.
- The audio review step passes, and the human listen is recorded.
- Critique notes are P0/P1/P2, each pointing to a timestamp.

## Sources

**Motion and engines**
- Adobe Learn, keyframe movement: https://www.adobe.com/learn/after-effects/web/adjusting-keyframes-dynamic-movement
- Lottie docs, properties (easing, hold, tangents): https://lottiefiles.github.io/lottie-docs/properties/
- Material Web motion tokens: https://raw.githubusercontent.com/material-components/material-web/main/tokens/versions/v0_192/_md-sys-motion.scss
- Lasseter 1987, DOI 10.1145/37401.37407: https://doi.org/10.1145/37401.37407 ; record: https://isgwww.cs.uni-magdeburg.de/~stefans/npr/entry-Lasseter-1987-PTA.html ; SIGGRAPH history: https://history.siggraph.org/?p=116057
- RED shutter angle: http://www.red.com/learn/red-101/shutter-angle-tutorial ; https://docs.red.com/955-0219/955-0219_V2.0%20Rev-B%20RED%20PS,%20KOMODO-X%20Operation%20Guide%20HTML/Content/4_Menus/01_Image_LUT/Shutter.htm
- GSAP: https://gsap.com/licensing/ ; https://gsap.com/docs/v3/Installation/ ; https://gsap.com/docs/v3/Eases/ ; https://gsap.com/docs/v3/Eases/CustomEase/ ; https://gsap.com/docs/v3/GSAP/Timeline/seek()
- Remotion: https://www.remotion.dev/docs/license/pricing ; https://www.remotion.dev/docs/spring ; https://www.remotion.dev/docs/interpolate
- Motion Canvas: https://github.com/motion-canvas/motion-canvas ; https://motioncanvas.io/docs/tweening
- Theatre.js: https://github.com/theatre-js/theatre ; https://www.theatrejs.com/docs/latest/api/core
- lottie-web: https://github.com/airbnb/lottie-web
- anime.js: https://animejs.com/documentation/ ; https://raw.githubusercontent.com/juliangarnier/anime/master/LICENSE.md
- Rive runtimes: https://rive.app/docs/runtimes/getting-started

**Music and SFX**
- Pixabay licence: https://pixabay.com/service/license-summary/
- Freesound: https://freesound.org/help/faq/ ; https://freesound.org/docs/api/terms_of_use.html ; https://freesound.org/docs/api/authentication.html
- Sonniss GDC licence: https://sonniss.com/gdc-bundle-license/
- Kenney: https://kenney.nl/assets/interface-sounds ; https://kenney.nl/assets/ui-audio
- YouTube Audio Library: https://support.google.com/youtube/answer/3376882
- Incompetech: https://incompetech.com/music/royalty-free/licenses/
- ccMixter: https://ccmixter.org/how-to-attribute-ccmixter-tracks
- ElevenLabs: https://elevenlabs.io/docs/overview/capabilities/music ; https://elevenlabs.io/eleven-music-model-specific-terms ; https://elevenlabs.io/docs/api-reference/text-to-sound-effects/convert
- Stable Audio Open: https://huggingface.co/stabilityai/stable-audio-open-1.0 ; https://stability.ai/license
- AudioCraft: https://github.com/facebookresearch/audiocraft
- Suno terms: https://suno.com/terms
- Udio (secondary): https://www.digitalmusicnews.com/2025/10/31/udio-downloads-disabled-umg-deal/
- All-in-One: https://github.com/mir-aidj/all-in-one

**Listening and measurement**
- EBU R128: https://tech.ebu.ch/publications/r128
- Claude models: https://platform.claude.com/docs/en/models/overview
- Gemini audio: https://aistudio.google.com/docs/audio
- OpenAI audio guide: https://developers.openai.com/api/docs/guides/audio
- Audiobox Aesthetics: https://github.com/facebookresearch/audiobox-aesthetics
- LAION CLAP: https://github.com/LAION-AI/CLAP

**Local**
- `motion-reel (old)/` (SKILL.md, reference\*.md, engine\core.js, engine\lib\motion.js, engine\type.js, scripts\music.py, scripts\sfx.mjs, scripts\render.mjs, scripts\review.py)
- `hyperframes\references\{motion,sound,review}.md`
- `hyperframes-animation\{techniques.md,references\motion-blur.md,scripts\animation-map.mjs}`
- `hyperframes-keyframes\SKILL.md`
- `hyperframes-creative\references\motion-principles.md`
- `hyperframes-audio\SKILL.md`
- `media-use\SKILL.md`
- `brag\SKILL.md`
- `brag-slim\SKILL.md`
