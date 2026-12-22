# Sound

You cannot hear. You can measure whether sound is loud, late, boomy or masked, and only the user can say whether it is good. So measure the faults and give the user an easy choice.

## Music: recorded, and picked by ear
1. Gather 5–8 recorded tracks that fit the brief's feeling and vary in genre. Sources, in order:
   - the user's own file
   - `media-use` (large catalogue; needs the user's free HeyGen sign-in)
   - Mixkit, Pixabay, Free Music Archive
   - brag's `assets/music`, if installed (CC BY, credit "Music: Sascha Ende, ende.app (CC BY 4.0)")
2. Record each track's source URL and licence in `assets/CREDITS.md`. Read the licence on the source page.
3. `sound.py scan <files>` lists each track's lifts and last hit. Set `from` one of two ways:
   - **reveal-led**: a lift lands on the film's biggest hit: `from = lift − hit time`
   - **ending-led**: the last hit lands on the end card, so the track finishes by itself
4. Mix 3 tracks under the same picture and let the user choose. Take them from at least two composers and two genres, because one series gives three versions of one choice. Name them by feel, not by quality.

Play the track unbroken. When a hit misses, move the picture. Once a track is picked, `hyperframes beats <file> --json` gives its grid for the hits.

If every track is rejected, ask for one song the user likes and search for its tempo, instruments and mood.

## Effects: recorded, few, caused
- Every effect answers "what on screen made that sound?" Write it in `why`.
- 3–6 effects suit 10 seconds. Silence is allowed.
- Match the thing on screen: paper for cards, air for a fast pass, a click for a button or cursor that is visibly pressed. A digit that turns or a word that lands usually needs no sound. Vary the file when an action repeats.
- Sources: `media-use/audio/assets/sfx`, brag's `assets/sfx` (Kenney, CC0), Freesound filtered to CC0.
- `sound.py fx <files>` flags boom, hiss and length. Swap flagged files unless the moment wants that quality.
- `lift` is dB above the music in the effect's own range: 2–4 for detail, 5–8 for the hero hit.
- If the user dislikes an effect, replace it with a cleaner one. A missing sound is noticed too.

## Voice, when asked for
Use the user's chosen voice service, or `media-use`. Before generating, tell the user what it will spend. Test the tightest line on 2–3 voices. Generate one take per line and place it in `sound.json` under `voice`; music ducks by itself. Find cut points with `ffmpeg -i take.wav -af silencedetect=n=-35dB:d=0.15 -f null -`. Speech sets the picture's timing.

## Mix
```
python <skill>/scripts/sound.py mix        one MP4 per track in renders/
```
The header of `sound.py` documents `sound.json`. -14 LUFS suits a punchy social film, -16 a calm one. Fix any line marked CHECK.

## A second listener, optional
Gemini can listen to a file. It catches gross faults and is inconsistent about taste and exact times. It sends the film to Google, so offer it and wait for a yes. Check each thing it reports against the file.
