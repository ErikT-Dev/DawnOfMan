# Phase 08: Game screen and icons

Status: approved

## Goal

The game screen matches the approved design (D12) for everything the game has so far: the map
with its hex boards and piece badges, the top bar, the tribes, selected hex and stats panels, the
bottom bar, the Discoveries and Traditions windows and the game menu, with every icon redrawn as a
vector on the board game's motifs, and the game's own font. The rules page is part of the site,
and the screens built so far share the game's look. The parts of the design that need later
phases (the time, who is away, the chat, the close vote and leaving) are built by those phases
straight into this screen.

## Covers

- `screens.md`: UI1.1–UI1.4 (at every screen built so far, finishing what every phase has
  checked since 01), UI2.1–UI2.9 except the time in UI2.3 and the away marks and time banks in
  UI2.4 (10), UI2.10 for the rules (the chat in 12, the close vote and leaving in 13), UI3.1 for
  the rules page, and the lobby, the waiting room, the end-of-match screen and the message for a
  screen that is too small brought to the game's look. The other screens of UI3.1 are built in
  that look by the phases that make them (11, 13, 14).

## Builds

1. The design tokens and the font chosen with the game's look (D4).
2. The icons (D1, D11, UI2.9): the unit and settlement badges, the resources and counts, the
   food, extra and working types, and the event spots' rock-art icons, each a vector drawing on
   the original motif, never the original image, each resource in its own colour.
3. The map's look short of the 3D art: the tilted hex boards of D6 with their amounts, coloured
   by the occupying player, the green border and green amounts of the player's improvements,
   the tapped badges, the selection highlight, and the dashed outlines of event hexes (UI2.2).
   The camera: zoom by buttons and wheel, back to the whole island, dragging.
4. The panels and bars of UI2.3–UI2.7, with the Learnings list, laid out for 1920×1080 and scaled
   as UI1.3 says, with room in the top bar and the tribes panel for the time and the away marks
   of 10, so that phase adds them without moving the rest.
5. The domestication range in the tribe's view (ST6.4), so the screen offers domestication on a
   neighbouring hex only to a tribe with a range tech (the known gap of Q90; the view changes, so
   `PROTOCOL_VERSION` rises, AR-10).
6. The Discoveries and Traditions windows (UI2.8), with the cards' placeholder pictures (D2), and
   the game menu with the rules (UI2.10), ready for the chat (12), the close vote and leaving (13).
7. The lobby, the waiting room, the end-of-match screen and the too-small message in the design
   tokens and font (UI3.1, UI1.2).
8. Every browser test written against the placeholder screen moved to the new one, by role and
   name, with nothing it checks taken out (TE-04).
9. The rules page on the site, made from the rule files as the rulebook page is, with the new
   icons and font (UI3.1).
10. Screenshots of the game screen at 1280×720, 1920×1080 and 2560×1440 in the harness report.

## Required scenarios

- `harness/scenarios/screens.yaml`: the lobby, the waiting room and the game screen. Its other
  scenarios belong to the phases that build their screens: the account screens and the expired
  link to 11, continuing a saved game and the end-of-match screen after leaving to 13, the
  match history and maintenance to 14.

**Measured from this phase:** budget `game-screen-code`.

## What the owner can try

Play a match on the live site on the approved game screen at any size from 1280×720 to
2560×1440: read every hex's board at a glance, find each piece by its badge, open the
Discoveries and Traditions windows, and read the rules from the game menu.

## Known gaps

- Tiles, units and settlements are still simple shapes until the Blender models come in 09.
- The discovery cards still show the placeholder pictures (D2), until 15.
- The top bar and the tribes panel show no time and no away marks until 10.
- The game menu has no chat until 12, and no close vote or leaving until 13.

## Exit criteria

Everything in `kit/process/plan.md` "What every phase must meet", and:

- Side by side with the approved design, every part of UI2 this phase covers is present; every
  difference is either the spec winning over the design (FE-01) and listed in `screens.md`, or
  fixed, or a part of a later phase listed under Known gaps.
- No original icon image or the original font is loaded by the game.

## For the owner's approval

Written by the helpers.

## Waiting for the owner

Written by the starter.

## Progress

Written by the starter.

## Report

Written by the releaser.
