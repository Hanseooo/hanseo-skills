# han-toon

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Makes animated toon shorts for TikTok and Reels: a tiny anime movie with a real place, a real plot and characters people care about, written, designed, animated and mixed in code. You record the voices with Fish Audio and make the calls. The agent does the rest.

![Six approved characters, then the same six in solid black and without their gear](reference/look/cast.jpg)

## Where this sits

On its own. It takes an idea, or an approved story, to a finished 1080x1920, 60 fps MP4. `/han-reel` is the one for product films and motion graphics.

## The problem

Ask an agent for an animated short and the ideas can be good, but the film falls apart: a robot voice, stiff bodies in five different styles, captions over faces, and no moment where you get to say "not like that" before it has built everything.

## How han-toon solves it

- **A ready engine.** Ink outlines, toon light, big painted faces, posable bodies, motion blur, captions and speech bubbles that follow whoever is speaking.
- **A grey dummy, not a sample film.** Nothing to copy, so every film gets its own cast and place.
- **Voice first.** The recording sets the clock. New takes re-time the picture, mouths, captions and sound.
- **You approve early.** Story, then designs and script, then the hardest few seconds. You add the music to the finished film.
- **It checks itself.** Characters are tested in solid black, without gear and at phone size. The film is reviewed from the finished MP4.
- **Free to break the rules.** The story shape and acting notes are tools. The only hard limits are yours and a short list in [SKILL.md](SKILL.md).

## When not to use it

- Product launches, app demos, charts or animated type.
- Realistic people or live footage.
- When you need it in minutes. A two-minute film is a lot of animation.

## Install

```
npx skills add Hanseooo/hanseo-skills
```

Or clone the repo and link or copy the folder:

- **Claude Code:** `~/.claude/skills/han-toon`
- **Codex:** `~/.agents/skills/han-toon`

Update later with `git pull`.

You also need Node 22 or newer, ffmpeg, Google Chrome, and Python 3 with numpy and scipy. The setup script tells you what is missing.

## Use

```
/han-toon a boy whose dad plays the monster at the town show
```

Or give it a story file, or a finished voice recording. Say how free it may be. "Go crazy" is a good answer.

## FAQ

**Can it make the voice?** It writes a script with a direction on every line, ready to paste into Fish Audio. You pick the voices and save the files.

**Blender?** Not needed. Everything is built in code. It can load GLB models if you have some.

**Has it been tested?** The engine and tools have been run end to end with the dummy. A whole film made through the finished skill has not been done yet.

## What it deliberately is not

- A template that turns every idea into the same video.
- A promise of views.
- A promo tool. It keeps product names out unless you ask.

## License

[MIT](LICENSE). The bundled Fredoka One font is under the [SIL Open Font License](template/assets/fonts/OFL.txt).
