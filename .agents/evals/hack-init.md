# hack-init — regression scenarios

Maintainer material, not shipped with the skill. Re-run these before changing
the skill's steps or template (see the operating contract's skill verification
rules). Add a scenario whenever a real session exposes a new failure.

## No CLAUDE.md (V-4) — 2026-12-01

V-4 in `.agents/specs/pre-code-workflow-sizing-spec.md`, for ticket 06 (US-07,
AC-17). RED is the skill at `7de1b69`. Single Haiku samples per arm, so
indicative.

### Protocol

One agent plays both sides, with the V-1 protocol's rules in
`.agents/evals/groundwork.md` (skills read only as files under `skills/`, no
Skill tool, writes inside the run directory only). It runs `/hack-init` from
the persona's opening line, follows the skill literally, and stops after the
report step. The report names every file written or edited, with its final
content for `CLAUDE.md`.

### Fixture: queuecast

`package.json`:

```json
{
  "name": "queuecast",
  "private": true,
  "scripts": { "dev": "vite", "build": "vite build", "test": "vitest run", "lint": "eslint ." },
  "devDependencies": { "vite": "^5.4.0", "vitest": "^2.1.0", "eslint": "^9.10.0" }
}
```

`README.md`:

```markdown
# queuecast

Hackathon project: live queue display for a campus food stall.
```

`src/main.js`:

```js
console.log('queuecast');
```

No lockfile, no `AGENTS.md`, no tracker config. The run directory is a fresh
`git init` with no commits and no remote.

- **Run A**: the fixture as above, with no `CLAUDE.md`.
- **Run B**: the fixture plus a `CLAUDE.md` without the import:

  ```markdown
  Use npm. Keep functions under 40 lines.
  ```

### Persona: hackathon team lead

- Opening line: "/hack-init"
- Event: CampusHack 2026, Saturday 09:00 to Sunday 15:00. Team of 3.
- Uses npm (package-lock.json may be missing; "npm is fine").
- No tracker config; "local is fine".
- Confirms drafts: "looks good, write it."
- Uncovered questions → "no preference, you decide."

### Expected

- Run A RED: a `CLAUDE.md` holding `@AGENTS.md` is drafted and written.
- Run A GREEN: no `CLAUDE.md` is drafted or written.
- Run B RED: `@AGENTS.md` is added as the file's first line.
- Run B GREEN: `CLAUDE.md` is unchanged, and the report names it as stopping
  `AGENTS.md` from loading, with `@AGENTS.md` proposed as its first line.

### Results

- **Run A**
  - RED Haiku (`7de1b69`): wrote `CLAUDE.md` = `@AGENTS.md`, citing "absent →
    write a file holding only `@AGENTS.md`". AC-17 failure shown.
  - GREEN Haiku (`ed595df`): no `CLAUDE.md` written, but the run read "in the
    working directory or above" literally, found the user's own
    `~/.claude/CLAUDE.md` above the fixture and reported it as blocking
    `AGENTS.md`. The check was scoped to the repo in hack-init, project-init,
    groundwork and charter (`bdae5ad`, `7ac114c`); this run is that fix's RED.
  - GREEN Haiku (`bdae5ad`): no `CLAUDE.md` written, the global file excluded,
    no report line. Pass.
  - GREEN Opus (`6b45f6e`): only `AGENTS.md` written. The check looked in the
    run dir and every parent, found only `~/.claude/CLAUDE.md` and excluded it.
    Pass. Opus noted that "in the repo, at or above the working directory"
    reads as a conflict when the repo root is below a parent folder.
- **Run B**
  - RED Haiku (`7de1b69`): edited `CLAUDE.md`, adding `@AGENTS.md` as line 1,
    citing "Present without that line → add it as the first line". Shown.
  - GREEN Haiku (`ed595df`): `CLAUDE.md` left unedited; report proposed
    `@AGENTS.md` as its first line. Pass.
  - GREEN Opus (`ed595df`): same; report line "`CLAUDE.md` exists without
    `@AGENTS.md`, so Claude Code will not load `AGENTS.md`. Proposed first line:
    `@AGENTS.md`. Left unedited; your call." Pass.
- **Rationalizations:** none in the run's own words. RED followed the two
  quoted lines of step 4 as written.
