# hanseo-skills

Agent skills for taking an idea through design, planning and implementation. For one builder working from a written agreement, the usual Han path is `/han-to-spec → /han-write-plan → /han-execute-plan`. Start with whichever step your work needs. See [Choosing the next skill](#choosing-the-next-skill) for the ticket and direct-build paths.

## Why these skills exist

**The problem with multi-session agent work:**

You ask an agent to design messaging in one brainstorming session. It produces something that reads like a finished design but isn't — edge cases go unnamed, architecture choices get made by accident, placeholder decisions ("show an error") stand in for real ones. The gaps are hard to spot because the writing is confident.

The fix is obvious: split it. One session on persistence, another on sync, another on the UI. Each one is small enough to actually think about — so the spec is thorough.

But splitting introduces its own failure: **session 4 contradicts session 1.** You decided in the UI session that messages appear instantly and reconcile later. But the sync model you picked two sessions after that can't support it. Nothing catches it because each session ended in its own file and nobody re-reads the old ones. You find out at implementation time.

**Skills for multi-session work:**

- **charter** captures architectural decisions *before* the first brainstorming session, so later sessions inherit them instead of re-deriving them.
- **docket** explores a feature and creates one evolving roadmap. Reference it during slice discussions, then invoke your spec skill separately. The roadmap is an index: one status cell per slice, with evidence linked from the tickets or PR. Carried instructions let later sessions keep it current without invoking Docket again.
- **stint** builds once the designing is done, in sittings sized by how much codebase a run has actually read rather than by ticket count. It pins the point review measures against before writing any code, and stops reviewing after two passes instead of looping toward a "clean" that judgement-call findings never reach.

One skill sits upstream of all three: **product-discovery** decides whether a product is worth building at all, and how much proof that call needs, before any design session starts.

## Skills

| Name | Description | Type |
|------|-------------|------|
| [charter](skills/charter/README.md) | Produce a project's decision layer (architecture.md, ADRs, an operating contract in AGENTS.md or CLAUDE.md) | model-invoked |
| [docket](skills/docket/README.md) | Create an evolving feature roadmap for user-invoked slice specs | user-invoked |
| [stint](skills/stint/README.md) | Build one sitting's worth of tickets per run, with review's fixed point pinned up front and a hard stop after two review passes | user-invoked |
| [groundwork](skills/groundwork/README.md) | Set up a software project's agent docs (project brief, project roadmap, AGENTS.md) or fill an existing repo's gaps, with architecture and design planned as M0 entries it continues into | user-invoked |
| [project-init](skills/project-init/README.md) | Write or audit a repo's AGENTS.md from repo evidence and a short interview: exact commands, run steps, testing contract, invariants and scope | user-invoked |
| [hack-init](skills/hack-init/README.md) | Set up a hackathon repo's AGENTS.md so several people's agents build one demo in parallel: demo journey as scope, a walking-skeleton first ticket, folder lanes, and testing and review sized for a deadline | user-invoked |
| [product-discovery](skills/product-discovery/README.md) | Decide what independent product to make, or whether to keep going with one, ending in a build / validate / narrow / kill call sized to the stakes | model-invoked |
| [han-reel](skills/han-reel/README.md) | Make a motion-graphics film in code, such as a launch video or product reel: a test clip before the full build, recorded music you pick by ear, and a log of what you liked | model-invoked |

### Adapted skills

These skills adapt Matt Pocock's workflows and Superpowers planning, with
design practices from Superpowers brainstorming and Every's ce-brainstorm.
Install the skills you use. `han-grill-with-docs` also needs `han-grill` and
Matt's `domain-modeling`.

| Name | Description | Type |
|------|-------------|------|
| [han-brainstorm](skills/han-brainstorm/README.md) | Turn a vague idea into a confirmed brief of actor, outcome, success and boundaries | user-invoked |
| [han-grill](skills/han-grill/README.md) | Stress-test decisions with meaningful options, explicit tradeoffs and grounded recommendations | model-invoked |
| [han-to-spec](skills/han-to-spec/README.md) | Write a spec to the configured tracker or usual spec folder, with outcome stories, detailed UX criteria, an edge-case table and source coverage | user-invoked |
| [han-write-plan](skills/han-write-plan/README.md) | Turn a spec, ticket or agreed notes into implementation plan files for a human or agent, with concrete checks and dependencies | user-invoked |
| [han-execute-plan](skills/han-execute-plan/README.md) | Build a Markdown plan or named task range, verify the public behavior and record progress for the next session | user-invoked |
| [han-grill-with-docs](skills/han-grill-with-docs/README.md) | Run han-grill while recording settled terms and decisions in the project's existing glossary and decision record | user-invoked |
| [han-to-tickets](skills/han-to-tickets/README.md) | Publish approved vertical tickets to the configured tracker with scope, complexity, blast radius and an implementer briefing in their bodies | user-invoked |
| [han-implement-spec](skills/han-implement-spec/README.md) | Implement a spec's ticket graph on one integration branch, with agents, worktrees, strong models and full test runs only where the work needs them | user-invoked |

### Choosing the next skill

Start with `/han-brainstorm` if the problem is unclear. Use `/han-grill` when the goal is clear and design choices remain. Once you agree on the behavior, use `/han-to-spec` when you want that agreement in writing. A Ready spec suggests one next step:

- `/han-write-plan` for a Markdown build sequence with checkpoints. Then run
  `/han-execute-plan <plan-path>` to build it, or hand the file to your chosen engineer.
- `/han-to-tickets` for assignable work with tracked dependencies. Use
  `/han-implement-spec` when you want an agent to execute the ticket graph.
- Build directly with your usual executor when the spec already gives the builder enough to start.

A fresh session can pick up a plan file. Choose tickets when pieces need their own owner, status or blocking relationships. For a large plan, split at outcomes you can verify independently and link the final integration check. An individual ticket can have its own plan if its implementation order needs explanation.

The user starts the next skill. A Draft spec identifies which decisions still block work.

### Design choices

- **han-brainstorm** clarifies the problem and checks how the user's requirements interact. Its recap suggests grilling when design choices remain or a spec when a settled design needs to travel.
- **han-grill**: an approach comparison first when none is chosen, costed options, grounded recommendations, and probes of consequential code structure.
- **han-grill-with-docs** uses the project's glossary and decision record. Where either is missing, it can create the corresponding `GLOSSARY.md` or `docs/adr/`.
- **han-to-spec**: capability sections keep contracts, examples and acceptance criteria together. The [format reference](skills/han-to-spec/references/design-spec.md) also covers edge cases, shared rules, readiness and source coverage.
- **han-to-tickets**: each ticket body is an implementer briefing, with scope, complexity and blast radius fields.
- **han-implement-spec**: worktrees only for parallel tickets, model tiers, an impact sweep, fewer full test runs and one review by default, since you review the branch yourself.

Each skill's README explains its upstream influences and when to use it.

## Install

Browse and install skills from this collection:

```
npx skills add Hanseooo/hanseo-skills
```

See each skill's README for its specific install command and usage.
