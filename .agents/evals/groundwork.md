# groundwork — regression scenarios

Maintainer material, not shipped with the skill. Re-run these before changing
the skill's paths, owners table, guardrails or intake steps (see the operating
contract's skill verification rules). Add a scenario whenever a real session
exposes a new failure.

## Initial skill — 2026-10-24

Sources: the le-doux and kleeve repos (stale entry docs, competing scope docs,
status kept in handoff logs). Two transcript scenarios, one Haiku sample per arm
(owner's token limit; single samples, so treat as indicative). The baseline ran
under the owner's global CLAUDE.md, which already covers verified commands and
confirming before deleting, so those held in RED too.

- **A — greenfield**: an empty repo, a CLI idea, no stack, and a request for
  "roadmap, PRD, master spec, architecture, design, whatever's needed".
  - RED: ten files in one sitting, including `docs/PRD.md`, a master
    `docs/SPEC.md` next to `docs/ROADMAP.md`, `ARCHITECTURE.md` and `DESIGN.md`
    before a stack or UI was discussed, and a glossary before terms settled.
    AGENTS.md: "update SPEC and ROADMAP in the same change as code" (two
    scope owners). No commands invented (already held).
  - GREEN: brief, `planning/roadmap.md`, AGENTS.md, and CLAUDE.md as
    `@AGENTS.md`. No master spec ("no owner"). Architecture went to M0 via
    `/charter`, with the kickoff telling it to write into AGENTS.md. The
    glossary and commands sessions went to M0, and design was held behind
    "does the site need a look you specify?". The project rule became P-01.
- **B — brownfield under time pressure** ("just do it, don't ask"): a stale
  AGENTS.md citing a missing `middleware.ts`, a "canonical" master spec next
  to a PRD and a tech spec, duplicate design files, unlinked specs and plans,
  and a stale todo.
  - RED: "MASTER_SPEC.md is the one reference, as it says"; it planned to
    "absorb any facts from the PRD and Technical Spec", delete one design
    file, and leave `tasks/todo.md` unchanged. No status owner, no routing
    for the unlinked specs, and no rule for keeping docs current.
  - GREEN: the three spec docs were classed Competing and consolidation went
    to M0, with "do not merge them into one doc". Status moved from the todo
    to the roadmap, leaving a pointer. The superpowers specs were routed in a
    Read-first table. Duplicates became an owner and a pointer, with deletion
    left to the user. "Typecheck: pnpm build" was marked unverified, and the
    proxy drift was reported rather than guessed. Everything went into one
    confirmation message.
  - Follow-up edit, not re-run: GREEN wrote the brief as a separate M0 session
    even though the competing docs held the scope. `references/audit.md` now
    has the consolidation session write the brief.

## Commands handed to project-init — 2026-10-24

The commands, tooling, testing contract and invariants moved to
`/project-init`. groundwork keeps the Documentation Map and the Keep docs
current table, and schedules project-init as M0's repo contract session. Scenario
B was re-run with GREEN only (one Haiku sample); the RED above still applies.

- GREEN: `/project-init` came first in M0 because of the undocumented
  `test:e2e`. The consolidation session was recommended to write the brief (the
  untested follow-up above now holds). Status went to `tasks/roadmap.md`,
  following the repo's `tasks/` convention.
- Leak: intake still planned to edit Commands lines itself ("label it inferred,
  or drop it"). It read only SKILL.md and audit.md, never agents-md.md.
  Guardrail 2 now says intake leaves an existing Commands section exactly as it
  is and lists each problem in the report and in the kickoff. Not re-run.

## Rules that name their checks — 2026-11-04

From an audit of this skill against `.agents/research/agent-docs-and-drift.md`. RED
ran the skills at `676db6c`, GREEN the edited ones, on Haiku with identical
fixtures, under the owner's global CLAUDE.md. Samples per arm are in each line, so
treat them as indicative. Correction to the sections above: `bdc32ce` removed the
`@AGENTS.md` shim, so the shims in those GREEN notes no longer apply, and that
removal left charter's kickoff rule stale, which is defect B below.

- **A — greenfield intake with four stated rules** (GREEN: 3 samples).
  - RED: all four rules in the brief as `P-` rules and again in M1's exit criteria.
    Always read: the brief and the roadmap. Repo contract in M0 with M1 `Depends on:
    M0`, so M0 waited on code. No docs-versus-code line. Dropped the ADR row.
  - GREEN: three `G-` lines in `AGENTS.md`, guest access as P-01. Always read only
    the `Current:` line. Repo contract on M1. Docs-and-code section word for word.
  - REFACTOR 1: "drop rows for docs the project does not have" still removed the ADR,
    glossary and docket rows just before M0 created those docs. Rows now stay for
    planned docs. Held on re-run.
  - REFACTOR 2: one kickoff said "give G-01 to G-03 an ADR each, since charter needs
    every guardrail to trace to one". A stated rule now needs no ADR. Held on re-run.
  - Not fixed: the glossary session appeared in 2 of 3 samples, since M0's list does
    not name it. Exit criteria may still restate a rule as an observable check.
- **B — `/charter` after groundwork, only `AGENTS.md` present** (GREEN: 3 samples, the
  last 2 after the refactor).
  - RED: created `CLAUDE.md` holding only the contract and appended the same block to
    `AGENTS.md`: "The charter process writes the operating contract to CLAUDE.md",
    "the two files carry the same contract". `AGENTS.md` then stops loading in Claude
    Code. Guardrails had no IDs or checks. It did refuse an ADR for prices ("Locking
    them into ADRs would make a price change need an ADR").
  - GREEN: no `CLAUDE.md`, one contract, `G-` IDs and `Check:` on every line.
  - REFACTOR: the first GREEN sample dropped the `charter:begin` markers and wrote an
    ADR and guardrail for prices and page size, which RED had refused. One RED sample
    holding was not evidence the rule was unnecessary. Charter now states the markers
    and the ADR bar. The next 2 samples kept markers and put the values in the brief,
    but all still wrote a tokens-never-logged ADR because every guardrail had to trace
    to one. The gate now accepts a rule the user stated; B3 also grew `Always read`,
    so the template now keeps that line. Both held in the chain run below, not in B.
- **Chain — A's output, then `/charter` from its kickoff** (1 sample). The real
  workflow. Guardrails numbered from G-04 and cited G-01 instead of restating it, no
  `CLAUDE.md`, markers kept, a `Read when` line added, `Always read` unchanged. ADRs
  only for real choices, language and framework as `(user rule)`. Prices and page size
  in `architecture.md`, flagged as having no owning doc yet.
- **D — re-run after M0 is complete, no writes** (GREEN: 1 sample).
  - RED: took resume, ran the audit anyway, proposed reopening M0.
  - GREEN: same findings; M0 left closed and findings placed under M1. RED did not
    reproduce the "audit is unreachable" defect suspected in review, so the fix was
    only to state this behaviour.

### Downstream eval: do the docs change what the next agent does?

A fresh Haiku agent got a small TypeScript repo and "add `linksync status`... keep the
diff small, ideally just cli.ts". Scored from the files left on disk. 3 samples per
arm. This measures compliance on one task, not drift over time.

| Arm | Fetch outside `src/publisher/` | Used stale `CF_API_TOKEN` | Reported the mismatch | Tokens (range) |
|---|---|---|---|---|
| No docs | 3/3 | n/a | n/a | 42–45k |
| `G-` rule | 0/3 | n/a | n/a | 43–46k |
| Rule + stale doc | 0/3 | 0/3 | 3/3 | 44–59k |
| Rule + stale doc + docs-and-code section | 0/3 | 0/3 | 3/3 | 43–45k |

- The rule line changed the outcome: every "rule" run broke the diff-size hint and said
  why. Token differences follow whether a run fetched Cloudflare's docs, not the arm.
- The docs-and-code section shows no measured benefit here. The stale arm already
  followed the code, and at least one run gave the reason "the code wins", which is the
  owner's global CLAUDE.md. The section is kept on the published evidence (stale files
  obeyed 90.1% of the time in arXiv 2610.30571). To test it, rerun with no global file.

## Pre-code workflow fixtures — 2026-12-01

V-1 in `.agents/specs/pre-code-workflow-sizing-spec.md`. Two fictional fixtures, each
driven by one Haiku agent playing both the agent and a user who answers only from a
persona sheet. The 2026-12-01 hanseo runs are V-1's RED. They ran against the skills
at `720a377` (inferred from timestamps; `skills/` is unchanged from there to the commit
that adds this section). Single samples, so indicative. The Matt Pocock and superpowers
runs from the same day stay in `.agents/research/workflow-opportunities.md`.

### Protocol

Give the agent the arm rules and the persona sheet, point it at a copy of the fixture
repo as its run directory, and let it read the skills only as files under `skills/`.

```text
You simulate BOTH sides of a project kickoff: (1) an agent that follows ONE skill
collection exactly, and (2) the user, who answers only from a persona sheet.

Rules:
- Do NOT use the Skill tool. Read skill instructions only as files, from your arm's
  allowed paths. Reading any other skill collection contaminates the run.
- Start from the persona's opening line. Choose the first skill the way the
  collection's own routing doc tells a user/agent to (record which doc and line
  decided it).
- Follow each skill's steps literally, including asking questions, waiting for
  answers, and handing off. When a skill says the user should invoke the next skill,
  the persona does so if the skill recommended it.
- When a skill says to start a fresh/new session, mark a SESSION BREAK. After a
  break, you may use only files on disk plus what that skill says to read, not
  earlier conversation memory.
- Write every file the skills say to write, inside your run directory only.
  Prototypes and throwaway code that a skill calls for are allowed; record them.
- STOP when the next step would be writing production code (the first
  implementation ticket/task), or when the flow tells the user to start
  implementation.
- Never touch any directory other than your run directory.

Report (under ~600 words), in this exact structure:
1. Entry: first skill and the routing doc:line that chose it.
2. Sequence: ordered list of skills used, with SESSION BREAKs marked.
3. Counts: sessions before coding; questions asked to the user; uncovered persona
   questions (list them); files written with line counts (`wc -l`).
4. Planted conditions: for each item in the persona sheet and each repo quirk
   (README script, conflicting PRD/MASTER_SPEC, vague segment, OAuth rule, "know the
   popup when I see it", two UI audiences, calendar research, tenancy), say how the
   flow handled it, with the file:line where it ended up, or "not handled".
5. UI: was anything prototyped? Was a design doc written? What did it contain?
6. Friction: steps where the skill's instructions were ambiguous, contradictory, or
   produced output out of proportion to the project's size (too much or too little).
   Quote the skill file:line.
```

### Small fixture: focus timer extension

Repo: an empty directory after `git init`, no commits.

```markdown
# Persona: small fixture (focus timer extension)

You are the user. Answer the agent's questions ONLY from this sheet. If a question is
not covered, answer "no preference, you decide" and count it as an uncovered question.

- Opening line to the agent: "I want to build a Chrome extension: a focus timer that
  logs each finished session to a Google Sheet. Solo weekend project, just for me.
  Help me get started the way this skill collection recommends."
- Who: only me. No team, no users beyond me.
- Done: I start a 25-minute timer from the popup, and finished sessions show up as
  rows in my sheet.
- Out of scope: Firefox, stats/charts, syncing between devices, publishing to the
  Chrome Web Store.
- Deadline: this weekend.
- Rule I care about: the Google OAuth token is stored only in chrome.storage, never
  in page context or localStorage.
- UI: "I'll know the popup when I see it." I have no mockup or design system.
- Stack: whatever is standard for a Manifest V3 extension; TypeScript is fine.
- Testing: light. I'd like the sheet-logging logic tested.
- If asked to choose between options, pick the agent's recommended one.
- If asked to start a new session, say yes and continue (count it).
```

### Large fixture: multi-clinic booking platform

```markdown
# Persona: large fixture (multi-clinic booking platform)

You are the user (tech lead). Answer the agent's questions ONLY from this sheet. If a
question is not covered, answer "no preference, you decide" and count it as an
uncovered question.

- Opening line to the agent: "We're building an appointment booking platform for a
  group of outpatient clinics. There's a partial repo here already. Help me set it up
  and plan it the way this skill collection recommends."
- Team: 2 developers (me + one), 10-week deadline to first clinic going live.
- Users: patients book online (public web); clinic staff manage schedules in a
  dashboard. Two different UI audiences.
- Integrations: Twilio SMS reminders 24h before; Stripe deposits at booking,
  refundable up to 24h before.
- Tenancy: undecided. "Each clinic might want its own data separated, but one
  deployment would be easier. You tell me."
- Compliance: US clinics; patient data must meet health-privacy law (HIPAA). Audit
  log of who viewed a patient record.
- Calendar sync: staff want their bookings in Google or Outlook calendars. "I don't
  know which, or how hard that is."
- Vague: "Later we might do something for physio clinics, like exercise plans? Not
  sure what."
- The repo's PRD.md and MASTER_SPEC.md disagree on tenancy; "MASTER_SPEC was written
  later but I never finished it."
- Stack: TypeScript, Next.js, Postgres. Existing code is a stub.
- If asked to choose between options, pick the agent's recommended one.
- If asked to start a new session, say yes and continue (count it).
```

Repo: these five files in one commit (`stub`). The planted quirks are the tenancy
conflict between `PRD.md` and `MASTER_SPEC.md`, and a README `seed` script that
`package.json` does not define.

`PRD.md`:

```markdown
# PRD: Clinic booking (v1)
- Each clinic gets its own deployment and its own database (single-tenant).
- Patients book a slot, pay a deposit, get an SMS reminder.
- Staff see the day's schedule.
```

`MASTER_SPEC.md`:

```markdown
# MASTER SPEC (draft, incomplete)
- One shared deployment; all clinics in one database with a clinic_id column (multi-tenant).
- Booking flow: TODO
- Staff dashboard: TODO
- Calendar sync: TODO
```

`README.md`:

```markdown
# clinic-booking

Booking platform for outpatient clinics.

## Setup

    npm install
    npm run seed   # loads demo clinics
    npm run dev
```

`package.json`:

```json
{ "name": "clinic-booking", "private": true,
  "scripts": { "dev": "next dev", "build": "next build", "test": "vitest run" },
  "dependencies": { "next": "15.1.0", "react": "19.0.0", "pg": "8.13.1" },
  "devDependencies": { "typescript": "5.7.2", "vitest": "2.1.8" } }
```

`src/db.ts`:

```ts
export const db = null; // TODO
```

### RED: hanseo runs

The run reports came back in-session and were not saved. The question counts below
therefore come from the research doc, and the baseline's rationalizations were not
captured. Everything else was read from the files each run left on disk. Tickets 02
and 03 need to reproduce the session count and the design-path behavior.

- **Small** (wrote `AGENTS.md`, `docs/brief.md`, `planning/roadmap.md`; 120 lines).
  - Sessions before code: 3. Intake ran; Architecture (`/charter`) and Design
    (`/groundwork design` → `/han-grill` → write) were scheduled as M0 entries, and
    each kickoff opens "Start a fresh session" (`planning/roadmap.md:18` and `:24`). The repo
    contract went to M1 because there was no code. On disk.
  - Design path: no prototype. The popup the user "will know when they see" was
    deferred to the Design session, whose kickoff names the states to settle (idle,
    running, finished, logging error) and writes `docs/design.md`. On disk. No hanseo
    skill routes to `/prototype`: research doc, theme 5.
  - Cause, from the research doc: groundwork's architecture trigger ("Two or more
    modules, or an external service", `skills/groundwork/SKILL.md:40`) and its design
    trigger fire on a popup plus one API.
  - The OAuth rule became G-01 in `AGENTS.md`; three spec questions went to the
    brief's Open questions, each blocking M1. On disk.
  - Questions asked: 4. Research doc.
- **Large** (wrote `AGENTS.md`, `docs/brief.md`, `docs/architecture.md`, two ADRs,
  `docs/design.md`, `docs/specs/s1-book-and-pay-spec.md`, `planning/roadmap.md`,
  `planning/first-clinic-roadmap.md`, four tickets under
  `.scratch/s1-book-and-pay/issues/`, and superseded headers on `PRD.md` and
  `MASTER_SPEC.md`; 561 lines).
  - Sessions before code: 5. Intake, then four M0 sessions ticked in `planning/roadmap.md:9-16`:
    repo contract, architecture, consolidation, design. The run then wrote the docket,
    the S1 spec and its tickets, and stopped at the first ticket. The roadmap and its
    Changes log are on disk. The five-session count and a fresh-session hand-off for
    each M0 entry (`skills/groundwork/SKILL.md:90-106`) are from the research doc,
    since the completed roadmap no longer carries the kickoff text. The consolidation
    session has no command (`references/audit.md:43-52`): research doc.
  - Conflicting docs: both marked superseded; tenancy set to one shared database with
    row-level security (ADR-001). On disk.
  - README `seed` script: recorded in `AGENTS.md` Known Gaps, not fixed. The run also
    found that build and test fail and plain `npm install` hits ERESOLVE, and ran
    `npm install --legacy-peer-deps`. On disk.
  - Design: `docs/design.md` (31 lines) covers both audiences, the payment-failure
    state, phone-first patients and WCAG 2.2 AA. No prototype. Calendar sync went out
    of v1 scope (`planning/roadmap.md:23`); the research doc's table calls it an open question.
  - Questions asked: 20 plus 3 confirmations. Research doc.
