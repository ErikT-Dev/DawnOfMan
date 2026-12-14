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
scenarios disagree, or a case is not covered, that is a question. Claude solves it itself and
records the question and the solution in `docs/plan/open-questions.md`, and in the phase's list
for the owner's approval, before implementing it (WF-19).
- Where the spec and the design contradict each other, the spec wins, every time.
- The spec is never ignored or worked around silently.
- Any deviation from the spec is first written into the spec, and only then implemented.
**Why:** silently chosen interpretations turn into behaviour nobody asked for, and a spec that
the code no longer matches stops being the owner's view of the product.
**Enforced by:** judgment.

### WF-04 Protected files are approved before deploy
The check configs (`tsconfig*.json`, `eslint.config.*`, `.dependency-cruiser.*`, `knip.*`,
`vitest.config.*`, `playwright.config.*`, `.prettierrc*`, `.prettierignore`, `.size-limit.*`,
`.secretlint*`, `.jscpd.*`, `.npmrc`), `.github/`, `.claude/`, `kit.json`,
`harness/required.yaml`, the scripts `npm run check` runs, the paths in `kit.json`
`protectedPaths`, and `kit/` are protected.
- Change a protected file when the task needs it, never to make a failing check pass (WF-06),
  and write each change with its reason under **For the owner's approval** in the phase file
  (outside a phase, tell the owner). Never change `kit/` in a project, except through a kit
  sync (`kit/README.md`).
- The work goes on without waiting. Before anything deploys, the owner approves all waiting
  changes together, with the phase's decisions (WF-19):
  `node kit/tools/protection/approveProtectedTool.ts` makes Claude Code ask the owner once,
  listing every changed protected file. Nothing deploys until then.
- `kit-approved.json` holds the approved state and is written only by that command.
**Why:** the agent must not be able to grade its own work by moving the goalposts unseen, and
one approval per deploy keeps the owner's part short without stopping the work.
**Enforced by:** `npm run protected` lists waiting changes in every check ·
`verifyProtectedTool.ts --required` before every merge and deploy (the releaser, `npm run
deploy`, the Deploy workflow) · the shell-command hook (`kit/tools/hooks/guardShellCommands.ts`)
asks the owner before the approval runs and blocks other writes to `kit-approved.json`.

### WF-05 The harness changes only on the record
Claude may create, edit or delete anything in `harness/` (specs, scenarios, invariants, budgets,
format files), each change in its own `HARNESS:` commit, recorded in
`docs/plan/open-questions.md` and in the phase's list for the owner's approval (WF-19). A
scenario is changed only when it contradicts the spec, never because the code disagrees with it.
Names leave `harness/required.yaml`, or move to a later phase, only with the owner's approval
(TE-04); that approval comes with the phase's, before its deploy.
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
Claude may add, remove or upgrade a dependency, recording what it is for, its size impact on the
client bundle and the alternative without it in `docs/plan/open-questions.md` and in the phase's
list for the owner's approval (WF-19). Pin exact versions, each release at least 14 days old.
**Why:** every dependency costs bundle size, platform size limits and supply-chain risk.
**Enforced by:** `save-exact=true` in `.npmrc` · knip (unused dependencies).

### WF-10 Never edit generated output
Do not edit anything under `dist/`, `coverage/` or other generated directories. Change the
source and regenerate.
**Why:** generated files are overwritten on the next build.
**Enforced by:** `.gitignore` · PreToolUse hook.

### WF-11 Commits
While building a plan phase, Claude commits to that phase's branch as it goes
(`kit/process/plan.md`). Claude merges a finished phase into master and deploys it itself, once
its checks and the phase review pass and the owner has approved it (WF-19). Outside plan phases, commits are made by the owner unless asked otherwise. Commit messages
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

### WF-19 Work alone in a phase; the owner approves before deploy
Inside a plan phase, Claude decides every question itself and keeps going. The owner approves
the phase's decisions once, after its checks are green and just before it deploys.
- Claude decides, on the record: unclear or contradictory spec, missing cases and open decisions
  (WF-03), harness changes (WF-05), dependencies (WF-09), platform configuration within the
  project's limits, and protected-file changes (WF-04). Each goes into
  `docs/plan/open-questions.md` when it is made, and as one line under **For the owner's
  approval** in the phase file: what was decided, the options, why, and where it shows up.
- Prefer the option that is easy to undo. A decision that is hard to undo (a migration or another
  change to stored data or a saved format, a paid platform feature, a large change to what the
  product does) is marked **hard to undo**, and the owner gets a notification when it is made;
  the work does not wait for an answer.
- Only what the owner alone can do stops the work ("Waiting for the owner" in
  `kit/process/plan.md`), and only when nothing else in the phase can go on without it.
- When the phase's branch check is green, the coordinator lists every decision and protected
  change for the owner and asks once. The owner approves them all, or names the items to change;
  those are reworked and checked again, and the next question covers only what changed. Approved,
  the phase merges and deploys with no new checks.
**Why:** questions in the middle of a phase stop the work while the owner is away. One approval
when everything is green keeps every decision in the owner's hands and costs only the few
minutes of the deploy after it.
**Enforced by:** the plan process · `verifyProtectedTool.ts --required` before every merge and
deploy · the phase review.

### WF-20 Every check step is named in the `check` script
The `check` script in `package.json` names every step it runs as `npm run <step>`, also when a
launcher runs them (`node tools/check/checkTool.ts "npm run lint" "npm run test"`), never as a
list kept inside the launcher's own file. A project's own check tools and the configs they read
go into `kit.json` `protectedPaths`.
**Why:** the protection tool follows only `npm run` in the scripts' text and cannot see inside a
launcher; a launcher that kept its steps in its own file took every check script out of WF-04
protection unseen.
**Enforced by:** `kit/tools/protection/checkScriptsOf.ts` · the phase review.
