# Dawn of Man version 1: development plan

Status: draft. The spec comes first; the phases are planned from it and approved by the owner.

This is the overview: the goal, the milestones and the phase table. How phases are built is in
`kit/process/plan.md`. Each phase has its own file in this folder (template:
`phase-template.md`). Decisions made while planning are in `decisions.md`; questions Claude
solved on its own, with the solutions it chose, are in `open-questions.md`.

## Goal

Build version 1 as defined by `harness/spec/`, until it passes the harness as defined in
`harness/HARNESS.md` ("What passing means"), and the owner decides to make it public.

## Milestones and phases

The Status column is the one source of truth for each phase's status (`kit/process/plan.md`,
"Continue").

| # | Phase | Milestone | Depends on | Status |
|---|---|---|---|---|
| 01 | [Toolchain and clean slate](phase-01-toolchain-and-clean-slate.md) | 1 Foundations | – | approved |

## Decisions needed before certain phases

- **Phase 01** wires in the module parts that need code (Q1): `wrangler.jsonc`, Vite, Vitest
  projects (engine, server, client) with coverage on `src/rules/`, Playwright, size-limit,
  dependency-cruiser, the layer `tsconfig` files in `typecheck` and ESLint, the browser-test
  jobs in the workflows, and the harness runner.
- **Before phase 01:** the spec is written with the owner in `harness/spec/`, the rule files
  are listed in `kit.json` (`harness.ruleSpecs`), and the phases are planned and approved.
