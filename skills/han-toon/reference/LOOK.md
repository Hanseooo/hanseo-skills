# Look

A toy world drawn in ink: chunky rounded shapes, a thick navy outline, flat bright colour in three steps of light, soft shadows, and enormous painted faces.

`look/cast.jpg`, `look/sheet.jpg`, `look/sheet-animal.jpg` and `look/pair.jpg` are approved designs. `look/film-*.jpg` are finished films, one picture every three seconds: see how the colour turns with the story. They are the bar to beat, not designs to reuse. Their fists have fingers. New characters have block hands.

## A character

- **One idea each**, readable in solid black: a shape, a height, a slouch. Vary the build between people before you vary the clothes.
- **Human or animal heads.** What they do for a living, their power and their tools are things they wear or carry. In a story from a game or brand, that gear is the source's own, worn from the first shot. Add it to `userData.gear`, so the sheet can take them away and ask whether the person is still there.
- **Block hands.** Roblox-like bodies: one blunt block at the end of each arm, no fingers or thumb. `fist` builds it. Props sit against the hand, and the arm does the pointing.
- **Three main colours**, and one that nobody else in the cast has.
- **Something that is wrong with them**: a plaster, odd socks, a cap that is too big. That is what people remember.
- **Faces for this story**, not a standard set. The dials are at the top of `src/engine/face.js`. Eyes, lids and brows are separate, and `l` or `r` changes one side only. Uneven faces are funnier and sadder than even ones.

`person(body, head)` in `src/engine/body.js` gives you a person of any proportion with hands and feet that go where you put them. Its options are listed above the function. Hang clothes, hair and ears on `userData.torso` and `userData.head`. A creature, a crowd or a monster can be any three.js Group: it only needs `pose` and `face` in `userData` if a shot uses them.

The sheet asks four questions: solid black, no gear, phone size, and does the pose say who they are with no words? Fix a no before showing it.

## A place

- Give each place **its own sky, light and fog** (`DAY` in `src/engine/stage.js` lists the fields). A cut should be felt before it is read. A shot's `light(t)` turns it during the story.
- **Put the people in front of a colour they are not wearing.** Darkest dark and brightest bright go where the eye should be.
- **Three depths**: something close and out of the way, the stage, and a far world that is bigger than this story.
- **It lives when nobody is acting**: washing, birds, a flickering sign, a neighbour with their own problem.
- Build from the shapes in `src/engine/kit.js`: `box`, `ball`, `rod`, `cone`, `ring`, `tube`, `slab`, `lock`, `word` for 3D letters, `paint` for anything drawn on a canvas. `add` gives them ink. `models` loads GLB files.

## Words on the picture

Captions show a few words at a time, one of them yellow, clear of the apps' buttons. The teller gets captions, people on screen get bubbles. Keep faces out of the caption's band.
