# Voice and effects

## The script

`docs/SCRIPT.md` has one heading for each voice, with:

- **Voice to pick**: age, pace, texture and what this person is trying not to show. The user chooses from Fish Audio's library, so describe what to listen for.
- **One code block** to paste whole, a blank line between lines, each opening with a direction in square brackets: `[small, proud, trying not to cry] He came home late again.`

Direct what the person wants, with something under it. "Pretending it is fine" acts. "Sad" does not. Change the direction when the thought changes, and give the first line, the flip and the last line three takes. Sounds such as `[sighing]` and `[laughing] Ha ha.` work. These are the `s3-pro` model's square brackets. Check Fish Audio's current docs if they do not work.

Tell the user to save each voice as `assets/voice/raw/<who>.wav`, or a single line as `assets/voice/takes/<line id>.wav`, which wins over the block. If they post from an account that sells something, tell them Fish Audio's free plan is for personal, non-commercial use and to check the current plan page.

`toon.mjs voice` cuts the blocks into lines, trims them and measures them, and the whole film re-times itself. Silences belong to the film: set them in `LINES`. If the user has set `FISH_API_KEY` and asks you to make the voice with it, call Fish Audio's API and save into the same folders. Read the key from the environment and never print it.

## Effects

Ask of every sound: **what on screen made that?** Half of the joke is a sound that is too big, too small or late. Layer a big hit from a crack, a body and a low thump. Give each place its own air. Leave a real hole before the flip.

`src/sound.js` takes files from `assets/sfx` and sounds the mixer makes itself (listed there). Freesound, Kenney and Pixabay have more.

## Mood sounds

These do the job a score would do, one moment at a time: a choir swell when something is blessed, a low drone or a heartbeat before danger, a riser into a hit, a sting on a reveal. Each has a start, a reason and an end. Leave most of the film to voices, effects and the air of the place.

Use real recordings from the sources above. Check the licence on each sound's own page and write title, maker, page and licence in `assets/CREDITS.md`.

## Music

The user adds it, so leave `SONGS` and `MUSIC` empty. `toon.mjs mix` then makes one track, `voice.wav`, with the voice on top of the effects at -14 LUFS. Write `docs/MUSIC_CUES.md`: the times where a song could start, stop dead, come back and hit, with a few words on the feeling of each stretch.

Only if the user asks for a song in the film: offer three from different genres, give each an arc in `MUSIC`, stop it dead for the silence, and credit it as above. The mixer dips it under the voice and makes one file for each song.
