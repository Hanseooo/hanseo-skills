# Agent Operating Contract

This file governs how agents must behave when working on the `hanseo-skills` repo.

## Structure rules

- Skills live in `skills/<name>/` — one folder per skill
- Each skill must have `SKILL.md` (machine-readable instructions) and `README.md` (human/install docs)
- No category subfolders until ≥4 skills share a domain; then introduce `skills/<category>/<name>/`

## Anti-drift rules

- Adding a skill → update root README skill table in the same commit
- Renaming or removing a skill → update root README; fix any CONTEXT.md terms introduced for it
- Adding a domain term → update CONTEXT.md in the same commit
- `AGENTS.md` mirrors `CLAUDE.md` exactly — edit one, edit the other in the same commit

## Skill verification rules

- Before proposing a change to a skill's rules → read `.agents/skill-design-lessons.md`, and add a lesson when the owner corrects a proposal

- Before committing a new skill, or a change to an existing skill's rules, prohibitions, or process steps → run the `superpowers:writing-skills` RED/GREEN cycle with subagents: baseline scenarios without the skill (new skill) or with its current version (a change), then the same scenarios with the new version. A baseline that shows no failure means no change. Subagents are pre-authorised for this; no need to ask
- Record the rationalizations the baseline produced — they are what the skill's wording has to defeat
- Not required for README, install docs, or wording changes that do not alter behavior

## Install guide rules

- Root README shows the general install pattern and links to each skill
- Each skill's `README.md` must have an `## Install` section with its specific command
- New skill README → start from `.agents/skill-readme-template.md`. Every section there is required except `## FAQ`, which is for skills that derive from or sit near something the reader already knows
- Install command format: `npx skills add Hanseooo/hanseo-skills` (whole collection) — individual skill installs are documented in each skill's own README

## Invocation classification

- Every skill must be classifiable as user-invoked or model-invoked — see `.agents/invocation.md`
