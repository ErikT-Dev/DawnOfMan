# Workflow

Rule ids are stable. A project changes a rule only in `rules/overrides.md`, by its id.

### WF-01 Definition of done
A task is done when `npm run check` passes, every scenario touched by the change passes, and the
change does exactly what was asked.
**Why:** the owner does not read code; a green check is the only evidence of correctness.
**Enforced by:** Claude Code Stop hook runs `npm run check`.

### WF-02 Report outcomes faithfully
If a check fails, say so and show the output. If a step was skipped, say which and why. Never
summarise a partial result as success.
**Why:** a false "done" is invisible to an owner who does not read code, and compounds.
**Enforced by:** judgment.

### WF-03 The spec wins; contradictions are questions
`harness/spec/` and `harness/scenarios/` define behaviour. When the request, the spec and the
scenarios disagree, or a case is not covered, that is a question. In build mode `builds-alone`
(`kit.json`), Claude solves it itself and records the question and the solution in
`docs/plan/open-questions.md` before implementing it; in `owner-approves`, it asks the owner.
- Where the spec and the design contradict each other, the spec wins, every time.
- The spec is never ignored or worked around silently.
- Any deviation from the spec is first written into the spec, and only then implemented.
**Why:** silently chosen interpretations turn into behaviour nobody asked for, and a spec that
the code no longer matches stops being the owner's view of the product.
**Enforced by:** judgment.

### WF-04 Protected files
Never create, edit or delete the check configs (`tsconfig*.json`, `eslint.config.*`,
`.dependency-cruiser.*`, `knip.*`, `vitest.config.*`, `playwright.config.*`, `.prettierrc*`,
`.prettierignore`, `.size-limit.*`, `.secretlint*`, `.jscpd.*`), `.claude/`, or anything in
`kit/`. Propose changes in chat. A change to `kit/` is a kit change (`kit/README.md`).
**Why:** the agent must not be able to grade its own work by moving the goalposts.
**Enforced by:** Claude Code PreToolUse hook (`kit/tools/hooks/guardProtectedPaths.ts`) blocks
writes to these paths with the file tools.

### WF-05 The harness changes only on the record
In build mode `builds-alone`, Claude may create, edit or delete anything in `harness/` (specs,
scenarios, invariants, budgets, format files), each change in its own `HARNESS:` commit and
recorded in `docs/plan/open-questions.md`. In `owner-approves`, every harness change needs the
owner's approval first. Either way, a scenario is changed only when it contradicts the spec,
never because the code disagrees with it, and names leave `harness/required.yaml` only with the
owner's approval.
**Why:** the harness is the owner's view of the product and the measure of the code; every change to
it must be visible to the owner.
**Enforced by:** judgment · the phase review.

### WF-06 Fix the code, never the check
Never add `eslint-disable`, `@ts-ignore`, `@ts-expect-error`, `as any`, `.skip`, `.only`,
`test.todo` in place of a failing test, raised budgets or lowered coverage thresholds. If a rule
is genuinely wrong for a case, stop and explain why.
**Why:** each suppression is a hole in the only safety net the project has.
**Enforced by:** ESLint (`eslint-comments/no-use`, `@typescript-eslint/ban-ts-comment`,
`vitest/no-focused-tests`, `vitest/no-disabled-tests`).

### WF-07 Scope discipline
Change only what the task needs. No drive-by refactors, renames or reformatting of unrelated
code. Never change existing behaviour (rules, timings, limits, message shapes) beyond the ask;
if the ask requires it, explain the conflict and ask first.
**Why:** small diffs are reviewable by checks and easy to roll back; unrequested changes break
scenarios the owner did not expect to revisit.
**Enforced by:** judgment.

### WF-08 Reuse first
Before writing a helper, type, component or pattern, search the codebase for an existing one and
use it. Introduce a new pattern only when no existing one fits, and say so.
**Why:** duplicated logic drifts apart and produces inconsistent rules.
**Enforced by:** judgment · `jscpd` duplication check.

### WF-09 Dependencies
In build mode `builds-alone`, Claude may add, remove or upgrade a dependency, recording what it
is for, its size impact on the client bundle and the alternative without it in
`docs/plan/open-questions.md`; in `owner-approves`, it asks first. Pin exact versions, each
release at least 14 days old.
**Why:** every dependency costs bundle size, platform size limits and supply-chain risk.
**Enforced by:** `save-exact=true` in `.npmrc` · knip (unused dependencies).

### WF-10 Never edit generated output
Do not edit anything under `dist/`, `coverage/` or other generated directories. Change the
source and regenerate.
**Why:** generated files are overwritten on the next build.
**Enforced by:** `.gitignore` · PreToolUse hook.

### WF-11 Commits
While building a plan phase, Claude commits to that phase's branch as it goes
(`kit/process/plan.md`). In build mode `builds-alone`, Claude merges a finished phase into master
itself, once its checks and the phase review pass; in `owner-approves`, the owner approves each
merge. Outside plan phases, commits are made by the owner unless asked otherwise. Commit messages
use `<AREA>: <description>` where AREA is 1-3 ALL-CAPS words (`RULES`, `SERVER`, `CLIENT`,
`HARNESS`, `PLAN`, `INFRA`, `BUG FIX`, `REFACTOR`, `KIT`). One logical change per commit.
**Why:** a readable history is how the owner audits change without reading code.
**Enforced by:** judgment.

### WF-12 Self-improvement
When the owner corrects you, or you discover non-obvious project behaviour (a tool quirk, a
platform limit, a trap), write a short proposed rule into `docs/plan/proposed-rules.md` and read
that file at the start of a session. Tag each proposal `core`, `module: <name>` or `project`:
`project` proposals go into the project's `rules/` once the owner approves; `core` and `module`
proposals wait for the next kit session. Never edit `kit/rules/` or `rules/` without approval.
**Why:** lessons that are not written down are relearned every session, and lessons that apply to
every project belong in the kit.
**Enforced by:** judgment.

### WF-13 Keep the shell in the project root
Do not leave the shell inside a subfolder (`cd src/rules`). The PostToolUse lint hook looks for
ESLint relative to the shell's working directory, and from a subfolder every file write reports
"Cannot find module .../node_modules/eslint".
**Why:** the errors look like lint failures but are not.
**Enforced by:** judgment.

### WF-14 Every commit type-checks on its own
Before committing part of the work, check that the staged files compile without the unstaged
ones (`git stash --keep-index`, then the type check). A shared type or interface change goes in
the same commit as its first user, or before it.
**Why:** a commit that does not type-check breaks bisecting and rolling back to it.
**Enforced by:** judgment.

### WF-15 Never force-remove a worktree that shares node_modules
A git worktree whose `node_modules` is a junction to the main checkout's must have the junction
removed first; `git worktree remove --force` follows it and empties the main `node_modules`
(including the hooks' cache folder). Restore with `npm ci`.
**Why:** the main checkout silently loses its dependencies and its check state.
**Enforced by:** judgment.

### WF-16 File names differ by more than case
Never create a file whose name differs from an existing one only in case (`RULEBOOK.ts` beside
`Rulebook.ts`). Windows' file system is case-insensitive: writing the new file overwrites the
old one, and TypeScript then reports confusing "differs only in casing" errors.
**Why:** a constant file once overwrote the type it was named after.
**Enforced by:** judgment · the type check.

### WF-17 Commands for the owner's `!` prompt are written for bash
A command the owner types after `!` in Claude Code runs in bash, not PowerShell, even on
Windows. Write such commands in bash syntax (`< file`, not `Get-Content file |`). Never give
a command that pipes a value into something that stores it (`wrangler secret put`,
`gh secret set`) unless a failure before the pipe stops the whole command.
**Why:** a PowerShell pipe failed in bash and the storing command then saved an empty secret.
**Enforced by:** judgment.

### WF-18 No other project is mentioned
No file in this repository mentions another project by name, and nothing refers to another
project's files, decisions or history. Write every rule, note and document as if this project
were the only one. Comparisons with other projects belong in conversation, never in the repo.
**Why:** each project reads on its own, and a mention of a sibling project is noise that goes
stale.
**Enforced by:** judgment.
