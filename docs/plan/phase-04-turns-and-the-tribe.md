# Phase 04: Turns and the tribe

Status: approved

## Goal

Rounds and turns run as the spec says, from the morning to every step of the end of the turn,
and each tribe has its whole board: resources, Food, Health, the counts, experience, craft,
upkeep and their limits.

## Covers

- `turns.md`: T1.1–T1.4, T2.1, T3.1–T3.4, T4.1, T5.1–T5.13, except the steps of T5.4 and T5.7
  that need cities and events (07).
- `tribe.md`: TB1.1–TB1.4, TB2.1–TB2.3, TB3.1–TB3.4, TB4.1–TB4.5, TB5.1–TB5.5, TB6.1–TB6.3,
  TB7.1–TB7.4, TB8.1–TB8.2.
- `actions.md`: A1.1–A1.3, A1.5.

## Builds

1. Rounds, seasons and the parts of a turn (T1–T3), the Idea of summer rounds (T1.3), and the
   production of the beginning of the game (T2.1).
2. The end of the turn in order (T5): past-tense effects as a mechanism (T4.1), upkeep, feeding,
   unspent Influence, the next turn, Health reaching 0 during the steps, counts taking effect
   from the next turn, and being short of Food.
3. The tribe (TB): the resource pool and making room in it (`make_room`), Food, Health and their
   limits, the counts, Strength, experience boxes and clearing marks, craft and its exchange,
   the upkeep level and its cost.
4. Losing a unit when Health reaches 0 (TB3.3) as a choice outside the actions (the `lose_unit`
   step), without a time limit until 08.
5. The placeholder game screen: the player's board with every value of TB8.1, the shared board of
   TB8.2 for every tribe, the round and season, the experience boxes, and the choice of which unit
   to lose.

## Required scenarios

- `harness/scenarios/turns.yaml`: every scenario.
- `harness/scenarios/tribe.yaml`: every scenario.
- `harness/scenarios/upkeep.yaml`: every scenario.

**Measured from this phase:** invariants `pool-within-limit`, `tracks-within-bounds`,
`counts-not-negative`.

## What the owner can try

Play rounds on the live site and watch each tribe's board: the summer Idea, Action and Influence
refilled each morning, Food paid for every unit and Health lost when Food runs short, upkeep paid
at the end of each turn, experience spent on its boxes, and a unit lost when Health reaches 0.

## Known gaps

- Food can only be spent: foraging comes in 05, so tribes starve within a few rounds.
- Upkeep counts only what exists: settlements, traditions and ages add to it in 06 and 07.
- Choosing which unit to lose has no time limit (08).

## Exit criteria

Everything in `kit/process/plan.md` "What every phase must meet", and:

- Bots play 200 seeded rounds without breaking an invariant, for 2, 3 and 4 players.

## For the owner's approval

Written by the helpers.

## Waiting for the owner

Written by the starter.

## Progress

Written by the starter.

## Report

Written by the releaser.
