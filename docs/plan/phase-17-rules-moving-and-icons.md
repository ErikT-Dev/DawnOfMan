# Phase 17: Rules, moving and icons

Status: approved

## Goal

The rule changes of the owner's note of 2026-12-28 (`docs/feedback-notes/2026.12.28 - ready.txt`) are in the
game, moving takes one click, victory points show what the end of the match will add, and Culture,
victory points and Craft have new icons.

## Covers

Points 3 and 14 to 20 of the note. Rules whose wording changes, spec first (WF-03):

- One event per tile (3): `events.md` E1.4 to E1.6, and UI2.2.
- The start (19): `setup.md` S2.5, and what `map.md` M3.2 says turns a hex face up.
- Food and Health (20): `tribe.md` TB3.2, `traditions.md` TD2.3, `actions.md` A1, `units.md` U6.1,
  `working.md` W1.2, W1.4 and W1.5, `turns.md` T5.13.
- Moving (17): `screens.md` UI2.2.
- Points and icons (14, 15, 16, 18): `scoring.md` SC1.4, `screens.md` UI2.4, UI2.6 and UI2.9.

## Builds

The note is the brief: read each point in full, and its introduction first. Pictures and scripts are in
`design/sketches/dark-map/` and `design/sketches/dark-backgrounds/` of the main folder (gitignored, so
they exist only there); `APPROVED.md` in each says how the pictures are made and what was measured.
Nothing in the sketch folders goes in as it is: rebuild it by the project's rules.

1. **The new wording** (small). The spec, the scenarios that contradict it, and new scenarios for every
   case the note names, each harness change in its own `HARNESS:` commit (WF-05).
2. **One event per tile** (large). Everything that asks for a hex's event gets only the one that
   happens: entering, foraging, hunting, moving, trade range, the end of the turn, the view, the info
   boards and the tile's panel. The board with two event colours goes away.
3. **More open tiles at the start** (small). `createMatchSetup` opens one more hex next to each starting
   unit with the match's seed, after the event cards are drawn, with the fallback the note gives.
   Checked over 1,000 seeds for 2, 3 and 4 players.
4. **Health pays for missing Food** (large). One place works out a payment, for every action and price
   in Health; paying leaves at least 1 Health. Foraging by itself (an attack, a city) never uses Health
   for Food. The view carries the real price, so the screen shows it before the click (FE-02).
5. **The bots and the simulator** (small). They use the new payments and start; the invariants gain
   "a payment never takes Health below 1". `simulated-match-ends` still holds.
6. **Moving with one click** (small). "Move here" and "Stay here" act at once, by mouse, keyboard and
   zoomed out; a drag never moves a unit. Every other choice keeps its button.
7. **Victory points as "3 (+5)"** (small), and only the total once the match is over.
8. **The three icons** (small), from `brush-culture.svg`, `brush-victory-points.svg` and
   `brush-craft.svg`, everywhere an icon shows, the rules page included. The end points icon goes.
9. **The rulebook page** (small) is made again from the spec.

Raise `PROTOCOL_VERSION` when a message or view changes shape (AR-10), and `SAVE_SCHEMA_VERSION` when
the saved state does (AR-09).

**Time of the check:** on 2026-12-28, with only plan texts changed, `npm run check` took 5.38 minutes
once, over its limit of 5, and 4.64 on an idle machine. This phase adds tests, so the first item that
adds many makes room for them, without raising the limit or testing less.

## Required scenarios

The new scenarios of item 1, added to `harness/required.yaml` with `phase: "17"` by the starter or
item 1, and the invariant of item 5.

## What the owner can try

Start a match: 4 open tiles each. Move with one click. Scout with no Food and see Health pay. See one
event on a tile that two events name. See "3 (+5)" and the new icons.

## Known gaps

The new look of the map (18) and of everything around it (19).

## Exit criteria

Everything in `kit/process/plan.md` "What every phase must meet", and:

- The note keeps its name `- ready` after this deploy: phase 19 finishes it.
- Every rule in the note's points 3, 19 and 20 has a scenario for each case it names.

## For the owner's approval

None yet.

## Waiting for the owner

- **Publishing the rulebook page again** (item 9): the go-ahead, when the page is ready.
- **Maintenance:** just before the deploy, open `/maintenance/` on the live site, enter the site's
  secret and switch maintenance on. After the live check, switch it off. The coordinator asks for each
  step; the deployer checks `GET /api/site-status` before it goes on.
- **Told to the owner before the deploy:** whether older saved games can still be continued.

## Progress

Written by the starter.

## Report

Written by the releaser.
