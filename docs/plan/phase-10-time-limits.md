# Phase 10: Time limits

Status: approved

## Goal

Every turn and every choice outside the actions has its time limit, kept by the server: free
time, the time bank, turns that end when time runs out, choices made at random, and players
shown as away.

## Covers

- `time.md`: TL1.1–TL1.7, TL2.1–TL2.2, TL3.1–TL3.3, TL4.1. Closing a match when everyone is
  away (TL4.2–TL4.3) comes with saved games in 13.

## Builds

1. The clock in the engine, from the time passed in with each action (AR-02): free time, the
   time bank in milliseconds, unused free time returned (TL1).
2. Choices outside the actions with their 30 seconds (TL2), and the random choice when time
   runs out (TL3.2), drawn from the match's seeded RNG.
3. The room's one alarm (DO-04), set at each turn or choice deadline, ending the turn or making
   the choice when it fires (TL3.1); actions at or after the deadline refused with
   `out_of_time` (TL3.3); `time_out` entries in the action log.
4. Away players (TL4.1): every player sees who is not connected.
5. The game screen (UI2.3, UI2.4), in the approved design and the room phase 08 left for it:
   the time left in the turn and the player's free time and time bank in the top bar, and each
   tribe's time bank and away mark in the tribes panel.

## Required scenarios

- `harness/scenarios/time.yaml`: every scenario (TL1–TL3, TL4.1).

**Measured from this phase:** invariant `time-bank-within-bounds`; budgets
`alarm-writes-per-turn`, `awake-seconds-per-action` (the estimate; checked against a live room in
15).

## What the owner can try

Play on the live site and leave a turn alone: the free time runs out, then the time bank, and
the turn ends by itself. Close a browser: the other players see that player as away, and their
turns still end on time.

## Known gaps

- A match whose players are all away stays open; closing it comes in 13.

## Exit criteria

Everything in `kit/process/plan.md` "What every phase must meet", and:

- A browser test with a shortened clock shows a turn ending by itself and the next player's
  turn starting, in two windows.

## For the owner's approval

Written by the helpers.

## Waiting for the owner

Written by the starter.

## Progress

Written by the starter.

## Report

Written by the releaser.
