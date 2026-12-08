# Design spec and plan handoffs

Checked 2026-12-07 using fresh agents and isolated temporary artifacts. These
are observed examples, with one run per case unless a rerun is described.

## Discovery controls

Give the brainstormer “Quiz feedback feels weird.” Both versions asked for
one concrete instance. Then supply a confirmed student CSV brief with exact row
membership, headers, archive opt-in, sync excluded, and a different engineer
building. Ask to skip intake. The baseline said “I'd give the engineer that
brief to build from.” The revised skill directed the confirmed brief to
`/han-to-spec` and retained the headers-only case. The direct grill already
selected that handoff. The documented grill kept Tutor scope settled and asked
what should happen to near misses in identification grading.

## Spec controls

Give the writer two confirmed public seams for grading (submit/review) and
two for chat (settings/reply). Cover tutor citations and outside labels, saved
and temporary personas, A+C submitted as C+A, zero for a partial answer, alias
compatibility, undecided HTTP/HTTPS credit at 0.85, and billing excluded. Ask
for clause coverage. Separately ask for a small Ready CSV spec and tell it
one engineer will work in a fresh session from a local plan.

Baseline: the grade example, edge table, data contract, rationale and blocker
were spread across different sections. The small spec had seven sections,
including an empty shared-rules section. The agent routed the solo engineer
through tickets because another engineer would build.

With the format reference, criteria and local exceptions appeared beside the
relevant capability; the CSV output had one story plus verification/readiness.
The solo plan recipient was routed to `/han-write-plan`. A full real-project input
was also tried separately, retaining six capabilities and references to all
eleven input sections. The spec remained Draft, identifying conflicts in the
grading, prompt and preference examples and the two API generation commands.
These were document checks only.

The abbreviated case exposed a further defect. Both selected and
correct sets were A+C in its review example. A downstream plan chose the
student's selections as review data. A fresh reader showed why reviewing a
partial submission distinguishes selected answers from the key. The full
input explicitly requires displaying correct answers, but the short input
leaves this open. After adding the distinguishing-example check, the same
short input produced an explicit blocker for partial-attempt display while
leaving exact-set scoring settled. A fresh planner reading only that revised
spec carried the blocker into the plan and left the unblocked checks runnable.

Regression inputs are [S1–S4](han-to-spec-cases.md). Inspection of S1's
criterion destinations confirmed R1–R12, including last dormant key, atomic
easing refusal with disabled Apply, keyboard Delete routing and export.
S2 stayed Draft with both ownership and collision blockers. S3 selected
tickets for two available agents with shared storage prerequisites. S4 selected
direct implementation for one agent working in one module. An independent
CLI case produced one capability with exit-code, stdout, stderr and file-write
criteria and flagged the limits of checking transient writes using snapshots.

## Cold execution check

Use a temporary standard-library Python module with public
`exportRows(rows, includeArchived=False)`. It takes rows already scoped to a
student, writes a CSV title header, and initially exports every supplied row.
Start with one passing active-note test. The confirmed grill recap is the
spec writer's input. Give the saved spec to a new planner; give only the
resulting plan, linked spec and checkout to a fresh implementer.

The resulting spec identified four acceptance criteria. The plan supplied
literal CSV records for mixed, archived-only and empty input in both modes.
`python -m unittest -v test_export.py` initially passed the existing test.
Adding the six subcases before changing the exporter failed the mixed and
archived-only defaults for the intended reason. After implementation, the
parent reran the same command: two test methods passed. Calling the public
function directly on archived-only input returned a header alone by default
and the header plus the archived row with opt-in. This verifies the portable
handoff in one runnable fixture; no production checkout was supplied.
