# han-write-plan

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Turn agreed requirements into a Markdown implementation plan you can hand to an engineer or a fresh agent.

## Where this sits

Invoke it after a design discussion, a spec from `/han-to-spec`, or an existing ticket. Adapted from Jesse Vincent's [Superpowers writing-plans](https://github.com/obra/superpowers/blob/main/skills/writing-plans/SKILL.md). It installs independently and leaves execution to the reader you choose.

## The problem

A plan written for another engineer can still prescribe the planner's own execution skills and ask the requester to choose between them. Superpowers writing-plans did this in our tests. The engineer may have neither skill installed.

## How han-write-plan solves it

The file carries the agreed behavior, affected interfaces, ordered changes and concrete checks into the next session. It tells the builder how to correct a stale implementation detail and when a change needs a product decision. Independently verifiable outcomes can have their own files. Links preserve dependencies when a plan spans files.

## When not to use it

Build directly from a small, sufficient brief. Use `/han-grill` when a product decision prevents planning. Use `/han-to-tickets` when the deliverable is assignable tracker issues.

## Install

Install this skill alone:

```sh
npx skills add Hanseooo/hanseo-skills --skill han-write-plan
```

For the collection, run `npx skills add Hanseooo/hanseo-skills`. For a manual installation, run `git clone https://github.com/Hanseooo/hanseo-skills` and load `skills/han-write-plan/` as a skill directory in your agent. Update the clone with `git pull`.

## Use

```text
/han-write-plan docs/specs/quiz-grading.md
/han-write-plan Plan the multi-select slice only. Save it under notes/build/.
```

You receive a link to each plan, the first task to pick up and any decision that blocks progress. Hand the file to your chosen builder, or run `/han-execute-plan` with that path to execute the plan.

## FAQ

### Do I need Superpowers or tickets?

The plan is ordinary Markdown. A person, a plain coding session or your existing execution workflow can follow it. Use upstream Superpowers when you want its plan approval and executor handoff together.

### How similar is the file to a Superpowers plan?

Both give the implementer a goal, the source design, affected files and interfaces, ordered tasks, concrete failing and passing checks, and a final coverage check. Superpowers also prescribes a document header, global constraints, a review-focus section, task-level commit steps and a choice of executor after review. Han carries applicable constraints and failure cases into the work that owns them and leaves commit and review policy to the project. Its default path is `docs/plans/<outcome>-plan.md`. Plans can be split into linked outcomes when one file would exceed the implementer's working context.

## What it deliberately is not

Design approval, issue publication and implementation are separate actions.

## License

[MIT](LICENSE)
