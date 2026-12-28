# Phase 19: Everything around the map

Status: approved

## Goal

Every screen has the look of the painted map: the original font, hide buttons, worn boxes, the cave
wall behind the lobby, and the new windows, pictures and rules page (`docs/feedback-notes/2026.12.28 - ready.txt`).

## Covers

Points 1 and 6 to 13 of the note: `screens.md` UI1, UI2.3 to UI2.10 and UI3.1. Decision D16 (the
original font).

## Builds

The note is the brief: read each point in full, and its introduction first. Pictures and scripts are in
`design/sketches/dark-map/` and `design/sketches/dark-backgrounds/` of the main folder (gitignored, so
they exist only there); `APPROVED.md` in each says how the pictures are made and what was measured.
Nothing in the sketch folders goes in as it is: rebuild it by the project's rules.

1. **The font** (small). One web font file with thicker strokes, made from
   `docs/original-board-game/APREHISTORY.ttf`, limited to the characters it draws. Every heading and
   button text is checked against them; the rest falls back.
2. **Buttons, boxes and fields** (large). Hide, bright ochre, worn dark boxes and text fields, at any
   size, with a look for mouse over, pressed, not available and keyboard focus. Contrast by axe, and by
   hand where text lies over a picture (FE-11); targets of at least 24 px (FE-05).
3. **The game screen's panels** (large): top bar, tribes, chat, Find, stats board and bottom bar, with
   clear space above the icons in the boxes.
4. **The windows** (large): Discoveries, Traditions, match record and menu, calm behind the text.
5. **The lobby and its background** (large). One picture, `approved-lobby.png`; the random choice and
   the 3 old pictures go. The painted title and tent.
6. **All other screens outside a match** (large): waiting room, log-in, account, saved games, match
   history, privacy, maintenance, test room, and the message for a small screen.
7. **Event pictures and players' pictures** (small). The stored colours stay as chosen; only the shown
   ones are toned.
8. **The end of a match** (small), with a city in each colour, and several side by side for a shared
   win. Checked at 1280x720 with a rematch question.
9. **The tab icon** (small).
10. **The rules page** (large): one look, no dark version. Then the rulebook page, made again.

## Required scenarios

None new for rules. The scenarios and checks of the home screen's 3 pictures are changed on the record
(WF-05).

**Measured:** `initial-download`, `home-pictures`, `match-pictures` and `game-screen-code`. Their limits
are not raised.

## What the owner can try

The whole site in its finished look: lobby, a match from start to end, the windows and the rules page.

## Known gaps

None for the note: after this phase all its 20 points are live.

## Exit criteria

Everything in `kit/process/plan.md` "What every phase must meet", and:

- Every screen is compared with its approved picture, and every point of the note is ticked off.
- After the deploy the note is renamed to `2026.12.28 - deployed.txt`.

## For the owner's approval

None yet.

## Waiting for the owner

- **Publishing the rulebook page again** (item 10): the go-ahead, when the page is ready.
- **Maintenance:** it is still on from phase 18. After the deploy, look at the live site in the browser
  with the secret, then switch maintenance off at `/maintenance/`.

## Progress

Written by the starter.

## Report

Written by the releaser.
