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
| Protected files (`kit/tools/protection/`, `kit-approved.json`) | every change to a protected file is approved by the owner before deploy (WF-04) | listed in check; required before merge and deploy |
| Claude Code hooks (`kit/tools/hooks/`) | deny generated output and writes to `kit-approved.json`; ask the owner before an approval; lint the edited file; `npm run check` before stopping | active |

## Rules not enforced by a tool yet

List each rule (by id) whose check does not exist yet, and the phase that adds it.
