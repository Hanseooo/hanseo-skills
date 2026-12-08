---
name: han-to-spec
description: Synthesize an agreed discussion into a spec in the configured issue tracker or usual spec folder, with outcome stories and traceable UX criteria.
disable-model-invocation: true
---

# han-to-spec

Turn the current conversation or supplied design into a written spec.
Synthesize established decisions; preserve unresolved choices as blockers.
This is an independent, user-invoked skill. No companion skill is required.

## Establish the source

1. Read the discussion and any supplied design in full. Inspect relevant
   existing code/tests if that context is missing. Use the project's vocabulary
   and respect its ADRs. Distinguish verified existing behavior from agreed
   changes, proposed additions and assumptions.
2. Identify the highest useful testing seams, preferring existing public
   behavior and as few seams as the feature needs. Reuse already confirmed
   seams. If confirmation is missing, propose the seams and wait for it before
   finalizing. This confirmation is not another product interview.
3. Honor an explicitly requested destination. Otherwise check the project's
   existing issue-tracker configuration. When configured, create a spec issue
   in that tracker using its established project and conventions. Update an
   existing issue only when explicitly named as the destination; read it first
   and preserve unrelated content.
   Without a configured tracker, inspect project instructions and existing
   specs for the usual folder and naming convention. Save Markdown there;
   if no convention exists, use `docs/specs/<feature-slug>-spec.md`. Read before
   updating. Without access to the chosen destination, return the complete
   Markdown and intended issue destination or path, explaining what could not
   be saved. A configured but inaccessible tracker is an access failure, not
   permission to silently substitute a local file. No tracker setup is required
   for the local fallback. Spec writing does not authorize implementation.

## Write the contract

Read [Design spec format](references/design-spec.md) and apply it to the
requested destination. Group the contract by capability so its examples,
compatibility rules, criteria and blockers can be reviewed together.

## Check coverage and stop

Compare the draft against every source requirement, including UX details,
failure paths and exclusions. Every edge-case row names a home that exists in
the draft. Include a compact source-to-AC/SH/blocker index;
every agreed requirement must have an explicit home here or in a verified,
precisely referenced approved source. For each index entry, read the destination
text and compare every source clause, including exceptions and failure behavior.
A source-ID citation alone supplies no behavior. If any clause is missing,
expand the destination before marking coverage complete, even if the draft grows.
Repair contradictions without weakening requirements. Keep unresolved decisions
visible.

Publish or save the spec, report its actual issue link or local path, readiness
and remaining blockers, then stop. Further discovery, implementation-ticket
breakdown and implementation are separate work.

A Ready spec's report ends with one suggested next step and what decided it:

- Honor an explicitly chosen handoff. When a person or fresh agent needs a
  Markdown build sequence, suggest `/han-write-plan <spec>`. This also suits
  work whose order or checkpoints need explaining. A different builder alone
  does not require tickets.
- When separate owners or agents need assignable work, durable blocker tracking,
  or independently scheduled migration batches, suggest `/han-to-tickets`.
  The ticket graph can then go to `/han-implement-spec`.
- For a clear change that can be built directly, suggest `/stint <spec>` or
  the user's chosen executor.

The user starts the next step. For a Draft, report each decision and the
specific behavior it blocks. Identify any independently settled scope without
presenting the entire Draft as ready to build.
