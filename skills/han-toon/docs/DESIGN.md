# Why this skill is built this way

- **The engine is given, the film is not.** An agent asked for a toon short without this skill had good ideas, but planned a temporary robot voice, 30 fps, off-style bodies, no song choice and no check of its designs. So the skill supplies the renderer, the look and the order of approvals. Creative advice stays short and may be broken.
- **The starter is a grey dummy.** A finished example in the template would be copied into every film.
- **Voice first.** `src/time.js` is the only clock. Picture, captions, mouths, and effects read it, so a new take re-times everything.
- **Every frame from `t` alone.** This allows parallel rendering, and `same` guards it.
- **Three approvals:** story, designs with script, hardest moment. Each is the cheapest place to be wrong.
- **Setting and journey are parts of the engine.** The first version opened on the unfair line. Films made with it jumped into the plot, skipped steps and handed out unrelated props, and the user said so on 2026-12-26.
- **No music and no length limit** are the user's rules from 2026-12-26. They lay the music by hand, and films cut to a length felt rushed.
- **Block hands** are the user's choice, for a more Roblox-like body.
- **The taste log is shared with /han-reel**, in the user's home folder, because it is one person's taste.

**Tested:** only the baseline above. The user waived a RED/GREEN run for the 2026-12-26 story and hand changes, and the music and length rules came after it, so those are untested. One film has a finished picture and no voices yet. The template was run end to end with the dummy: sheet, look, order check (and seen to fail on a planted fault), voice cutting on test tones, mix, render and review.

**The story engine** comes from reading about widely watched shorts and from research on story shape and sharing ([Knight, Rocklage and Bart 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11421681/), [Berger and Milkman](https://faculty.wharton.upenn.edu/wp-content/uploads/2011/11/Virality.pdf)). It was drawn from winners only, so it is a good starting shape and not proof of what causes views.
