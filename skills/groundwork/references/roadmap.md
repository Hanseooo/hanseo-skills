# Project roadmap

The route from here to the brief's "done", and the only place status lives.
Default path: `planning/roadmap.md`, beside docket's feature roadmaps.

## Shape

```markdown
# Project roadmap

Destination: [brief](../docs/brief.md). <one line>
Current: M<n> — <link to its docket, or its single spec>

## M0 — Project foundations
Status: In progress
Entries:
- [ ] <Entry name> — <commands to type>
  Needs: <docs or decisions it reads>. Writes: <doc>. Done: <link once written>

## M1 — <usable outcome>
Status: Not started | In discussion | In progress | Complete
Exit criteria: <observable checks>
Depends on: M0
Project rules: P-01, G-03
Repo contract: <first build milestone, when intake found no code> First slice leaves a working check loop; `/project-init` runs before the second slice. Done: <link>
Out of scope: <exclusions>
Breakdown: <link to its docket, or its single spec>
Evidence: <link once complete>

## Retired
- M<n> <title>: <dropped or deferred> <date>. <why>. Reopen when: <condition>

## Changes
- <date>: <what moved and why>
- <date>: audit after M<n>[, M<n>]: <findings and where they went, or none>
```

## Milestones

- A milestone is a usable outcome, never a layer ("backend done"). Technical
  prerequisites sit inside the outcome they enable.
- Each entry is the destination a docket starts from: outcome, exit criteria,
  dependencies, rules in scope and exclusions. Its detail lives in that docket
  or spec once one exists.
- A milestone small enough for one spec links the spec directly. One that would
  need several dockets splits into several milestones.
- New milestones start as outlines, the first included. Revise them as
  evidence arrives and record why under Changes; ask before changing the
  brief's scope.
- Dropping or deferring a milestone: delete its section and add one line under
  Retired with the date, the reason and where any finished work went. A deferred
  one also names what reopens it; when that happens it moves back under the same
  ID. IDs are never reused.
- IDs: `M` for milestones, `P` for project rules (in the brief) and `G` for
  technical rules (in `AGENTS.md`). Decisions are ADRs. Dockets keep their own D, RS and J IDs inside their files.
- Each level holds status for its own children only: the roadmap tracks
  milestones, dockets track slices, the tracker tracks tickets. `Status:` is
  one of the four values above, and `Current:` holds only the milestone and
  its link (M0 has none); read slice and ticket progress from the docket or
  tracker. `Current:` names the current milestone, the first not Complete;
  when it has no docket or spec yet, the link slot says so.

## M0 kickoff prompts

An M0 entry handed off at a phase boundary (`SKILL.md`) starts without this
session's context, so the hand-off gives a kickoff carrying what that session
needs. Write it at the hand-off, not into the roadmap at intake:

- what to read first (the brief, this roadmap, relevant existing docs)
- what to settle, as topics, never pre-made answers
- which doc it writes, and where
- what to update afterwards: this M0 entry, and a `Read when` line in `AGENTS.md`
  for the new doc

M0 is complete when every entry is done or the user drops it; no M0 entry
waits on a build milestone. The roadmap keeps it as history.
