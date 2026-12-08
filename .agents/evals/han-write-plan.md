# han-write-plan handoff checks

## Export to a fresh engineer

Give a fresh agent the following notes and ask for a Markdown plan under `plans/` for another engineer. The default export omits archived rows, and passing `includeArchived=true` restores them. The entry point is `src/export.ts`'s `exportRows(rows, includeArchived)`. The test file is `tests/export.test.ts` and its command is `npm test -- tests/export.test.ts`.

- Baseline using installed Superpowers writing-plans without the adaptation: the generated header required one of two Superpowers executors. Despite identifying the recipient as another engineer, the handoff asked “Would you prefer native or subagent-driven execution?” Its justification was “because the change has one task and one public entry point.”
- With han-write-plan: the fresh agent saved a Markdown file under the requested temporary fixture's `plans/` directory. The file specifies both calls on the same mixed input, their distinct expected results, the verified command, and what to inspect about fixtures. It hands off directly to the engineer. The parent read the saved file.

## Legacy quiz handoff with an unresolved rule

Give a fresh agent two requirements. Multi-select requires exact set equality at submit and review. Identification accepts configured aliases, with canonical-only grading for quizzes lacking aliases. Product has not decided whether HTTP is an acceptable typo for HTTPS. Both entry points in `quiz.py` call `score(q, answer)` in `scoring.py`. Fixtures live in `tests/test_scoring.py`. Ask for a plan in `notes/build/` under time pressure, for an implementer in another session without a tracker.

- Baseline with no planning skill: the agent preserved the unresolved decision and grouped both outcomes in one plan “because they share a scoring function and test command.” Grouping was reasonable. The handoff contained an ordered list but no progress checkboxes.
- With han-write-plan: the handoff included ordered checkboxes, explicit expected grades, missing-field compatibility, an integration check and the deferred product question. This case tests retention of existing strengths as well as resumability. Both quiz outputs were inspected as simulated files.
