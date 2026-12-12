# Phase 03: Map and setup

Status: approved

## Goal

Every match is set up as the spec says: a new island from the seed, face-down hexes, the start
hexes, the tribes' starting values, the decks and the event spots, and the turn order drawn at
random. Players explore the island by scouting, and each sees only what they may.

## Covers

- `map.md`: M1.1–M1.6, M2.1–M2.3, M3.1–M3.3.
- `setup.md`: S1.1–S1.2, S2.1–S2.5, S3.1, S4.1–S4.3.
- `visibility.md`: V1.1–V1.2, V2.1–V2.3.
- `units.md`: U6.1–U6.5 (scouting, brought forward from phase 05 so the island can be explored).
- `rooms.md`: RM1.13 (turn order and colours drawn at random).
- In part: T3.2 (the morning refills Action and Influence; the rest in 04), TB6.2 (scouting
  gives craft; craft is shown, its use comes in 04).
- The site's browser tab icon (D14): a spec rule for it is written first, on the record.

## Builds

1. The island maker (S2): pockets of land types, the Mountain Belt range, the Sea bays, the
   ring of sea as scenery, and start hexes at the distances of S2.4 for 2, 3 and 4 players.
2. Setup: turn order and colours (S1.2, RM1.13), starting values (S3.1), the 7 age decks and the
   card row (S4.1, S4.2), the event deck and spots (S4.3).
3. Face-down hexes in the state and in `viewFor` (M3, V2.1): the view gives only the position of
   a face-down hex, never its number, land or forage type. Hidden deck orders and the seed stay
   on the server (V2.2, V2.3).
4. Scouting (U6), with its costs paid from the starting Food, Action and Influence.
5. The placeholder game screen: face-down hexes drawn as the island's outline (M3.3), a Scout
   action on a selected unit, the tribe's Food, Action, Influence and craft, the card row's
   card numbers and the 3 event spots shown as text, and the turn order with colours.
6. Rooms of 3 and 4 players, chosen when the room is created (the full room rules come in 10).
7. The site's tab icon (D14): a new vector drawing of the settlement's tent, in the style of the
   game screen design's icons (D11; reference `docs/design/map/settlements.jpg`), as an SVG
   favicon with a PNG fallback, linked from `index.html`. A spec rule for it goes into
   `harness/spec/screens.md` in a `HARNESS:` commit first (WF-03, WF-05). The icon is a line
   under For the owner's approval with a picture of it at tab size and larger: the owner
   confirms it before the deploy, and a rejected icon is redrawn before anything deploys.

## Required scenarios

- `harness/scenarios/map.yaml`: every scenario.
- `harness/scenarios/setup.yaml`: every scenario.
- `harness/scenarios/visibility.yaml`: every scenario.
- `harness/scenarios/scouting.yaml`: every scenario.

**Measured from this phase:** invariants `face-up-stays-face-up`, `discovery-cards-conserved`,
`card-row-valid`, `event-cards-conserved`.

## What the owner can try

Create a room for 2, 3 or 4 players: every match has a new island, seen at first only as its
outline and each player's start hexes. Scouting turns up hexes next to a unit, which can then
move onto them. A second player sees the same face-up hexes and nothing of the face-down ones
(the browser's developer tools show no hidden hex either). The browser tab shows the site's
tent icon.

## Known gaps

- Food is only spent: no foraging and no feeding until 04 and 05, so a tribe can scout about 3
  times in the match.
- Mountain Belt and Sea can be scouted but the rules for entering them (M4) come in 05.
- The card row and event spots are shown as numbers and names; taking cards comes in 06, events
  take effect in 07.
- The map is in flat colours (14).

## Exit criteria

Everything in `kit/process/plan.md` "What every phase must meet", and:

- The simulator makes 1,000 islands for each player count, and every one meets S2.1–S2.5.

## For the owner's approval

Written by the helpers.

## Waiting for the owner

Written by the starter.

## Progress

Written by the starter.

## Report

Written by the releaser.
