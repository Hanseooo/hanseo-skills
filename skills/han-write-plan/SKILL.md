---
name: han-write-plan
description: Turn a spec, ticket or agreed requirements into Markdown implementation plans that a fresh engineer or agent can execute.
disable-model-invocation: true
---

# han-write-plan

Write the plan files requested. The reader has the checkout and the plan, and may have no other skills installed.

## Ground the plan

Read the supplied spec, tickets or agreement. Trace the public entry points through the implementation and existing tests. Check commands against repository configuration. Distinguish existing files and interfaces from proposed ones. When working from partial evidence, name the missing fact and how to check it before the dependent edit. A product choice that changes acceptance belongs in a named blocker on the affected work. Continue planning settled work.

## Size and save

Honor the requested destination, then the repository's plan convention. Otherwise use `docs/plans/<outcome>-plan.md`. Read before updating an existing file. For one coherent outcome write one plan. When the work exceeds a fresh reader's working context, split at independently verifiable outcomes. Name files for those outcomes and link prerequisites and the final integration check. Two outcomes touching the same file may share an edit sequence without sharing an acceptance test. If only the first slice was requested, identify the deferred scope in the handoff. Keep approved scope and shared decisions in their existing source.

## Write for the next implementer

Start each file with the goal, source path or URL and relevant section, constraints and intended approach. If the only source is conversation, carry its agreed literals, exceptions, unresolved decisions and the reason for any choice a fresh builder could reasonably reverse.

Include an execution note in the saved file. Follow the plan as the agreed sequence. The approved spec (or the agreement recorded in the plan) governs acceptance. If the checkout disproves a step, verify the discrepancy, record the smallest correction that preserves the agreement, and continue. A change to agreed behavior or scope needs a decision from the user. Identify the work it blocks. Mark progress from observed checks.

Give each task a verifiable outcome and ordered checkboxes:

- Identify the files to read, change, create or test. Name the interface the task consumes or produces where a neighbor depends on it.
- For changed behavior, specify a failing test through the public interface, its concrete input and expected result, the command and the intended reason for failure. Use existing fixtures and test conventions. Group setup with its first consumer.
- Describe the smallest implementation change that satisfies that check. Include exact agreed values and short snippets where they settle a real ambiguity. Leave ordinary function bodies to the implementer.
- Give the command to rerun and the expected passing result. Close with the end-to-end check that proves the goal. For non-code tasks, use the observable before/after check appropriate to the artifact.

Before saving, trace every in-scope criterion, compatibility rule and failure case to a task or blocker. Check that names agree across tasks, that prerequisites actually gate the work, and that each expected result follows from the source. Clearly distinguish planned checks from recorded evidence.

Return links to the written files, the first runnable task and any blocked decision. Honor the chosen implementer. When the user wants a Han command for execution, suggest `/han-execute-plan <actual-plan-path>`. Creating the files completes the planning request.
