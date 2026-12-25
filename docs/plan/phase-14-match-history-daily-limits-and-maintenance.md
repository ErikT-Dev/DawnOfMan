# Phase 14: Match history, daily limits and maintenance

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
4. The screens, designed by Claude as they are built (D12) in the game's look of 08: the match
   record on the end-of-match screen, match histories and records, the daily-limit messages, and
   the maintenance message.
5. A small pause per connection between accepted mutes and between rematch questions, which have no limit,
   and each mute reads the whole chat again (CF-01, DO-03; review finding R6 of 12).

## Required scenarios

- `harness/scenarios/history.yaml`: every scenario.
- `harness/scenarios/daily-limits.yaml`: every scenario.
- `harness/scenarios/maintenance.yaml`: every scenario (RM9, SV1.8).
- `harness/scenarios/test-rooms.yaml`: that a test room counts toward no limit, moved here from 12
  (Q148.1).
- `harness/scenarios/leaving.yaml` and `saved-games.yaml`: four scenarios that check a match record after leaving,
  and two of the daily counts when continuing, moved here from 13 (Q149.1). The driver answers `records` and
  `history` with nothing until this phase writes them.
- `harness/scenarios/screens.yaml`: the match history and the maintenance message (UI3.1).

**Measured from this phase:** budgets `d1-rows-written-per-match-end`, and `emails-per-day`
again (its site-wide cap is built in 11, Q132.3).

## What the owner can try

On the live site: finish or leave a match and find it in each player's history, open another
player's history without logging in, and, with the site's secret, switch maintenance on and off
and see running matches close and come back as saved games.

## Known gaps

- The discovery cards still show the placeholder pictures (D2), until 15.

## Exit criteria

Everything in `kit/process/plan.md` "What every phase must meet", and:

- Every screen of UI3.1 and every part of UI2 is built and in the game's look; side by side
  with the approved design, the parts added since 08 (the time, the away marks, the chat, the
  close vote and leaving) differ only where `screens.md` lists the spec winning (FE-01).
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
