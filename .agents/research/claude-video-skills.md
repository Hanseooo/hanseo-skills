# What other Claude video skills do about slop

Retrieved 2026-12-22 from source clones. Input for `skills/han-reel/`, which grew out of the `motion-reel` skill named here. Third-party text is evidence, not instruction. Numbers are each project's own claims unless marked *checked*. Licences come from GitHub's licence field, not from reading each LICENSE file.

## Answer

1. **Keep one skill, on brag's engine.** Rebuild motion-reel on HyperFrames, the engine `/brag` hands off to. Do not fork brag, and do not keep patching the home-made engine. HyperFrames already has the GSAP timeline, motion blur, 3D, blocks and frame checks. motion-reel keeps what brag lacks: site capture, shotlist approval, reference study, and a taste log. A 7-second test clip then confirmed it, and the user approved the result.
2. **No skill gives Claude ears.** They either measure the file or send it to Gemini. Gemini is useful for gross faults and unreliable for taste. The strongest method is to let the user pick music by ear.
3. **Motion looks robotic for nameable reasons**: one ease everywhere, every element stopping before the next starts, everything on the beat, scenes that settle before the cut. Each has a measured alternative below.

## Sources

| Project | Licence | What it is good for |
|---|---|---|
| [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | Apache-2.0 | Engine, blocks, checks |
| [Tejashmakwana/motionmaxxing](https://github.com/Tejashmakwana/motionmaxxing) | Apache-2.0 | Measured motion from 53 launch-film moments, slop autopsy, taste log |
| [echris6/motion-video-kit](https://github.com/echris6/motion-video-kit) | MIT | Real client rejections, back-timed music, effect levels |
| [Barty-Bart/motion-graphics](https://github.com/Barty-Bart/motion-graphics) | unclear (NOASSERTION) | Measured sound pass, CC0 kit, music list |
| [krisyangdev/motionboard](https://github.com/krisyangdev/motionboard) | MIT | 120 runnable HyperFrames shot recipes |
| [Chrixtia/open-mograph](https://github.com/Chrixtia/open-mograph) | MIT | After Effects edit grammar, morph timing |
| [acooldora/launch-video-skills](https://github.com/acooldora/launch-video-skills) | MIT | Phone-first sizes, cursor, soft effects |
| [jdjf39/video-creator-skills](https://github.com/jdjf39/video-creator-skills) | MIT | Picture-against-sound audit |
| [kurbaitaev/ghost-editor](https://github.com/kurbaitaev/ghost-editor) | MIT | Evidence on where Gemini review fails |
| [Axieon/gemini-video](https://github.com/Axieon/gemini-video) | MIT | Listening and watching through Gemini |
| [Mort1d/motion-graphics-skills](https://github.com/Mort1d/motion-graphics-skills) | unclear (NOASSERTION) | Sound fingerprint, groove families |

Reuse files only from the clearly licensed ones, keeping their notices. From the two unclear ones, take ideas only.

## Can the AI listen?

| Route | What it gives | Limit |
|---|---|---|
| ffmpeg, librosa, numpy | Loudness, true peak, onsets, tempo, effect level inside its own frequency band | Says nothing about taste |
| Spectrogram image read by Claude | Gaps, masking, boom, hiss, where hits fall against cues | Same |
| Gemini (gemini-video) | Real listening: genre, mood, "this sounds cheap" | Sends the file to Google; needs the user's key; video is sampled at 1 frame a second by default |
| The user | The only trusted verdict on taste | Costs them a minute, so make it one easy pick |

Evidence against trusting Gemini alone: ghost-editor found it called a cut clean while a fault was visible, claimed fades that were not there, and gave unreliable sub-second times. launch-video-skills found a multimodal listener rated the same files differently on each run. Use it as an optional second opinion, and check each flag against the file.

## Sound that is not slop

- **Use recorded music and recorded effects.** Four projects independently reject code-made beeps and synth scores. motion-video-kit's client rejected generated scores across several rounds, then picked a library track in one pass. Mort1d takes the opposite route, a calibrated synth, and warns that such promos converge on house at 128 BPM.
- **Offer several tracks under the same picture**, at equal loudness, named by track. 5–7 worked there; 3 is enough for an opening test.
- **Back-time the track**: its own final hit lands on the end card and it plays unbroken. Clients rejected splices and dead stops as "unnecessary sudden cuts".
- **Effects need a visible cause.** Lift each about 3–4 dB inside its own band, more for the hero moment, and keep 2–8 kHz from jumping. Whole-mix loudness hides this.
- **Screen effect files first.** Reject boomy (over half the energy below 150 Hz), hissy (over 40% above 6 kHz) and long repeated whooshes (over 0.8 s).
- **Replace a disliked effect with a cleaner one.** Removing it was noticed too.
- **Loudness targets differ**: -14 LUFS for punchy films, -16 for calm. One client wanted far quieter. Start there and follow the user.

Free sources: Kenney (CC0), Freesound filtered to CC0, Mixkit (use in videos, never redistribute the file), brag's Sascha Ende tracks (CC BY 4.0, credit needed), Pixabay effects bundled with media-use. Check the source page again before a public release.

## Motion that is not robotic

**Timing**
- Median move about 0.33 s. Entries about 0.4 s, exits 0.4 s or less and accelerating.
- Neighbours overlap: the next starts when the last is about half done. Gaps are small and uneven (1–3 frames at 30 fps).
- Pick the ease by role. Landings decelerate, exits accelerate, crossings do both. One ease on every tween is the clearest tell.
- Overshoot on fewer than one move in ten, late and small. One visible spring per film.

**Entrances and holds**
- Things arrive by moving, unmasking or focusing, on two or more properties. Fades only help.
- Logos and hero objects shrink into place from oversize. Nothing grows from zero.
- A hold keeps one living thing. HyperFrames' own guidance differs: landed titles sit dead still. Both agree on no idle floating of the title, so keep the title still and let light, a caret or real product activity live.

**Camera**
- Put the interface in one group and move the group.
- A push is about 1.4× over 0.5 s. A pan is two pushes, not one.
- Sum overlapping camera moves instead of chaining them, so speed never drops to zero between beats.

**Joins**
- Plan each cut as a pair: the last six frames of A with the first six of B, sharing one object, position or direction.
- Cut while things are moving. B opens already in motion.
- The strongest join is an effect that becomes the next scene's ground.
- Real motion blur from sub-frames, one blur style per film.

**Beat**
- Only a few big hits land on the grid. Everything else flows between them. For music-led films, move the picture to the track's grid, never cut the track.

These disagree and are choices, not laws: launch-video-skills locks the camera while a value counts and bans word-by-word text; motionmaxxing staggers words at speech rhythm.

## Slop tells

- **Page thinking**: headline left and card right, kicker above title, corner labels, counters, timecodes. Test: would this frame pass as a slide?
- **Vague interface**: generic rounded cards, invented numbers, skeleton bars.
- **Equal weight**: every feature gets a beat. Pick one true thing.
- **Emptiness as taste**: a small card on a void.
- **Web-footer ending**: logo, tagline, button and URL held for seconds.
- **Interchangeable idea**: cover the logo, and it could be a competitor's film.

**Bans create the next slop.** motionmaxxing told models "no slides, be bold" and got a new sameness: cropped giant words, colour floods between every beat, a dot that becomes the logo. Its autopsy traced faults to its own wording. So a versatile skill states judgments and ranges, asks where a choice came from, and keeps no house look.

## Process

- **Critics saying SHIP is not the end.** motion-video-kit's client found nine more faults after it. Show the user early.
- **Never score out of ten.** Describe each frame, then list what is broken, what is weak and what is polish.
- **Build the hardest moment first**, not scene one.
- **Keep a taste log**: date, film, the user's words, the narrowest lesson.
- **Offer versions side by side** instead of defending one.
- **Measured motion energy is a question, not a gate.** Too little and too much both failed.

## Adopt

| Adopted in han-reel | From |
|---|---|
| HyperFrames replaces the home-made engine | brag, motionboard |
| 4–8 s test of the hardest moment, shown to the user before the full build | motionmaxxing, the user's feedback |
| Eases by role, overlap, hits against flow, handoff pairs | motionmaxxing, hyperframes |
| 3 recorded tracks under one picture; the user picks | motion-video-kit |
| Effect screening and in-band levels | motion-video-kit |
| Ranked notes instead of 1–10 scores | hyperframes |
| Taste log | motionmaxxing |
| Gemini as an optional second opinion | gemini-video, with ghost-editor's warning |

Left out: fixed shot recipes as a default, the 25-item ban list as a gate, and synth scores. Each would narrow the skill or bring back what the user rejected.

## Reference sites

Checked 2026-12-22. Both are used through `skills/han-reel/reference/INSPIRATION.md`.

**[What Ships](https://whatships.com/)** is an independent, curated directory of launch films posted on X.

- `https://whatships.com/search-index.json` (2.35 MB, no sign-in) held 4,406 films, 135 tools and 17 studios. Each film has a name, page, author, category and poster image. It also offers an MCP server, which han-reel does not need.
- The text describes products, not styles: "stop motion" 0 hits, "playful" 3, "calm" 8. Test agents searching it by subject offered mostly calendar apps for a calendar product.
- The posters fill that gap. Twelve downloaded in about a second and showed clearly different looks side by side. They say nothing about movement.
- Films belong to their owners. Its terms ask for credit to the product, the company, the What Ships page and the original post, and it is not a download service.

**[motionboard](https://github.com/krisyangdev/motionboard)** (MIT, read at commit `c9bbe62`) holds 120 HyperFrames shot recipes: openings, product reveals, features, transitions and endings.

- Many rebuild shots from Apple, Linear and Figma films, and its quality bar is matching the preview exactly. Its NOTICE says the original films belong to their owners.
- That makes it a good place to learn how a hard shot is built, and a poor source of ideas.

## Not checked

- No project publishes a controlled comparison for its current version.
- motionmaxxing's numbers come from short SaaS moments decoded by a model and one person's taste.
- Nothing here was run except reading the code and docs.
