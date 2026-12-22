---
name: han-reel
description: Use when the user wants a motion-graphics film made in code - a launch video, product reel, showreel, promo, sizzle, feature teaser, animated explainer or social ad for a product, URL or idea - or wants the motion, music or sound effects of one redone because it feels robotic, linear, generic or like AI slop.
---

# Han reel

You direct and build. The user's eye and ear decide. Show moving picture with sound early, and spend effort where they react.

HyperFrames renders the film: HTML and one GSAP timeline, drawn frame by frame. Its own skills (`hyperframes`, `hyperframes-core`, `media-use`) hold the engine's rules, and this skill holds the direction. If they are missing, ask the user to run `npx hyperframes skills`.

`<skill>` below is this skill's folder. `python` is any Python 3 with numpy and librosa (on Windows often `py -3.x`).

## 1. Brief
Read `~/.han-reel/taste.md` if it exists: what this user liked and rejected in earlier films. If `~/.han-reel/brands/<brand>.md` exists, its answers fill the brief.

```
sh <skill>/scripts/init.sh videos/<distinctive-slug>
```
Fill in `brief.md` from the request, the product's site and its code. Ask for what is still missing in one round.

Done when every row has an answer or a named default.

## 2. Real material
```
npx hyperframes capture <url> -o assets/site --skip-vision
```
This saves screenshots, fonts, colours, icons and the visible text. For an unreleased product, take them from its code and design files. Rebuild the interface from the real thing, with its real copy.

For a reference film, study its frames and cuts and write down its grammar: pace, joins, camera, type, sound. Use the grammar. Its content, characters and signature images stay theirs.

## 3. Idea
Write `docs/shotlist.md`:
- **One sentence**: the single true thing this film makes someone feel or understand.
- **Handoffs**: how each scene becomes the next, and what carries over (`reference/MOTION.md`).
- **Shots**: time, exact words on screen, what moves and why, where the hits are.
- **The hardest moment**: the one the film depends on.

Draft three different ideas before choosing. The first is usually the one everybody has. Compare them with the taste log and with this user's last film, so films don't repeat each other.

Send the user a short summary and wait for their OK. If they already approved the idea, or asked only for a fix, go on.

## 4. Test clip
Build only the hardest moment, 4-8 seconds, following `reference/MOTION.md`:
```
npx hyperframes check
npx hyperframes render -q draft -f 60 -o renders/picture.mp4
```
Put three different tracks under this same picture (`reference/SOUND.md`). Do one pass of `reference/REVIEW.md`.

**Show the user the clips now.** Ask two things: does the movement feel right, and which track?

Done when the user has reacted. Rebuild the moment if they dislike it, because a full film built on a rejected test is wasted.

## 5. Full film
Build the rest around the approved moment. Render a draft, do one review pass, fix what is broken, and show it. Repeat on the user's notes.

For another format, lay the scenes out again for that frame.

## 6. Deliver
```
npx hyperframes render -q delivery -f 60 -o renders/picture.mp4
python <skill>/scripts/sound.py mix
```
Look at the final through one last overview and its strips. Report the file path, length, loudness, music credit and licence, anything you know is imperfect, and that you judged the sound by measurement, not by ear.

## Taste log
Each time the user reacts, add an entry to the top of `~/.han-reel/taste.md`. Keep it there and not in this skill's folder, which updates overwrite.

`- **<date>, <film>, <motion | sound | idea | process>.** "<their words>" Lesson: <the narrowest one that fits>.`

Record likes as well as dislikes. A lesson covers the case it came from: "no mouse click when a clock digit changes", not "no clicks". It becomes a general rule when the user says so or it comes up again.

To reuse a brand, save the filled brief as `~/.han-reel/brands/<brand>.md`.

---
Changing this skill? Read `docs/DESIGN.md` first.
