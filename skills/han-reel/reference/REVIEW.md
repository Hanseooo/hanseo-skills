# Review

One pass before each time the user sees the film. The user is the judge. This pass removes what they shouldn't have to point out.

## Look
Stills show layout and hide motion, so look at both, taken from the rendered MP4.
```
ffmpeg -v error -y -i renders/picture.mp4 -vf "fps=2,scale=480:-1,tile=5x6" -frames:v 1 review/overview.jpg
ffmpeg -v error -y -ss <t> -i renders/picture.mp4 -vf "scale=480:-1,tile=5x6" -frames:v 1 review/strip_<t>.jpg
```
The second is 30 consecutive frames. Make one for every handoff and every cut.

## Ask
**Overview**
- Could any frame pass as a slide or a web page section?
- Does frame 0 already show something worth watching?
- Does it read at phone size (scale to 360 px wide)?
- Is the interface real, with true copy and numbers?

**Strips**
- Does the spacing between frames change? Even spacing is the robotic look.
- Is something always moving through each join?
- Does anything pop, double, vanish or cross text the viewer is reading?
- Do blur and travel agree in direction?

**Whole film**
- Does any entrance, curve or transition repeat until you can predict it?
- Which moment would someone describe to a friend? If none, that is the first note.

## Write notes, not scores
`review/notes.md`, each with a time and a cause:
- **Broken**: glitches, unreadable lines, wrong facts, blank frames. Fix all before showing.
- **Weak**: works but is ordinary. Fix the worst one or two, then show.
- **Polish**: mention to the user or leave.

One pass, one round of fixes, then show it. Further rounds follow what the user says.
