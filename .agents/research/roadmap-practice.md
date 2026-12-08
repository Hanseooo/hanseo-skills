# How engineering teams keep roadmaps, and how groundwork and docket compare

Retrieved 2026-12-03. Input for a review of the roadmap formats in `skills/groundwork/` and `skills/docket/`. Facts come first. Comparisons and candidates are labelled and kept apart.

## How to read this file

Evidence tags:

- **[measured]**: a count or date I took from a primary source, such as a repo probe or commit date. The sample is never random, so it describes the sample only.
- **[vendor guidance]**: the owner of a tool, format or process says so.
- **[practitioner opinion]**: experience or argument from a named person or vendor selling a method.

Other labels: **inferred** is my reasoning, not a source's statement. **inconclusive** means the check could not settle it.

---

## 1. The repo's formats, as written

**Project roadmap** (groundwork), from `skills/groundwork/references/roadmap.md`, default path `planning/roadmap.md`:

- Header: `Destination:` (link to brief plus one line) and `Current: M<n> — <link to docket or single spec>`.
- One section per milestone. M0 "Project foundations" holds checkbox `Entries:` (commands, `Needs:`, `Writes:`, `Done:` link).
- Build milestones: `Status:` one of Not started, In discussion, In progress, Complete. Then `Exit criteria`, `Depends on`, `Project rules` (P/G IDs), optional `Repo contract`, `Out of scope`, `Breakdown` (docket or spec link), `Evidence` (link once complete).
- `## Changes`: dated lines for route moves and for each post-milestone audit.
- Rules: a milestone is a usable outcome, never a layer. Each level holds status for its own children only. `Current:` is the first milestone not Complete. Kickoff prompts are written at a hand-off, not stored in the roadmap.
- No dates or durations on milestones. No section for open questions or for dropped milestones. Only M0 entries can be dropped ("every entry is done or the user drops it").

**Feature roadmap** (docket), from `skills/docket/SKILL.md`, path `planning/<feature-slug>-roadmap.md`:

- An "index, not a store". Fixed sections: a carried "Working with this roadmap" block, Destination and scope, Shared decisions (D IDs), Roadmap rules (RS) and journeys (J), Slices table (ID, outcome, depends on, status, spec link), `Current: S<n>`, Retired IDs, Uncertainty, Changes.
- Slice status: Outline, Specified, In progress, Complete, with a link to evidence or gap.
- Changes logs route changes only. Progress is a status-cell edit. "git dates its edits."
- Self-maintenance: the roadmap carries its own update instructions. The skill admits "a session without that context may leave stale status until the next reference reconciles it."

---

## 2. External practice (facts)

### 2.1 Where roadmaps live

- **Few prominent repos keep a root `ROADMAP.md`.** [measured] I probed 46 well-known repos (language runtimes, CNCF projects, dev tools, small libraries, agent tools) for `ROADMAP.md` at the root via the GitHub contents API. Two had one: containerd and moby. Three more keep a roadmap page in their docs tree: backstage (`docs/overview/roadmap.md`), argo-cd (`docs/roadmap.md`), minikube (`site/content/en/docs/contrib/roadmap.en.md`). Hand-picked sample, so this says nothing about the wider population (inconclusive as a rate).
- **containerd's `ROADMAP.md` exists to say it does not use one.** [vendor guidance] "`ROADMAP.md` files are common in open source projects, but we find they quickly become out of date. We opt for an issues and milestone approach". "Issues are the what, milestones are the when." https://github.com/containerd/containerd/blob/main/ROADMAP.md
- **Argo CD's roadmap page is links only.** [vendor guidance] "Argo CD does not publish a dated feature roadmap." The page points to release cadence, GitHub milestones, a `proposal:required` label, accepted design docs in `docs/proposals`, and most-upvoted issues. "The links below always show the current state of the project." "An accepted proposal is not a commitment to a release date." https://github.com/argoproj/argo-cd/blob/master/docs/roadmap.md
- **GitHub's own public roadmap is a repo of issues on a project board.** [vendor guidance] "Every item on the roadmap is an issue", labelled with a release phase (exploring, in design, preview, ga). Columns are quarters plus an Exploratory column with no timeframe. A shipped item is closed "with a comment linking to the relevant Changelog post." https://github.com/github/roadmap
- **GitHub tooling models a roadmap as a view over issues, not a file.** [vendor guidance] The Projects roadmap layout positions issues on a timeline using "custom date and iteration fields", with vertical markers for iterations and milestones. https://docs.github.com/en/issues/planning-and-tracking-with-projects/customizing-views-in-your-project/customizing-the-roadmap-layout. A milestone shows a due date, percent complete and open/closed counts. https://docs.github.com/en/issues/using-labels-and-milestones-to-track-work/about-milestones
- **GitLab keeps direction in direction pages and epics.** [vendor guidance] The public direction page lists planned items tagged with epic numbers, with the disclaimer "Plans subject to change." https://about.gitlab.com/direction/. The handbook: "We try to avoid creating epics for time frames as reaching a certain date shouldn't be considered an exit criteria for feature development. Instead scope epics for product features with a clear user experience goal in mind." https://handbook.gitlab.com/handbook/product/product-processes/planning-with-gitlab/

### 2.2 What roadmaps contain

- **Themes with tracking links.** [vendor guidance] Moby's roadmap is prose themes ("Runtime improvements", "Rootless Mode", "Testing"), each with tracking issues. It states what the file is for: help contributors "determine if a contribution could be conflicting with some longer term plans." https://github.com/moby/moby/blob/master/ROADMAP.md
- **Time-boxed initiatives.** [vendor guidance] Backstage lists a few half-year initiatives, says it is "not a complete list of all work", and that "The roadmap is updated every 6 months". https://github.com/backstage/backstage/blob/master/docs/overview/roadmap.md
- **Checkbox lists per year and principle.** [vendor guidance] minikube groups `[ ]`/`[x]` items under numbered principles, calls itself "a living document", and asks for PRs to change it. https://github.com/kubernetes/minikube/blob/master/site/content/en/docs/contrib/roadmap.en.md
- **Problems with owners, not solutions.** [vendor guidance] Rust Project Goals (RFC 3614): "Goals are a contract", "Goals aren't everything, but they are our priorities", "Goals cover a problem, not a solution." Six-month periods, because annual is not nimble and quarterly "is quite regular overhead". Progress via tracking issues and monthly posts. https://github.com/rust-lang/rfcs/blob/master/text/3614-project-goals.md
- **Proposal documents with a status field.** [vendor guidance] A KEP's `kep.yaml` carries `status: provisional|implementable|implemented|deferred|rejected|withdrawn|replaced` and per-stage target milestones. "rejected: ... The KEP is kept around as a historical document." The process exists partly because adopters "need a forward-looking roadmap". https://github.com/kubernetes/enhancements/blob/master/keps/NNNN-kep-template/kep.yaml, https://github.com/kubernetes/enhancements/blob/master/keps/sig-architecture/0000-kep-process/README.md
- **Go uses issues, a project board and milestones.** [vendor guidance] A proposal "is a suggestion filed as a GitHub issue"; design docs live at `design/NNNN-shortname.md`. Accepted proposals move "out of the Proposal milestone into a work milestone." Board columns include Hold and several Declined variants. https://github.com/golang/proposal/blob/master/README.md
- **Now/Next/Later.** [practitioner opinion] Janna Bastow (ProdPad, which sells roadmap software) claims to have invented it: Now is well defined, Next is less detailed, Later is "everything else you've proposed doing". Argues dated timelines give "an illusion of certainty". https://www.prodpad.com/blog/invented-now-next-later-roadmap/
- **No backlog, bets with a fixed appetite.** [practitioner opinion, from a vendor's method book] Shape Up: "Backlogs are a big weight we don't need to carry." "Really important ideas will come back to you." Bets are "commitments" over six weeks with a "cap on the downside". Long-range plans are kept informally: "we keep it in our heads". https://basecamp.com/shapeup/2.1-chapter-07, https://basecamp.com/shapeup/2.2-chapter-08

### 2.3 How they stay current, and how they fail

- **Staleness is the failure every source names.** containerd's reason for dropping the file (above). Rust: the earlier roadmap process "did not assign owners", "didn't have an effective mechanism for tracking progress", and with no owner for authoring it "floundered" (RFC 3614, above).
- **The examples show it.** [measured, read 2026-12-03]
  - Backstage's page headed "2025 Spring Roadmap" says the "next update is planned for April 2024". Last commit 2026-02-17.
  - minikube's newest section is "2025". Last commit 2026-05-28.
  - Moby's file still says "The roadmap process is new to the Moby Project" and cites tracking issues numbered #32866 to #38043. Last commit 2025-07-31.
  - containerd's pointer file, last commit 2023-01-18, stays accurate because it holds no items.
- **Files that only link stay accurate longer.** containerd and Argo CD hold no item state, only links to live tracker queries. *Inferred* from the two cases: a file that stores no status cannot go stale on status.
- **Cadence is how teams keep them current.** Backstage every 6 months, Rust every 6 months with monthly updates, GitLab runs monthly direction-update issues (seen in search results, e.g. https://gitlab.com/gitlab-com/Product/-/issues/4874; not opened, so inconclusive on content).

### 2.4 Agent-tool guidance on planning files

- **Anthropic, Claude Code:** interview the user, "write the spec to SPEC.md", then "start a fresh session to build from it, so the build begins with a clean context and a written definition of done." The same file is what the reviewer checks against. [vendor guidance] https://code.claude.com/docs/en/best-practices
- **Anthropic, long-running harness:** an initializer writes a feature list (200+ features, all "failing") plus a progress file. Each session reads progress notes and git log, runs a basic end-to-end check, then picks one unfinished feature. Named failure: agents mark features done without proper testing. JSON was chosen because "the model is less likely to inappropriately change or overwrite JSON files compared to Markdown files." [vendor guidance] https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents
- **OpenAI, Codex ExecPlans:** a `PLANS.md`-defined plan "must be fully self-contained" and must keep living sections: Progress (timestamped checkboxes, "Use timestamps to measure rates of progress"), Surprises & Discoveries, Decision Log, Outcomes & Retrospective. "These are not optional." `AGENTS.md` points to it. [vendor guidance] https://developers.openai.com/cookbook/articles/codex_exec_plans
- **GitHub spec-kit:** a `constitution.md`, then one numbered directory per feature (`specs/003-chat-system/` with `spec.md`, `plan.md`, `tasks.md`). It describes no project-level roadmap or milestone concept. Its stated failure mode: "Code was the source of truth, and as it moved forward, specs rarely kept pace." [vendor guidance] https://github.com/github/spec-kit/blob/main/spec-driven.md
- **Kiro:** per-spec `requirements.md`, `design.md`, `tasks.md`; "Tasks are updated as in-progress or completed." Steering `product.md` holds purpose, users, features and objectives, with no roadmap. No multi-spec roadmap is described. [vendor guidance] https://kiro.dev/docs/specs/, https://kiro.dev/docs/steering/

---

## 3. Answers

### Q1. Do professional teams use an in-repo ROADMAP.md?

Some do, most of the large projects sampled do not. Where a roadmap exists, its shape is one of:

1. **Pointer file** to tracker labels and milestones (containerd, Argo CD).
2. **Themes with tracking issues** (Moby).
3. **Time-boxed initiatives or goals** on a 6-month cadence (Backstage, Rust Project Goals).
4. **Checkbox list by year** (minikube).
5. **Tracker view** with phase labels and quarter columns, no file (GitHub's roadmap, GitHub Projects, GitLab epics, Go's proposal board).

Status for in-flight work lives in the tracker in every case examined. Files holding item status went stale. No agent vendor ships a project-level roadmap file. They ship per-feature specs and plans (Claude Code `SPEC.md`, Codex ExecPlans, spec-kit, Kiro) and, in Anthropic's harness, a feature list plus a progress log.

### Q2. Does the repo's format fit a solo developer driving agents?

Fit, with sources (*inferred* comparisons):

- **Outcome milestones, no dates.** Matches GitLab ("a certain date shouldn't be considered an exit criteria"), Rust ("problem, not a solution"), Argo CD (no dated roadmap). A solo developer has no outside party to promise dates to.
- **Index, not a store, with status per level.** Matches the containerd/Argo CD pattern that held up. Ticket state stays in the tracker. The one stored status is a milestone or slice cell, which is the smallest the agent workflow needs.
- **In-repo file, not tracker-only.** Departs from the open-source norm, with reason. Every agent vendor above puts the plan the agent reads in a repo file. A solo developer has no community to keep a tracker query honest.
- **Exit criteria plus Evidence link before Complete.** Addresses the premature-done failure in Anthropic's harness article.
- **Stable IDs and Retired IDs (docket).** Same idea as KEP's terminal statuses kept "as a historical document".
- **Resume reconciles before acting.** Same as the harness's "read progress and git log, run a check, then pick one". This is the cadence a solo project has instead of a 6-month review.

Gaps (*inferred*): the project roadmap is the stricter document on status, yet it has fewer ways to record non-progress than docket. It has no path for a dropped or deferred milestone, no place for open questions that span milestones, and no size cap on a milestone.

---

## 4. Improvement candidates (inferred, each tied to a source)

Ordered by expected value for this workflow. None is tested. Under `CLAUDE.md`, any change to skill rules needs a RED/GREEN run first.

1. **Give milestones a dropped and deferred path.** Statuses stop at Complete. A milestone the user abandons or postpones has nowhere to go, so the agent either deletes it (history lost) or leaves it Not started, and then `Current:` (first not Complete) points at dead work. Option: mirror docket's Retired IDs, `M3 → dropped (reason, date in Changes)`, and let `Current:` skip deferred ones. Sources: KEP `deferred|rejected|withdrawn|replaced`; Go's Hold and Declined columns; docket's own Retired IDs.
2. **Add an Uncertainty or open-questions section to the project roadmap.** Docket has one; the project level does not. Questions that cut across milestones ("which auth provider", "does M4 survive M2's findings") then land in prose under a milestone or in chat. Sources: ExecPlans require "Surprises & Discoveries" and a "Decision Log"; Now/Next/Later keeps "Later" deliberately vague rather than absent. Shape Up argues the other way: unscheduled ideas need no list because "really important ideas will come back". Name a size limit if adopted.
3. **Optional appetite per milestone.** One line, e.g. `Appetite: ~2 weeks`, read at Resume. If exceeded, the agent asks whether to cut scope or split before continuing. This is a budget, not a date, so it does not conflict with the no-dates stance. Sources: Shape Up's fixed six-week bet as a "cap on the downside"; Rust's "6 months seems ~right" to "mark a milestone that will demonstrate important progress". Risk: a solo developer may ignore it. Skip unless overruns have been seen.

Lower value, noted only:

- **Status tamper resistance.** Anthropic found Markdown easier for models to overwrite than JSON. The roadmap's status cells are Markdown. A small check that `Complete` rows carry an Evidence link and that `Current:` equals the first non-Complete milestone would catch drift mechanically. The groundwork audit could own it. Source: harness article.
- **Name collision.** "roadmap" (docket, per feature) and "project roadmap" (groundwork) sit side by side in `planning/`. CONTEXT.md separates them, but a fresh agent reading `planning/` sees `roadmap.md` and `<slug>-roadmap.md`. External practice names the levels differently: milestone versus KEP, goal versus tracking issue, spec versus plan. Renaming docket's file to `<slug>-docket.md` would match the skill name. Rename cost: every existing docket path.
- **Not recommended: dates, Now/Next/Later columns, or moving status to a tracker.** Dates add a promise with no audience. Now/Next/Later duplicates what milestone order plus `Current:` already express. A tracker-only roadmap removes the file the agent reads at session start, which every agent vendor above relies on.
