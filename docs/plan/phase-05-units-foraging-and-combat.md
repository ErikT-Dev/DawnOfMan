# Phase 05: Units, foraging and combat

Status: approved

## Goal

Units do everything the spec gives them: they move with every restriction, are created and
trained, forage the land, exhaust and recover hexes, hunt, attack and escape, and [Human] trade.
Locked parts of the game are refused until they are unlocked.

## Covers

- `units.md`: U1.1–U1.4, U2.1–U2.3, U3.1–U3.3, U4.1–U4.5, U5.1–U5.2, U7.1–U7.3.
- `map.md`: M4.1–M4.5.
- `working.md`: W1.1–W1.6, W2.1, W3.1–W3.4, W4.1–W4.4.
- `combat.md`: C1.1–C1.2, C2.1–C2.7, C3.1–C3.6, C5.1–C5.4.
- `trade.md`: TR1.1–TR1.6.
- In part: AG1.2 (what is unlocked is kept per tribe, locked actions are refused, and unlocking
  by meeting works; unlocking by age and by tech comes in 06).

## Builds

1. Units: kinds, limits, tapping, moving with M4 and the moves of each kind, creating (U5) and
   training (U7).
2. Foraging (W1, W2), upgrade hexes and their upgrade counts (W3), exhausting and recovering
   (W4).
3. Combat: Strength (C1), attacking (C2), escaping (C3) with its choice outside the actions (the
   `escape` step), and hunting (C5). Attacking a settlement (C4) waits for settlements in 07.
4. Trade (TR1.1–TR1.6) with the trade range of the tribes' [Human].
5. Unlocked parts per tribe, the `not_unlocked` rejection, and unlocking by meeting (AG1.2).
6. The placeholder game screen: actions on the selected unit (move, scout, create, train,
   forage, hunt, attack, exhaust, recover, trade), the hex's forage type and what foraging it
   gives, tapped units, exhaustion counters, and the escape choice.
7. Bots that forage, hunt and attack, so the simulator reaches combat and trade.

## Required scenarios

- `harness/scenarios/units.yaml`: every scenario.
- `harness/scenarios/moving.yaml`: every scenario (U4 and M4).
- `harness/scenarios/foraging.yaml`: every scenario.
- `harness/scenarios/combat.yaml`: every scenario.
- `harness/scenarios/trade.yaml`: every scenario.
- `harness/scenarios/meeting.yaml`: every scenario (unlocking by meeting).

**Measured from this phase:** invariants `unit-limits`, `exhaustion-counters-conserved`.

## What the owner can try

Play on the live site: forage hexes for Food and resources, create new [Human], hunt, and keep a
tribe fed through the rounds. Two tribes whose units meet share what they have unlocked.

## Known gaps

- Nothing is unlocked yet in a live match, since ages and techs come in 06: trade, exhausting,
  recovering, [Warrior] and [Leader] (so training and attacks) are refused there. The scenarios
  test all of them with the parts unlocked in `given`.
- Tech effects on units, foraging and combat ("Scouting +1 hex", second moves, Strength bonuses)
  come in 06.
- Attacking a settlement comes with settlements in 07.
- The escape choice and the choice of a unit to lose have no time limit (08).

## Exit criteria

Everything in `kit/process/plan.md` "What every phase must meet", and:

- In simulated matches with every part unlocked, bots attack, escape and trade, and every
  invariant holds.

## For the owner's approval

Written by the helpers.

## Waiting for the owner

Written by the starter.

## Progress

Written by the starter.

## Report

Written by the releaser.
