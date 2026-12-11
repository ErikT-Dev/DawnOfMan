# Testing

Rule ids are stable. A project changes a rule only in `rules/overrides.md`, by its id.

### TE-01 Every behaviour change has a scenario
Any change to behaviour (rules, protocol, what a screen does) comes with scenarios that cover it. If the scenarios do not
cover the change, add them on the record (WF-05), or propose them in
`harness/scenarios/proposed/` and say so.
**Why:** scenarios are the owner's only view of what the product does.
**Enforced by:** judgment · coverage on the rules code.

### TE-02 Test behaviour, not implementation
Tests drive the public API (the engine's transitions and views, the network protocol, the UI) and
assert on observable results. Do not test private helpers or mock internal modules.
**Why:** implementation tests break on every refactor and prove nothing about behaviour.
**Enforced by:** review.

### TE-03 Deterministic tests
All randomness goes through a seeded RNG; all time through an injected clock. A failing test
prints the seed and the action log needed to replay it.
**Why:** flaky tests teach everyone to ignore failures.
**Enforced by:** purity rules on the rules code · simulator.

### TE-04 Never weaken tests
Do not delete, skip, loosen assertions in, or rewrite a failing test to match broken behaviour.
If a test is genuinely wrong, stop and explain. Every scenario, invariant and budget is on the
required list (`harness/required.yaml`); names leave that list only with the owner's approval.
An entry's phase is part of the requirement: an entry of a phase that is done or in progress
never moves to a later phase without the owner's approval. `required.yaml` is protected, so
such a change waits for the owner's approval before deploy (WF-04).
**Why:** a test changed to pass is a test that no longer tests, and a test moved to a later phase
does not test now.
**Enforced by:** ESLint `vitest/no-disabled-tests`, `vitest/no-focused-tests` · protected files (WF-04) ·
`npm run harness:check`.

### TE-05 No snapshots for logic
Do not use snapshot tests for rules or protocol; assert explicit values. Visual screenshots are
fine for UI.
**Why:** snapshot updates get accepted without reading them.
**Enforced by:** ESLint `vitest/no-restricted-matchers` (`toMatchSnapshot`) on rules and server
tests.

### TE-06 Test names
Test names are ASCII-only sentences describing behaviour: `rejects a move the player cannot
make`.
**Why:** non-ASCII names break some CI report generators; sentences read as a spec.
**Enforced by:** ESLint `vitest/valid-title` with a pattern.

### TE-07 Names in a list are not unique
When a test finds an element by a name that can repeat (two identical pieces, cards or units),
it picks one that occurs once, or its locator matches two elements and fails in strict mode on
some random setups.
**Why:** a test that passes on most seeds and fails on a few is read as flaky and ignored.
**Enforced by:** judgment.

### TE-08 Vitest's `--mode` does not reach inline projects
Projects defined inline in `vitest.config.ts` keep the mode `test` whatever `--mode` says. Pass
run options to a test through an environment variable set by a Node launcher script, since npm
scripts run in `cmd` on Windows and `sh` on GitHub.
**Why:** a long harness run once silently ran with the short default settings.
**Enforced by:** a harness test that checks it ran what it was asked for.

### TE-09 A wall-clock budget needs repeated runs, not reruns
A budget measured with the wall clock counts other processes' load, and over few samples its
99th percentile is the slowest one. Measure it over repeated runs and keep each sample's fastest
time, so a load spike cannot fail it. A failure is then a real regression: do not rerun past it,
and never raise the budget for a load spike.
**Why:** one busy moment on the machine failed a timing budget that the code met easily.
**Enforced by:** the harness runner's repeated runs.
