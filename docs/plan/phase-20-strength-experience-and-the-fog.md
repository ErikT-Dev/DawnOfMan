# Phase 20: Strength, experience and the fog

Status: done

## Goal

The game screen says at a glance whose turn it is, when a turn is done and when Ideas or experience can be used.
Strength and experience are explained in windows of their own, and the fog fills the whole screen
(`docs/feedback-notes/2027.01.02 - ready.txt`).

## Covers

All 7 points of the note, all in `harness/spec/screens.md`, spec first (WF-03):

| Point | Rules |
|---|---|
| 1 End turn and Discoveries change colour | UI2.1 (the bright ochre button), UI2.7 |
| 2 The card of the tribe whose turn it is | UI2.1 (the golden line), UI2.4 |
| 3 Fog in place of the background | UI2.1, UI2.2 |
| 4 Experience | UI2.1 (board actions with a cost line), UI2.6 parts 4 and 7, UI2.9 (no longer a bone) |
| 5 Strength | UI2.6 part 4 |
| 6 No units and settlements on the own board | UI2.6 part 5 |
| 7 Learnings under "Your tile bonuses" | UI2.6, the order of its parts |

TB4, TB5, C1 and C2 stay as they are.

## Builds

The note is the brief: read each point in full. `design/sketches/1-7-game-screen/APPROVED.md` in the main folder
(gitignored: read it, never change or delete it) is the build brief, with the approved pictures beside it. Where the
note's text and a picture differ, the text wins. The gaps are settled in Q247.

1. **The spec** (small). The rules above, in a `HARNESS:` commit of its own, before any code.
2. **The buttons and the card** (small). Points 1 and 2. The two new button faces are painted by the generator of the
   ochre one, and the four card colours are design tokens.
3. **The fog fills the screen** (large). Point 3. The swirls stay a picture made once; the limits of dragging and zooming
   do not change. The cave wall's picture and everything used only for it go. The time per frame is measured before and after.
4. **The player's board and its two windows** (large). Points 4 to 7: the order of the board, the row of thirds, the
   Strength button and window, the new icon, and the Experience button and window.

**What depends on what:** 1 before all; 2, 3 and 4 do not depend on each other.

**Not touched:** the rules engine, messages (`PROTOCOL_VERSION`), the saved state and the rulebook page, which does not show `screens.md`.

## Required scenarios

None new (Q247.10): no entry of `harness/required.yaml` carries this phase, and every earlier one must still pass. Browser
tests at 1280x720, 1920x1080 and 2560x1440 and component tests cover each point: every state of the three buttons, the four card
colours, the fog at the widest zoom and in every corner, both windows by mouse and keyboard, and the order of both kinds of board.

## What the owner can try

Tap every unit and use the Idea: End turn turns terracotta. Gain an Idea: Discoveries turns lavender. See the card of the
player whose turn it is. Zoom out and drag the map to its edge. Click Strength and Experience, and spend experience in
its window.

## Known gaps

None for the note: after this phase all its 7 points are live. Readiness (21) is the last phase.

## Exit criteria

Everything in `kit/process/plan.md` "What every phase must meet", and:

- Every point of the note is ticked off and compared with its approved picture.
- The map stops and zooms exactly where it did before, and no part of the screen shows anything behind the fog.
- After the deploy the note is renamed to `2027.01.02 - deployed.txt`.

## For the owner's approval

The numbers in brackets point to `docs/plan/open-questions.md`. All are easy to undo.

- approved (2027-01-02). **A Human created this turn does not stop the End turn button from changing colour**, because it can neither be tapped nor act yet. Option: it counts as not tapped. (Q247.1)
- approved (2027-01-02). **Discoveries is lavender in other players' turns too**, and both buttons are as before once the match is over. Option: only in your own turn. (Q247.2)
- approved (2027-01-02). **Experience lights up only in your own turn**, when something can really be used. Option: in every turn, as soon as there is enough. (Q247.3)
- approved (2027-01-02). **On another tribe's board, Strength opens the window with that tribe's numbers, and Experience is a plain box.** Option: a window there too, without the boxes to spend on. (Q247.4)
- approved (2027-01-02). **After the match the Experience window still explains, with grey buttons.** Option: no window then. (Q247.5)
- approved (2027-01-02). **The tribes panel keeps one number for Strength**, as in the approved picture. Option: "3 (2)" there too. (Q247.6)
- approved (2027-01-02). **The fog outside the map moves and zooms with it.** Option: a still picture behind the map. (Q247.7)
- approved (2027-01-02). **Water at the end of the map fades into the fog**, no longer into the cave wall. (Q247.8)
- approved (2027-01-02). **The Strength window says "Learn or master a discovery that gives Strength"**, since most give it when mastered. Option: the approved words, "Learn a discovery that gives Strength". (Q247.9)
- approved (2027-01-02). **Discoveries keeps its dark words while its window is open**, with the golden edge. Option: the usual brown button then. (Q248.1)
- approved (2027-01-02). **The Experience window stays open after spending**, so that several boxes can be used in a row. Option: it closes. (Q248.3)
- approved (2027-01-02). **No new scenario**, because no rule of the game changes; browser tests check the screens. (Q247.10)

- approved (2027-01-02). **Lavender and terracotta are a little lighter in their dark patches than in the sketch**, because the dark words on them were too hard to read there (3.7 and 4.0 to 1, where 4.5 is needed). Option: the sketch's exact colours. (Q249)
- approved (2027-01-02). **Zoomed out on a wide window, the fog's swirls repeat outside the map's area**, far apart and without a seam. Option: one much larger picture, coarser or with more memory. (Q250.1)
- approved (2027-01-02). **Water at the end of the map's area has the same uneven fog edge as all other water**, with no softer fade of its own. Option: a softer edge there. (Q250.2)
- approved (2027-01-02). **Every stat named in the two windows has its icon right before it**, as everywhere on the game screen; the approved pictures leave most of them out. Option: the icons of the pictures. (Q251.1)
- approved (2027-01-02). **Without brackets, the Strength window still says what brackets would mean**, in one line that is not in the picture. Option: no text then. (Q251.2)
- approved (2027-01-02). **The choice of what to give up does not show after the match**, when nothing can be spent. Option: show it there too. (Q251.3)
- approved (2027-01-02). **The names Action, Influence and Craft are one pixel smaller on narrow screens** (below 1600 px wide), so that "Influence" has room to spare in every browser. Option: the same size, with the boxes closer together. (Q251.4)
- approved (2027-01-02). **A screen reader says in words what the colours mean**: "You have an Idea to use." for Discoveries, "All your units are tapped and you have no Idea left." for End turn, "You can use it now." for a lit Experience. Option: the same words as a tooltip for everyone. (Q248.2)
- approved (2027-01-02). **Under the fog lies one plain dark colour**, the fog's darkest, seen for a moment while the map loads. Option: none needed. (Q250.3)
- approved (2027-01-02). **The speed measurement no longer drags the whole map**, only zooms it, because the map's limit makes that drag impossible. Option: none; the movement does not exist. (Q250.4)
- approved (2027-01-02). **The text of the budget `match-pictures` no longer names the cave wall**, in `harness/budgets.yaml`, because the picture is gone. The limit stays 700 KB. (Q250)

**Protected files** (WF-04). The helper that changes one writes its line here.

- approved (2027-01-02). `tools/harness/MATCH_PICTURES.ts`: the four new pictures of the lavender and terracotta buttons are counted in the budget `match-pictures` (item 2). The limit stays.
- approved (2027-01-02). `tools/harness/MATCH_PICTURES.ts`: the cave wall of the match is no longer counted in the budget `match-pictures`, because the picture is gone (item 3). The limit stays.

## Waiting for the owner

- [x] **Port 1723 on this computer is reserved by Windows** (found 2027-01-02, item 1). `npm run check` fails at `npm run test`, in `tools/check/holdBlockedPorts.test.ts` only, because Windows has set aside the ports 1721 to 1820 and refuses
  1723 to every program. The project's code is not the cause and the test is not changed for it, as with port 2049 in phase 19. Items can still be built; the check cannot be green here until the port is free.
  - Steps: restart the computer. If the port is still reserved, open a terminal as administrator and run `net stop winnat`, then `net start winnat`; this briefly interrupts the network of virtual machines and containers.
  - Check: `netsh int ipv4 show excludedportrange protocol=tcp` shows no range with 1723 in it, and `npx vitest run --project engine tools/check/holdBlockedPorts` passes.
  - Done (2027-01-02): the range with 1723 is gone, and the full check is green.

No secret, key, account or dashboard setting is needed, and the rulebook page on claude.ai need not be published again: it does
not show `screens.md` or the experience icon, and the pictures and design tokens it uses do not change.

## Progress

Written by the starter (2027-01-02). Weekly usage at the start: 89 % (shown in a 2x week, where phase 19 ran 53 to 89). At the end: 94 % shown, so the 5 points count as 10 in the statistics (178 → 188).

**Order:** 1, 2, 3, 4. Two small jobs for one helper: 1 and 2.

**For every builder:**
- Read the point of the note, `APPROVED.md`, Q247 and Q248 first, and look at the approved picture of your item only.
- `npm run check` must be green after every item. If it fails at `harness:check` because the published rulebook differs, a picture or token that the page uses was changed
  (`PAGE_PICTURES.ts`, `PAGE_TOKENS` in `readPageAssets.ts`): undo that, and add new ones beside it.
- Figures at the end of phase 19: `check-time` 4.38 of 5 minutes, `game-screen-code` 449 of 600 KB, `initial-download` 174 of 200 KB. Run nothing beside the full check. No limit is raised.
- Browser tests locally: only the spec files of your screen, `--workers=2`, with nothing listening on 8787 first (CF-06). The finisher commits the screenshots.

- [x] **1 The spec** (small). The table under Covers, with Q247 and Q248. Only `harness/spec/screens.md`, in one `HARNESS:` commit.
  - UI2.1: the golden line gains the tribe's colour; "End turn is bright ochre" gains its exception; "Spend experience" as a cost line moves to the window; the list of what differs from the design.
  - UI2.2: the fog fills the screen and the cave wall goes. The limit of the map speaks of "what lies outside the map" and "the outer shape of the fog": say what the map's area is now (Q247.7), with the same numbers. "Zoomed out, the whole fog fits" too.
  - UI2.6: Action, Influence and Craft a third each, then Strength and Experience half each, then the hex upgrades; units and settlements only on another tribe's board; then tile bonuses, Learnings, board actions, the other lines. The two windows get a paragraph each, as the Upkeep window has.
  - UI2.7: both button colours. UI2.9: the experience icon. UI2.12 needs no change. The cave wall of the lobby (UI3) stays.
  - **Built and committed (2027-01-02), not ticked off: the full check waits for port 1723** (under Waiting for the owner), the only test that fails. The steps after it (the other tests, the sizes) passed on their own. When it passes, run `npm run check` and tick this off, with item 2. Done (2027-01-02): port 1723 is free and the full check is green.
- [x] **2 The buttons and the card** (small). Points 1 and 2; UI2.1, UI2.4, UI2.7; Q247.1, Q247.2, Q248.1, Q248.2; `approved-turn-done.png`, `card-*.png`.
  - Faces: `BUTTON_FACES` in `art/button-panels/face.mjs` and its edges in `edge.mjs`, painted by `paint_button_panels.mjs`; the looks beside `.main` in `Buttons.module.css`. List the new pictures in `tools/harness/MATCH_PICTURES.ts` (protected: one line under For the owner's
    approval) and in `e2e/expectReadableOnPanels.ts`.
  - Buttons: `BottomBar.tsx`. The view has all it needs: `isTapped` and `isNew` of the units, `resources` of the own tribe, `own.actionChecks.endTurn`, `isStillPlaying`. `ActionButton` takes `explainedBy`.
  - Card: `.tribeWithTurn` in `GameScreen.module.css`, `TribeCard.tsx`; the four colours as tokens beside `--colour-player-*`. The "Board" button, muted words and icons on it stay readable (4.5:1) on all four.
  - Tests: each state of both buttons, in a component test; the four cards in the browser at three sizes (`e2e/withFourTribes.ts`).
  - **Built and committed (2027-01-02), not ticked off: the full check waits for port 1723**, as for item 1. `e2e/turnColours.spec.ts` passed at the three sizes, `closeVoteAndLeaving` and `turnFlow` at 1920x1080.
  - Differs: the dark patches of both textures are lighter than in the sketch, for readable words (Q249).
  - For later items: `ownIdeas.ts`, `isTurnDone.ts` and `hasIdeaToUse.ts` read the view; a button is described in words by a `hidden` text and `aria-describedby` (`DiscoveriesButton.tsx`), as a lit Experience needs. `textsOnPanel.ts` also reads `--panel-shade`, the colour laid over a panel's picture.
    Screenshots of these browser tests were not committed.
- [x] **3 The fog fills the screen** (large). Point 3; UI2.2; Q247.7, Q247.8; `approved-screen.png`, `new-zoomed-out.png`.
  - Now: `Fog.tsx` draws one plane of `FOG_AREA`, `FOG_SHADER.ts` clears it outside the mask, `drawFogSwirls.ts` paints the swirls once into a picture of 2048 px, and `SeaEnd.tsx` lets the outermost water fade into the wall. The wall is the background of `.screen` in `GameScreen.module.css`.
  - The fog must reach every corner of the window at the widest zoom, also in a very wide or high window, and while a tile of the sea shows at the end of the map's area. The mask says "not covered" outside its area: outside the hexagon is fog now.
  - A larger plane with the same picture would make the swirls coarser, and the noise for every pixel costs time: repeat or mirror the picture without a visible seam, or paint a second one. `MAP_OUTLINE`, `FOG_HEXES` and everything in `map/limit/` stay as they are.
  - **Measure** before and after on this computer, with nothing else running: `npx playwright test --config map-speed.config.ts` (about 4.5 minutes). The figures of phase 18 are in its file under Finish. Write both here.
  - Goes: `public/backgrounds/match-wall.webp`, its line in `MATCH_PICTURES.ts` (protected), the sea scene and tone in `art/cave-wall/`, `e2e/hideCaveWall.ts`, and "the cave wall" in the text of the budget `match-pictures` (its own `HARNESS:` commit). The home wall stays.
  - Tests: `undiscoveredMap.spec.ts` (the fog gives nothing away; now also outside the map's area), `mapView.spec.ts` (the same limits; a click outside the map's area opens nothing), and one that finds no part of the background at the widest zoom and in every corner.
  - **Done (2027-01-02), Q250.** `npm run check` green in 4.25 minutes. `fogFillsTheScreen` (new), `undiscoveredMap`, `mapView` and `island` pass at the three sizes; `island` at 1280x720 failed once at the start of the run, because the map had not loaded within 5 seconds, and passed alone.
  - **Time per frame** on this computer, `npx playwright test --config map-speed.config.ts`, the middle frame of the middle run of 3, in ms. All differences are within the spread between runs.

    | | 1280x720 before | after | 2560x1440 before | after |
    |---|---|---|---|---|
    | whole map, zooming | 19.0 | 18.9 | 36.5 | 37.5 |
    | whole map, zooming, 30 tiles to choose | 24.2 | 24.6 | 47.0 | 42.9 |
    | near, dragging | 22.0 | 21.8 | 44.8 | 44.9 |
    | near, dragging, 30 tiles to choose | 23.9 | 24.4 | 50.5 | 48.9 |
    | near, zooming | 19.6 | 19.9 | 38.8 | 37.0 |
    | near, zooming, 30 tiles to choose | 24.6 | 25.2 | 44.0 | 42.8 |

  - Differs: the measurement hung on dragging the whole map, which the map's limit has made impossible; it now only zooms there, and both columns were measured that way (9 minutes). `SeaEnd.tsx` is gone: the mask now names the discovered hexes, and everything else is fog, so water at the end needs no fade of its own.
  - For later items: `showOnlyTheMap.ts` hides every panel in a browser test, `dragMap.ts` drags the map any way. New screenshots of these tests were not committed (the finisher's).
- [x] **4 The player's board and its two windows** (large, about three commits: the board, Strength, Experience). Points 4 to 7; UI2.6, UI2.9; Q247.3 to Q247.6, Q247.9, Q248.2, Q248.3; `approved-experience.png`, `approved-strength.png`, `v6-stats.png`.
  - Board: `TribeBoard.tsx`, `trackBoxesOf.ts`, `TrackBoxes.tsx`, `TribePieces.tsx` (only for another tribe's board now), `StatsPanel.module.css`. The tile bonuses, `LearningsList`, `BoardActions` and the lines follow each other.
  - Windows: follow `UpkeepButton.tsx`, `UpkeepWindow.tsx`, `upkeepTextsFor.ts` (words for another tribe), and add both to `GameWindow.ts`, `OpenGameWindow.tsx` and `GameSidePanel.tsx`. Numbers in the texts come from `src/shared/` where a constant exists.
  - Experience: what `ExperienceActions.tsx` does moves to the window, with `GiveUpChoice` only while the resources are full. Lit when one of `checks.experienceBoxes` or `checks.clearMarks` is `possible`. After the match `NO_ACTION_CHECKS` has an empty list of boxes: the window then shows all
    four from `EXPERIENCE_BOXES` greyed out (Q247.5).
  - Icon: `src/client/icons/experience.svg` from `experience-faithful.svg`. Readable at the sizes of the other icons.
  - At 1280x720 "Influence" only just fits a third of the row.
  - Tests that name what moves: `BoardActions.test.tsx`, `GameScreen.test.tsx`, `GameScreenPieceLists.test.tsx`, `GameScreenStats.test.tsx`, `e2e/statsPanel.spec.ts`, `tribeBoards.spec.ts`, `tileNames.spec.ts`. A test that used the own board's unit list uses "Your tribe" or another tribe's board.
  - **Done (2027-01-02), Q251.** `npm run check` green in 4.23 minutes (`game-screen-code` 452 of 600 KB, `initial-download` 177 of 200 KB). `statWindows` (new), `statsPanel`, `upkeep`, `tribeBoards` and `tileNames` pass at the three sizes. Nothing in the windows has to be scrolled, also at 1280x720.
  - No protected file changed.
  - For the finisher: `statWindows.spec.ts` takes five new pictures, and the board looks different in the pictures of most specs of the game screen. None were committed.

**For the deployer:** follow "Deploying" in `docs/plan/README.md`.

### Finish

**Finisher (2027-01-02): stopped at F1; GitHub's branch check is red.**

- `harness/required.yaml`: no entry carries phase 20, as Required scenarios says.
- Local, on the code before the screenshots: `npm run check` green in 4.15 minutes (`game-screen-code` 452 of 600 KB, `initial-download` 177 of 200 KB); `npm run harness:phase-end` green.
- GitHub run 53289706805: `check`, `harness` and 7 of the 9 browser jobs pass. 1920x1080 shard 1 was first cut off at the job's 20 minutes and passed when rerun once. 1280x720 shards 2 and 3 fail with a wrong result (F1), so they were not rerun.
- **F1 (fixed, see below).** At 1280x720 on GitHub, "Influence" is 1 px wider than its third of the row on the own board. Three tests find it: `e2e/statsPanel.spec.ts` line 149 (`DT "Influence" by 1`), `e2e/statWindows.spec.ts` line 94 (the same) and `e2e/island.spec.ts` line 97 (`clippedTrackTexts`: `Influence`).
  It does not show on this computer, so it needs room to spare, not one pixel. The fixer retakes the screenshots that the change alters.
  - fixed (2027-01-02): below 1600 px wide the names of the three boxes are 10 px in place of 11, with their icons (Q251.4). "Influence" is now 61.8 px wide in a place of 68.5: 6.7 px to spare on this computer, where it was 0.8. The tests are unchanged in what they ask; GitHub's check is the proof.
    The screenshots of the game screen at 1280x720 are retaken, and those of `statsPanel` at all three sizes, whose board now has hex upgrades.
- Screenshots: the 30 spec files that take them ran at the three sizes with 2 workers (55 minutes): 269 passed, 10 failed, all 10 on a wait of 5 seconds or a measurement while the computer was loaded, and all 10 passed when run alone with 1 worker (`island` at 1280x720 and 2560x1440 among them). Committed.
- `docs/enforcement.md`: no change, no rule gained a check.

#### Review findings

Phase reviewer (2027-01-02): ready after fixes; all 7 points are built as the note and the spec say.

- **R1 (should fix).** "For the owner's approval" lacks a line each for Q248.2 (what a screen reader says for the button colours and a lit Experience), Q250.3 (one plain dark colour under the fog, seen for a moment while the map loads),
  Q250.4 (the speed measurement no longer drags the whole map, 9e508940) and the changed text of the budget `match-pictures` in `harness/budgets.yaml` (8b581dc1; its limit did not change). WF-19, WF-05.
  - fixed: a line each, under For the owner's approval.
- **R2 (should fix, small).** The map's ground colour is written twice: `src/client/map/MAP_GROUND.ts` and `--colour-map-ground` in `designTokens.css`. Read the token with `readDesignToken` in `GameMap.tsx`, as `MapLights.tsx` does, delete `MAP_GROUND.ts` and update Q250's "Where". FE-08, WF-08.
  - fixed: `src/client/map/useMapCanvas.ts` reads the token; `MAP_GROUND.ts` is gone and Q250 is updated.
- **R3 (should fix).** The order of the boards is only partly tested. `PARTS_IN_ORDER` in `e2e/statsPanel.spec.ts` lacks the Strength and Experience buttons and "Hex upgrades"; for another tribe's board (`e2e/tribeBoards.spec.ts`) the plain Experience box, hex upgrades, settlements after units
  and the lines after them are not checked. A component test with a settlement and an upgrade would do for the second.
  - fixed: `GameScreenBoardOrder.test.tsx` checks the whole order of both kinds of board, and `PARTS_IN_ORDER` has the two buttons and the hex upgrades.
- **R4 (optional).** `src/client/GainList.tsx` is a titled list of rows, not of gains; `TitledRows` would fit (TS-10).
  - fixed: renamed.
- **R5 (optional).** The "In combat" section in `src/client/StrengthWindow.tsx` has no `aria-labelledby`, unlike the other sections of both windows.
  - fixed: its heading names it.

#### Helper log

| Job | Minutes | Tokens | Tool calls | Result |
|---|---|---|---|---|
| Planner and starter | 4.2 | 251 k | 36 | done |
| Builder, items 1 and 2 | 22.0 | 225 k | 44 | partial: built; the check waits for port 1723 |
| Builder, item 3 | 51.4 | 230 k | 58 | done |
| Builder, item 4 | 29.5 | 269 k | 51 | done |
| Finisher | 77.8 | 113 k | 53 | stopped at F1 |
| Phase reviewer | 3.6 | 248 k | 37 | done: 3 to fix, 2 optional |
| Fixer, F1 and R1 to R5 | 32.8 | 162 k | 37 | done |
| Releaser | 24.4 | 84 k | 15 | done |
| Deployer | 4.1 | 81 k | 9 | done |

## Report

2027-01-02. Status: **done**: approved, merged (7d20ee83) and deployed (Deploy run 53304468644, all jobs that had to run succeeded, the site reopened). On the live site the new texts are in the bundle, the cave wall picture is gone and the site is open. No match was played there. The text below was written before the deploy.

Written by the releaser (2027-01-02). All 7 points of the note are built, spec first; the rules engine, messages, saved state and rulebook page are unchanged.

**Built**

- End turn turns terracotta when every unit is tapped and no Idea is left; Discoveries turns lavender when there is an Idea to use.
- The card of the tribe whose turn it is takes that tribe's colour.
- The fog fills the whole screen and the cave wall of the match is gone.
- The own board has a new order, without units and settlements. Action, Influence and Craft share a row, Strength and Experience the next.
- Strength and Experience each have a window. Experience is spent in its window and has a new icon.

**To try:** see What the owner can try above.

**Differences from the phase file and the approved pictures:** the dark patches of the two new button faces are lighter (Q249); the windows show an icon before every stat and one extra line on brackets (Q251.1, Q251.2); the three box names are 10 px below 1600 px wide (Q251.4); the speed measurement no longer drags the whole map (Q250.4). No new scenario (Q247.10).

**Decisions:** Q247 to Q251, each listed under For the owner's approval with the protected change (`tools/harness/MATCH_PICTURES.ts`). None is hard to undo.

**Review:** ready after fixes. R1 (missing approval lines), R2 (ground colour written twice), R3 (board order partly tested), R4 (`GainList` renamed `TitledRows`) and R5 (a section without a heading label) are all fixed. The finisher's F1 ("Influence" 1 px too wide at 1280x720 on GitHub) is fixed.

**Checks:** `npm run check` green in 4.09 minutes (`initial-download` 177 of 200 KB, `game-screen-code` 452 of 600 KB) and `npm run harness:phase-end` green. Time per frame is unchanged within the spread between runs (item 3). The GitHub branch check of the commit that holds this report is the last proof.
