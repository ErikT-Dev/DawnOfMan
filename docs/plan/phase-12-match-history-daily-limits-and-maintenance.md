# Phase 12: Match history, daily limits and maintenance

Status: approved

## Goal

Every ended match leaves a record in its players' histories, the site keeps to its daily limits,
and the people who run it can switch it into maintenance.

## Covers

- `history.md`: HI1.1–HI1.4, HI2.1–HI2.4.
- `rooms.md`: RM7.1–RM7.5, RM9.1–RM9.4.
- `saving.md`: SV1.8.

## Builds

1. Match records written when a match ends, by the end of the game or by leaving (HI1), and
   match histories open to anyone (HI2), showing current usernames and icons.
2. The daily limits per player and for the site, reset at 00:00 UTC (RM7), with their reason
   codes.
3. Maintenance (RM9): the switch and the count of running matches behind the site's secret,
   closing every running match and waiting room, and the maintenance message.
4. The screens, designed by Claude as they are built (D12): the match record on the
   end-of-match screen, match histories and records, the daily-limit messages, and the
   maintenance message.

## Required scenarios

- `harness/scenarios/history.yaml`: every scenario.
- `harness/scenarios/daily-limits.yaml`: every scenario.
- `harness/scenarios/maintenance.yaml`: every scenario (RM9, SV1.8).

**Measured from this phase:** budgets `d1-rows-written-per-match-end`, and `emails-per-day` with
the site-wide cap.

## What the owner can try

On the live site: finish or leave a match and find it in each player's history, open another
player's history without logging in, and, with the site's secret, switch maintenance on and off
and see running matches close and come back as saved games.

## Known gaps

- Every screen is built but not yet in its final look; the game screen's approved design comes
  in 13, the 3D art in 14.

## Exit criteria

Everything in `kit/process/plan.md` "What every phase must meet", and:

- Every site rule in `accounts.md`, `rooms.md`, `saving.md` and `history.md` is covered by a
  required scenario that passes.

## For the owner's approval

Written by the helpers.

## Waiting for the owner

Written by the starter.

## Progress

Written by the starter.

## Report

Written by the releaser.
