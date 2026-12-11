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
step both name it) from the shell, and the file tools may not touch `.github/` either without
the owner. The kit sync should say how the workflow changes are applied: by the owner, or by a
copy of the kit's starter workflows fitted to the project.
**Why:** the sync to 2.1.0 stopped at the workflows until the owner applied them.
**Enforced by:** `kit/tools/hooks/guardShellCommands.ts` · `kit-sync` skill.
