# Phase 06: Discovery and ages

Status: approved

## Goal

Tribes take, hold, steal, discover and complete the 152 discovery cards, their techs take effect,
ages advance and unlock the parts of the game, and mastering works.

## Covers

- `discovery.md`: D1.1–D1.3, D2.1–D2.5, D3.1–D3.3, D4.1, D5.1–D5.5, D6.1–D6.3, and the tech
  effects D7.1–D7.7, D7.9–D7.16, D7.18–D7.24, D7.26–D7.27, D7.31. The effects on settlements,
  traditions and home terrain (D7.8, D7.17, D7.25, D7.28–D7.30) come in 07.
- `ages.md`: AG1.1–AG1.4 (finishing AG1.2).
- `actions.md`: A2.1–A2.3.
- `trade.md`: TR1.7–TR1.8.
- `turns.md`: T4.1, the past tense, with its first effect (moved from 04, Q54.10).

## Builds

1. The card row, the age decks coming in, taking, holding places, stealing, discovering and
   completing cards (D1–D6).
2. Tech effects read from `data/cards.yaml` as the D7 rules say: forage bonuses, abilities,
   "Master:", "Pay:", "Choose one:", brackets, connected, past tense, starved and attacked,
   limits and counts, and the effects on moving, scouting, combat, hunting and trade.
3. Ages, unlocking by age and by tech, the upkeep level dropping with each age (AG1), and
   mastering (A2).
4. The placeholder game screen: the card row and the held cards with their techs as text,
   discovering and choosing, mastering, abilities and payments, the tribe's age and what it has
   unlocked.
5. Bots that take cards and discover techs, so simulated matches move through the ages.

## Required scenarios

- `harness/scenarios/discovery.yaml`: every scenario (D1–D6).
- `harness/scenarios/techs.yaml`: every scenario (the D7 rules of this phase, TR1.7–TR1.8).
- `harness/scenarios/ages.yaml`: every scenario (AG1, A2).

**Measured from this phase:** invariants `holding-places-respected`,
`age-matches-complete-cards`.

## What the owner can try

Play on the live site through the ages: take cards from the row, discover their techs with
Ideas, complete cards, reach age 1 and master it to unlock trade and exhausting, then age 2 for
[Warrior] and attacks. Every part locked in 05 can now be reached in a live match.

## Known gaps

- Settlements, villages and cities, domestication, traditions and events are unlocked but do not
  exist until 07; techs about them have no effect yet.
- The game does not end when the age 6 deck empties, and victory points are not counted (07).
- Cards are shown as numbers and text; the card pictures and the Discoveries window come in 13.

## Exit criteria

Everything in `kit/process/plan.md` "What every phase must meet", and:

- Every one of the 219 different tech texts in `data/cards.yaml` is read by the engine into a
  known effect, or is one of the D7 effects listed for 07; a test fails on any other.

## For the owner's approval

Written by the helpers.

## Waiting for the owner

Written by the starter.

## Progress

Written by the starter.

## Report

Written by the releaser.
