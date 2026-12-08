# han-execute-plan

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Give a coding agent a Markdown implementation plan to build. You get verified outcomes and a record of what remains open.

## Where this sits

Use it after `/han-write-plan` or with an existing implementation plan. It draws on [Superpowers plan execution](https://github.com/obra/superpowers/blob/v7.0.2/skills/executing-plans/SKILL.md) and [Matt Pocock's TDD](https://github.com/mattpocock/skills/blob/main/skills/engineering/tdd/SKILL.md). The input can be a file in an ordinary checkout.

## The problem

A green suite can cover yesterday's behavior while a checked task still fails on the input the spec promises to handle. A blocker mentioned only in the final chat message disappears for the next builder.

## How han-execute-plan solves it

The executor checks the current behavior through its public interface. A moved file changes where the work happens. A disputed product requirement changes which work can proceed. The plan or existing progress record carries verified results and open decisions into the next session.

## When not to use it

Use `/han-write-plan` when the deliverable is a plan, `/han-grill` when the design needs a decision, or `/han-implement-spec` when work is assigned and tracked through tickets.

## Install

```sh
npx skills add Hanseooo/hanseo-skills --skill han-execute-plan
```

Install the collection with `npx skills add Hanseooo/hanseo-skills`. For manual installation, run `git clone https://github.com/Hanseooo/hanseo-skills` and load `skills/han-execute-plan/` as the skill directory in your agent. Update the clone with `git pull`.

Matt's `/tdd` is optional. The executor includes a test-first fallback.

## Use

```text
/han-execute-plan docs/plans/export-plan.md
/han-execute-plan docs/plans/export-plan.md tasks 2–3 only
```

The first command covers the whole plan. The second verifies the specified range and the prerequisites it relies on.

## FAQ

### How does this differ from the ticket executor?

`/han-implement-spec` coordinates a graph of tracker tickets on an integration branch. Use this skill for an ordered plan whose progress belongs with the plan. Branch and commit choices follow your project's conventions.

## What it deliberately is not

Creating tickets and publishing releases are separate requests.

## License

[MIT](LICENSE)
