# Phase 18: The new look

Status: approved

## Goal

The whole site looks like the approved cave paintings: a painted map over a new background, the
original font, hide buttons, worn boxes, the cave wall behind the lobby, and the new windows, pictures
and rules page (`docs/feedback-notes/2026.12.28 - ready.txt`).

## Covers

Points 1, 2 and 4 to 13 of the note: `screens.md` UI1, UI2.2 to UI2.10 and UI3.1. No rule of the game
changes. Decision D16 (the original font). Decisions D6 to D9 and D11 are replaced where the note
differs; record that in `decisions.md`.

## Builds

The note is the brief: read each point in full, and its introduction first. Pictures and scripts are in
`design/sketches/dark-map/` and `design/sketches/dark-backgrounds/` of the main folder (gitignored, so
they exist only there); `APPROVED.md` in each says how the pictures are made and what was measured.
Nothing in the sketch folders goes in as it is: rebuild it by the project's rules.

### The map

1. **A trial in the real game** [the owner looks] (large). Three lands in two versions each, with one
   unit, one settlement, an info board and the fog's edge, painted and drawn as flat pictures on the
   map. Measured: download size, speed while moving and zooming, sharpness at every zoom, tall things
   that overlap the tile above. The owner looks at it before items 2 to 7 start; items 8 to 17
   do not wait for that look.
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

### Everything around the map

8. **The font** (small). One web font file with thicker strokes, made from
   `docs/original-board-game/APREHISTORY.ttf`, limited to the characters it draws. Every heading and
   button text is checked against them; the rest falls back.
9. **Buttons, boxes and fields** (large). Hide, bright ochre, worn dark boxes and text fields, at any
   size, with a look for mouse over, pressed, not available and keyboard focus. Contrast by axe, and by
   hand where text lies over a picture (FE-11); targets of at least 24 px (FE-05).
10. **The game screen's panels** (large): top bar, tribes, chat, Find, stats board and bottom bar, with
    clear space above the icons in the boxes.
11. **The windows** (large): Discoveries, Traditions, match record and menu, calm behind the text.
12. **The lobby and its background** (large). One picture, `approved-lobby.png`; the random choice and
    the 3 old pictures go. The painted title and tent.
13. **All other screens outside a match** (large): waiting room, log-in, account, saved games, match
    history, privacy, maintenance, test room, and the message for a small screen.
14. **Event pictures and players' pictures** (small). The stored colours stay as chosen; only the shown
    ones are toned.
15. **The end of a match** (small), with a city in each colour, and several side by side for a shared
    win. Checked at 1280x720 with a rematch question.
16. **The tab icon** (small).
17. **The rules page** (large): one look, no dark version. Then the rulebook page, made again.

The generators move to `art/`, cut down to what is used, without comments (TS-03).

Nothing deploys between the items: players see the old look until all of the new one is ready.

## Required scenarios

None new for rules. Scenarios and checks that name the old look or the home screen's 3 pictures are
changed on the record (WF-05).

**Measured:** `initial-download`, `game-screen-code`, `game-assets`, `home-pictures` and
`match-pictures`. Their limits are not raised; if a budget's text names the 3D models, its wording is
changed on the record.

## What the owner can try

The whole site in its finished look: lobby, a match from start to end, the windows and the rules page.

## Known gaps

None for the note: after this phase all its 20 points are live.

## Exit criteria

Everything in `kit/process/plan.md` "What every phase must meet", and:

- Every screen is compared with its approved picture, and every point of the note is ticked off.
- Screenshots of a match at 1280x720, 1920x1080 and 2560x1440, zoomed in, out and at the start.
- Moving and zooming the map is not slower than before the phase, measured the same way.
- After the deploy the note is renamed to `2026.12.28 - deployed.txt`.

## For the owner's approval

None yet.

## Waiting for the owner

- **A look at the trial** (item 1), before the rest of the map is painted.
- **Publishing the rulebook page again** (item 17): the go-ahead, when the page is ready.

Maintenance needs nothing from the owner: `npm run release` switches it on, and the Deploy workflow
switches it off when the deploy succeeds (phase 17, item 10; Q178). The deployer follows "Deploying" in
`docs/plan/README.md`.

## Progress

Written by the starter.

## Report

Written by the releaser.
