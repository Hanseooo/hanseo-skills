# Decision backlogs, roadmaps and spec format: what an earlier project and primary sources show

Retrieved 2026-12-03. Builds on `.agents/research/roadmap-practice.md` and does not repeat it. Input for a review of
`skills/han-to-spec/`, `skills/docket/`, `skills/groundwork/` and `skills/charter/`. Facts come first. Comparisons
and candidates are labelled and kept apart.

## How to read this file

Evidence tags, as in the roadmap note:

- **[measured]**: a count or date I took from a repo probe (`git log`, `grep`, `wc`). The sample is one project, so it
  describes that project only.
- **[vendor guidance]**: the owner of a tool, format or process says so.
- **[practitioner opinion]**: a named person's experience or argument.

Other labels: **inferred** is my reasoning. **inconclusive** means the check could not settle it.

The earlier project is "an earlier solo project": one developer driving agents, about 1,060 commits over
2026-07-08 to 2026-11-27. Its docs are described here by structure and counts only.

---

## 1. The earlier project's planning docs (facts)

### 1.1 Decision backlog

Shape [measured]: a file headed as "the queue of decisions not yet made", distinct from the roadmap (build order) and
the ADR index (decisions made). Rules it states: one row is one dedicated session that ends in one ADR or a spec edit;
"When a row is decided: write the ADR, delete the row from this file (git keeps the history)". Rows use stable `D-*`
IDs, not ADR numbers, "because the write order can shift". It also keeps a "next free ADR number" counter, a list of
"non-decisions, recorded so they don't get reopened by reflex", a feature-spec checklist, a "Deferral watch" table with
a `Reopen when` column, a "Considered and rejected as deferrals" list, and a "Recommended next session" section.

Real usage [measured]:

- **Growth, not a queue.** 49 commits. Line count rose almost monotonically from 118 (2026-07-24) to 633 (2026-10-29).
  Commits by month: 14 Jul, 25 Aug, 2 Sep, 7 Oct, 1 Nov.
- **Delete-on-resolve was not followed.** 24 decision IDs appear (D-1, D-2, D-A to D-V). About 4 are still open
  (D-P, D-Q, D-R, D-T in part). The resolved ones stay as struck-through or parenthetical summaries that restate their
  ADRs. Three resolved IDs (D-J, D-M, D-O) have no row, only a mention.
- **A duplicated block survived three months.** A 75-line copy of the header and Tiers 1 to 2c entered on 2026-08-19
  and was still present after 11 later commits, the last on 2026-11-21.
- **The counter drifted.** It says the next free ADR is 079. The ADR folder holds 87. Over the file's history the
  counter was set to 043, 045, 062, 073 and 079, so it was caught up in jumps, not per ADR.
- **The summary contradicts the body.** The closing paragraph lists D-K, D-L and D-N as open rows. The body marks all
  three resolved.
- **Progress logging crept in.** "Recommended next session" holds 15 "✅ X is built (date)" blockquotes and a priority
  stack last dated 2026-08-09.
- **Decisions stopped flowing through it.** The ADR index lists five ADRs as "resolves D-x", all by ADR-044
  (2026-08-24). Of the 43 ADRs after that (045 to 087), 2 mention a backlog letter ID. 10 cite spec-local or interview
  IDs (`OD-`, `O-`, `Q`) instead. 8 specs carry their own `OD-`/`O-` open-decision IDs.
- **What held up.** The Deferral watch rows name a reason and a `Reopen when` condition (for example: a named failure
  signature appears in logs, or a public path appears). The one deferred spec it names still carries a matching
  "DEFERRED, do not build" header. The ADR index, which has one job (one row per ADR), has all 87 rows.

### 1.2 Project roadmap

Shape [measured]: guiding principles, then phases, each with goal, entry condition, items, exit criteria and a
`Gate → next phase` line; a pre-declared kill criterion with both outcome branches written before the probe ran; a
parallel non-code track; an ASCII dependency map; a de-scope ladder ("decide now, not at 2 a.m. in month three");
schedule risk flags; later, a follow-up work table with IDs and a ranked epic table pointing to per-epic map files.
Phases carry rough durations ("~2–3 weeks").

Real usage [measured]:

- 33 commits: 11 Jul, 5 Aug, 1 Sep, 10 Oct, 6 Nov. Only Phase 0 states a status ("complete"). Phase status for the
  rest lived in the decision backlog's checklist instead.
- **A gate lapsed silently.** The roadmap makes one probe the gate into Phase 2. That phase's first subsystem shipped
  on 2026-08-02. The probe never ran. Its results section is still unfilled, and the only ticket for it, opened
  2026-11-22 after a later audit recorded it as a deviation, sits in `needs-triage`.
- **The de-scope ladder was exercised as designed.** Rung 3 was taken by an ADR on 2026-09-04 and reversed by another
  on 2026-10-21. The ladder row records both.
- **Table cells became logs.** Follow-up table cells carry appended "Status <date>:" sentences; the longest cell runs
  past 150 words.
- **Facts restated in several files.** Resolved items appear in the backlog, the master spec's "Open items" section and
  the ADR index. Model names in a phase list were edited in place after an ADR changed them.

### 1.3 Specs and tickets

[measured] 65 spec files. Two generations:

- **Older template** (8 sections: purpose, contract slice, system-map position, behavior and edge cases, cross-cutting
  checklist, deterministic tests, eval checks, linked decisions and open questions). Status line `draft | approved |
  built`.
- **Newer, han-to-spec-like** (9 specs with `US-` IDs, 9 with `SH-`, Oct to Nov): purpose and scope, stories and AC,
  shared behavior, edge-case table with a Home column, decisions and rationale, verification, open decisions and
  readiness, source index.

How they aged [measured]:

- **Header status drifted.** 58 status lines use 8 leading words (draft 20, built 18, approved 10, implemented 5, ready
  2, and three one-offs). 11 of the 20 "draft" headers belong to specs the backlog records as built.
- **Specs became implementation logs.** The largest spec has 1,999 lines and 40 commits. Its later sections are a
  full new-format amendment and at least six per-ticket "implementation" records. 33 of 65 specs mention an
  "amendment". One older spec has a new-format amendment appended as §14.
- **The newer format held its contract shape in practice.** In the most recent spec, every one of 19 edge-case rows
  names an AC, SH or open-decision home; open decisions carry IDs and reasons; Verification states "Results: None.
  Nothing has been run against this spec."
- **One large spec split itself.** It became an index file (scope, SH, decisions, edge cases, open decisions, coverage)
  plus per-area story files, opened by "How to read this spec (agents start here)" naming which file to read for which
  story.
- **Ticket status drifted too.** 95 ticket files: 50 `ready-for-agent`, 14 `completed`, 12 other spellings of done.
  Two epics whose work merged to main (19 and 6 commits name them) still show 10 and 17 tickets
  `ready-for-agent`.
- **ADRs grew.** Median length of ADR-001 to 016 is 18 lines; of ADR-050 to 087, 73 lines (n = 38).

---

## 2. Primary sources (facts)

### 2.1 Spec formats

- **GitHub spec-kit spec template** [vendor guidance]: user stories with priority (P1, P2, P3), "Why this priority",
  an "Independent Test", and Given/When/Then acceptance scenarios; stories must be "INDEPENDENTLY TESTABLE". Then Edge
  Cases, Functional Requirements `FR-001`, inline `[NEEDS CLARIFICATION: ...]` markers, Key Entities, Success Criteria
  `SC-001` that are "technology-agnostic and measurable", and Assumptions. Header Status starts at "Draft".
  https://github.com/github/spec-kit/blob/main/templates/spec-template.md
- **Kiro** [vendor guidance]: `requirements.md` "uses EARS (Easy Approach to Requirements Syntax) notation", e.g.
  "WHEN [condition/event] THE SYSTEM SHALL [expected behavior]"; `design.md` "documents technical architecture, sequence
  diagrams, and implementation considerations"; `tasks.md` holds "discrete, trackable tasks", marked in-progress or
  completed. https://kiro.dev/docs/specs/feature-specs/, https://kiro.dev/docs/specs/
- **EARS** [vendor guidance, from the originator's site]: six patterns. Ubiquitous "The <system> shall <response>";
  state-driven "While <precondition>"; event-driven "When <trigger>"; optional feature "Where <feature is included>";
  unwanted behaviour "If <trigger>, then"; complex combines keywords. Developed at Rolls-Royce, "first published in
  2009". https://alistairmavin.com/ears/. The 2009 paper itself was not retrieved (inconclusive on its exact wording).
- **Codex ExecPlans** [vendor guidance]: required living sections Progress, Surprises & Discoveries, Decision Log
  (`Decision / Rationale / Date/Author`), Outcomes & Retrospective, "not optional". The plan must be self-contained:
  phrases like "according to the architecture doc" are not allowed. Acceptance is "human-verifiable behavior", ideally a
  test that fails before and passes after. https://developers.openai.com/cookbook/articles/codex_exec_plans
- **Claude Code best practices** [vendor guidance]: "Interview me until you could write the spec, then write it to
  SPEC.md"; then "start a fresh session to build from it, so the build begins with a clean context and a written
  definition of done"; a reviewer subagent checks "every requirement is implemented and the listed edge cases have
  tests". https://code.claude.com/docs/en/best-practices
- **Rust RFC template** [vendor guidance]: Summary, Motivation, Guide-level and Reference-level explanation, Drawbacks,
  Rationale and alternatives ("Why is this design the best in the space of possible designs?"), Prior art, Unresolved
  questions ("What parts of the design do you expect to resolve through the RFC process before this gets merged?"),
  Future possibilities. https://github.com/rust-lang/rfcs/blob/master/0000-template.md
- **Kubernetes KEP template** [vendor guidance]: Goals and Non-Goals, User Stories, Risks and Mitigations, Design
  Details with Test Plan ("we don't accept enhancements with inadequate testing"), Graduation Criteria, Implementation
  History ("Major milestones in the lifecycle of a KEP"), Drawbacks, Alternatives.
  https://github.com/kubernetes/enhancements/blob/master/keps/NNNN-kep-template/README.md
- **Oxide RFD 1** [vendor guidance]: states prediscussion, ideation, discussion, published, committed ("entirely
  implemented"), abandoned. RFDs document "the viable options" and "our reasoning including data". Changes to committed
  RFDs are "expected to be infrequent"; a "significant divergence" may call for "a new RFD".
  https://rfd.shared.oxide.computer/rfd/0001
- **Google design docs**: no official Google publication of the format was found; only practitioner write-ups exist,
  so none is used here.

### 2.2 Decision records

- **Nygard (2011)** [practitioner opinion, the origin of ADRs]: Title, Context, Decision, Status, Consequences. Status
  is "proposed" until stakeholders agree, then "accepted"; later records mark old ones deprecated or superseded. "The
  whole document should be one or two pages long." Numbered "sequentially and monotonically"; "Numbers will not be
  reused." https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions
- **adr.github.io** [vendor guidance]: "The collection of ADRs created and maintained in a project constitute its
  decision log." It describes no backlog of open decisions; the phrase appears only as a cited paper title ("Decision
  Backlog Management", WICSA 2015). https://adr.github.io/
- **MADR 4.0.0** [vendor guidance]: Context and Problem Statement, Decision Drivers, Considered Options, Decision
  Outcome with Consequences, Confirmation (how compliance "can or will be confirmed", e.g. review or an ArchUnit test),
  Pros and Cons of the Options. Status values proposed, rejected, accepted, deprecated, superseded.
  https://adr.github.io/madr/

### 2.3 The skills repo today

- **han-to-spec** (`skills/han-to-spec/SKILL.md`): Draft or Ready; "Open decisions, readiness and sources" lists each
  unresolved choice and "the exact behavior each blocks"; no ID scheme for open decisions; edge-case rows name "an AC,
  an SH rule or an open decision" as home. Rationale is kept beside each choice; rejected alternatives are not asked
  for. Nothing says where implementation status or evidence goes after Ready.
- **docket** (`skills/docket/SKILL.md`): Shared decisions with D IDs and a User-confirmed, Delegated or Assumption basis;
  Uncertainty rows name what they block and the slice that settles them; "A settled question's answer lives where it
  was settled ... and the question row is deleted"; Retired IDs for slices; evidence "lives in the tickets or PR; the
  status cell links it".
- **charter** (`skills/charter/SKILL.md`, `references/templates/adr.md`): ADR bar (hard to reverse, surprising, real
  tradeoff); template status `accepted · <date>` only, plus a mandatory Escape hatch. No proposed status.
- **groundwork** (`skills/groundwork/references/roadmap.md`): exit criteria, Depends on, Evidence; no open-question,
  deferred or waiver path (already raised in `roadmap-practice.md` §4).
- `grep -riE "open decision|uncertainty|retired" skills/` finds these terms only in han-to-spec, docket and CONTEXT.md.
  No skill has a "reopen when" trigger or a deferred status for decisions.

---

## 3. Answers

### Q1. What did the backlog and roadmap do that the skills do not, and is any of it worth adopting?

Not in the skills (*inferred* from §1 and §2.3):

1. **Deferral with a named trigger.** `Reopen when <observable condition>`. The section that stayed accurate.
2. **Recorded non-decisions and rejected options**, so later sessions do not reopen them.
3. **Phase gates and a pre-declared kill criterion with both branches written in advance.**
4. **A de-scope ladder** ordered before pressure arrives. It was used and reversed as designed.

What failed: every part that stored status or progress (the backlog's checklist and "next session" log, the roadmap's
dated cell updates, spec headers, ticket status) went stale or contradicted another file. The backlog's own
delete-on-resolve rule was ignored, so it grew 5.4×, and decisions moved to spec-local open-decision IDs after August.
A gate with no status field and no waiver line lapsed for over three months. These match `roadmap-practice.md` §2.3:
files holding item status go stale.

Worth adopting: 1 and 2 (see §4). 3 is partly covered by groundwork's exit criteria; the missing piece is a recorded
waiver when work starts with a gate unmet. 4 is optional. Not worth adopting: a separate decision-backlog file.

### Q2. Is the han-to-spec format good?

Mostly yes (*inferred*). It already has what the sources agree on: scope and exclusions (KEP Non-Goals, spec-kit
Assumptions), stable story and criterion IDs (spec-kit FR/SC), trigger-plus-result criteria (EARS event-driven form),
an edge sweep that covers EARS's state, unwanted and optional patterns, rationale, verification kept apart from results
(ExecPlans, Claude Code), and unresolved questions (Rust RFC). The earlier project's newer-format specs kept their
contract shape; what aged badly in both generations was status and size.

Gaps, each with a source:

- **No rejected alternatives or drawbacks.** Rust RFC, KEP, MADR and Oxide all ask for them.
- **No lifecycle after Ready.** Nothing says where build status and evidence live, or when a change is an amendment
  versus a new spec. Oxide has committed and "a new RFD" for significant divergence; KEP keeps Implementation History to
  milestones. The earlier project's specs show the failure: stale headers, 8 status words, a 1,999-line spec.
- **No ID scheme for open decisions**, though the edge table must point at one. The earlier project's specs invented
  `OD-`/`O-` IDs on their own.

Not recommended: mandatory EARS keywords (trigger and result already required; EARS adds keyword discipline, nothing
the edge sweep misses); ExecPlan self-containment (it conflicts with han-to-spec's pointer-to-conventions rule, and an
ExecPlan is a build plan, not a contract); spec-kit priorities per story (docket and tickets own ordering).

### Q3. Decision tracking against ADR sources and the current skills

The primary ADR sources have no backlog. Nygard and MADR handle a pending decision as an ADR with status "proposed",
and MADR adds "rejected" and Considered Options. adr.github.io defines the decision log as the ADRs themselves.

The skills split open decisions by level: docket Uncertainty (per feature, deleted when settled), han-to-spec Open
decisions (per spec, blocks Ready), docket D entries for settled ones. That matches where the earlier project's
decisions actually went after August: spec-local IDs and interview sessions. charter's template has only `accepted`,
so a cross-cutting architectural question that is not yet settled has no home at project level (*inferred*; the
groundwork gap from `roadmap-practice.md` candidate 2 is the same hole). What the skills lack against the backlog is
the deferral trigger and the record of options rejected.

---

## 4. Improvement candidates (inferred, each tied to evidence)

Ordered by expected value. None is tested. Under `CLAUDE.md`, a change to a skill's rules or process needs the
RED/GREEN cycle first. All three below change rules, so all three need it.

1. **han-to-spec: say where status and evidence live after Ready.** The spec holds the contract and its readiness only.
   Build status goes to the docket slice cell or the tracker; implementation records and evidence go to tickets or the
   PR and are linked. A change that alters agreed behavior revises the spec in place with retained IDs; one that alters
   the purpose or most stories becomes a new spec linked from the old. Evidence: 11 of 20 "draft" headers stale, 8
   status words, a spec grown to 1,999 lines through per-ticket records (§1.3); Oxide committed state and "a new RFD";
   KEP Implementation History; docket already says evidence "lives in the tickets or PR". **Needs RED/GREEN.**
2. **han-to-spec and docket: IDs and reopen triggers for open decisions.** Give each open decision a stable `OD-` ID that
   edge-case rows cite. A deliberately deferred one records `Reopen when <observable condition>` instead of a blocker.
   Evidence: 8 specs adopted `OD-`/`O-` IDs unprompted; the backlog's Deferral watch was its only section still
   matching the spec it named (§1.1). **Needs RED/GREEN.** Fits with `roadmap-practice.md` candidate 2 (project-level
   uncertainty); do both in one change if both are taken.
3. **han-to-spec: record rejected alternatives in Design decisions.** One line per consequential choice naming the
   option not taken and why. Evidence: Rust RFC "Rationale and alternatives", KEP Alternatives and Drawbacks, MADR
   Considered Options, Oxide "the viable options"; the backlog's "non-decisions ... so they don't get reopened" and
   "Considered and rejected" lists. Risk: spec growth; cap it to choices two implementers would make differently, the
   test han-to-spec already uses for open decisions. **Needs RED/GREEN.**

Lower value, noted only:

- **groundwork: waiver line for an unmet gate.** When a milestone starts with a dependency or exit criterion of an
  earlier one unmet, write a dated line under Changes naming it. Evidence: a phase gate lapsed for over three months
  and surfaced only in a later audit (§1.2). Pairs with `roadmap-practice.md` candidate 1. Needs RED/GREEN.
- **charter: allow `proposed` status.** Nygard and MADR both have it. Lower value because docket and spec open
  decisions already hold most pending questions. Needs RED/GREEN.
- **Not recommended: a standalone decision-backlog file.** It grew 5.4×, kept a duplicated block for three months,
  drifted its counter by 8 and contradicted itself, while decisions moved elsewhere (§1.1). No ADR source describes one.
