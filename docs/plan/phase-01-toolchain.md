# Phase 01: Toolchain

Status: approved

## Goal

Every check the project's modules bring runs in `npm run check` and on GitHub, the harness runner
plays scenarios, and a first page is deployed to the live site by the Deploy workflow.

## Covers

No game or site rule. This phase builds the checks every later phase is measured by.

## Builds

1. The module parts set aside in Q1: `wrangler.jsonc` (a Worker serving the client's assets, a
   SQLite-backed Durable Object class for rooms, a D1 database with an empty first migration),
   Vite for the client, Vitest projects for the engine, the server and the client with coverage
   on `src/rules/`, Playwright with `e2e/test.ts`, size-limit, and the layer `tsconfig` files in
   `typecheck` and ESLint.
2. The layer checks: dependency-cruiser enforcing AR-01 on the empty `src/` layout (`rules/`,
   `shared/`, `bots/`, `hosts/`, `client/`, `server/`), and the purity rules of AR-02 in
   `src/rules/`.
3. The harness runner wired in: the kit's runner (`kit/tools/harness-runner/`) with this
   project's `HarnessSetup` (`harness/HARNESS.md`, "The harness runner"): drivers that play game
   scenarios against the engine and site scenarios against the server with a test clock, storage
   and email (each reporting "not yet" for the steps it cannot run yet), the budget limits, and
   the project checks (the simulator's invariants and the budget measurements). `kit.json`
   `harness.command` names the command that runs it. It takes what must pass from
   `harness/required.yaml` and the phase table, shows everything else as "not yet" or "passes,
   not yet required", and writes `harness/report.html`. `npm run check` runs it as an ordinary
   run; `npm run harness:phase-end` is the phase-end run.
4. A first page: the client shows the game's name and the message for a screen under 1280
   pixels wide; the Worker serves it. A browser test opens it at 1280×720, 1920×1080 and
   2560×1440 and runs the axe check.
5. The workflows: the GitHub branch check runs `npm run check` as a phase-end run and the
   browser tests; `npm run deploy` verifies the owner's approval of protected files first
   (`verifyProtectedTool.ts --required`, the `cloudflare` module's "Project setup"); the Deploy workflow applies D1 migrations, deploys, and checks the live page's own
   text (CF-08). `docs/enforcement.md` lists every check that is now enforced.

## Required scenarios

None: no rule is built yet.

**Measured from this phase:** budgets `check-time`, `initial-download`.

## What the owner can try

- The live site opens a page with the game's name; in a window under 1280 pixels wide it asks
  for a larger screen.
- `harness/report.html` lists every scenario, invariant and budget, each as "not yet", with the
  two budgets of this phase measured.

## Known gaps

Everything a player does comes from phase 02 on.

## Exit criteria

Everything in `kit/process/plan.md` "What every phase must meet", and:

- A deliberately broken import between layers, a `Math.random()` in `src/rules/` and a failing
  scenario each turn `npm run check` red (tried on a scratch branch, never committed).
- The runner fails in a phase-end run when a required entry of the phase in progress fails, and
  only reports it in an ordinary run.
- The Deploy workflow has deployed from master and the live page shows this phase's text.

## For the owner's approval

Written by the helpers.

## Waiting for the owner

Written by the starter.

## Progress

Written by the starter.

## Report

Written by the releaser.
