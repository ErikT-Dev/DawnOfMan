# Dawn of Man version 1: development plan

Status: approved by the owner (2026-12-10).

This is the overview: the goal, the milestones and the phase table. How phases are built is in
`kit/process/plan.md`. Each phase has its own file in this folder (template:
`phase-template.md`). Decisions made while planning are in `decisions.md`; questions Claude
solved on its own, with the solutions it chose, are in `open-questions.md`.

## Goal

Build version 1 as defined by `harness/spec/`, until it passes the harness as defined in
`harness/HARNESS.md` ("What passing means"), and the owner decides to make it public.

## Milestones

1. **Foundations** (01–02): the toolchain, then one complete path on the live site: a guest
   creates a room, a second player joins, and a unit moves.
2. **The rules** (03–08): the whole board game in the engine, group by group, each playable on
   the live site with plain controls on a placeholder map.
3. **The site** (09–12): accounts, rooms and chat, saved games and leaving, match history, daily
   limits and maintenance.
4. **The look** (13–14): the approved game screen with its icons, then the 3D tiles, units and
   settlements made in Blender.
5. **Release** (15): everything the game needs before it is public, the card pictures included.

## Phases

The Status column is the one source of truth for each phase's status (`kit/process/plan.md`,
"Continue").

| # | Phase | Milestone | Depends on | Status |
|---|---|---|---|---|
| 01 | [Toolchain](phase-01-toolchain.md) | 1 Foundations | – | ready to deploy |
| 02 | [Thin slice](phase-02-thin-slice.md) | 1 Foundations | 01 | approved |
| 03 | [Map and setup](phase-03-map-and-setup.md) | 2 The rules | 02 | approved |
| 04 | [Turns and the tribe](phase-04-turns-and-the-tribe.md) | 2 The rules | 03 | approved |
| 05 | [Units, foraging and combat](phase-05-units-foraging-and-combat.md) | 2 The rules | 04 | approved |
| 06 | [Discovery and ages](phase-06-discovery-and-ages.md) | 2 The rules | 05 | approved |
| 07 | [Settlements, traditions, events and scoring](phase-07-settlements-traditions-events-and-scoring.md) | 2 The rules | 06 | approved |
| 08 | [Time limits](phase-08-time-limits.md) | 2 The rules | 07 | approved |
| 09 | [Accounts](phase-09-accounts.md) | 3 The site | 08 | approved |
| 10 | [Rooms and chat](phase-10-rooms-and-chat.md) | 3 The site | 09 | approved |
| 11 | [Saved games and leaving](phase-11-saved-games-and-leaving.md) | 3 The site | 10 | approved |
| 12 | [Match history, daily limits and maintenance](phase-12-match-history-daily-limits-and-maintenance.md) | 3 The site | 11 | approved |
| 13 | [Game screen and icons](phase-13-game-screen-and-icons.md) | 4 The look | 12 | approved |
| 14 | [3D art](phase-14-3d-art.md) | 4 The look | 13 | approved |
| 15 | [Readiness](phase-15-readiness.md) | 5 Release | 14 | approved |

Phases run one after another;
a fix phase for feedback notes takes the next free number and comes before 15, which stays last.

## How scenarios become required, phase by phase

Settled in Q21:

- **Before phase 01**, every scenario file the phases name is written, every rule file is listed
  in `kit.json` (`harness.ruleSpecs`), and the rules that are checked another way go to the owner
  for approval in `coverage-exceptions.yaml`. `npm run harness:check` then passes with no gaps,
  and every scenario is on `required.yaml`, as the kit's check requires.
- **Each phase file** names, under Required scenarios, the scenario files that become required
  in it (each file belongs to exactly one phase), and under Measured from this phase, the
  invariants and budgets it starts measuring. `harness/required.yaml` carries the same phase on
  each scenario file, invariant and budget (`phase: "07"`); the two must agree.
- **The kit's harness runner** (wired in by phase 01) takes what must pass now from
  `required.yaml` and the phase table (`kit/process/plan.md`, "How scenarios, invariants and
  budgets are tracked"). What belongs to a **done** phase must pass. What belongs to the phase
  **in progress** must pass in a phase-end run (`npm run harness:phase-end`: the finisher, the
  releaser and the GitHub checks); in an ordinary run it is run and reported, as are later
  phases' entries: "not yet" or "passes, not yet required". When every phase is done, everything
  must pass.

## Before phase 01

1. The owner approves this plan (done, 2026-12-10).
2. The scenario files are written, the rule files listed and the coverage exceptions proposed,
   as "How scenarios become required" says (done, 2026-12-10, Q22; the owner approved the
   coverage exceptions on 2026-12-11).
3. Phase 01 wires in the module parts that need code (Q1): `wrangler.jsonc`, Vite, Vitest
   projects (engine, server, client) with coverage on `src/rules/`, Playwright, size-limit,
   dependency-cruiser, the layer `tsconfig` files in `typecheck` and ESLint, the browser-test
   jobs in the workflows, and the harness runner.

## Things only the owner can do, and when

- **Phase 01:** the Cloudflare API token and account id as GitHub secrets for the Deploy
  workflow, and the live URL for `kit.json` once the first deploy has run.
- **Phase 02:** the site's secret (RM6.1, RM9, RM10), set with `wrangler secret put`.
- **Phase 09:** a Cloudflare Turnstile site and its keys (AC1.12), and an account with an email
  service whose free tier covers 90 emails a day (AC1.4, RM7.5), with its key.
- **Phase 15:** a look at three sample card pictures before the rest are drawn, and the decision
  to make version 1 public.
