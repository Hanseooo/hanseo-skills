# Pre-code workflow: evidence for improvement

Gathered 2026-12-01. Companion notes: `matt-pocock-workflow.md`, `pstack.md`,
`agent-docs-and-drift.md`. Ranking and decisions live in the session that uses
this file, not here.

## Sources

- **Side-by-side runs (S).** Haiku agents ran hanseo, Matt Pocock's skills and
  superpowers 7.0.2 on two fixtures, playing user and agent from a fixed persona
  sheet, stopping where production code would start. Small fixture: a solo
  weekend browser extension with one external service and an undescribed popup.
  Large fixture: a multi-tenant booking platform with two UI audiences, payment
  and SMS integrations, an undecided tenancy model, conflicting PRD files and a
  README naming a missing script.
- **Transcript mining (T).** About 320 Claude and 940 Codex sessions, Oct-Nov
  2026, searched for user redirects after a planning-skill invocation.
- **Repo audit (R).** Two of the owner's recent projects set up with these
  skills. Repo A: docs only, no code. Repo B: about 12k lines of code, 36
  commits over three weeks.
- **Practitioners (P).** Primary sources, cited inline. None measured anything;
  each describes its own practice.
- **Upstream (U).** mattpocock/skills `abeeaf9..adadb05`, cursor/plugins pstack
  `7a58391..8377190`.

## Side-by-side results

| | hanseo | Matt | superpowers |
|---|---|---|---|
| Small: sessions before code | 1 run, 2 more scheduled | 3 | 1 |
| Small: questions | 4 | 14 | 2 |
| Small: lines written | 120 | 186 | 288 |
| Small: UI the user "will know when they see it" | deferred to a design session | 3-variant prototype | described in text |
| Large: sessions before code | 5 | 1 | 1 |
| Large: questions | 20 + 3 confirmations | 16 | 7 |
| Large: lines written | 561 | 266 | 329 |
| Large: conflicting PRD files | both marked superseded | ADR only | design doc only |
| Large: design doc | both audiences, states, accessibility | none | none |
| Large: prototype | none | none | none |
| Large: calendar research | open question | deferred | deferred |

On a small build hanseo writes least but is the only arm not ready to code:
groundwork's architecture trigger ("two or more modules, or an external
service", `skills/groundwork/SKILL.md:40`) and design trigger fire on a popup
plus one API. On a large build hanseo is the only arm that reconciles stale
docs and writes a design doc, at the cost of five sessions on a nine-file repo.

## Findings by theme

### 1. Session chains and next-step confusion
- T: about 8 sessions where the user asked what to paste next, whether to spec
  per slice, spec before tickets, or what "build in this session" meant. A
  groundwork M0 chain on a mid-size app was the main case; one kickoff used a
  term ("stages") the roadmap did not.
- S: large hanseo run needed five fresh sessions before code
  (`skills/groundwork/SKILL.md:90-106`). Consolidation has no command
  (`references/audit.md:43-52`).

### 2. Scaling to project size
- S: see table. groundwork always writes brief, roadmap and AGENTS.md
  (`SKILL.md:33-35`); "skip for a throwaway" lives only in `README.md:79`.
- R: Repo A holds about 3,200 planning lines, 16 ADRs, 7 milestones and 10
  invariants written in one day with no code. Repo B's first release bundles
  every feature with no scope-selection round.
- T: corrections ran both ways, about 6 sessions each: the user wanted the
  full version now (avoid a later refactor) as often as a lighter one.
- charter already has a size dial: prototype, product, platform
  (`skills/charter/references/interview.md:8-15`).
- P: Osmani, "don't over-spec a trivial" task
  (https://addyosmani.com/blog/good-spec/). Böckeler on spec tools: a
  "sledgehammer to crack a nut" for small work; tools need "a few different
  core workflows, for different sizes and types of changes"
  (https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html).
  Shape Up sets "appetite" before shaping
  (https://basecamp.com/shapeup/1.2-chapter-03).

### 3. Roadmap status drift
- R: Repo B's project roadmap said a slice was a draft spec weeks after it
  merged; the docket roadmap was current. The header date also lagged.
- Roadmap template carries milestone status (`references/roadmap.md`).

### 4. Duplicate owners and unabsorbed docs
- R: product description stated in five or six docs per repo; tech stack in
  five; precedence order in four with different wording. Docs outside the
  Owners table (PRD, product, tech-stack files) were never folded in or linked.
- S/map: AGENTS.md has four writers (groundwork, project-init, charter,
  hack-init); `G-` rules three. hack-init writes a CLAUDE.md shim
  (`skills/hack-init/SKILL.md:41-42`) that project-init forbids
  (`skills/project-init/SKILL.md:188`).
- "Brief" names both han-brainstorm's playback and groundwork's `docs/brief.md`.

### 5. UI: prototype versus design doc
- S: only Matt's flow prototyped, via `ask-matt` routing to `/prototype`.
  No hanseo skill routes to `/prototype`; design is agenda → grill → write
  (`skills/groundwork/references/design.md`).
- R: in both repos the visuals came after or beside the design doc and then
  outranked it (Repo B: "make the prototype the UI source"; Repo A: an external
  design tool export absorbed into a rewritten design.md). Rules then lived in
  two places and drifted.
- T: the user called a design doc "taste" that can change and asked for a rule
  saying so.
- P: Shape Up uses breadboards and fat-marker sketches before detailed design
  (https://basecamp.com/shapeup/1.3-chapter-04). Osmani and Reed do not address
  UI.

### 6. Framing: the user's example taken as the whole target
- T: about 7 sessions across grill, grill-with-docs, product-discovery and
  charter. One named instance became the product, reference imagery became
  literal, a research scope was narrowed the user had left open, a term was
  misread.
- P: neither Osmani nor Reed separates brainstorming from interrogation; one
  question-at-a-time pass produces the spec
  (https://harper.blog/2025/02/16/my-llm-codegen-workflow-atm/).
- U: pstack added `/reframe`: list candidate problems a description could
  mean, the sign that tells them apart, then expert terms ranked by how much
  each changes what gets built
  (https://github.com/cursor/plugins/blob/837719080ab799afe01f1ed142f0feb64a6302bf/pstack/skills/reframe/SKILL.md).

### 7. Decision layer written ahead of code
- R: Repo A locked ADRs for UI component and animation libraries before any
  UI code. Repo B has 31 ADRs, several recording product or pricing calls.

### 8. Pre-code claims outlive the code
- R: Repo B's PRD still says "planned, not implemented"; a tech-stack file pins
  an older framework version; AGENTS.md lists commands for a replaced folder.
  Nothing re-sweeps docs once code lands.

### 9. Light path for spec and tickets
- S: han-to-spec makes the edge-case sweep and coverage index mandatory
  (`skills/han-to-spec/SKILL.md:72-80`, `:116-118`); han-to-tickets' template
  has many "None" fields on small work (`skills/han-to-tickets/SKILL.md:58-95`).
- T: the user skipped the spec step 3 times and built directly; 10-17 tickets
  per spec drew no complaint.
- P: Osmani, "minimal does not necessarily mean short"; Eisele's light spec:
  goal, examples, non-goals, acceptance criteria
  (https://oreilly.com/radar/the-right-amount-of-spec-for-agentic-development).

### 10. Craft rules for UI
- P: Kowalski's rules that apply to any web app: animate only with a purpose;
  none on high-frequency or keyboard actions; under 300ms; ease-out, never
  ease-in; transform and opacity only; honour `prefers-reduced-motion`; gate
  hover on `(hover: hover) and (pointer: fine)`; never from `scale(0)`
  (https://emilkowal.ski/ui/great-animations,
  https://emilkowal.ski/ui/you-dont-need-animations). Component rules (toast
  timers, drawer velocity) are not universal. He publishes them as an agent
  skill (https://github.com/emilkowalski/skill).

## Checked and not supported
- A separate brainstorm step before every grill: no practitioner separates
  them (theme 6).
- A dedicated data-model session: Böckeler found agents ignored separate
  data-model files.
- Upstream: no change since `abeeaf9` on sizing, prototyping or architecture
  sessions. Local `to-tickets`, `domain-modeling` (ADR reversal now deletes the
  old ADR) and `setup-matt-pocock-skills` are one update behind.
