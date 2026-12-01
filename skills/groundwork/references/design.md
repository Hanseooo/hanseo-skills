# Design path

`/groundwork design` writes `design.md`, the owner of how the UI looks and
behaves. It runs in three steps, in one session.

## 1. Agenda

Read the brief, the roadmap's M0 entry, `AGENTS.md` and the UI evidence: existing
screens, component library, theme or token files, prototypes and screenshots.
Then list the topics the evidence leaves open:

- **Direction**: feel, references, what it must not look like
- **Layout and navigation**: structure, and the way out of every view
- **Components**: the library to reuse, and what is custom
- **States**: loading, empty, error, disabled, offline
- **Interaction**: keyboard, focus order, motion, feedback
- **Accessibility**: the target and what it requires
- **Platforms**: breakpoints, devices, input methods
- **Content**: voice, and error message style

Skip topics the evidence settles and say which. Present the agenda and ask the
user to run their grilling skill on it in this session (`/han-grill`). No
grilling skill installed → mark the M0 entry "needs a grilling skill" and stop.

A flow, layout or look that needs a runnable answer, found here or during the
grill → run `/prototype` on that question, phrased as the question ("what
should the popup look like?"). `/prototype` picks its own branch and keeps the
prototype off main. Note its verdict and branch, then continue the agenda or
grill from that result. `/prototype` not installed → the M0 entry reads "needs
/prototype" for those topics, and the rest of the path runs as usual.

## 2. Grill

The user drives this with their grilling skill. Wait for its confirmed recap.
After the recap, the next step is "write it", whatever next step the grilling
skill suggests.

## 3. Write

Build `design.md` from the recap. Its first line says it records revisable
taste: the code wins, and conflicts are reported. Ask only about gaps that
block a section. Include a section only when it is settled; open topics go
under **Open questions**. A topic a prototype settled gets its verdict and a
pointer to the prototype's branch. Where a design system or tokens already
live in code (CSS variables, a theme or Tailwind config), point to that file.
Then add the `AGENTS.md` routing row for UI work, mark the M0 entry done with
its link, and make groundwork's phase-boundary call.
