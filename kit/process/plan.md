# The plan process

How a project's version is built from its plan, phase by phase. The project's own plan lives in
`docs/plan/`: `README.md` (goal, milestones, the phase table with each phase's status),
one file per phase, `decisions.md`, `open-questions.md` and `proposed-rules.md`. This file and
`phase-helpers.md` describe the process; they are the same in every project.

## Ground rules

1. **The plan describes the order of work, never behaviour.** Where a phase file and
   `harness/spec/` disagree, the spec is right and the phase file is corrected.
2. **Every phase deploys on its own.** Each phase is built on its own branch and merged to
   master, which deploys, only when the phase is done and its checks and review pass. Each phase
   file lists its known gaps.
3. **Every phase is testable on its own.** Each phase file lists, by file and number, the exact
   scenarios that become required in it, and says what the owner can see or try. Where a phase
   adds nothing visible, the owner sees the harness report.
4. **A thin slice early.** An early phase runs one complete path end to end on the live site, so the
   architecture is proven before the rules are filled in.
5. **The build mode decides who decides** (`kit.json`, `kit/README.md`). In `builds-alone`,
   Claude works through the phases in order, one phase per "continue", decides open points
   itself on the record ("Deciding without the owner"), and merges and deploys each finished
   phase. In `owner-approves`, those decisions, harness changes, dependencies and merges go to
   the owner first.
6. **Until version 1 is public, stored data may be wiped** between phases. After that, a change
   to stored data needs a migration.

## A phase file

Each phase file has these sections: **Status**, **Goal**, **Covers** (spec rules by id),
**Builds** (numbered items), **Required scenarios** (by file and number), **What the owner can
try**, **Known gaps**, **Exit criteria**, then **Progress** (written by the starter), **Waiting
for the owner** (when needed) and **Report** (written by the releaser). `docs/plan/` holds a
template.

## What every phase must meet

In addition to its own exit criteria:

- `npm run check` and the browser tests (if the project has them) are green on the phase branch
  on GitHub.
- Every scenario the phase lists is on `harness/required.yaml` and passes; everything required
  by earlier phases still passes.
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
  from the phase file, the decisions made, and the review's findings with what happened to each);
  then the phase is merged, deployed, and the live site checked.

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
   - **New feedback notes:** a file in `docs/feedback-notes/` marked `ready` that no phase
     builds yet. Before any other phase is started, a fix phase for it is planned and built.
   - **A phase waiting for the owner:** whatever the phase can still do without the owner. If
     nothing is left, start the next phase whose dependencies are done, or stop and tell the
     owner what is needed.
   - **Otherwise:** a starter for the first **approved** phase whose dependencies are all
     **done**.
5. Say in one line which phase and which step the work continues from, then run jobs until the
   phase is done. After a phase is done, the coordinator stops and tells the owner, rather than
   starting the next one.

Statuses move in this order: **approved** → **in progress** (branch created) → **done** (review
done, report written, merged and deployed). A phase blocked on something only the owner can do is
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
| 4. Finish: release | Releaser | checks again, report, branch check, merge, deploy, live check, phase done |

**3. Stop rules.** These hold for every helper (`phase-helpers.md`, "Stop rules"):

- The spec is unclear or contradicts itself: in `builds-alone`, decide and record it
  ("Deciding without the owner"); in `owner-approves`, wait for the owner. Never pick an
  interpretation silently.
- A check still fails after 3 real attempts: stop and tell the owner what was tried; never weaken
  a check.
- A protected check config needs a change, or something only the owner can do is needed (a
  secret, an API key, an account, a payment, a dashboard setting): see "Waiting for the owner".
- A new dependency or a harness change is needed: in `builds-alone`, make it and record it in
  `open-questions.md`; in `owner-approves`, wait for the owner.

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
  | Releaser | Sonnet | low |

- **The helper marker.** Before starting a builder, finisher, fixer or releaser, the coordinator
  writes the current time (epoch ms) to `node_modules/.cache/kit/helper-running`; after the
  helper's report, it deletes it. While the marker exists, the Stop hook leaves the helper's
  unfinished work alone. The SubagentStop hook checks the helper's work when the helper ends.
- **The brief** is at most about 10 lines: phase, branch, job, item or finding numbers, "read
  `kit/process/phase-helpers.md`", and anything from earlier reports the helper needs that is
  not already in Progress.
- **After each report,** it checks the result for itself with short commands: `git status
  --short`, the last commits, and the item's tick in Progress. A report that does not match
  git is treated as **failed**.
- **By result:**
  - **done:** start the next job.
  - **partial:** start a builder for the rest of the item.
  - **stopped:** end, as "Stop" describes.
  - **blocked:** see "Waiting for the owner".
  - **failed:** start one more helper for the same job if the report shows a fixable cause;
    otherwise stop and tell the owner.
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
- **At the end of the phase,** after the releaser, it sends the owner a notification and stops.

## Deciding without the owner

In build mode `builds-alone`, Claude decides what the rules would otherwise send to the owner.
Each such question goes into `open-questions.md` the moment it comes up: the question, where it
came from, the options, the solution chosen and why, and where it was implemented (spec rule,
commit, phase). Claude then implements the solution and keeps going. Everyday choices, tool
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
- **Rule lessons:** proposed rules go to `docs/plan/proposed-rules.md`, tagged (WF-12).

The owner reviews `open-questions.md` and the phase reports when version 1 is done. In
`owner-approves`, each of these points is asked instead, and the phase waits for the answer.

## Waiting for the owner

Claude stops and asks only for:

- Anything only the owner can do: secrets, API keys, accounts with outside services, payments,
  settings in the platform or GitHub dashboards, inviting testers.
- A change to a protected check config or to `kit/` (WF-04). Claude never changes them.
- A check that still fails after 3 real attempts.
- A platform feature outside the project's cost limits.
- In `owner-approves`, the points in "Deciding without the owner".

Claude writes what it needs under **Waiting for the owner** in the phase file, marks the phase
**waiting for the owner** if it cannot finish without it, sends the owner a notification, and
continues with any work that does not depend on the answer.

## How scenarios, invariants and budgets are tracked

- `harness/required.yaml` lists the scenarios, invariants and budgets that must pass. Names leave
  it only with the owner's approval (TE-04).
- Each phase file names exactly which scenarios it adds, by file and number, decided when the
  phase is planned, not during it.
- The runner fails if a name on the list does not exist, so a renamed scenario cannot drop out
  silently.
- Until the last phase, scenarios not yet required run and show in `harness/report.html` as "not
  yet" or "passes, not yet required", and do not fail the check. This is the only allowed form of
  skipping. By the end of version 1, every scenario, invariant and budget is on the list, and
  `npm run harness:check` reports any that is not.
