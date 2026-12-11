# Phase 13: Game screen and icons

Status: approved

## Goal

The game screen matches the approved design (D12): the map with its hex boards and piece badges,
the top bar, the tribes, selected hex and stats panels, the bottom bar, the Discoveries and
Traditions windows and the game menu, with every icon redrawn as a vector on the board game's
motifs, and the game's own font. The rules page is part of the site.

## Covers

- `screens.md`: UI1.1–UI1.4 (at every screen, finishing what every phase has checked since 01),
  UI2.1–UI2.10, UI3.1 (the rules page, and every other screen brought to one look).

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
   as UI1.3 says.
5. The Discoveries and Traditions windows (UI2.8), with the cards' placeholder pictures (D2), and
   the game menu with the rules, the close vote, leaving and the chat (UI2.10).
6. The rules page on the site, made from the rule files as the rulebook page is, with the new
   icons and font (UI3.1).
7. Screenshots of the game screen at 1280×720, 1920×1080 and 2560×1440 in the harness report.

## Required scenarios

- `harness/scenarios/screens.yaml`: every scenario (the `screen` and size checks of UI1 and
  UI3).

**Measured from this phase:** budget `game-screen-code`.

## What the owner can try

Play a match on the live site on the approved game screen at any size from 1280×720 to
2560×1440: read every hex's board at a glance, find each piece by its badge, open the
Discoveries and Traditions windows, and read the rules from the game menu.

## Known gaps

- Tiles, units and settlements are still simple shapes until the Blender models come in 14.
- The discovery cards still show the placeholder pictures (D2), until 15.

## Exit criteria

Everything in `kit/process/plan.md` "What every phase must meet", and:

- Side by side with the approved design, every part of UI2 is present; every difference is
  either the spec winning over the design (FE-01) and listed in `screens.md`, or fixed.
- No original icon image or the original font is loaded by the game.

## For the owner's approval

Written by the helpers.

## Waiting for the owner

Written by the starter.

## Progress

Written by the starter.

## Report

Written by the releaser.
