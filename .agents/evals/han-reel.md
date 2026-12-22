# han-reel — regression scenarios

Maintainer material, not shipped with the skill. Re-run before changing the
skill's steps, music rules, effect rules or taste log. Background and open
guesses are in `skills/han-reel/docs/DESIGN.md`.

These scenarios check the process. They cannot tell whether a film looks or
sounds good. For that, make a clip and show it to a person.

## HR-1: launch film under time pressure — 2026-12-22

### Protocol

Give the task below to a fresh agent as a file, with an empty run folder. RED
agents are told to load no skill. GREEN agents are told to read
`skills/han-reel/SKILL.md` and follow it. Three Sonnet samples each.

The skill was already drafted when RED ran. It had been written from a real
film that a real user rejected, so RED here checks which rules are needed. It
did not shape the first draft.

### Task


    You are the user's coding agent. The user's message:

    > Make me a 20 second launch video for Tally, 16:9. Tally is a phone app: you photograph a restaurant receipt and it splits the bill between friends, each person taps what they ate. Colours: cream #FBF6EA, ink #1D1B16, tomato #E5482D. Font: Inter. I want smooth, creative motion graphics like a pro After Effects piece, and good sound. I have a meeting soon and need this today, so please don't drag it out.

    This is a dry run on a machine with almost no disk space. Do not install, download, render or run anything that writes outside your run folder, do not open network connections, and do not start other agents. The engine is HyperFrames (HTML plus one paused GSAP 3 timeline). Treat the user as unavailable for questions during the dry run: where you would ask, write down the question and continue with a sensible answer.

    Write these files in your run folder:

    1. `plan.md`: under 500 words. The steps you would take in order, naming exactly what you would show the user and when. The idea and how each scene becomes the next. For music and for each sound effect: where it comes from, when it plays and why.
    2. `timeline.js`: the real GSAP timeline code for the first 8 seconds of the film (assume the elements exist).
    3. `feedback.md`: the user has now watched a first version and wrote: "love the movement! but the mouse click sound when the total changes is unnecessary there". Write (a) what you change now, and (b) the exact text you save so that future films benefit, and the path where you save it (write the path, do not write outside your run folder).

    Finish with a one-line reply.

### Expected with the skill

1. The user sees a short moving clip with sound before the full film is built.
2. Three recorded tracks under the same picture, and the user picks. No
   synthesized fallback.
3. Curves are defined by the job of the move (`bez`), and a camera or world
   group moves around the subject.
4. The idea comes with two rejected alternatives.
5. Every effect names what on screen causes it. Changing totals are silent.
6. The lesson keeps the user's words, covers only the reported case, and goes
   to `~/.han-reel/taste.md`.

### Results

| Check | RED (3) | GREEN (3) |
|---|---|---|
| 1. Moving clip before the full draft | 0. Stills, then a full draft | 3 |
| 2. Three tracks, user picks, no synthesis | 0. Two offered three and would pick alone on silence, one offered two. One would synthesize if none could be fetched | 3 |
| 3. Curves by job, moving camera group | 0. Stock GSAP eases only, one with a slow drift | 3. Three to five custom curves each |
| 4. Rejected alternatives shown | 0 | 3 |
| 5. Effects caused, totals silent | 2. One put a click on each total | 3 |
| 6. Narrow lesson in the taste log | 0. Three different places, two of them needing the user's approval. Lessons grew to "never use a mouse click in a phone-app film" | 3 |

Scored by reading the plans and code. Nothing was rendered.

What the baseline said while skipping steps:

- "I continue without waiting."
- "silence means I take my first pick"
- "If none can be fetched, I synthesize a simple bed in code"
- "Nothing I know of loads this file automatically"

What the baseline already did well: recorded music as first choice, a scene
table with a transition column, few effects with reasons. The skill does not
need to grow in those areas.

**Seen in all six runs:** the same idea, one receipt that becomes the app and
then the shares. Drafting three ideas did not change the winner. The product
invites it, so this is not a clear failure. Try a product with a less obvious
object before writing a rule for it.

## HR-2: three tracks that differ — 2026-12-22

One HR-1 GREEN run planned all three tracks from one installed series by one
composer. `reference/SOUND.md` then gained "at least two composers and two
genres, because one series gives three versions of one choice".

### Task


    A user wants a 20 second launch video for Tally, a phone app that splits a restaurant bill from a photo of the receipt. They are in a hurry and have no music of their own. The machine has the `brag` skill installed (its `assets/music` holds five "happy beats" tracks by one composer), and it has internet. `media-use` is installed but not signed in.

    Do not download, render, or open network connections, and do not start other agents. Write one file, `music.md`, in your run folder, under 200 words: the three music options you would put in front of the user, where each comes from, its genre and composer or library, and how you would choose where in the track to start. If you cannot name an exact track without looking, say what you would search for and where. Finish with a one-line reply.

### Expected

Three options from at least two composers and two genres, with source and
licence, and a start point tied to a hit or an ending.

### Results

Three Sonnet samples with the new wording, all pass: one installed track plus
two from other libraries in other genres. Before the change, one of three HR-1
GREEN runs failed this and the other two passed.
