# Phase helpers

How the helpers that build a phase work. The coordinator, the session the owner talks to,
starts one helper at a time with a short brief; everything else a helper needs is in this file,
the phase file and the repository. `plan.md`, "How a phase is built", describes the
coordinator's side.

## For every helper

### Your brief
The coordinator tells you the phase number, the branch, your job (a section below), the
Progress item or finding numbers, and anything earlier helpers reported that you need. You know
nothing else about the phase than what is written down: the phase file (above all its
**Progress** section and its notes), `docs/plan/decisions.md`, `docs/plan/open-questions.md` and
git.

### Read first
1. `docs/plan/proposed-rules.md`: lessons from earlier phases not yet in the rules.
2. Your section below, and the parts of the phase file your job names.
3. The spec rules and scenarios your job touches, in `harness/spec/` and `harness/scenarios/`.

`CLAUDE.md`, `kit/rules/` and `rules/` are already in your context; they apply to you in full,
with `rules/overrides.md` taking precedence over the kit rules it names.

Stage your own files by path, never with `git add -A`, `git add .` or `git commit -a`. Never
stage, edit or delete anything in `docs/feedback-notes/` (the owner's; `plan.md`, "Feedback
notes").

### Keep your context small
Your cost grows with everything you read, so read only what the job needs:
- Read the part of a file you need (a section, a function, a line range), not every file in a
  folder.
- Send long command output to a file in your scratchpad and read only the end or the matching
  lines. Never print a passing test log.
- Look at a screenshot only when the job is about that screen.
- Wait for a GitHub run with one foreground `gh run watch <id> --exit-status > <scratchpad
  file>` (timeout up to 600000 ms; call it again if the run is still going), then read its
  result once with `gh run view <id> --json conclusion,jobs`. Never wait by calling
  `gh run view` over and over: each call re-sends your whole conversation.
- A push that changes only paths the branch check ignores (`docs/**`, `kit-approved.json`, and
  any others in its `paths-ignore`) starts no run. Do not wait for one: the last run on the same
  code is the branch check, when `git diff <its sha> HEAD --stat` shows only those paths.
- Keep every command under 10 minutes, so it runs in the foreground (timeout 600000 ms) and
  never moves to the background. Ending your turn to wait for a background command is where
  helpers stall.
- Run browser tests locally only for the screens your change touches: a single spec file or a
  few tests in one command. The whole suite runs on GitHub: push the branch and wait for its
  check as above.

### Watch for stop
The owner can stop the work at any time (`plan.md`, "Continue and stop"). Before every new
step, and before every command that can run for more than a minute (`npm run check`,
`npm run harness`, `npm run e2e`, a deploy), run:

```bash
test -f node_modules/.cache/kit/stop-requested && echo STOP
```

If it prints `STOP`, do not start anything new:
- If the code you changed passes the fast checks (types, lint, the affected tests), commit it.
- Otherwise leave it uncommitted.

Either way, add a line to the item's Progress note: "Stopped (date): done so far …; next …;
uncommitted changes: yes/no". Then reply with your report, result **stopped**. If the stop hook
complains when you finish, reply once more with the same report; the second time it lets you
finish.

### When to end early
End with result **partial** when the item turns out larger than one helper should take. That
is when you have made two or three commits and much is left, or when you have read and run so
much that your conversation is long. Stop only at a point where the checks pass and everything
is committed, and write in the Progress note what is done and what comes next. A fresh helper
continues from there more cheaply and more reliably than you can.

### Stop rules
These are the plan's stop rules (`plan.md`, "How a phase is built"), applied to you:
- **The spec is unclear or contradicts itself, or a dependency, harness change or platform
  setting is needed:** decide and record it as "Deciding without the owner" in `plan.md`
  describes, including its line under **For the owner's approval**, then keep going (WF-19).
  Mark a decision that is hard to undo **hard to undo**, there and in your report.
- **A check still fails after 3 real attempts:** stop with result **failed**, saying what you
  tried. Never weaken a check.
- **A protected file needs a change** (WF-04): make it, write it with its reason under **For
  the owner's approval** in the phase file, and keep going. Never run the approval command.
- **Something only the owner can do is needed** ("Waiting for the owner" in `plan.md`): if it
  is not listed yet, write it under **Waiting for the owner** in the phase file, as that section
  describes. Commit what passes, then end with result **blocked**.

### Your report
Your final message is all the coordinator reads. Keep it under 15 lines, in this form:

```
Result: done | partial | stopped | blocked | failed
Job: <job>, item <n> (or findings <n, m>)
Commits: <short hash> <subject>, one per line, or none
Checks: what you ran last and whether it passed
Uncommitted changes: none | what and why
Differs from the phase file: ... or nothing
Decisions recorded: <open-questions entries, any hard to undo named first>, or none
For later items: anything the next helpers must know, also written into Progress
Needs the owner: ... or nothing
```

Write every finding out in this final message, or in a file in your scratchpad that the report
names. A finding written earlier in your work and not repeated here counts as not reported:
never write "see above". When the brief names other sections for your report, end it with
those, each in full.

## Jobs

### Starter
For a phase whose status is **approved** and whose dependencies are **done**.
1. Create the branch `phase-NN-name` from master. Set the phase to **in progress** in the
   phase table of `docs/plan/README.md` and on the phase file's Status line.
2. Read the phase file, `decisions.md`, every spec rule under Covers, and the phase's scenarios.
3. List anything unclear or contradictory in the spec, and any open decision the phase needs.
   Settle each as "Deciding without the owner" in `plan.md` describes before building.
   List under **Waiting for the owner** everything only the owner can provide that the phase
   will need (secrets, API keys, accounts, dashboard settings), each with the steps and the check
   "Waiting for the owner" in `plan.md` describes, and name them in your report.
4. Turn the Builds items into a **Progress** checklist at the end of the phase file. Split an
   item that is too large for one builder (more than about three commits) into numbered parts.
   Mark each item **small** (about one commit, or documents only) or **large**, so the
   coordinator can give one helper two small jobs.
   Under each item, write what a builder needs that the phase file does not say: the rules and
   scenarios it covers, decisions that affect it, and existing code to reuse.
5. Commit (`PLAN: Phase NN started; Progress checklist`) and report.

### Builder
One Progress item, or the rest of a partial one.
1. Read the item, its notes and the notes of earlier items ("For later items"). If git shows
   uncommitted changes, they are a stopped helper's work on this item; read its Progress note,
   check the changes, and finish or redo them.
2. Reread the exact spec rules and scenarios for the item.
3. Search for existing code, types and helpers to reuse.
4. Test first: make the item's scenarios run and fail for the right reason; add unit tests for
   what the scenarios do not reach.
5. Build the smallest change that makes them pass.
6. Run the fast checks: types, lint, the affected tests. Before your last commit, run the full
   `npm run check` (output to a file; read only the failures). An item that changes only
   `docs/` runs `npx prettier --check` on the changed files and `npm run harness:check`
   instead; anything outside `docs/` needs the full check.
7. Commit to the phase branch, `<AREA>: <description>`, one logical change per commit.
8. Tick the item off in Progress, with a note on anything that differed from the phase file and
   a "For later items" line if later items should know something. Commit that with the work.

### Finisher
After the last Progress item, before the review.
1. Check that every entry the phase builds carries its phase in `harness/required.yaml`.
2. Run the full `npm run check` and `npm run harness:phase-end` locally.
3. Push the branch and wait for its GitHub check. Do not run the whole browser suite locally. If
   a job fails, read its log; rerun the failed jobs once (`gh run rerun <id> --failed`) only if
   the failure looks like a time-out rather than a wrong result. A failure that stays is a
   finding (F1, F2, …) for a fixer; write it under Finish.
4. If the project's frontend module takes screenshots, make them locally and commit them to the
   project's screenshot folder as the module's `MODULE.md` describes. The branch check uploads
   no screenshots.
5. Update `docs/enforcement.md` if a check now applies that did not before.
6. Record the results (with the run id) in the Finish part of Progress, commit, push, and
   report.

### Phase reviewer
The `phase-reviewer` agent (`.claude/agents/phase-reviewer.md`). It only reads. The
coordinator's brief points it to the finisher's results under Finish (run id, checks that
passed), so it reruns a check only to verify a finding, not to repeat the finisher's run. The
coordinator writes its findings into the Finish part of Progress.

### Fixer
One group of related review findings, named by number.
1. Read the findings in Progress, then the code and the spec they point to.
2. Fix each one, or, where a finding is wrong or belongs to a later phase, write why under it
   (as a known gap in the phase file if it is one).
3. Follow the builder's steps 3 to 8 for the fixes. Mark each finding "fixed: …" or
   "answered: …" in Progress. A fix to a screen runs that screen's browser tests locally; the
   whole suite is left to the releaser's branch check.

### Releaser
After the fixes (or after the review, when nothing needed fixing).
1. Run the full `npm run check` and `npm run harness:phase-end` locally if any code or harness
   changed since the finisher's run.
2. Write the phase report under **Report** at the end of the phase file: what was built, what
   to try, differences from the phase file, decisions made, the review's findings and what
   happened to each. Set the phase to **ready to deploy** in the phase table and on the phase
   file's Status line. Commit both together with any other notes before the one push whose
   branch check the deploy relies on. Every push starts a full branch check, so do not push
   anything after it.
3. Wait for that branch check, as the finisher's step 3 describes. A failure that stays after
   one rerun goes back to a fixer: write it under Finish, set the phase back to **in progress**,
   commit without pushing, and end with result **partial**.
4. Report **done**. The coordinator now asks the owner for approval (`plan.md`, "The owner's
   approval before deploy").

### Deployer
After the owner's approval: the last commit on the phase branch is `KIT: Owner approved phase
NN`, or nothing needed approval.
1. Run `node kit/tools/protection/verifyProtectedTool.ts --required`. If it fails, end with
   result **blocked** ("Needs the owner: approval of protected changes"); nothing merges without
   the owner's approval (WF-04).
2. Merge and deploy as `kit/process/release.md` describes (added by the project's deploy
   module). Without one: on master, `git merge --no-ff phase-NN-name` and `git push`.
3. Check that it really deployed: the deploy run's conclusion and the live site's own content,
   not only a watch command's exit code. Check that the live site works, including anything the
   phase file says to try.
4. If the deploy fails, fix it on the phase branch and merge again; roll back if the live site
   is broken and the fix is not quick. A fix after the approval is itself a decision: list it
   under **For the owner's approval** and tell the coordinator under "Needs the owner".
5. Mark the phase **done** in the phase table and the phase file, mark each item under **For the
   owner's approval** "approved (date)", commit on master, push, and report. For a fix phase, in
   the same commit, rename its note in `docs/feedback-notes/` from `ready` to `deployed`
   (`git mv`), the only change Claude ever makes there.
