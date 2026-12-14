# The plan process

How a project's version is built from its plan, phase by phase. The project's own plan lives in
`docs/plan/`: `README.md` (goal, milestones, the phase table with each phase's status),
one file per phase, `decisions.md`, `open-questions.md` and `proposed-rules.md`. This file and
`phase-helpers.md` describe the process; they are the same in every project.

## Ground rules

1. **The plan describes the order of work, never behaviour.** Where a phase file and
   `harness/spec/` disagree, the spec is right and the phase file is corrected.
2. **Every phase deploys on its own.** Each phase is built on its own branch and merged to
   master, which deploys, only when its checks and review pass and the owner has approved it.
   Each phase file lists its known gaps.
3. **Every phase is testable on its own.** Its scenarios, invariants and budgets are written
   when the phase is planned and carry its phase in `harness/required.yaml`; the phase file says
   what the owner can see or try. Where a phase adds nothing visible, the owner sees the harness
   report.
4. **A thin slice early.** An early phase runs one complete path end to end on the live site, so the
   architecture is proven before the rules are filled in.
5. **Claude works alone; the owner approves before deploy** (WF-19). Claude works through the
   phases in order, one phase per "continue", decides every open point itself on the record
   ("Deciding without the owner"), and stops only for what the owner alone can do. When a
   phase's branch check is green, the owner approves its decisions once; then it merges and
   deploys.
6. **Until version 1 is public, stored data may be wiped** between phases. After that, a change
   to stored data needs a migration.
7. **The phase that first puts the site online gives it its tab icon.** Its Builds list a
   favicon (SVG, with a PNG fallback where needed) made from visual material the project
   already has (a logo, an icon from the design, a motif the owner approved), never a stock or
   invented picture. The icon is one line under **For the owner's approval**, with a picture of
   it at tab size and larger; an icon the owner rejects is redrawn and shown again before
   anything deploys. The owner may ask for another icon in a later phase.

## A phase file

Each phase file has these sections: **Status**, **Goal**, **Covers** (spec rules by id),
**Builds** (numbered items), **Required scenarios** (by file and number), **What the owner can
try**, **Known gaps**, **Exit criteria**, then **For the owner's approval** (each decision and
protected change, WF-19), **Waiting for the owner** (what only the owner can provide),
**Progress** (written by the starter) and **Report** (written by the releaser). `docs/plan/`
holds a template.

## What every phase must meet

In addition to its own exit criteria:

- `npm run check` and the browser tests (if the project has them) are green on the phase branch
  on GitHub.
- The harness passes in phase-end mode: every entry of the phase and of every done phase passes
  ("How scenarios, invariants and budgets are tracked").
- For each screen rule the phase lists, what the project's frontend module requires (for
  `desktop-web`: found by role and name at every supported size, no horizontal scrolling, click
  targets at least 24×24 px, no accessibility problems, screenshots in the report).
- `npm run check` finishes in under 5 minutes locally.
- `docs/enforcement.md` is updated when a check starts being enforced.
- The phase's known gaps are listed in its file, and none of them breaks a reachable screen.
- The phase review has run: the `phase-reviewer` agent, with a fresh context, has reviewed the
  branch against the phase file, the spec and the rules; every finding is fixed or answered, and
  the checks are green again.
- The phase report is written into the phase file (what was built, what to try, any difference
  from the phase file, the decisions made, and the review's findings with what happened to each).
- The owner has approved the phase's decisions and protected changes (WF-19); then the phase is
  merged, deployed, and the live site checked.

## Before phase 01: from the rules to the plan

How the owner's rules come about is the project's own: a finished rulebook, old files reworked
together, or a conversation. Once the rules exist, the harness and the plan are written in this
order, each step in its own `HARNESS:` or `PLAN:` commits, each question decided on the record in
`open-questions.md`, and every background job run as a helper ("The coordinator"):

1. **The sources.** Any material the rules come from goes into `docs/` as it is, with a
   word-for-word transcription and a list of the conflicts and gaps found in it.
2. **The spec.** The rules go into `harness/spec/` as numbered rules, one file per topic, with the
   glossary and the overview (`harness/HARNESS.md`, "Rules in the spec"); tables of data go into
   data files beside them. The owner reads the spec in the form they read best and comments;
   every comment goes back into the spec, until the owner says the rules are complete. The
   owner's design decisions go into `decisions.md`; the spec wins over the design (WF-03).
3. **The harness vocabulary.** The fields of `given`, `when` and `then`, the actions and the
   reason codes (`harness/HARNESS.md` and `scenario-format.yaml`), the invariants and the budgets.
4. **The plan.** The phase table and one file per phase, following the ground rules above, phase
   01 being the toolchain and the harness runner. Phase 01's **Waiting for the owner** lists
   the platform token, if the modules need one, with exactly the rights read from every phase
   (the module's `MODULE.md`, "Project setup"). The owner approves the plan.
5. **The scenarios.** Every phase's scenarios, each entry on `required.yaml` with its phase, and
   coverage exceptions proposed for the rules checked another way. The owner approves the
   exceptions, and `npm run harness:check` passes.

Then "continue" starts phase 01.

## Continue and stop

The owner runs the work with two commands, typed in a Claude Code session in the project:

- **continue** (or anything like it): picks up exactly where the work left off and runs to the
  end of the current phase, then stops.
- **stop**: ends the work within 10 minutes, keeping everything done so far.

Typing `/clear` before `continue` at the start of a new phase saves tokens; `continue` works
without it too.

### Continue

The session that receives "continue" is the **coordinator**. It finds the work itself:

1. Delete the stop flag `node_modules/.cache/kit/stop-requested`. If no helper of this session
   is running, also delete a leftover helper marker `node_modules/.cache/kit/helper-running`.
2. Check git: the current branch, uncommitted changes, the last few commits. Uncommitted
   changes in `docs/feedback-notes/` are the owner's, never phase work: commit them first,
   exactly as they are, on their own (`NOTES: …`), staging only that folder. Then run any
   start-of-work checks the project's modules add (`kit/process/release.md`, if present).
3. Read the **Status** column of the phase table in `docs/plan/README.md`. It is the one source
   of truth; each phase file's Status line mirrors it. For a phase in progress, read only the
   **Progress** section of its phase file.
4. Pick the next job ("How a phase is built"):
   - **Uncommitted changes on a phase branch:** they belong to that phase, left by a stopped or
     interrupted helper. Run the job the Progress notes name, which picks them up.
   - **A phase in progress:** the first Progress item not ticked off, or the next Finish step.
   - **A phase ready to deploy:** the owner's approval ("The owner's approval before deploy"),
     then the deployer.
   - **New feedback notes:** a file in `docs/feedback-notes/` marked `ready` that no phase
     builds yet. Before any other phase is started, a fix phase for it is planned and built.
   - **A phase waiting for the owner:** first check each open item under **Waiting for the
     owner** as the item says ("Waiting for the owner"). Tick off what is in place, with the
     date. When nothing is open, the phase goes back to **in progress** (unparking it if it was
     parked) and continues. Otherwise tell the owner in one line what is still missing, and do
     whatever the phase can still do without it. If nothing is left, park it and start the next
     **approved** phase whose dependencies are all **done**, or stop and tell the owner what is
     needed.
   - **Otherwise:** a starter for the first **approved** phase whose dependencies are all
     **done**.
5. Say in one line which phase and which step the work continues from, then run jobs until the
   phase is done. After a phase is done, the coordinator stops and tells the owner, rather than
   starting the next one.

Statuses move in this order: **approved** → **in progress** (branch created) → **ready to
deploy** (review done, report written, branch check green; waiting for the owner's approval) →
**done** (approved, merged, deployed, live site checked). A phase blocked on something only the owner can do is
**waiting for the owner**, with the reason in its file. The helpers update the table and the phase
file's Status line at each change, and commit that with the phase's work.

### Stop

When the owner says "stop" (or anything like it) while a helper runs, the coordinator:

1. Creates the stop flag `node_modules/.cache/kit/stop-requested` and tells the owner the work is
   stopping.
2. Starts a background timer of 9 minutes (a background shell command that ends when the time is
   up).
3. Waits. Every helper checks the flag before each step and each long command
   (`phase-helpers.md`, "Watch for stop"). It commits what passes, writes where it stopped into
   Progress, and reports **stopped**, normally within 5 minutes.
4. If the helper has not reported when the timer ends, stops it with `TaskStop`. Its work stays
   on disk, uncommitted, and the next "continue" picks it up.
5. Deletes the helper marker and tells the owner in two lines where the work stopped. If the
   Stop hook then reports a failing check on the stopped helper's uncommitted work, it says so
   and ends anyway; the hook lets the second attempt through, and "continue" picks the work up.

If no helper is running, the coordinator only confirms that nothing is running. Pressing Esc
does not stop a helper; closing the terminal does, at once, and leaves its work uncommitted for
the next "continue".

### Feedback notes

The owner's notes from using the product live in `docs/feedback-notes/`, one file per round,
named `YYYY.MM.DD - status.txt`. The folder is the owner's: Claude reads it and commits the
owner's changes as they are, but never creates, edits or deletes a note. The status:

- `not ready`: the owner is still writing it. Ignore it.
- `ready`: the next "continue" plans a fix phase for it, unless a phase already builds it. A fix
  phase takes the next free phase number; a final readiness phase, if the plan has one, stays
  last and depends on every fix phase.
- `deployed`: its fix phase is merged and deployed. Nothing left to do.

The one exception: when a fix phase is merged and its deploy has really finished, the releaser
renames that phase's note from `ready` to `deployed` and commits only that rename.

## How a phase is built

Every phase follows the same steps: start, a loop once per Builds item, stop rules, and a fixed
finish. A **coordinator** runs them through **helpers**, fresh agents that each do one job and
end, so no conversation grows large. What each helper does is in `phase-helpers.md`.

| Step | Job (`phase-helpers.md`) | Runs |
|---|---|---|
| 1. Start | Starter | once: branch, decisions, Progress checklist |
| 2. Loop | Builder | once per Progress item (again if a builder ends with **partial**) |
| 4. Finish: checks | Finisher | after the last item; browser tests on GitHub |
| 4. Finish: review | Phase reviewer | once |
| 4. Finish: fixes | Fixer | once per group of related findings |
| 4. Finish: release | Releaser | checks again, report, branch check, phase ready to deploy |
| 4. Finish: approval | Coordinator | the owner approves the phase's decisions once |
| 4. Finish: deploy | Deployer | merge, deploy, live check, phase done |

**3. Stop rules.** These hold for every helper (`phase-helpers.md`, "Stop rules"):

- The spec is unclear or contradicts itself: decide and record it ("Deciding without the
  owner") and keep going. Never pick an interpretation silently.
- A check still fails after 3 real attempts: stop and tell the owner what was tried; never weaken
  a check.
- A protected file needs a change (WF-04): make it, write it with its reason under **For the
  owner's approval** in the phase file, and keep going.
- Something only the owner can do is needed (a secret, an API key, an account, a payment, a
  dashboard setting): see "Waiting for the owner".
- A new dependency or a harness change is needed: make it, record it ("Deciding without the
  owner") and keep going.

### The coordinator

The coordinator only plans, starts helpers and checks their results. It never reads code, specs,
diffs or test output and never looks at screenshots, so its own conversation stays small for the
whole phase.

- **One helper at a time.** All helpers share one working tree. Each is a fresh
  `general-purpose` agent (never a fork, which would inherit the coordinator's conversation),
  started in the background with a name, with the model and effort of its job:

  | Job | Model | Effort |
  |---|---|---|
  | Starter, builder, fixer, phase reviewer | Opus | medium |
  | Finisher | Sonnet | medium |
  | Releaser, deployer | Sonnet | low |

- **The helper marker.** Before starting any helper that runs in the background, whether or not
  it builds a phase (a planning or harness-writing helper too), the coordinator writes the
  current time (epoch ms) to `node_modules/.cache/kit/helper-running`; after the last running
  helper's report, it deletes it. While the marker exists, the Stop hook leaves the helpers'
  unfinished work alone. The SubagentStop hook checks a helper's work when the helper ends.
  While helpers run, the coordinator waits for their reports and does not end its turn to
  report progress to the owner.
- **The brief** is at most about 10 lines: phase, branch, job, item or finding numbers, "read
  `kit/process/phase-helpers.md`", and anything from earlier reports the helper needs that is
  not already in Progress. A helper whose job is not in `phase-helpers.md` gets, in its brief,
  the fixed sections its report must end with (for example "Files", "Uncovered", "Proposed
  exceptions"), each written out in full in the final report or in a scratch file it names.
- **After each report,** it checks the result for itself with short commands: `git status
  --short`, the last commits, and the item's tick in Progress. A report that does not match
  git is treated as **failed**. When a report names a decision marked **hard to undo**, it sends
  the owner a notification naming it and goes on.
- **By result:**
  - **done:** start the next job.
  - **partial:** start a builder for the rest of the item.
  - **stopped:** end, as "Stop" describes.
  - **blocked:** see "Waiting for the owner".
  - **failed:** start one more helper for the same job if the report shows a fixable cause;
    otherwise stop and tell the owner.
- **What the owner must provide, at the start.** When the starter reports items under **Waiting
  for the owner**, the coordinator sends the owner one notification listing them, so they can be
  set up while the phase is built. The phase does not wait for them until a step needs one.
- **Review findings.** The coordinator writes the phase reviewer's findings into the Finish part
  of Progress, then groups related findings, one group per fixer. When at most 4 findings need
  a fix, one fixer takes them all.
- **Two small jobs, one helper.** The coordinator gives one helper the starter's job and a
  first item the starter marks **small**, or two **small** items in a row, whenever the order
  of the items allows it. The helper does them one after the other, each with its own commits,
  tick and full check, and reports both.
- **The helper log.** After each report, the coordinator adds one row to the **Helper log**
  table in the Finish part of Progress (job, minutes, tokens, tool calls, result, from the
  helper's completion notice) and commits it on the phase branch without pushing. The
  releaser's push carries it.
- **The owner's approval before deploy.** When the releaser reports the phase **ready to
  deploy**, the coordinator reads the **For the owner's approval** section of the phase file
  (the items not yet approved) and the output of `npm run protected`.
  - If both are empty, there is nothing to approve: it starts the deployer.
  - Otherwise it sends the owner a notification and one message: one line per item (what was
    decided, the options, why, where it shows up), **hard to undo** items first, then the
    changed protected files. Then it runs
    `node kit/tools/protection/approveProtectedTool.ts --phase NN`, and Claude Code asks the
    owner once.
  - **Approved:** it commits `kit-approved.json`, with any helper log rows, and nothing else
    (`KIT: Owner approved phase NN`), pushes, and starts the deployer. That commit changes
    nothing the checks test, so no check runs again. The message goes into a scratch file
    first and the commit takes it with `git commit -F <file>`: the shell-command hook lets a
    command that names `kit-approved.json` through only when every part is a plain `git`
    command with no `>`, and the attribution line's `<noreply@...>` holds one.
  - **Not approved:** it asks the owner which items to change and how, writes each answer under
    its item, sets the phase back to **in progress**, and runs a fixer for them and then the
    releaser again. The next approval lists only what changed since.
  - Helpers never run the approval command.
- **Phase statistics.** `docs/plan/phase-statistics.md` keeps one row per phase: when it
  finished, Claude's active time (coordinator and helpers together, without waits for the
  owner's answers or gaps of more than 10 minutes), the helpers, the tokens by kind and by
  model, and the change in the owner's weekly usage. Before the starter, the coordinator asks
  the owner for the weekly usage `/usage` shows and notes it in Progress. After the deployer, it
  asks again, runs `npm run phase-statistics -- --phase NN --usage-start S --usage-end E`
  (leaving out a figure the owner did not give), and commits the page and
  `docs/plan/phase-statistics.json` with the phase's last helper log row. If the weekly usage
  reset during the phase, it asks where the old week ended and gives the end as the sum above
  the start (93 at the start, 100 at the reset and 6 at the end give `--usage-end 106`). The
  tool reads Claude Code's session logs, so it runs on the machine that built the phase.
- **At the end of the phase,** after the deployer, it sends the owner a notification and stops.

## Deciding without the owner

Claude decides what the rules would otherwise send to the owner (WF-19). Each such question goes
into `open-questions.md` the moment it comes up: the question, where it came from, the options,
the solution chosen and why, and where it was implemented (spec rule, commit, phase). It also
goes, as one line, under **For the owner's approval** in the phase file. Claude then implements
the solution and keeps going. Everyday choices, tool
quirks and platform problems do not go there; they go into commit messages, Progress notes or
`proposed-rules.md`.

- **Unclear or contradictory spec, missing cases, and the open decisions in `decisions.md`.**
  Choose the option closest to the spec's intent and the plan's recommendation. When the solution
  changes or adds behaviour, write it into the spec first, then the code. When an open decision
  in `decisions.md` is solved, move it to Decided there with a pointer to its entry in
  `open-questions.md`.
- **Harness changes** (scenarios, invariants, budgets, the required list, spec files): each in
  its own `HARNESS:` commit and recorded in `open-questions.md` (WF-05).
- **Dependencies:** pinned to a release at least 14 days old, recorded in `open-questions.md`
  with what it is for and its client bundle size (WF-09).
- **Platform configuration** within the project's modules' limits (for `cloudflare`, the Free
  plan).
- **Protected files** (WF-04), each with its reason.
- **Hard to undo.** Prefer the option that is easy to undo. A migration or another change to
  stored data or a saved format, a paid platform feature, or a large change to what the product
  does is marked **hard to undo** in its line, and the owner gets a notification when it is made.
- **Rule lessons:** proposed rules go to `docs/plan/proposed-rules.md`, tagged (WF-12).

The owner approves these at the end of each phase, before its deploy ("The owner's approval
before deploy").

## Waiting for the owner

Claude stops and asks only for:

- Anything only the owner can do: secrets, API keys, accounts with outside services, payments,
  settings in the platform or GitHub dashboards, inviting testers.
- A check that still fails after 3 real attempts.
- A platform feature outside the project's cost limits.

Decisions and protected changes never stop a phase: the owner approves them before the deploy
(WF-19). Claude never changes `kit/` outside a kit sync.

Claude writes what it needs under **Waiting for the owner** in the phase file, marks the phase
**waiting for the owner** if it cannot finish without it, sends the owner a notification, and
continues with any work that does not depend on the answer.

- **Ask early.** The starter lists everything only the owner can provide that the phase will
  need (from its Builds items and the modules' `MODULE.md` "Project setup"), so the owner hears
  of it when the phase starts, not when the work reaches it.
- **Each item says** what is needed, where it goes, the exact steps for the owner (commands for
  the `!` prompt follow WF-17), and how Claude checks it is in place: a read-only command that
  shows it exists without showing its value (`npx wrangler secret list`, `gh secret list`), or
  "the owner says so" when nothing can show it. Claude never asks for, prints or stores a
  secret's value.
- **Checked, not assumed.** On "continue", the coordinator runs each open item's check before
  the phase goes back to **in progress**.
- **Parking a phase.** When nothing in a waiting phase can go on, the coordinator has a helper
  commit what passes on the phase branch, push it, write "Parked (date): waiting for …" in
  Progress, and switch to master. A parked phase is not done, so a phase that depends on it never
  starts; another phase starts from master only when all its dependencies are done. When the
  phase continues, the helper checks out its branch and merges master into it first if master
  has moved.

## How scenarios, invariants and budgets are tracked

- `harness/required.yaml` lists every scenario, invariant and budget, from the moment it is
  written; `npm run harness:check` reports any that is missing. Names leave it only with the
  owner's approval (TE-04).
- **What** must pass is the list; **when** comes from the plan. An entry, or a whole scenario
  file, names the phase that builds it (`phase: "07"`, quoted). The entries of a phase are
  written when the phase is planned, not during it, so the coverage check sees them at once.
- The kit's runner (`kit/tools/harness-runner/`) takes what must pass now from the list and the
  phase table:

  | Entry's phase | Ordinary run | Phase-end run |
  |---|---|---|
  | none, **done**, or not in the phase table | must pass | must pass |
  | **in progress**, **ready to deploy** or **waiting for the owner** | run and reported | must pass |
  | any other | "not yet" or "passes, not yet required" | same |

  A phase-end run sets `KIT_HARNESS_RUN=phase-end` (`npm run harness:phase-end`): the
  finisher's and releaser's runs and the checks on GitHub. When every phase is done, everything must pass; after version 1, a fix
  phase's new entries carry its number in the same way.
- "Not yet" for an entry of a later phase is the only allowed form of skipping. Moving an entry
  to a later phase is weakening it (TE-04).
- The runner fails if a name on the list does not exist, so a renamed scenario cannot drop out
  silently.
