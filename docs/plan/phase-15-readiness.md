# Phase 15: Readiness

Status: approved

## Goal

Version 1 is ready to be made public: the card pictures are the game's own, nothing of the
original board game's art is left, every scenario, invariant and budget is required and passes,
the live room's awake time is checked against Cloudflare's own figures, and the stored data
starts clean at save version 1.

## Covers

No new rule. This phase checks that every rule in the spec is built and covered (HARNESS.md,
"What passing means").

## Builds

1. New pictures for the 152 discovery cards (D2), in the game's own look, made the same way as
   the 3D art (Blender scenes rendered to images) unless three samples show that another way
   suits the cards better. The placeholder pictures in `docs/rulebook/art/` are removed from the
   game and from the rules page.
2. The rulebook page and the rules page with the new icons, font and card pictures (D1, D4),
   published again and recorded in `docs/rulebook/published.json`.
3. The live check of a room's awake time against Cloudflare's figures (DO-08, Q20). If the
   estimate of `awake-seconds-per-action` does not hold, the cost is laid out for the owner with
   the choices: fewer matches a day (RM7.4) or shorter sessions.
4. The harness in full: every scenario, invariant and budget required and passing, the runner
   failing on anything not measured, `coverage.md` with no gap, and the scenarios in
   `scenarios/proposed/` accepted or rejected by the owner.
5. A last full pass of the browser tests: a whole match of 4 players in four windows with
   refreshes, a disconnect and rejoin, a second tab, a close and continue, and the leak test on
   every message (MP-09, MP-11).
   The 2560x1440 browser job nears its limit of 20 minutes in `.github/workflows/check.yml`: 8.9 minutes in phase 12, 12.7 in 13 and
   13.2 to 15.3 in 14 (its review finding R4). Before adding these tests, make room for them, such as splitting that size over two jobs.
6. Clean data: the save format becomes `schemaVersion` 1, stored rooms and D1 data from the
   building phases are wiped, and from here on every change to stored data needs a migration
   (AR-09, D1-01).

## Required scenarios

None new: from this phase every scenario of every phase must pass.

**Measured from this phase:** every invariant and budget; the runner fails on any that is not
measured.

## What the owner can try

The finished game on the live site, with nothing left from the building phases: the card
pictures, the rules page and the harness report with every scenario, invariant and budget
passing.

## Known gaps

None may be left: any gap found is fixed in this phase or listed for the owner's decision.

## Waiting for the owner

- Three sample card pictures, before the other 149 are made.
- If the awake-time check does not hold: the choice between fewer matches a day and shorter
  sessions.
- The decision to make version 1 public.

## Exit criteria

Everything in `kit/process/plan.md` "What every phase must meet", and:

- `npm run harness:phase-end` passes with every phase done, and `npm run harness:check` reports
  nothing missing from `required.yaml`.
- No file from `docs/original-board-game/` or `docs/rulebook/art/`, and no original icon or
  font, is served by the live site.

## For the owner's approval

Written by the helpers.

## Waiting for the owner

Written by the starter.

## Progress

Written by the starter.

## Report

Written by the releaser.
