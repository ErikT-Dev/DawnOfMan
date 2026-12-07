# Enforcement map

Which tool enforces each rule. When a rule moves fully into a tool, its **Enforced by:** line
names that tool. Rules marked **judgment** or **review** have no automatic check; the phase
review checks them at the end of every phase.

## Tooling

`npm run check` runs every row marked "in check".

| Tool | Purpose | Status |
|------|---------|--------|
| TypeScript (`tsconfig*.json`, extending `kit/tsconfig.base.json`) | strict compiler flags | in check |
| ESLint (`kit/eslint/`) | style, size limits, naming, no comments, no suppressions, test rules | in check |
| Prettier | formatting | in check |
| knip | unused files, exports, dependencies | in check |
| jscpd | duplicated code | in check |
| secretlint | no secrets in the repository | in check |
| Vitest | unit and scenario tests | in check |
| Rulebook check (`tools/rulebook/`, run by the harness check) | the published rulebook page matches the spec (`docs/rulebook/published.json`) | in check |
| Claude Code hooks (`kit/tools/hooks/`) | deny protected configs, `kit/` and generated output; lint the edited file; `npm run check` before stopping | active |

## Rules not enforced by a tool yet

List each rule (by id) whose check does not exist yet, and the phase that adds it.
