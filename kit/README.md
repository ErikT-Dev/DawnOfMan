# kit/

This folder is DevKit, at the version in `kit.json`. The kit owns it: never edit, add or delete
anything here in this project (WF-04). A project changes a kit rule only in `rules/overrides.md`,
by the rule's id. Lessons for the kit go into `docs/plan/proposed-rules.md`, tagged `core` or
`module: <name>` (WF-12). A newer kit version arrives as one `KIT: sync to <version>` commit that
replaces this folder.

- `rules/`: the core rules and the rules of the project's modules.
- `process/`: how the plan is built (`plan.md`, `phase-helpers.md`) and module steps such as
  `release.md`.
- `agents/`: the phase reviewer, copied into `.claude/agents/` at each sync.
- `tools/hooks/`: the Claude Code hooks `.claude/settings.json` runs.
- `eslint/`: the config parts `eslint.config.js` puts together, and the `no-comments` rule.
- `tsconfig.base.json`: the strict compiler options every `tsconfig*.json` extends.
