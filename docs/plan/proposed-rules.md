# Proposed rules

Lessons Claude learned that are not in the rules yet (WF-12). Each is written as a rule, with
**Why:** and **Enforced by:**, and tagged:

- `project`: for this project's `rules/`; added once the owner approves.
- `core` or `module: <name>`: for the kit; collected in the next kit session. Write it without
  this project's names, files or numbers, so it can go into the kit as it stands.

### Read the original game files as pictures and as text (`project`)
Every page of the original board game files is read twice: as a picture, for the icons that
carry most costs and rewards, and as text, for the exact words and the brackets. The game's
font does not draw brackets, and an effect in brackets means something different ("the second
time"). Export a Word file to PDF with Word itself, never with another converter, so the
layout matches what the owner sees.
**Why:** the text alone loses the icons ("COST: -2 -2 -1 -1"), and the picture alone loses
the brackets; either one alone transcribes the rules wrongly.
**Enforced by:** judgment.

### Hide SVG parts with CSS, not the `hidden` attribute (`core`)
A part of an SVG drawing marked `hidden` still shows: browsers honour `hidden` only on HTML
elements. Give it a style rule (`svg [hidden] { display: none; }`), and look at every state of
an interactive figure in a browser before publishing it.
**Why:** the rulebook's start hex figure showed all player counts at once, and the owner found
it, not a check.
**Enforced by:** judgment.

### An exception counts only once the owner has approved it (`core`)
The harness check treats a coverage exception whose `approved` field is empty as a proposal, not
as coverage: a rule with only an unapproved exception is a gap, and the check fails on it. The
check report lists the exceptions still waiting for approval.
**Why:** the check passed on exceptions nobody had approved yet, so a green check could not tell
an approved exception from a proposal; only the coordinator's own care kept them apart.
**Enforced by:** the harness check (`readCoverageExceptions`, `buildCoverage`).

### Set the helper marker for every background helper (`core`)
Before starting any helper that runs in the background, whether or not it builds a plan phase,
the coordinator writes the helper marker, and deletes it after the last helper's report. While
helpers run, the coordinator waits for their reports and does not end its turn to report
progress.
**Why:** helpers that wrote harness files before the first phase ran without the marker, and the
Stop hook ran the full check and reported the same expected failures at every pause, a dozen
times over.
**Enforced by:** `kit/process/plan.md` "The helper marker" · the Stop hook.

### Helpers return their findings in a fixed form (`core`)
A helper's report ends with fixed sections the coordinator asks for in its prompt (for example
"Files", "Uncovered", "Proposed exceptions", "Readings chosen"), each written out in full in the
final report, or in a file in the scratch folder that the report names. A finding written earlier
in the helper's work and not repeated in the final report counts as not reported.
**Why:** several helpers' final reports said their proposals were "above", and the coordinator
saw only the final summary, so each helper had to be asked again.
**Enforced by:** `kit/process/phase-helpers.md` · judgment.

### The shell guard blocks the deploy workflow's own changes (`core`)
`guardShellCommands` denies any shell command whose text names the approval file, so a kit sync
cannot apply the cloudflare module's workflow changes (`paths-ignore` and the already-tested
step both name it) from the shell. The kit sync should say how the workflow changes are applied: by the owner, or by a
copy of the kit's starter workflows fitted to the project.
**Why:** the sync to 2.1.0 stopped at the workflows until the owner applied them.
**Enforced by:** `kit/tools/hooks/guardShellCommands.ts` · `kit-sync` skill.

### Own accounts per project are an option; one platform token with fixed rights (`core`)
When a project is set up, the owner chooses whether it gets its own accounts or uses the
accounts the owner already has; the `new-project` skill asks, and `kit.json` records the
choice. Shared accounts work as before, with CF-02's shared limits. With its own accounts, the
project gets a Google account made by the owner, and that account is used for everything the
project signs up for: its own Cloudflare account (Free plan, no payment method) and any outside
service, such as an email service. Either way, the owner does only what needs a person:
creating the accounts, confirming their addresses, `wrangler login` and `gh auth login`, the
outside services' API keys, and one Cloudflare API token. Claude does everything else in the
platform itself: the database, the Worker and its Durable Objects, Worker secrets (generated
and passed to `wrangler secret put` without being printed) and the GitHub secrets.
The token is made once, at the start, with exactly the rights the whole plan needs beyond
`wrangler login`, read from every phase; for a game on Workers with D1 and a human check:
Workers Scripts edit, D1 edit, Turnstile edit and Account Analytics read. It is never a token
that can create other tokens. A later phase that needs another right asks the owner for one more
token.
**Why:** projects on one account share its daily limits, so one busy project can take every
other offline (CF-02); with an account per project, each has its own limits. Not every project
wants that, so it is a choice, not a default. `wrangler login` cannot
create API tokens, so one token stays with the owner; a token with fixed rights limits what a
leaked copy can do, where a token-making token could make tokens with any rights.
**Enforced by:** the `new-project` skill's setup question and steps · judgment.

### Name every check step in the `check` script (`core`)
The `check` script in `package.json` names every step it runs as `npm run <step>`, even when a
launcher runs them (`node tools/check/checkTool.ts "npm run lint" ...`). A project's own check
scripts and the configs they read go into `kit.json` `protectedPaths`. The protection tool
(`checkScriptsOf`) follows only `npm run` in the scripts' text; it cannot see inside a launcher.
**Why:** a check timer kept its steps in a list inside its own file, and every check script
dropped out of WF-04 protection unseen; only the phase review noticed.
**Enforced by:** `kit/tools/protection/checkScriptsOf.ts` · the phase review.

### The phase that first puts the site online gives it its tab icon (`core`)
The plan phase that first deploys the website also adds its browser tab icon (a favicon, as an
SVG with a PNG fallback where needed), made from visual material the project already has (a
logo, an icon from the design, a motif the owner has approved), never a stock or invented
picture. The icon is one line under **For the owner's approval** in the phase file, with a
picture of it at tab size and larger, and the owner confirms it with the phase's approval before
the deploy; an icon the owner rejects is redrawn and shown again before anything deploys. The
owner may ask for a different icon in a later phase. A project's plan lists the icon in that
phase's Builds.
**Why:** no phase of the plan named a tab icon, so the site went live with the browser's blank
default, and the owner found the gap after two phases had deployed.
**Enforced by:** the plan's first site phase · the phase review.

### A docs-only push starts no branch check; do not wait for one (`core`)
When the branch check's workflow ignores `docs/**`, a push that changes only docs starts no run.
A helper that pushes docs only takes the last run on the same code (`git diff <run sha> HEAD`
shows only docs) as the branch check, and starts no background wait for a new run.
**Why:** the releaser's docs-only push started no check, and its background wait for one kept a
shell running for over an hour after the phase was deployed, until the owner noticed it.
**Enforced by:** judgment · `kit/process/phase-helpers.md` "Releaser".

### Keep a table of each phase's usage and working time (`core`)
Every project keeps a page with one row per plan phase: when it finished, Claude's active time
(coordinator and helpers together, without waits for the owner or idle gaps), the number of
helpers, the tokens by kind (new, output, cache reads) and by model, and the change in the
owner's weekly usage over the phase. A kit tool measures it from Claude Code's session logs; the
coordinator asks the owner for their `/usage` figure at the start and end of each phase and runs
the tool after the deployer.
**Why:** the owner asked to see how much of a week's usage and how much working time each phase
takes; the helper log alone left out the coordinator, the token kinds and the waits.
**Enforced by:** the plan process · judgment.

### The branch check uploads no screenshots; the finisher makes them locally (`core`)
The branch check's workflow uploads only the failure traces of the browser tests, kept 1 day.
It uploads no screenshots and no harness report. The finisher's step 4 makes the screenshots
locally (the spec files that take them, `--workers=2`) and commits them to the project's
screenshot folder, in place of copying them from the run.
**Why:** an upload of every screenshot on every push filled the GitHub account's shared artifact
storage, and the finisher had to make the screenshots locally anyway.
**Enforced by:** the workflow template · `kit/process/phase-helpers.md` "Finisher".


### Compare a slow check with the code before blaming the change (`core`)
When the full check fails on time-outs that its steps do not show alone, run the full check on
the commit before the change (and on the change again) in the same hour before looking for a
cause in the code. Load on the machine (another session's checks, background work) slows every
step at once, and the transform time rising with the test time is its sign.
**Why:** a full check failed five times in a row on tests near their time limit, and passed on the
same code an hour later; the hunt for a cause in the change found none.
**Enforced by:** judgment.

### Each phase's actual usage goes beside its expectation (`project`)
When `npm run phase-statistics` has written a finished phase's row, the coordinator copies the
phase's weekly usage, new tokens and active time (in hours) into the **Actual** columns of
`docs/plan/phase-expected-usage.md`, in the same commit. The expectation is never a budget: no helper reads it, and nothing in a phase is
cut or hurried to stay under it.
**Why:** the owner asked to see how accurate the expectations are; an expectation treated as a
goal would change how phases are built.
**Enforced by:** judgment.

### Phase statistics show a plan-independent cost (`core`)
The phase statistics tool stores each phase's tokens per model split into fresh input, tokens
written to the prompt cache, cache reads and output, and its page shows an **API-equivalent
cost**: each kind of token per model times the public API price, with the price table and its
date written on the page. The weekly usage column stays beside it.
**Why:** the weekly usage percentage is a share of the owner's subscription, so it changes with
the plan, and the token totals mix kinds that are priced very differently; neither can be
compared across plans or projects, and a cost in dollars can.
**Enforced by:** the phase statistics tool.

### Phase statistics keep each phase's expectation beside its result (`core`)
The phase statistics tool keeps, for every phase in the plan, an expected range of weekly usage,
new tokens and active time, written before the phase starts, and its page shows them beside the
measured figures, also for phases not yet built. An expectation is never a budget: no helper
reads it, and nothing in a phase is cut or hurried to stay under it. Until the kit has this, a
project keeps its expectations in a page of its own next to the statistics page.
**Why:** the owner wanted to see how accurate the expectations are, in one place with the
results; the statistics page is rewritten in full by the tool, and its data file drops any field
the tool does not know, so expectations added by hand to either are lost at the next phase.
**Enforced by:** the phase statistics tool.

### The rules engine's coverage threshold is met by the engine tests alone (`project`)
GitHub's check counts only the engine project's tests towards the coverage of `src/rules/`;
the server project's tests add coverage on a Windows machine and none on GitHub. Check the
threshold with `npx vitest run --project engine --coverage` before relying on the local figure.
**Why:** a local `npm run check` passed with 94.27% branches while GitHub's check failed at
89.96%, with the same code.
**Enforced by:** judgment.

### No rollback past a Durable Object class change (`module: cloudflare-durable-objects`)
`wrangler rollback` is refused when a Durable Object class was created, deleted, renamed or
transferred between the live version and the one to go back to. Before a phase with such a change
deploys, write its way back into the phase file and try it with `wrangler deploy --dry-run`: a new
deploy of the old code that keeps every migration tag in `wrangler.jsonc`, still exports every live
class (an empty class is enough) and keeps the database migration files. "Rolling back a bad deploy"
in the release process should say this beside its rollback command.
**Why:** the release process names the rollback as the way back within seconds, and lists class
migrations only as something it does not undo; whoever needs it would find it refused while the site
is broken. Source: https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/
**Enforced by:** judgment · the phase review.

### Measure a connection without project code before hunting a local stall (`core`)
When local requests hang and the cause is not visible, run a plain client and server, with no project
code, beside the failing test and log every slow connection with its time. When they hang in the same
moments, the computer is the cause (a virus scanner, a port range), and the repository is not changed
for it: no retries and no longer time-outs.
**Why:** a virus scanner that stopped answering for 10 seconds at a time was taken for a fault in the
site's code across two work items.
**Enforced by:** judgment.

### A name with a number at its end is matched exactly (`module: desktop-web`)
Playwright's `getByRole` with a `name` text also matches longer names: "Round 1" finds "Round 163".
Give `exact: true` for a name that ends in a number.
**Why:** a test took the last round of an old match for the first round of a new one and went on before
the new match had started.
**Enforced by:** judgment.

### A busy temp drive fails the timed tests (`core`)
Local test databases and servers write to the system's temp folder. When timed scenarios fail or server tests time out, also on the commit
before the change, compare the disks' write times. If the temp folder's drive is the slow one, run the same check with `TEMP` and `TMP`
set, for that command only, to an ignored folder on another drive, and delete the folder afterwards. The check itself stays unchanged.
**Why:** five runs failed on code that was right, with the processor half idle; the temp folder's drive was saturated, and the same check
passed at once with the temp folder on the other drive.
**Enforced by:** judgment.

### A job after a skipped job needs `!cancelled()` in its condition (`module: cloudflare`)
In a GitHub workflow, a job whose `if` names no status function runs only when no job before it, also further back, was skipped. The Deploy workflow skips `check`
when the branch already passed it, so the job that switches maintenance off needs `if: "!cancelled() && needs.deploy.result == 'success'"`. The release process should
give that form in place of `if: needs.deploy.result == 'success'`.
**Why:** as the release process writes it, the job is skipped at every normal deploy and the site stays closed.
**Enforced by:** a test that reads the workflow.

### A test that clicks a link waits for the new address (`module: desktop-web`)
jsdom follows a clicked link in a later task. A component test that clicks a link waits for what the link opens, or for
`window.location`, before it ends.
**Why:** where test files share a worker, the address changed after the cleanup, and now and then the next file's first test opened on the
wrong page. It looked like a time-out.
**Enforced by:** judgment.
