# Design spec format

Organize the spec so a reader reviewing one capability can see its problem,
behavior, agreed contract, example and acceptance check together.
Pick the representation that makes the decision easiest to verify.
A table can distinguish modes, a short schema can pin a wire contract, and one
sentence can cover a simple flag. Omit empty categories. Preserve every agreed
clause when using a project's existing spec template.

Choose a worked example that distinguishes the intended behavior from a
plausible wrong implementation. When two values coincide in the source's
example, identify which value the agreement says to display or return. If the
source leaves that open, record the specific question instead of declaring a
data source settled.

Open with a descriptive title, date, Draft or Ready status, and scope.

### Purpose and scope

State the problem and solution from the user's perspective, intended users,
included outcomes and explicit exclusions. Briefly identify existing behavior
that constrains the change. Include agreed end-to-end acceptance journeys.

### One section per capability

Give each section an outcome-based heading. Put the problem, proposed change,
relevant design decisions and rationale, compatibility, worked examples and
acceptance criteria beside each other. A criterion can itself be the worked
example. Put each local open decision beside the behavior it blocks and refer
to its ID in the readiness summary.

This abbreviated example illustrates the shape. Its domain, decisions and
identifiers belong only to the example.

```markdown
## US-03 · Preview a rename

Applies: None

As an editor, I want to preview a rename so that I can check it before saving.

During preview the list displays the draft name. Reopening reads the saved
name. Only confirming the rename updates that saved value.

- AC-05. Preview renaming "North" to "West". The list displays "West".
- AC-06. Cancel the preview and reopen the list. The row reads "North".

| Edge case | Expected behavior | Home |
|---|---|---|
| Preview cancelled after the list displays the draft | Reopening shows the saved name | AC-06 |
```

Group by usable outcome. Give each story a stable `US-01` identifier and
`As an <actor>, I want <outcome>, so that <benefit>` wording. Under each story,
open with `Applies: SH-01, ...` naming applicable shared rules, or `Applies:
None`. Give individually addressable criteria, such as `AC-01`, with a trigger
and observable result. Retain IDs when revising and number additions without
renumbering old references. A story may span several implementation tickets.

Control details belong in explicit criteria. For example, one RGBA-authoring
story can contain separate criteria for a shared keyframe diamond, labelled
numeric Alpha and RGB edits preserving alpha. Grouping changes organization,
never the detail or strength of a requirement.

### Rules shared by several capabilities

Put cross-cutting rules in one authoritative place, with stable `SH-01` IDs
and explicit references from affected stories. Record concrete entry/exit,
feedback, relevant loading/empty/error/disabled states, recovery, undo and
keyboard/focus behavior where agreed. Preserve state distinctions and
exceptions. A generic "accessible" or "handles errors" cannot replace them.

### Edge cases within a capability or across a journey

Sweep every story and journey for edge cases: empty, single and maximum
inputs; invalid or refused input; interruption mid-action (cancel, Escape,
mode switch, navigating away); failure and recovery, including data loss;
ordering and concurrency; save, load, migration and export; locked, hidden or
disabled targets; and interaction with existing features. Record each case that
can occur in a compact table next to its owning capability, or once for a
shared journey, with three columns: the case, its expected behavior and
its home (an AC, an SH rule or an open decision). A case without agreed
behavior becomes an open decision, rather than an invented default or
additional feature.

### Locating design detail

Record agreed interactions, module responsibilities, data flow, interfaces,
schema/compatibility rules, error handling and measured limits where relevant.
Keep the reason for subtle choices beside the choice. If the reason was not
recorded, say so; label inferred rationale. Name modules and contracts rather
than speculative implementation paths. A decision-rich prototype snippet may
be retained with its provenance. This section records design, not build steps.

For code structure, point to the project's documented conventions and
architecture docs rather than restating them. Record only feature-specific
structure and deliberate exceptions, each with its reason. Where structure was
not discussed, name the existing pattern the feature follows as verified
existing behavior. A structural choice without an agreed answer that is hard
to reverse, or that two reasonable implementers would make differently,
becomes an open decision.

### Verification, rollout and risks

Record agreed rollout constraints, material risks and rollback conditions where applicable.
Name confirmed seams, observable checks, existing test precedents and required
acceptance evidence. Preserve supplied literal examples and tolerances.
Separate required checks from actual results. Without execution evidence,
verification is not run; a written spec establishes no passing behavior.

### Open decisions, readiness and sources

List unresolved choices/evidence and the exact behavior each blocks. Use Draft
while consequential decisions or seam confirmation remain unresolved. A ready
design means its prerequisites are settled, not that it is implemented or
implementation is authorized. Preserve source links and decision identifiers.

For a small feature, a header, one capability and a short verification and
readiness close can carry all of this. Keep the source coverage mapping compact.
For a large change, name independent outcomes and their shared acceptance journey.
Honor the requested file scope. If a docket already owns the slice boundaries,
link to it. If more specs would help, identify the proposed boundaries in the
handoff. Implementation steps and commands belong to the separately requested plan.
