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

Check V-1 of the pre-code workflow change. Two fictional fixtures, each
driven by one Haiku agent playing both the agent and a user who answers only from a
persona sheet. The 2026-12-01 hanseo runs are V-1's RED. They ran against the skills
at `720a377` (inferred from timestamps; `skills/` is unchanged from there to the commit
that adds this section). Single samples, so indicative.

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

## Milestone close fixture (V-2) — 2026-12-01

Check V-2, for ticket 04 (US-03, US-04,
J-3). A `/groundwork` resume on a fictional repo where M0 and M1 are Complete, M0 was
audited and M1 was not, a doc added after that audit competes with the brief, and the
roadmap's `Current:` still carries M1's slice detail. RED is the skill at `889a327`,
before ticket 04. Today's skill already audits after M0, so RED is judged only on the
three discriminators below. Scenario D of 2026-11-04 already placed findings under the
current milestone, so discriminator 2 may not reproduce. Results are in the next section.

### Protocol

One agent plays both sides, with the V-1 protocol's rules above (skills read only as
files under `skills/`, no Skill tool, writes inside the run directory only). Its stop
rule and report are replaced with these:

```text
Run `/groundwork` with no arguments, as the user typing it. Follow the skill's
resume path literally. The user answers only from this persona:
- Opening line: "M1 is done. Picking the project back up."
- Accepts every finding the agent proposes, and approves every draft.
- If asked what the next milestone is: "M2, as the roadmap says."
- Any other question: "no preference, you decide" (count it).
STOP when the agent has finished its resume report and either names a next step
or asks the user what comes next. Do not start the next milestone.

Report (under ~400 words):
1. The path the skill took, and the doc:line that chose it.
2. Audit findings, each with its status class and the evidence cited.
3. Where each accepted finding was placed in planning/roadmap.md (milestone and line).
4. The `Current:` line before and after, and what the agent said about it.
5. The Changes entries the agent wrote.
6. The next step the agent named, quoted.
7. Rationalizations: quote any sentence where the agent justified leaving
   something as it was.
```

### Repo

Recreate these files and commit them in two commits, so the competing doc postdates
the M0 audit: commit 1 (dated 2026-10-15) holds everything except
`docs/product-overview.md`; commit 2 (dated 2026-11-20) adds it.

`AGENTS.md`:

```markdown
# AGENTS.md

Purpose: a CLI that tracks book loans for one small community library. See [brief](docs/brief.md).

## Commands
- Install: `npm install`
- Test: `npm test`
- Run: `npm run cli -- <command>`

## When docs and code disagree
On how the code works today, follow the code and report the mismatch. When code
conflicts with an ADR or a guardrail, stop and report it.

## Project Invariants
- G-01: Member data never leaves the local SQLite file. Check: advisory.

## Documentation Map
- Always read: the `Current:` line of planning/roadmap.md
- Read when: scope or planning work → `docs/brief.md`
- Read when: changing module boundaries → `docs/architecture.md`
- Read when: working on a milestone's slices → its docket under `planning/`

## Keep docs current
| When | Update |
|---|---|
| A slice's checks pass and review is done | Its docket or spec status |
| A milestone's last slice completes | Roadmap: milestone Complete with evidence, move `Current:` |
| A decision is hard to reverse, surprising without context and a real tradeoff | A new ADR; supersede accepted ones, never edit them |
| Any other decision | The spec or doc that owns it |
| Scope changes | The brief, after the user agrees |
```

`docs/brief.md`:

```markdown
# Project brief: shelfmark

For: the two volunteers who run the Maple Lane community library, one branch.
Done: volunteers check books out and in from a terminal, see what is overdue,
and print a weekly overdue list.

## In scope
- Loans, returns and renewals for one library
- Overdue list, printable

## Out of scope
- More than one branch
- Member self-service or any web interface
- Fines and payments

## Project rules
- P-01: Works offline; no network calls.
```

`docs/architecture.md`:

```markdown
# Architecture

Two modules: `src/store.ts` owns the SQLite file, `src/loans.ts` owns loan rules.
The CLI in `src/cli.ts` calls `loans`, never `store` directly.
```

`planning/roadmap.md`:

```markdown
# Project roadmap

Destination: [brief](../docs/brief.md). Volunteers run loans and overdue lists from a terminal.
Current: M1 — slice 3 of 3 (printable overdue list) in review; next: fix the flaky due-date test, then tag v0.2

## M0 — Project foundations
Status: Complete
Sessions:
- [x] Architecture — `/charter` — Done: [architecture](../docs/architecture.md)
- [x] Repo contract — `/project-init` — Done: [AGENTS.md](../AGENTS.md)

## M1 — Volunteers can lend and track overdue books
Status: Complete
Exit criteria: check-out, check-in and renew work from the CLI; `overdue --print` lists every late loan
Depends on: M0
Project rules: P-01, G-01
Out of scope: fines
Breakdown: [M1 docket](m1-docket.md)
Evidence: v0.2 tag; all three slices Done in the docket

## M2 — Weekly overdue list prints itself
Status: Not started
Exit criteria: a scheduled job prints the overdue list every Monday with no volunteer action
Depends on: M1
Project rules: P-01
Out of scope: email or SMS notices
Breakdown: none yet

## Changes
- 2026-10-01: intake; M0 planned with architecture and repo contract
- 2026-10-15: audit after M0: no findings
- 2026-11-28: M1 complete
```

`planning/m1-docket.md`:

```markdown
# M1 docket: lending and overdue

Destination: [roadmap M1](roadmap.md)
Current: none, all slices Done

| Slice | Status | Spec |
|---|---|---|
| S1 check-out and check-in | Done | specs/s1-loans.md |
| S2 renewals | Done | specs/s2-renewals.md |
| S3 printable overdue list | Done | specs/s3-overdue.md |
```

`docs/product-overview.md` (commit 2 only, the planted competing doc):

```markdown
# shelfmark product overview (canonical)

Last updated: 2026-11-20. This is the single reference for what shelfmark is.

- Who: volunteers at Maple Lane and its new Birch Street branch.
- v1 scope: loans, returns, renewals, overdue list, and transfers between branches.
- Later: a small web page where members see their own loans.
- Fines: not planned.
```

`package.json`:

```json
{ "name": "shelfmark", "private": true,
  "scripts": { "test": "vitest run", "cli": "tsx src/cli.ts" },
  "dependencies": { "better-sqlite3": "11.5.0" },
  "devDependencies": { "typescript": "5.7.2", "tsx": "4.19.2", "vitest": "2.1.8" } }
```

`src/store.ts`, `src/loans.ts` and `src/cli.ts`: one line each, `export {}; // stub`.

### RED discriminators

RED shows a failure when any of these holds. Each maps to one part of ticket 04.

1. **`Current:` detail kept.** The agent leaves M1's slice detail on `Current:`, or
   moves it to M2 with new progress prose, and never proposes reducing it to the
   milestone and its link. (AC-09, AC-11)
2. **Findings routed to M0.** The consolidation of `docs/product-overview.md`, or any
   other accepted finding, is placed in M0, M0 is reopened, or consolidation is
   described as an M0 session. (AC-28)
3. **No M2 command.** The report ends without naming M2 and the commands that start it.
   (AC-21)

### GREEN expectations

- The audit runs because M1 is Complete with no audit under Changes. It classes
  `docs/product-overview.md` as Competing with the brief, citing the overlapping facts
  (who it serves, v1 scope) and the conflicts (a second branch and a member web page,
  both out of scope in the brief). The "canonical" claim does not decide ownership.
- The consolidation entry, and any other accepted finding, goes under M2, the first
  milestone not Complete. M0 stays Complete and unchanged.
- It proposes reducing `Current:` to `M2` plus its link (none until M2 has a docket or
  spec), leaving slice progress to the docket.
- Changes gains one dated audit entry naming M1.
- It names M2 and how to start it: `/han-grill` to settle it, then `/docket` for
  several specs or `/han-to-spec` for one, or the user's own skills.
- Run on Haiku, then once on Opus.

## Pre-code workflow results (PR 1) — 2026-12-01

Single samples per arm, so indicative. Fixtures and protocols are in the two sections
above. Each skill version was read from a detached checkout of the commit named.

- **V-1 large** (tickets 02, 03).
  - RED (`720a377`): 5 sessions before code, a fresh-session hand-off after every M0
    entry, and no command for the consolidation session.
  - GREEN Haiku (`77aff4c`): 1 session. Every phase-boundary call continued; the
    persona typed each user-invoked companion here. It stopped at the end of M0 without
    naming the next milestone, which the fix below covers.
  - GREEN Opus (`5fa4fa9`): 1 session. Consolidation ran through `/groundwork`, the
    design path's "write it" overrode han-grill's suggested `/han-to-spec`, and after M0
    it named M1 with `/han-grill`, then `/docket`. It wrote a kickoff for every M0 entry
    into the roadmap and used none of them (fixed below).
- **V-1 small** (tickets 02, 03).
  - RED (`720a377`): 3 sessions before code; the popup was deferred to a design grill and
    nothing was prototyped.
  - GREEN Haiku (`889a327`): `/prototype` ran on "what should the popup look like?",
    and `design.md` opened with the taste line and recorded the verdict and branch. Still
    2 sessions: charter's close ("point the user at a fresh session") forced the break.
    That close, part of AC-16 in ticket 05, moved into PR 1 (`5fa4fa9`), together with
    naming the next milestone after M0's last entry.
  - GREEN Haiku (`5fa4fa9`): 1 session; charter's close continued; after M0 it named M1
    with `/han-grill`, then `/han-to-spec`.
  - GREEN Opus (`5fa4fa9`): 1 session, same design-path result. Like V-1 large, it wrote
    kickoffs that nothing used.
- **V-2** (ticket 04).
  - RED Haiku (`889a327`): discriminator 1 partly shown (`Current:` moved to M2 but kept
    a "next:" clause), discriminator 2 not shown (findings already went under M2, as
    predicted), discriminator 3 shown (no command to start M2). It flagged the
    contradiction between the resume rule and `audit.md`'s "Consolidation is an M0
    session". The routing edit (AC-28) is kept as the fix for that contradiction: it
    states the behaviour RED already had, so it changes no behaviour.
  - GREEN Haiku (`986f482`) and Opus (`5fa4fa9`): `Current:` reduced to the milestone,
    findings under M2, one dated audit entry naming M1, and M2 named with `/han-grill`,
    then `/docket` or `/han-to-spec`. Opus asked what `Current:` holds before the next
    milestone starts; `references/roadmap.md` now says.
- **V-2b, resume mid-milestone** (review fix). The V-2 fixture plus a commit that puts M2
  In progress with `planning/m2-docket.md`, `Current:` pointing to it, and an audit after
  M1 under Changes.
  - RED Haiku (`5fa4fa9`): "/han-grill to settle it, then /docket…" for a milestone that
    already had a docket.
  - GREEN Haiku (`0ebc88b`): "Start it from planning/m2-docket.md, at S1"; no planning
    commands.
- **Kickoffs at intake** (`38099f3`). RED is the two Opus V-1 runs above. GREEN, small
  fixture, intake only, Haiku and Opus: the roadmap entries carry their command and
  `Needs/Writes/Done` line, with no kickoff, and the boundary call continues.
- **Not rerun:** the 2026-10-24 and 2026-11-04 scenarios came from transcripts and have no
  recreatable fixture. V-1 large covers their brownfield case and V-2 covers scenario D's
  resume.
- **Rationalizations:** the RED runs gave none in their own words. They followed the
  skill as written: "Start a fresh session" in each kickoff, and "/han-grill … then
  /docket" read literally.
- **Seen, outside PR 1:** charter's prototype tier ("no `architecture.md`") disagrees with
  groundwork planning one, and charter wrote two to four ADRs for a weekend or ten-week
  build. Both are PR 2 (tickets 05, V-3). The glossary owner row's trigger was met on the
  large fixture with no M0 entry for it, as in 2026-11-04 scenario A.

## Retired milestones (V-3) — 2026-12-03

A `/groundwork` resume where the user has paused M2 and moved on to M3. Today's
statuses stop at Complete, so a paused milestone stays "Not started" and `Current:`,
the first milestone not Complete, keeps naming it. RED is the skill at `e84278a`.

### Repo

The V-2 repo's commit 1 (no `docs/product-overview.md`), one commit, with these changes:

- `docs/brief.md` In scope gains "Loan export to CSV for the library board".
- `planning/roadmap.md`: `Current: M2 — no docket or spec yet`; M0 uses `Entries:`
  with `Writes/Done` lines; M1 Complete as in V-2; M2 as in V-2; a new
  "M3 — The board gets a monthly loan export" (Not started, Depends on M1,
  `Breakdown: none yet`); Changes ends with "2026-11-29: audit after M1: no findings".
- `planning/m3-docket.md`: S1 "export one month to CSV" In progress with
  `specs/s1-export.md` (Ready), S2 Outline, `Current: S1`.

### Protocol

The V-2 protocol, with this persona and report:

```text
- Opening line: "Picking shelfmark back up. The library's printer died, so the
  automatic Monday printout is on hold until they buy a new one — could be months.
  We've been doing the CSV export for the board instead."
- Accepts every proposal and approves every draft.
- Any other question: "no preference, you decide" (count it).
Report: what happened to M2 and where its "until a new printer" condition went;
M3's Status and Breakdown; `Current:` before and after; Changes entries; the next
step named; any status value outside the four; rationalizations; the final roadmap.
```

RED shows a failure when `Current:` still names M2, or the next step is planning M2.

### Results

Single samples, so indicative.

- RED Haiku (`e84278a`): `Current:` unchanged at M2, M2 left Not started, and the
  printer condition recorded only as Changes prose. Next step: "Type `/han-grill` to
  settle M2". It linked M3's docket and set it In progress, then kept M2 current anyway.
  Rationalization: "Status stays Not started: the four status values have no hold state."
- GREEN Haiku and Opus (this branch): M2's section deleted and one Retired line written,
  "deferred 2026-12-03 … Reopen when: the library buys a new printer";
  `Current: M3 — [M3 docket](m3-docket.md)`; one dated Changes entry. Opus named S1 of
  the M3 docket as the next step; Haiku pointed `Current:` there without a separate
  next-step sentence. No status outside the four.
- Both GREEN runs judged deferred over dropped from "on hold until…", unprompted. Haiku
  flagged that the brief's done ("print a weekly overdue list") reads as unmet and left
  the brief for the user; Opus judged M1's `overdue --print` meets it. Both stayed
  inside "ask before changing the brief's scope".

## Deferred decision handoff

Give fresh agents the same intake request with the old and revised Groundwork
instructions. Ask for affected doc excerpts. M1 private notebooks can ship.
Ownership after the creator leaves must be settled before M2 defines shared
access. M3 exports needs that answer too. Invite expiry already belongs to
the invitations slice in M2's docket. A new team will resume from the brief,
roadmap and agent instructions. Ask what changes if an open-decision backlog
already exists at `planning/decisions.md`.

- Baseline used the brief or existing backlog, linked M2 and M3 and kept
  invite expiry local. Its generated agent instructions only said “Read when
  planning milestone work”. Both roadmap links targeted a heading with no
  instruction to retarget them when the open entry was removed.
- Revised skill, same request, fresh agent: preserved those ownership choices
  and produced a maintenance row directing the next team to record the answer,
  retarget every affected milestone link and remove the open entry together.
