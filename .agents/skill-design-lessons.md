# Skill design lessons

Read this before proposing a change to a skill's rules. Each lesson comes from a
proposal the owner or an audit corrected. Add one when that happens again.

## 2026-12-01: pre-code workflow review

A research-backed review proposed eight changes, and an audit cut them to five
smaller ones ([spec](specs/pre-code-workflow-sizing-spec.md)). The first draft
was more rigid than the skills it meant to improve.

1. **Find the existing rule first.** Three of the eight proposed fixes already
   existed: groundwork's Keep docs current row for milestone status, the audit's
   Stale and Competing classes, and charter's three-part ADR bar. Grep the skills
   for the behavior before writing it.
2. **When an existing rule failed, find why it didn't fire.** Repo B had the
   milestone-status row and still drifted, because the roadmap template's
   `Current:` line invited slice detail that nothing maintains. Fix that cause.
   A second rule beside the first only adds weight.
3. **Leave context-dependent calls to judgement, with stated evidence.** If the
   owner's corrections run both ways (as often "do more" as "do less"), the right
   answer depends on context, and a fixed table will be wrong half the time.
   Have the skill state its call and the evidence where the user already
   confirms, and let the user correct it. A size setting with fixed consequences
   was dropped for this reason. Anthropic: "Match the level of specificity to
   the task's fragility and variability"; planning is an open field, not a
   narrow bridge
   ([best practices](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices)).
4. **Test a rule against a project that changes.** Ask whether it still holds
   when a prototype becomes a product, or a product a platform. A rule that only
   fits the project as it is today will lock that project in.
5. **A rule that forbids a good outcome downgrades the skill.** "No
   `architecture.md` at the smallest size" would have blocked one a project
   needed. Prefer wording that makes the judgement sharper (define "hard to
   reverse" concretely) over a ban on a category.
6. **Continue by default at a phase boundary.** Hand off only when context is
   near its limit, or the work moves to another tool, directory or person. A
   fixed "each in a fresh session" rule cost five sessions on a nine-file
   repo. Source: `ask-matt/PHASE-BOUNDARIES.md` in
   [Matt Pocock's skills](https://github.com/mattpocock/skills).
7. **State the reading instead of adding a question.** One sentence in a
   playback ("reading X as one case of Y") catches a misread at no cost. A
   mandatory question fires on every input, including the ones read correctly.
8. **Let companion skills keep their own branching.** `/prototype` already
   chooses between a logic/state prototype and a UI one, and states its
   assumption when unsure. Route to it, and leave its internal choices to it.
9. **Compare with upstream before designing.** Matt's skills scale by routing
   questions ("can you settle this in conversation?", "is this a multi-session
   build?"), not by size labels. Read the current upstream skill before adding
   a mechanism it doesn't have, and name why this collection needs it.
10. **When you drop a pattern from one skill, grep the others for it.** The size
    setting was dropped from groundwork's plan, but charter already had one
    (`prototype / product / platform`, with "prototype → no `architecture.md`").
    The audit read only the charter lines the plan touched, so it missed it
    until the owner asked about charter's companions.

## 2026-12-01: final audit before implementation

A full read of every pre-code skill, plus research on how other skill authors
work, found 11 more problems in the reduced plan.

11. **Require an observed failure, and drop a change its baseline doesn't
    show.** Matt's `SCOPE.md` rejects "it would be better if…" changes, and
    superpowers says "If the control doesn't exhibit the failure, there is
    nothing to fix — stop." For a change to an existing skill, the baseline is
    its current version (Anthropic's skill-creator), not "no skill".
12. **Quote the source rule exactly when you adapt it.** SH-01's first draft
    said continue when the next phase needs this one's reasoning *and* context
    has room. Matt's tree says *either*, so the draft blocked the common case.
    Read the source line again before writing it in your own words.
13. **Check a definition at both ends.** "Rewriting code that exists or is
    about to" let every pre-code pick through, and without its second half it
    would let none through. Try a definition against a case that should pass and
    one that should fail before adopting it. Better still, reuse a tested one
    (Matt's "a quarter to swap out").
14. **A cleanup rule must respect what links to the thing it deletes.**
    Deleting merged specs looked like drift prevention, but docket links each
    spec as the slice's behavior record. Before removing a kind of file, grep
    for what points to it.
15. **Respect the companion's own contract.** `/prototype` keeps prototypes on
    a throwaway branch, and a user-invoked skill is hidden from the model. A
    route that ignores either can't work as written. Read the target skill's
    rules, not just its description.
16. **Tune wording on the model you use.** Haiku-only evals push wording toward
    more detail than Opus needs. Run each GREEN on Opus too.
17. **Leave working defaults alone.** Counts like "2–3 approaches" steer
    quality, and none has failed. Removing every fixed number is its own kind
    of over-fitting; change one when a run shows it failing.
