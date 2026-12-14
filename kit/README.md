# kit/

This folder is DevKit, at the version in `kit.json`. The kit owns it: never edit, add or delete
anything here in this project, except through a kit sync (WF-04). A project changes a kit rule only in `rules/overrides.md`,
by the rule's id. Lessons for the kit go into `docs/plan/proposed-rules.md`, tagged `core` or
`module: <name>` (WF-12). A newer kit version arrives as one `KIT: Sync to <version>` commit that
replaces this folder.

- `rules/`: the core rules and the rules of the project's modules.
- `process/`: how the plan is built (`plan.md`, `phase-helpers.md`) and module steps such as
  `release.md`.
- `agents/`: the phase reviewer, copied into `.claude/agents/` at each sync.
- `tools/hooks/`: the Claude Code hooks `.claude/settings.json` runs.
- `tools/protection/`: the record of protected files the owner approved (`npm run protected`,
  and the approval command).
- `tools/harness-check/`: `npm run harness:check`, and what must pass now (`readRequiredNow`).
- `tools/harness-runner/`: the general harness runner; the project gives it its drivers and
  checks (`harness/HARNESS.md`, "The harness runner").
- `tools/phase-statistics/`: `npm run phase-statistics`, each phase's working time and usage
  (`process/plan.md`, "Phase statistics").
- `eslint/`: the config parts `eslint.config.js` puts together, and the `no-comments` rule.
- `tsconfig.base.json`: the strict compiler options every `tsconfig*.json` extends.
