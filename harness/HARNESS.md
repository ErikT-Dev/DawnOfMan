# The Dawn of Man harness

The harness is the owner's definition of how Dawn of Man must behave, and the proof that it
does. It is correct when every check here passes. Nothing in this folder describes how the
product is built; it only describes what it does.

## Who owns what

- The owner owns everything in `harness/`. In build mode `builds-alone` Claude may change it on
  the record (WF-05); in `owner-approves` only the owner does.
- Claude may always propose new scenario files in `scenarios/proposed/`, for the owner to accept
  or reject. Accepted scenarios move out of `proposed/`.
- Generated output (`coverage.md`, `report.html`, `screens/`) is written by the tools, never by
  hand.

## The files

| File | What it is for |
|---|---|
| `HARNESS.md` | This file: the files, the scenario format, the actions and reason codes, what passing means |
| `spec/overview.md` | The pitch, version 1 at a glance, what is in and out of scope |
| `spec/glossary.md` | The exact meaning of every term |
| `spec/<topic>.md` | The rules, each a numbered bullet (below) |
| `scenarios/*.yaml` | Concrete test cases, one file per topic |
| `scenarios/proposed/*.yaml` | Scenarios proposed by Claude, waiting for the owner |
| `invariants.yaml` | What must be true after every action in random simulated use |
| `budgets.yaml` | Limits per use, from the platform's free plan and the owner's targets |
| `coverage.md` | Every rule against the scenarios that test it, with gaps flagged; generated |
| `scenario-format.yaml` | The formal version of the scenario format; every scenario file must match it |
| `coverage-exceptions.yaml` | Rules the owner approved as checked another way instead of, or as well as, by scenarios |
| `required.yaml` | What must pass: scenarios, invariants and budgets |
| `report.html` | The result of the last harness run (generated) |

## Rules in the spec

Every rule is a bullet that starts with its id in bold: `- **R3.2** A search finds ...`. The id
is a capital letter or letters for the spec file, the section number and the rule number. Ids
never change meaning; a removed rule's id is not reused. `kit.json` (`harness.ruleSpecs`) lists
the spec files that hold rules.

## The scenario format

Every scenario file is a list of scenarios. Every scenario has these parts:

| Part | Meaning |
|---|---|
| `name` | What the scenario shows, as a plain English sentence. Unique in its file. |
| `covers` | The rules it tests, by id: `[R6.1]`, `[M2.3, R6.1]`. |
| `given` | The starting situation. Only what matters is written; everything else is the default. |
| `when` | The actions, in order. |
| `then` | What must be true afterwards. |

The fields of `given`, `when` and `then` are the project's own. Each is explained here, in
backticks, with its meaning and its default.

### `given`

| Field | Meaning | If left out |
|---|---|---|

### `when`

| Field | Meaning |
|---|---|

### `then`

| Field | Meaning |
|---|---|

## Actions

Every action a scenario can use, with its fields.

## Reason codes

Every reason code a rejection can carry, with when it is given.

## Checking the harness itself

`npm run harness:check` checks the harness files before any code exists, and regenerates
`coverage.md`. It reports every problem with its file and scenario name, and fails when:

- a YAML file cannot be read
- a scenario does not match `scenario-format.yaml`
- a field of the format is not explained in this file
- two scenarios in one file have the same name
- a scenario covers a rule that does not exist
- a scenario, invariant or budget is not on `required.yaml`, or `required.yaml` names one that
  does not exist
- a rule has no scenario and no approved exception
- a project check in `tools/harness-check/PROJECT_HARNESS_CHECKS.ts` finds a problem

## What must pass: `required.yaml`

`required.yaml` lists what must pass, in three lists:

- `scenarios`: per scenario file (named without `.yaml`), the exact names of its scenarios
- `invariants`: ids from `invariants.yaml`
- `budgets`: ids from `budgets.yaml`

Names leave the list only with the owner's approval.

## What passing means

Dawn of Man passes the harness when all of these are true:

0. `npm run harness:check` reports no problems.
1. Every scenario in `scenarios/` passes. Scenarios in `scenarios/proposed/` are run and reported
   but do not count until the owner accepts them.
2. Every invariant in `invariants.yaml` holds.
3. Every budget in `budgets.yaml` is met.
4. Every rule in the spec is covered by at least one scenario, or is marked by the owner as
   checked another way.
