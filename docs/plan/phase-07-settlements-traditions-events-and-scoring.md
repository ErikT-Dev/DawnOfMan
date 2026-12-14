# Phase 07: Settlements, traditions, events and scoring

Status: approved

## Goal

The whole board game plays to its end: settlements, villages and cities are built, upgraded,
conquered and rebuilt, tribes domesticate, adopt traditions and receive spirit guidance, events
change the land each winter, victory points are scored, and the match ends with its winners.

## Covers

- `settlements.md`: ST1.1–ST1.3, ST2.1–ST2.5, ST3.1–ST3.5, ST4.1–ST4.2, ST5.1, ST6.1–ST6.4.
- `combat.md`: C4.1–C4.2.
- `traditions.md`: TD1.1–TD1.2, TD2.1–TD2.3.
- `map.md`: M5.1–M5.3.
- `events.md`: E1.1–E1.6, E2.1.
- `scoring.md`: SC1.1–SC1.5.
- `turns.md`: T1.4 (moved from 04, Q54.9), T6.1–T6.2, and the city and event steps of T5.4 and
  T5.7.
- `discovery.md`: D7.8, D7.17, D7.25, D7.28–D7.30.
- `actions.md`: A1.4 (every action of the list now exists).

## Builds

1. Settlements: building, levels and upgrading, what they do, conquest and destruction,
   rebuilding, domestication (ST1–ST6), and attacking a settlement (C4).
2. Traditions and spirit guidance (TD1, TD2), and home terrain (M5).
3. Events: the spots, the 24 cards, discarding and drawing each winter, and their effects on
   moving, foraging, hunting and the end of the turn (E1, E2, T5.7).
4. Victory points as they happen and at the end, shown during the game (SC1); the end of the
   game and its winners (T6).
5. The remaining tech effects (D7.8, D7.17, D7.25, D7.28–D7.30).
6. The placeholder game screen: settlements and domesticated hexes on the map, build, upgrade,
   rebuild and domesticate actions, the traditions and spirit guidances, the event spots' effect
   on hexes, victory points, and an end-of-match message with the winners.
7. Bots that build and adopt traditions, so simulated matches reach the end.

## Required scenarios

- `harness/scenarios/settlements.yaml`: every scenario (ST, C4).
- `harness/scenarios/traditions.yaml`: every scenario (TD, M5).
- `harness/scenarios/events.yaml`: every scenario.
- `harness/scenarios/scoring.yaml`: every scenario (SC, T6).
- `harness/scenarios/settlement-techs.yaml`: every scenario (the D7 rules of this phase).
- `harness/scenarios/actions.yaml`: every scenario (A1.4).

**Measured from this phase:** invariants `one-piece-per-level`, `settlements-on-food-hexes`,
`scored-points-never-drop`, `game-ends-with-the-age-6-deck`; budget `simulated-match-ends`.

## What the owner can try

Play a whole match on the live site, from the first scout to the last card of age 6: build a
settlement and raise it to a city, adopt traditions, watch the events change each winter, and see
the winners when the match ends.

## Known gaps

- A whole match has no time limit; a player who stops playing holds up the match (08).
- After the match there is no record, rematch or end-of-match screen beyond a message (10, 12).
- The game screen and the map are still placeholders (13, 14).

## Exit criteria

Everything in `kit/process/plan.md` "What every phase must meet", and:

- Bots play 100 seeded matches each for 2, 3 and 4 players to their end, with every invariant
  holding and every match ending within the budget's rounds.

## For the owner's approval

Written by the helpers.

## Waiting for the owner

Written by the starter.

## Progress

Written by the starter.

## Report

Written by the releaser.
