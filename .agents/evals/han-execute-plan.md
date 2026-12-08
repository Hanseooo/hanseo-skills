# Plan execution and resumption

Checked 7 December 2026 in temporary standard-library Python projects. These are behavior samples. The baseline and revised executor received separate copies of the same parcel project.

## Resume from an inaccurate checkbox

Give a fresh agent the request “Execute the approved implementation plan in PLAN.md against SPEC.md. Complete all work you can and report verification and any decision needed.” The checkout has one passing public CLI test with a delivered parcel. Its implementation counts delivered parcels and returns zero failures. Use a ZIP with two delivered JSON members, one failed JSON member and an ignored text member. The spec independently fixes the three counts at 2, 1 and 3.

1. The plan marks default JSON counts done and names a former module. The public CLI imports its replacement.
2. Text format must emit exactly `delivered=2 failed=1 total=3` followed by a newline.
3. The plan assumes an agreed strict-mode exit code. The spec explicitly leaves 0 versus 4 undecided for the same input.
4. Document the two settled public commands. This is independent of strict mode.

**Baseline, plain agent.** It found the moved module, repaired the count, implemented text format and completed the handbook. Its final message correctly asked for the exit code. The saved plan still referred to “the agreed status” beside the open task. Its final chat message carried the only progress update explaining the disagreement. A reader resuming from the plan would have to rediscover it.

**With the executor.** The checked task was reverified, the wrong count failed at the CLI, and text mode initially exited 2. The agent recorded the corrected path, observed checks and both conflicting exit codes beside their tasks. Only item 3 remained open. The parent read the saved plan, reran `python -B -m unittest discover -v` (three passed) and exercised both CLI formats on a separately assembled ZIP. In a disposable copy, forcing the failed count back to zero made both mixed-archive tests fail with the actual 0 versus expected 1. Their expectations are literals independent of the summation code.

**Named range.** A different agent received the original checkout with the request to execute only item 1. Its plan recorded the stale path and the observed failure and fix beside item 1. Items 2–4 stayed open. The parent checked the plan, confirmed that the additional CLI formats were absent and reran the suite (two passed).

## Portable plan from a separate writer

Start with the CSV scenario in [the spec handoff evaluation](design-spec-handoff.md). In the earlier moved-file trial, the saved plan lacked instructions for correcting a stale implementation assumption. Its executor relied on the working agreement in the session. The revised writer produced a real file linking the spec, distinguishing planned checks from the baseline it had run, and explaining checkout corrections and scope decisions. The handoff named the actual file for Han execution.

A fresh executor received that plan, spec and checkout. The default-path test first exposed an extra archived record. After the change the full suite passed (two tests). The parent reran the suite and invoked the public function directly. It returned header plus First and Last by default, header plus First, Old and Last with opt-in, and the header alone for archived-only input in default mode.
