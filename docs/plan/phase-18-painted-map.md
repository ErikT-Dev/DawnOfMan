# Phase 18: The painted map

Status: approved

## Goal

The map looks like the approved cave paintings: painted tiles, fog, sea, units, settlements, boards
and markers, over a new background (`docs/feedback-notes/2026.12.28 - ready.txt`).

## Covers

Points 2, 4 and 5 of the note: `screens.md` UI2.2 and UI2.9. No rule of the game changes. Decisions
D6 to D9 and D11 are replaced where the note differs; record that in `decisions.md`.

## Builds

The note is the brief: read each point in full, and its introduction first. Pictures and scripts are in
`design/sketches/dark-map/` and `design/sketches/dark-backgrounds/` of the main folder (gitignored, so
they exist only there); `APPROVED.md` in each says how the pictures are made and what was measured.
Nothing in the sketch folders goes in as it is: rebuild it by the project's rules.

1. **A trial in the real game** [the owner looks] (large). Three lands in two versions each, with one
   unit, one settlement, an info board and the fog's edge, painted and drawn as flat pictures on the
   map. Measured: download size, speed while moving and zooming, sharpness at every zoom, tall things
   that overlap the tile above. The owner looks at it before items 2 to 7 start.
2. **The lands** (large). All 10 land types in the final colours, about 6 versions each, chosen so that
   two neighbours of one land never show the same picture. Trees stay inside their tile.
3. **Shore, sea, fog and the background** (large). The fog covers only small, uneven parts of the
   edges. The background is `approved-game.png`.
4. **Units, settlements, pens and fields** (large) in every tribe's colour; tapped units; conquest.
5. **Info boards, badges and event tiles** (large). Storm, animals and baskets in several versions.
   Check the purple tribe on the violet storm.
6. **Markers** (large). Tiles to choose, labels, the button on a tile, the selected unit, exhausted
   land and its counter, the small gold mark, and "Stay here".
7. **What is no longer used** (small): the 3D models, their files, code and checks go.

The generators move to `art/`, cut down to what is used, without comments (TS-03).

## Required scenarios

None new for rules. Screen scenarios that name the old look are changed on the record (WF-05).

**Measured:** `game-assets`, `match-pictures` and `game-screen-code`. Their limits are not raised; if a
budget's text names the 3D models, its wording is changed on the record.

## What the owner can try

A match on the painted map, on the live site in maintenance, with the site's secret.

## Known gaps

The buttons, panels, windows and the lobby still have the old look until 19. The site stays in
maintenance until then, so players never see the mix.

## Exit criteria

Everything in `kit/process/plan.md` "What every phase must meet", and:

- The note keeps its name `- ready` after this deploy: phase 19 finishes it.
- Screenshots of a match at 1280x720, 1920x1080 and 2560x1440, zoomed in, out and at the start.
- Moving and zooming the map is not slower than before the phase, measured the same way.

## For the owner's approval

None yet.

## Waiting for the owner

- **A look at the trial** (item 1), before the rest of the map is painted.
- **Maintenance:** just before the deploy, switch maintenance on at `/maintenance/` with the site's
  secret. **It stays on until phase 19 is live and checked.** The live check of this phase needs the
  owner to look, since only a browser with the secret sees the site.

## Progress

Written by the starter.

## Report

Written by the releaser.
