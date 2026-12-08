---
name: groundwork
description: Set up a software project's agent docs, or fill the gaps in an existing repo's, and plan the deep doc entries for architecture and design.
disable-model-invocation: true
---

# groundwork

Lay the groundwork an agent needs to build a software project well, whatever
its stack or kind: a **project brief** that says where the project is going, a
**project roadmap** that says how far it has got, and an `AGENTS.md` that says
where each doc lives and when to update it. Deeper docs are planned as **M0**
entries rather than written shallow now, and groundwork continues into them at
each **phase boundary** (below).

## Paths

- `/groundwork [idea or context]` → **intake**, below. In a repo with existing
  docs, intake starts with the audit in [references/audit.md](references/audit.md).
- `/groundwork design` → the design path in
  [references/design.md](references/design.md).
- A project roadmap with an M0 milestone already exists → **resume**, below.

## Owners

Every fact has exactly one **owner** doc. Anywhere else, link to the owner.

| Question | Owner | Write it when |
|---|---|---|
| Who is this for, what does done look like, what is out, what do we promise? | Project brief | Always |
| In what order, and how far along? | Project roadmap | Always |
| Which doc answers what, and what do I update when? | `AGENTS.md`: Documentation Map and Keep docs current | Always |
| How do I install, run and test? | `AGENTS.md`: commands, tooling and testing contract, via `/project-init` | Code exists |
| What technical rule must every task obey? | `AGENTS.md`: `G-` lines naming their check, from intake, `/charter` or `/project-init` | A rule is stated |
| How does one milestone split into slices? | `/docket` | The milestone needs several specs |
| Exactly how does one slice behave? | `/han-to-spec` or the user's spec skill | Per slice |
| How is the system built, and why? | `architecture.md` and ADRs, via `/charter` | Two or more modules, or an external service |
| How does the UI look and behave? | `design.md`, via `/groundwork design` | A visual UI |
| What do our words mean? | Glossary, via domain-modeling | Domain terms appear |

A master spec has no question left to own, so groundwork writes none. Detail a
roadmap would carry belongs to the milestone's docket or spec.

## Guardrails

These bound what gets written, what counts as done and what needs the user's
confirmation. How to reason, what to ask and which sections fit stay open.

1. Before writing a fact, find its owner. Another doc owns it → link.
2. Commands belong to `/project-init`. Intake leaves an existing Commands
   section exactly as it is, wrong lines included, and lists each problem in
   the report, and in the `/project-init` kickoff when that entry is handed off.
3. Foundation work belongs in M0. Route open project decisions using the
   [brief guidance](references/brief.md). Questions within a feature or slice
   stay with its docket or spec. Prose states only what is settled.
4. A doc whose trigger is unmet stays unwritten.
5. Versions, counts and file lists stay in config and git; docs point there.
6. Code wins. A doc that contradicts the code is reported with both sides cited.
7. Show drafts first, then write. Existing files are amended in place;
   removing a file is the user's call, made separately.

## Intake

1. **Inventory.** Read the README, `AGENTS.md`, `CLAUDE.md`, `docs/`,
   `planning/`, ADRs, any glossary, the manifest, scripts and CI config. Existing
   docs → run the audit too. Done when you can say, per owner row, which doc
   holds it today or that none does.
2. **Destination.** Settle who the project serves, what done looks like, what is
   in and out, and rules that span the work. Ask only what the evidence leaves
   open; for a real choice, offer options with tradeoffs and recommend where
   evidence favors one. Investigate discoverable facts yourself, dispatching
   research subagents where available. Still no nameable destination → the
   brief becomes M0's first entry, a grilling entry, and intake writes only
   the roadmap and `AGENTS.md`.
3. **Pick docs.** For each owner row, state whether its trigger is met and the
   evidence. The user confirms. Paths follow the repo's conventions; with none,
   rarely-changing docs go in `docs/` and route and status docs in `planning/`.
4. **Draft.** Load the reference for each doc you write:
   [brief](references/brief.md), [roadmap](references/roadmap.md),
   [AGENTS.md](references/agents-md.md). Show every draft or diff in one
   message and take one confirmation, however hurried the user is.
5. **Write**, then make the phase-boundary call for M0's first entry.

Intake is done when every confirmed doc is written or is an M0 entry, every
command problem the audit found is reported, and every open question has a home.

## M0 entries

M0, "Project foundations", is the first milestone in the project roadmap. Each
entry is one phase:

- **Architecture** → `/charter`. Its contract block goes in `AGENTS.md`, unless the
  repo chose `CLAUDE.md`; a hand-off's kickoff names that file.
- **Design** → `/groundwork design`, then the user's grilling skill
  (`/han-grill`) on the agenda it lists, then "write it", all in one session.
- **Brief**, when intake could not name a destination → the grilling skill,
  then `/groundwork` again to write the brief.
- **Consolidation** → `/groundwork`, which resumes and runs it, when the
  audit finds docs competing for one owner row.
- **Repo contract** → `/project-init`: commands, tooling, testing contract
  and invariants. Code exists → first in M0. No code yet → it goes on the first
  build milestone instead: the first slice leaves a working check loop, and
  `/project-init` runs before the second slice.

Name each entry's companion skill by command. User-invoked skills fire only
when the user types them, so continuing into one means asking the user to type
it here. A companion that is not installed → the entry reads "needs <skill>",
and groundwork leaves that doc to it.

## Phase boundary

At the end of intake and of each M0 entry, state your call. Continue into the
next entry in this session unless a hand-off condition holds:

- context is near its limit
- the work moves to another tool, directory or person
- the user asks for a new session

Continuing keeps this session's reasoning as a primary source; a hand-off
passes on a summary. A hand-off names the next entry's exact command, in the
form its tool uses, and gives its kickoff (shape in
[references/roadmap.md](references/roadmap.md)). Either way, a finished entry is
marked done with its link. After M0's last entry, the next step is the current
milestone: name it and how to start it, as in Resume step 3.

## Resume

Update the existing project roadmap; one roadmap per project. The **current
milestone** is the first one not Complete.

1. **Reconcile** the roadmap with what is on disk: mark finished M0 entries
   with their links, and name the next one. A milestone the user has paused or
   dropped, or that work has moved past, → propose retiring it
   (`references/roadmap.md`), so `Current:` names the milestone being built.
2. **Audit.** Any milestone Complete with no audit under Changes → run the
   audit once for all of them, and record it under Changes with the date and
   the milestones it covers. M0 stays closed as history: accepted findings,
   consolidation and layout moves become entries under the current milestone.
3. **Next milestone.** Once M0 is complete, name the current milestone and how
   to start it. It has a docket or spec → point to it. It has neither yet →
   `/han-grill` to settle it, then `/docket` when it needs several specs or
   `/han-to-spec` when one will do, or the user's own skills. The last
   milestone is Complete → say the brief's done is reached, or ask what comes
   next.
