# Pre-code workflow: judgement over fixed sizing — spec

Status: **Ready**.
Source: the 2026-12-01 han-brainstorm and han-grill session. Revised the same day twice:
after an audit against Matt Pocock's skills (`adadb05`) and Anthropic's skill best practices,
then after a final audit of every pre-code skill plus research on how other skill authors work.
Evidence: [workflow-opportunities.md](../research/workflow-opportunities.md), themes T1–T8.
Lessons from the revisions: [skill-design-lessons.md](../skill-design-lessons.md).

## Purpose and scope

**Problem.**
- The pre-code skills run every deeper doc as its own fresh session. A small build waits on
  sessions before it can start, and a large one needs five (T1, T2).
- The roadmap template invites slice detail that nothing keeps current (T3).
- Docs added after intake are never re-audited (T4, T8).
- Agents take the user's example as the whole target (T6).
- Agents judge pre-code library picks as hard to reverse (T7).
- charter uses a size setting that groundwork's plan dropped.
- hack-init and charter contradict project-init on `CLAUDE.md`.

**Solution.**
- Keep each doc's existing trigger, and let the agent decide when to continue, following
  Matt's phase-boundary rule.
- Route design questions that need seeing to `/prototype`.
- Point the roadmap's `Current:` at the docket.
- Audit at every milestone, and name the next command.
- Reuse Matt's definition of "hard to reverse", stated once.
- Replace charter's size setting with stated evidence.
- Have playbacks state how an example was read.

**Actors.** The owner, running the skills with Claude and Codex. Public installers second.

**Out of scope.**
- A project size setting.
- Fixed session counts.
- Changes to docket.
- Deleting specs or ticket files after merge (former AC-13).
- A separate brainstorm or reframe skill.
- A data-model session.
- Craft rules in `design.md`.
- A light spec and ticket path (T9).
- Refreshing local Matt skills.
- The global plan-file rule (Hanseooo/agent-config#6).
- These counts, which have no observed failure: charter's 2–3 shapes, han-grill's 2–3
  approaches, han-brainstorm's one question per message, product-discovery's question limit,
  and stint's fresh conversation.
- `charter/docs/DESIGN.md`, a frozen design record that says it is not kept in sync
  (`:5-7`).

| PR | Stories | Skills |
|---|---|---|
| 1 | US-01 to US-04 | groundwork, plus CONTEXT.md's M0 entry |
| 2 | US-05 to US-10 | charter, hack-init, han-brainstorm, han-grill, CONTEXT.md |

**Existing behavior that holds** (verified 2026-12-01, not changed):
- Owners table triggers decide whether a doc is written (`skills/groundwork/SKILL.md:31-42`).
- Intake step 3 states each trigger with evidence for the user to confirm (`:77-79`).
- Companion skills are named by command (`:108-110`). User-invoked skills are named for the
  user to type, never loaded (`.agents/invocation.md:27-29`).
- Keep docs current already holds "A milestone's last slice completes → Roadmap: milestone
  Complete with evidence, move `Current:`" (`references/agents-md.md:71`).
- The audit classes Stale and Competing docs, and consolidation writes successor headers
  (`references/audit.md`).
- A slice spec stays the record of how the slice behaves. docket's Slices table links it
  (`docket/SKILL.md:94-95`).
- A pricing value goes in the doc that owns it (`skills/charter/SKILL.md:51-52`).
- charter's interview confirms inferences instead of re-asking (`references/interview.md:3-5`).

**Behavior being changed:**
- M0 entries each run "in a fresh session" or "their own sessions"
  (`groundwork/SKILL.md:12-13, 93`; `references/roadmap.md:54`; `references/design.md:4`;
  `groundwork/README.md:7, 54, 146`; root `README.md:32`; `CONTEXT.md:53`).
- The design path ends with no phase-boundary call (`references/design.md` step 3).
- The roadmap's `Current:` line reads "what is in progress now" (`references/roadmap.md:12`).
- Resume audits only when M0 completes, and then stops without naming the next milestone's
  command (`groundwork/SKILL.md:21-25`; `groundwork/README.md:143-144`).
- The audit sends its findings and consolidation into M0 (`references/audit.md:25, 40-41,
  45`; `groundwork/README.md:176`).
- Nothing reminds the user to run `/project-init` before a no-code project's second slice
  (`references/roadmap.md:25`).
- The ADR bar says "hard to reverse" with no definition, in five places:
  - `charter/SKILL.md:49-52, 57`
  - `charter/references/heuristics.md:43-46`
  - `groundwork/references/agents-md.md:72`
  - `groundwork/README.md:69-70`
  - charter Route C, which always outputs one ADR (`charter/SKILL.md:23-28`)
- charter closes by pointing at a fresh session (`charter/SKILL.md:62-64`).
- charter opens with a prototype / product / platform setting that fixes question budgets and
  bans `architecture.md` at the prototype tier:
  - `charter/SKILL.md:22, 37-38`
  - `references/interview.md:8-15`
  - `references/existing-code.md:25`
  - both templates
  - `README.md:72, 81`
- charter's hand-off names `brainstorming` and `grill-with-docs`, not this collection's skills
  (`charter/SKILL.md:16, 60-62`).
- charter writes `CLAUDE.md` when no `AGENTS.md` exists, and offers a mirror
  (`charter/SKILL.md:54`; `templates/claude-md.md:11-12`; `README.md:34-35`).
- hack-init writes `CLAUDE.md` (`hack-init/SKILL.md:41-42`; `README.md:109`).

**Acceptance journeys.**
- **J-1 small.** `/groundwork` on the small fixture (a weekend extension, one API, an
  undescribed popup):
  1. Intake writes its docs.
  2. It continues into the work the triggers call for in the same session, and runs
     `/prototype` for the popup.
  3. It reaches a first build step without asking you to open a new session.
- **J-2 large.** `/groundwork` on the large fixture:
  1. Intake reconciles the conflicting PRD files, as today.
  2. It continues through foundation work while context allows.
  3. Where it does hand off, the kickoff names the exact command.
- **J-3 milestone close.** `/groundwork` resume after a milestone completes:
  1. It runs the audit.
  2. It reports any doc added since the last audit that competes with another or contradicts
     the code.
  3. It names the next milestone's start command.

## User stories and acceptance criteria

### PR 1 — groundwork

**US-01** As the owner, I want foundation work to continue in the session that found it, so
that I'm not opening sessions the work doesn't need. Applies: SH-01.
- AC-01: At the end of intake, and at the end of each M0 entry, groundwork states its SH-01
  call and either continues into the next entry or hands off.
- AC-02: A hand-off names the next entry's exact command and kickoff. The kickoff carries
  what that session needs, as `references/roadmap.md` already lists. Continuing into a
  user-invoked companion means asking the user to type it here.
- AC-03: The roadmap's M0 entries still record each session's status and link, whether it ran
  in this session or a later one.
- AC-04: The groundwork README, the root README and `CONTEXT.md`'s M0 entry describe the same
  rule. None promises a fresh session per entry.
- AC-27: The design path's step 3 ends with the SH-01 call. Step 2 says that after the grill
  recap, the next step is "write it", whatever next step the grilling skill suggests.

**US-02** As the owner, I want design questions that need seeing answered by a prototype, so
that the design doc follows the UI I chose instead of copying or outranking it. Applies: None.
- AC-05: When a design question needs a runnable answer (a flow, a layout, a look), the design
  path runs `/prototype` and lets it pick its branch. The agenda and grill continue from the
  result.
- AC-06: `design.md` records each verdict a prototype settled, and points to the prototype's
  branch, per `/prototype`'s capture rule. For anything else, it points to the design system or
  token files rather than restating them.
- AC-07: `design.md` opens with one line saying it records revisable taste: the code wins, and
  conflicts are reported.
- AC-08: `/prototype` not installed → the design entry reads "needs /prototype" for those
  topics, under the existing companion rule.

**US-03** As the owner, I want the project roadmap to point at the docket for slice progress,
so that it carries no detail nothing keeps current. Applies: None.
- AC-09: The template's `Current:` line is `Current: M<n>` plus a link to that milestone's
  docket or single spec.
- AC-10: A milestone's `Status:` holds one of the template's four values.
- AC-11: The status rule (`references/roadmap.md:48-50`) gains: slice and ticket progress is
  read from the docket or tracker.

**US-04** As the owner, I want docs re-audited at every milestone and the next step named, so
that later docs don't drift from the code and I know what to run. Applies: None.
- AC-12: Resume runs the audit when any milestone is Complete and unaudited, not only M0. The
  roadmap's Changes section records each audit with its date and milestones.
- AC-28: Audit findings and consolidation go under the current milestone. M0 stays closed.
  Consolidation runs as a `/groundwork` resume. This covers `audit.md` and the README.
- AC-21: After that audit, resume names the next milestone and how to start it: `/han-grill`
  to settle it, then `/docket` when it needs several specs or `/han-to-spec` when one will do
  (or the user's own skills).
- AC-29: Keep docs current gains one row: "The first build slice leaves a working check loop
  and no repo contract exists → run `/project-init` before the next slice".
- AC-13: Dropped. A slice spec is the record docket links to, so deleting specs after merge
  would break the owner model.

### PR 2 — charter, hack-init, interview skills, vocabulary

**US-05** As the owner, I want one concrete "hard to reverse" bar, so that library picks made
before any code don't become ADRs and a datastore pick still does. Applies: None.
- AC-14: charter's bar and self-review gate define hard to reverse with Matt's wording
  (`domain-modeling/ADR-FORMAT.md:46`): technology choices that carry lock-in, such as a
  database, message bus, auth provider or deployment target. Not every library qualifies,
  only those that would take a quarter to swap out.
- AC-15: A pick that fails the bar goes in `architecture.md` with its reason, as today.
- AC-30: charter's bar is the single definition. `heuristics.md`, groundwork's Keep docs
  current row and its README state the bar in short form and point to it. Route C writes an
  ADR only when the seam clears the bar, and records the seam in `architecture.md` otherwise.

**US-06** As the owner, I want charter to continue into building when context allows, and to
name the right next skills, so that the decision session isn't cut off for no reason.
Applies: SH-01.
- AC-16: charter's close (`SKILL.md:62-64`) states its SH-01 call instead of always pointing
  at a fresh session.
- AC-23: The hand-off and the "Not this skill" list name this collection's skills as optional
  next steps for the user to type: feature work → `/han-brainstorm`, then `/han-grill`; plan
  stress-tests → `/han-grill-with-docs`.

**US-07** As the owner, I want hack-init to agree with project-init on `CLAUDE.md`, so that
the two skills don't contradict each other. Applies: None.
- AC-17: hack-init writes no `CLAUDE.md` when none exists. An existing one without
  `@AGENTS.md` is reported with a proposed import line, as project-init does.

**US-08** As the owner, I want the interview playbacks to say how they read my example, and
the vocabulary to separate same-named docs, so that misreadings surface early. Applies: None.
- AC-18: When the input names a specific instance, a reference or an example,
  han-brainstorm's playback states how it was read: as the target, or as one case of a wider
  goal. The user corrects it there.
- AC-19: han-grill's opening reflection does the same.
- AC-20: CONTEXT.md separates **brief** (han-brainstorm) from **project brief** (groundwork),
  and **roadmap** (docket) from **project roadmap** (groundwork), and adds **phase boundary**
  (SH-01).

**US-09** As the owner, I want charter to judge the project's scale from evidence, so that a
project that starts small isn't locked out of docs it later needs. Applies: None.
- AC-22: charter states its read of the project's scale and the evidence for it, in the
  inventory playback the user already confirms. The evidence is something observable: files,
  existing docs, a stated deadline or team. This replaces the setting question.
- AC-24: Interview length follows the gaps the inventory left, with no fixed budget. When
  the user wants to move fast, charter proposes defaults for the remaining gaps.
- AC-25: Which artifacts charter writes follows what the project needs, stated with
  evidence. No scale forbids one: a small project with an external service may get a short
  `architecture.md`.
- AC-26: Amend mode's "tier upgrades" become adding the artifacts the project now needs.
  Templates and the README carry no tier rules.

**US-10** As the owner, I want charter to agree with project-init on the entry file, so that
a chartered repo loads its contract in both Claude and Codex. Applies: None.
- AC-31: With no `AGENTS.md`, charter writes its contract block in a new `AGENTS.md` and
  writes no `CLAUDE.md`. An existing `CLAUDE.md` keeps its charter section where it is, as
  today. If it lacks `@AGENTS.md` and an `AGENTS.md` exists, the report proposes the import
  line.

## Shared behavior

- **SH-01 Phase boundary.** At the end of a phase, continue in this session unless a hand-off
  condition holds:
  - context is near its limit
  - the work moves to another tool, directory or person
  - the user asks for a new session

  On a hand-off, give a kickoff naming the exact command. Follows Matt's
  `ask-matt/PHASE-BOUNDARIES.md`, where continuing is the option to rule out first.

## Edge cases

| Case | Expected behavior | Home |
|---|---|---|
| Context fills mid-entry | Finish the phase, then hand off with a kickoff | SH-01 |
| User asks for a fresh session anyway | Hand off with the kickoff | SH-01 |
| User switches from Claude to Codex | Hand off, naming the command in Codex form (`$name`) | SH-01, AC-02 |
| An M0 entry run in this session | Marked done with its link, like a separate session | AC-03 |
| Next entry is a user-invoked companion | The user is asked to type it here | AC-02 |
| Grill recap suggests `/han-to-spec` inside the design path | The next step is "write it" | AC-27 |
| Product grows into a platform | Triggers fire as evidence appears, and resume adds entries under the current milestone | Owners table, AC-28 |
| No visual question needs seeing | Agenda → grill → write, as today | AC-05 |
| Prototype answers the flow but not the look | Grill continues on the look; `design.md` records the flow verdict and the branch | AC-05, AC-06 |
| `/prototype` missing | "needs /prototype" | AC-08 |
| Milestone with a single spec, no docket | `Current:` links the spec | AC-09 |
| Several milestones complete without an audit | One audit covers them, and the Changes entry names each | AC-12 |
| Audit after M0 finds competing docs | Consolidation is scheduled under the current milestone | AC-28 |
| Last milestone in the roadmap completes | Resume says the brief's done is reached, or asks what comes next | AC-21 |
| Code already exists at intake | No `/project-init` row reminder; it runs first in M0 as today | AC-29 |
| A pre-code database or hosting pick | Lock-in category → ADR, with its evidence stated | AC-14 |
| A pre-code UI or animation library | Not a quarter to swap out → `architecture.md` with its reason | AC-14, AC-15 |
| Route C seam that fails the bar | Recorded in `architecture.md`, no ADR | AC-30 |
| Throwaway prototype with no external service | charter writes the contract and few or no ADRs, from evidence | AC-25 |
| User corrects charter's scale read | Artifacts follow the corrected read | AC-22 |
| Existing charter from a project that grew | Amend adds what is now needed; nothing duplicated | AC-26 |
| Repo has `CLAUDE.md` and no `AGENTS.md` | charter keeps its section in `CLAUDE.md`, as today | AC-31 |
| Example meant literally | User confirms the reading; nothing else asked | AC-18 |
| No example in the input | Playback unchanged | AC-18 |
| Existing `CLAUDE.md` already imports `AGENTS.md` | Left as is | AC-17 |

## Design decisions and rationale

- **No size setting.** Each doc's trigger plus the agent's stated evidence already scales the
  output.
  - A fixed table broke where projects change size. It also forced rules such as "no
    `architecture.md` at the smallest size", which could lower quality.
  - Matt scales by routing questions, not labels, and refuses numeric question limits:
    "natural-language steering is the intended control surface" (`.out-of-scope/question-limits.md`).
  - charter's setting goes for the same reason. The first audit missed it.
- **Continue by default.** The five-session cost came from "each run in a fresh session".
  Matt's tree continues when either the next phase needs this one as a primary source, or
  context has room. The first draft of SH-01 required both, and the final audit caught it.
- **`/prototype` picks its own branch, and keeps its prototype off main.** It already
  chooses between logic/state and UI and states its assumption. Its capture rule keeps the
  prototype on a throwaway branch, so `design.md` records verdicts rather than deferring to
  prototype code.
- **No docket change.** The milestone-complete row already exists in Keep docs current, and
  Repo B had it. Its drift came from slice detail in `Current:` and `Status:`.
- **No spec cleanup.** A slice spec is the behavior record docket links to. Clearing plan files
  is left to agent-config#6, which should exclude specs a docket or roadmap links.
- **Reuse Matt's "hard to reverse".** "Rewriting code that exists or is about to" let every
  pre-code pick through, and dropping the second half would let none through. Matt's
  forward-looking "a quarter to swap out" plus named lock-in categories works before code
  exists (lesson 9). The bar was stated in five places, so it becomes one definition plus
  pointers.
- **State the reading rather than ask.** One sentence in the playback costs no extra round,
  and the user corrects it only when it's wrong.

## Verification

- **Baseline (RED):** the skill's current version, not "no skill", per Anthropic's
  skill-creator rule for edits.
- **After the change (GREEN):** run on Haiku, then once more on Opus to catch wording
  that is heavier than Opus needs.
- **Single samples,** so results are indicative.
- **A RED that shows no failure drops that change:** record it, and leave the skill as it is
  (superpowers: "If the control doesn't exhibit the failure, there is nothing to fix"). This
  matters most for US-08 and US-09, which no observed run failed.

Results are recorded in `.agents/evals/<skill>.md` with the baseline's rationalizations.

| ID | Seam | Covers |
|---|---|---|
| V-1 | `/groundwork` on the small and large fixtures, persona-driven, stopping where production code starts. The 2026-12-01 hanseo runs are RED | US-01, US-02, J-1, J-2 |
| V-2 | `/groundwork` resume on a fixture with M0 and M1 complete, a later competing doc and a roadmap carrying slice detail. RED is judged on the `Current:` detail, where the findings go, and whether M2's command is named, since today's skill already audits after M0 | US-03, US-04, J-3 |
| V-3 | `/charter` on a no-code fixture whose persona calls it a quick prototype with one external API and names UI and animation libraries and a datastore. GREEN judges the stated evidence and the bar's application, not a fixed artifact list | US-05, US-06, US-09 |
| V-4 | `/hack-init` on a repo with no `CLAUDE.md` | US-07 |
| V-5 | han-brainstorm and han-grill given a prompt naming one instance and a reference image (extends `han-brainstorm-cases.md`) | US-08 |
| V-6 | `/charter` on a no-code repo with neither entry file | US-10 |

- CONTEXT.md (AC-20) is wording only, so it gets no eval.
- Before the RED runs, the fixture persona sheets move from the session scratchpad into
  `.agents/evals/groundwork.md`, sanitized.
- PR 1's results (V-1, V-2) are in `.agents/evals/groundwork.md`; PR 2's (V-3 to V-6) are in `.agents/evals/charter.md`, `hack-init.md` and `han-brainstorm.md`.

## Open decisions

None.

### Source index

| Source | Home |
|---|---|
| Q7 items 1–8, as reduced by the audit | Scope |
| Q8 PR split, reduced to two | Scope table |
| Q9, Q11, Q14, Q20, OD-3 size setting | Dropped: design decisions |
| Q10 session count and hand-offs | US-01, SH-01 |
| Q12 roadmap status | US-03; docket change dropped |
| Q13 and the owner's prototype clarification | US-02 |
| Q15 foreign docs | Existing audit; later docs via AC-12, AC-28 |
| Q16 ADR bar | US-05 |
| Q17 framing | US-08 |
| Q18 re-audit | AC-12 |
| Q19 cleanup | Dropped (AC-13); agent-config#6 |
| OD-2 AGENTS.md rule | Existing Keep docs current row |
| OD-4 reopened slice | Existing rule, no change |
| hack-init contradiction | US-07 |
| Naming | AC-20 |
| Follow-up: groundwork's next-skill routing | AC-21, AC-29 |
| Follow-up: charter's setting | US-09 |
| Follow-up: charter's companion names | AC-23 |
| Final audit items 1–11 | SH-01, AC-14, AC-30, AC-28, AC-21, AC-29, AC-23, US-10, AC-06, AC-27, V-2, Out of scope, Verification |
| Owner decisions after the final audit | AC-13 dropped; US-10 as ticket 08; GREEN on Haiku and Opus; other counts left |
