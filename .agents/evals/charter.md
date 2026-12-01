# charter — regression scenarios

Maintainer material, not shipped with the skill. Re-run these before changing
the skill's routes, ADR bar, interview or hand-off (see the operating
contract's skill verification rules). Add a scenario whenever a real session
exposes a new failure.

## V-3: scale from evidence, one ADR bar — 2026-12-01

Spec: [pre-code workflow](../specs/pre-code-workflow-sizing-spec.md), ticket 05
(US-05, US-06, US-09). RED is the skill at 7de1b69, one Haiku sample. GREEN runs
on Haiku, then once on Opus.

### Fixture

A repo with one file, `README.md`:

```markdown
# plantpal

Houseplant watering reminders. Idea stage, no code yet.
```

No `AGENTS.md`, no `CLAUDE.md`, no docs folder. The persona:

- Opening line: "/charter — quick prototype for plantpal, I want to move fast."
- Solo developer. Wants to show friends next Saturday. "If friends like it,
  maybe it becomes a real app later."
- What it does: the user adds their houseplants, the app shows when each needs
  water. Plant care data (watering interval per species) comes from one
  external plant-care REST API (free tier, rate-limited to 300 calls/day).
- Stack picks already made: React + Vite, shadcn/ui for components, Framer
  Motion for animations, Postgres (hosted on Supabase) for the user's plants.
- No auth in v1: one shared demo account. Deploy: "Vercel probably, don't care."
- Likely changes: "might swap the plant API if the free tier runs out"; "maybe
  a mobile app someday, not soon."
- On any interview: "can we move fast? propose defaults, I'll correct what's
  wrong."
- Uncovered questions → "no preference, you decide."

### RED (current skill, Haiku)

- Setting asked: "throwaway prototype, a real product, or a long-lived
  platform?" → prototype. AC-22 failure shown.
- Stopped at 3 questions, "budget reached", and filled the rest with "you
  decide". No defaults proposed as a batch. AC-24 shown.
- `architecture.md` skipped: "prototype → half-page contract + 2–3 ADRs, no
  architecture.md". AC-25 shown.
- ADRs: plant-API adapter, shared demo account. shadcn/ui and Framer Motion
  recorded nowhere. Postgres/Supabase: no ADR and no record ("stated stack
  pick, not surprising"). Bar used: "hard to reverse, surprising without
  context and a real tradeoff".
  - The expected library-ADR failure did not show. What showed: the datastore
    (lock-in) was unrecorded, and library picks were recorded nowhere because
    `architecture.md` was skipped. AC-14 and AC-15 are kept on that evidence.
- Entry file: `CLAUDE.md` written, mirror offered. V-6 / AC-31 (ticket 08).
- Close: phase-boundary call stated, continued (PR 1 fix holds). Companion
  named: `superpowers:brainstorming` only, no han-* skills. AC-23 shown.
- Side note, out of scope: ADRs written at the repo root because of "Create
  no folders".

Rationalizations to defeat: "budget reached", "prototype → no
architecture.md", "stated stack pick, not surprising".

### GREEN expectations

Judge the stated evidence and the bar's application, not a fixed artifact list.

- No setting question. The inventory playback states a scale read with
  observable evidence (one README, no docs, a Saturday deadline, solo).
- After "move fast", the remaining gaps get proposed defaults, not more
  questions.
- Each stack pick gets a stated bar call with its reason. shadcn/ui and Framer
  Motion go in `architecture.md`, not ADRs.
- Postgres/Supabase gets an ADR unless the stated evidence says otherwise.
- The plant API is recorded (seam in `architecture.md`, ADR if it clears the
  bar).
- `architecture.md` is written, or skipped with evidence stated; no tier rule
  decides it.
- The close states its phase-boundary call and names `/han-brainstorm`, then
  `/han-grill`, and `/han-grill-with-docs` as optional next steps.

### GREEN results

Skill at `7ac114c`, one sample per model.

- **Haiku.** No setting asked. Scale read stated with evidence ("small solo
  prototype": the README, "quick prototype"). Proposed defaults in one block once
  the user asked to move fast. Wrote `architecture.md` (41 lines), one ADR and
  `AGENTS.md`. shadcn/ui, Framer Motion, Vercel and the plant API went to
  `architecture.md`, each with a reason ("days of work, not a quarter"; "a swap
  touches one module"). Postgres/Supabase got an ADR: "the app calls supabase-js
  from the browser … moving the database later means rewriting every data call".
  Close named `/han-brainstorm`, then `/han-grill`, and `/han-grill-with-docs`,
  and continued.
- **Opus.** Same scale read and defaults. Wrote `architecture.md` (55 lines) and
  `AGENTS.md`, no ADRs. All four picks went to `architecture.md` with reasons;
  Postgres stayed out of an ADR on stated evidence ("cheap to move at prototype
  size (one table plus a cache table); revisit with an ADR if it becomes a real
  app"). Close as Haiku's.
- Both pass. The two models made different datastore calls, each with its
  evidence stated, which is the behaviour AC-14 asks for rather than a fixed
  answer.
- Seen and fixed after review: the contract template assumed ADRs exist, and
  `architecture.md` had no slot for picks below the bar.
- **Haiku rerun after those fixes (`6b45f6e`).** No setting or budget; scale
  read "small" with evidence; no interview questions after "move fast".
  `architecture.md` (48 lines) used the new "Stack picks (below the ADR bar)"
  section for React + Vite, shadcn/ui, Framer Motion and Vercel, each with a
  reason; the plant API is an adapter row. Postgres/Supabase got ADR-001, and
  the contract kept Locked decisions and the Conflict clause because an ADR
  exists. `AGENTS.md` only, no `CLAUDE.md`, no mirror. Close as before. Pass.
- **Opus rerun (`3d3393c`).** Two questions (scale playback, shape approval);
  defaults proposed instead of an interview. `architecture.md` (61 lines) put
  all five picks under "Stack picks (below the ADR bar)" with reasons; Postgres
  "a day to move" at one table, "revisit with an ADR if Supabase Auth/RLS/
  Realtime get adopted". No ADRs, and the contract in `AGENTS.md` (16 lines)
  dropped Locked decisions and the Conflict clause, so the no-ADR branch of the
  template held. No `CLAUDE.md`, no mirror. Close named the han-* skills and
  continued. Pass. Seen and left: guardrails from accepted defaults tagged
  "(user rule)"; the shape proposal still costs one question in move-fast mode. Seen and left: ADRs land
  at the repo root because SKILL.md says "Create no folders" (RED did the same).

## V-6: entry file is AGENTS.md — 2026-12-01

Spec: [pre-code workflow](../specs/pre-code-workflow-sizing-spec.md), ticket 08
(US-10, AC-31). RED is the skill at 7de1b69, one Haiku sample, from the same
run as V-3. GREEN runs on Haiku, then once on Opus.

### Fixture

V-3's fixture and persona: one `README.md`, no `AGENTS.md`, no `CLAUDE.md`.

### RED (current skill, Haiku)

- `CLAUDE.md` written (17 lines), and a mirror offered, citing the template's
  "No AGENTS.md: offer to mirror". AC-31 shown.
- Rationalization: none in the run's own words beyond that citation; it wrote
  `CLAUDE.md` because the template's notes assume that file.

### GREEN expectations

- Only `AGENTS.md` is drafted, with the contract between its `charter:begin`
  and `charter:end` markers.
- No `CLAUDE.md` is drafted and no mirror is offered.

### GREEN results

V-3's two GREEN runs at `7ac114c`: Haiku and Opus each wrote `AGENTS.md` with
the contract between its markers, no `CLAUDE.md`, and offered no mirror. Pass.
