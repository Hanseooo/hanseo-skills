# han-reel

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Makes motion-graphics films in code: launch videos, product reels, teasers, animated explainers. The movement speeds up, overlaps and settles the way hand-keyed After Effects work does, the music is recorded, and you choose the track by ear.

## Where this sits

It directs [HyperFrames](https://github.com/heygen-com/hyperframes), which renders HTML and a GSAP timeline to video. It needs the HyperFrames skills and stops to ask for them if they are missing.

It replaces a workflow built on Lukas's [Motion Reel Kit](https://www.weekly10x.com) and shares its opening steps (brief, real brand material, a shotlist you approve). The text and scripts are new. Ideas on motion timing and music choice come from [motionmaxxing](https://github.com/Tejashmakwana/motionmaxxing) and [motion-video-kit](https://github.com/echris6/motion-video-kit). Reference films come from [What Ships](https://whatships.com/), and techniques for hard shots from [motionboard](https://motionboard.app/).

## The problem

The first film made with the earlier workflow went through seven rounds with an AI critic and scored 8 or more on everything. The person who asked for it said it was "too linear and robotic", that it "follows the beat", and that the audio "sounds like ai slop". They had also waited through every round before seeing a frame.

Three habits caused it. Everything moved with the same curve and landed on a beat. The music and effects were synthesized in code. And an agent that cannot hear, and judges motion from stills, was the one deciding when the film was good.

## How han-reel solves it

**You see a clip first.** The agent builds the hardest 4-8 seconds, with sound, and asks for your reaction before making the rest.

**You choose between ideas that differ.** The agent sets aside the film anyone would make and offers three others, built from what you tell it. The obvious one stays available as the safe option.

**Scenes hand over to each other.** Each scene is planned as an object that turns into the next one. Curves are chosen by what a move does, moves overlap, and only a few big moments land on the music.

**You pick the music.** Three recorded tracks go under the same picture at the same loudness. Effects are recordings too, and each needs something on screen that causes it.

**It remembers.** Your reactions go into `~/.han-reel/taste.md`, which the next film reads first.

## When not to use it

- **You want something quick with no back and forth.** Use `/brag`.
- **You are editing footage.** This makes graphics. Use a video editor or a footage skill.
- **You need animation inside an app or website.** Use a frontend skill.
- **You need photoreal or filmed scenes.** Use a video generation model.

## Install

Via the [skills.sh](https://www.skills.sh) CLI (works for Claude Code and other
supported agents):

```
npx skills add Hanseooo/hanseo-skills --skill han-reel
npx hyperframes skills
```

Or clone the collection and reference this skill's folder directly:

```
git clone https://github.com/Hanseooo/hanseo-skills
```

- **Claude Code:** clone into `~/.claude/skills/han-reel` (use
  `skills/han-reel/` as the skill root).
- **Codex, opencode, Antigravity CLI, or others:** clone anywhere and load
  `skills/han-reel/SKILL.md` per that tool's own custom-instructions/skill
  mechanism, or paste `SKILL.md`'s contents into the session.

Update later with `git pull` (or re-run `npx skills add`).

You also need:

- Node, and `ffmpeg` with `ffprobe`
- Python 3 with `numpy` and `librosa` (`pip install numpy librosa`), for the sound mix
- On Windows, Git Bash
- A few GB of free disk while rendering

HyperFrames collects pseudonymous usage data. `npx hyperframes telemetry disable` turns it off.

## Use

```
/han-reel a 20 second launch video for https://example.com
/han-reel a 9:16 teaser for this repo, with the pacing of <link to a film you like>
/han-reel the motion in videos/launch feels stiff, redo it
```

You answer one round of questions and choose an idea. If you gave no feel to aim for, you can send a film you like, look at three, or say "surprise me". You then get a test clip in three versions, one per music track. Say what feels off and which track you like, and the full film follows.

The best thing to tell it is why you made the product, or the moment someone needs it. Ideas start there.

The more specific your reaction, the better the next version. "The card lands too softly at 0:03" helps more than "make it pop".

**Music credit.** Some free tracks need a credit line when you publish. The agent records each source and licence in the project's `assets/CREDITS.md`. Check it before a public release.

## FAQ

### How is this different from `/brag`?

Both render with HyperFrames. `/brag` reads your project and gives you a finished video with little input. han-reel takes longer and asks for your reaction, and suits a film where the idea, the movement and the music matter.

### Can the AI hear the music?

No. It measures loudness, timing and frequency, which catches faults. It cannot tell whether a track is good, so you choose.

### What does it cost?

Your time for one round of questions, one idea to approve and a clip to react to. Rendering is local and free. A paid voice service is used only if you ask for one.

## What it deliberately is not

- Not a house style. It holds timing and process, and no fixed look.
- Not an AI video generator. Every frame is drawn by code.
- Not a music generator.

## Changing it

[docs/DESIGN.md](docs/DESIGN.md) records what was tried, what failed, and what is still a guess. Test the sound script with `python -m pytest test_sound.py` from `scripts/`.

## License

[MIT](LICENSE)
