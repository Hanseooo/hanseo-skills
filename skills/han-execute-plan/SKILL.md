---
name: han-execute-plan
description: Use when the user wants an approved Markdown implementation plan or a named range of its tasks built and verified.
disable-model-invocation: true
---

# han-execute-plan

Execute the named plan through its final check, or the range the user selected. Read the plan, its source agreement and project instructions. A plan from a conversation can carry its own agreement.

## Pick up the work

Follow the planned order and dependencies. On resumption, compare recorded progress with the checkout and run the relevant public checks before relying on completed work. If a check already passes, inspect what it proves and keep working behavior intact.

The plan supplies the agreed sequence. The source agreement governs scope and acceptance. When a path, interface or command has changed, trace the real entry point or configuration, verify the discrepancy and use the smallest correction that still meets the agreement. If the plan contradicts an explicit criterion, use the criterion. If the available agreement leaves a material choice open, identify precisely which tasks depend on it. Complete independent work and ask for the missing decision. Follow the user's and project's rules for branches, commits and reviews.

## Build and verify

For a behavior change, use `/tdd` when available at the agreed public interface. Without it, apply the same cycle: choose one observable outcome, derive its expected result independently from the spec or a worked example, run the test and observe the intended failure, make the smallest change, and rerun. A value computed by the implementation or its helper cannot be the expected result. A test that fails during setup has yet to demonstrate the behavioral defect. For a documentation or configuration step, check its effect on the actual artifact.

After each verified task, use the plan's checkboxes or existing project progress record. Put the observed check beside the task. Record a corrected assumption or unresolved blocker there too, including which later work it affects. If the plan is read-only, return those notes keyed to its tasks for the next reader.

Run the relevant suite and exercise the agreed end-to-end entry point for the selected scope. Report completed tasks, checks and actual results, deviations, and any blocked or unverified work. Keep blocked tasks open even when the rest of the suite passes.
