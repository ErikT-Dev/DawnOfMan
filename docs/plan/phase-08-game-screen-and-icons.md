# Phase 08: Game screen and icons

Status: done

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
  UI2.4 (10) and the mark of a tribe that has left in UI2.4 (13), UI2.10 for the rules (the chat in 12, the close vote and leaving in 13), UI3.1 for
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
- The selected hex panel's picture is the hex as the map draws it in this phase, until 09's
  tiles (Q94.5).
- The discovery cards still show the placeholder pictures (D2), until 15.
- The top bar and the tribes panel show no time and no away marks until 10.
- The tribes panel shows no mark for a tribe that has left until 13, which builds leaving
  (Q111.3).
- The game menu has no chat until 12, and no close vote or leaving until 13.

## Exit criteria

Everything in `kit/process/plan.md` "What every phase must meet", and:

- Side by side with the approved design, every part of UI2 this phase covers is present; every
  difference is either the spec winning over the design (FE-01) and listed in `screens.md`, or
  fixed, or a part of a later phase listed under Known gaps.
- No original icon image or the original font is loaded by the game.

## For the owner's approval

Written by the helpers.

- Q94.1: the game's font is Alegreya SC and Alegreya Sans, as in the approved design, served by
  the site from the pinned `@fontsource` packages, not from Google Fonts. Options: the design's
  Google Fonts link; font files copied into the repository. Shows up on every screen. Approved (2026-12-22).
- Q94.2: every icon is a new SVG drawing on the original motif, from the design's drawings and
  colours, shared by the panels, the map and the rules page; the icon sheet is shown to the owner
  as a picture with this approval. Shows up on the map, the panels and the rules page. Approved (2026-12-22).
- Q94.3: the design's settlement outlines (each settlement's hex outlined in its tribe's colour)
  are built and added to UI2.2. Option: leave them out and list the difference in `screens.md`.
  Shows up on the map. Approved (2026-12-22).
- Q94.4: the view carries, for the viewing player only, their own forage amounts on each face-up
  hex, the food-type tech mark, their Learnings and their domestication range; `PROTOCOL_VERSION`
  rises from 7 to 8 once; the saved format does not change. Option: Learnings for every tribe.
  Shows up in the hex boards, the stats panel and the Domesticate buttons. Approved (2026-12-22).
- Q94.5: until 09's tiles, the selected hex panel shows the hex as the map draws it now (a new
  known gap). Shows up in the selected hex panel. Approved (2026-12-22).
- Q94.6: the rules page is written by the rulebook tool into the client build at `/rules/`, and
  the published rulebook page switches to the new icons and font and is published again.
  Options: a client-rendered page; only a link to the published page. Shows up in the game menu,
  the lobby and the rulebook page. Approved (2026-12-22).
- Q94.7: the Discoveries window shows the placeholder card pictures (D2), loaded only when it
  opens. Shows up in the Discoveries window. Approved (2026-12-22).
- Q95.1: dependencies `@fontsource/alegreya-sc` 5.3.1 and `@fontsource/alegreya-sans` 5.3.1
  (2026-12-06, OFL), pinned, the Latin files of the five named weights only; the first screen
  stays at 98.7 KB gzipped of its 200, and the fonts are separate files (133 KB woff2 in all)
  fetched only when used. Options: the Google Fonts link; files copied into the repository.
  Shows up on every screen. Approved (2026-12-22).
- Q95.2: the design tokens take the design's values, which changes the player colours, the
  event spots' outline colours and the panel background to the design's. Option: keep the
  earlier values. Shows up on the map and every panel. Approved (2026-12-22).
- Q96: 31 icons in `src/client/icons/`: the design's pieces, counts, resources and event spots,
  and new drawings in the same style for the eleven food and extra types and Experimenting
  (not in the design); the settlement tent gets the tab icon's crossed poles; every drawing is
  one colour and `GameIcon` colours a count or resource from its token. Options: only the
  design's icons, the types as text; colours written into the files. Shows up on the map, the
  panels and the rules page; the icon sheet is the picture of Q94.2. Approved (2026-12-22).
- Q97: the viewing tribe's own data is one new view field, `own`: its domestication range and,
  for every face-up hex, what foraging it gives the tribe now (techs, the Leader's and
  settlement's Food bonus, upgraded costs, its own Birth hex; not Plenty's choice) and whether
  it holds a tech for the hex's food type; `PROTOCOL_VERSION` 8. Options: the two hex fields on
  every face-up hex; only the tech bonuses in the amounts. Shows up in the Domesticate buttons
  now, the hex boards and the selected hex panel from 3.1 and 4.2. Approved (2026-12-22).
- Q97.4, protected file: `tools/simulator/findViewProblems.ts` builds the new `own` part from
  the state, so the `views-show-open-information` invariant checks it for every seat after
  every simulated action; without it the check fails on every view. Shows up in
  `npm run harness`. Approved (2026-12-22).
- Q98: the viewing tribe's Learnings are data in `own.learnings`, in the design's three groups:
  what the techs add to foraging each kind of hex (summed, with the techs), the other tech
  effects by their card text (with the techs), and the lasting gains each with its source
  (unlocked parts, home terrain, limits and upkeep raised or lowered, free exhaustion or
  recovery, domestications); `PROTOCOL_VERSION` stays 8. Options: finished sentences from the
  engine; only sums without sources. Shows up in the stats panel from item 4.3. Approved (2026-12-22).
- Q98.5, protected file: `tools/simulator/findViewProblems.ts` builds the Learnings too, so the
  `views-show-open-information` invariant checks them for every seat. Shows up in
  `npm run harness`. Approved (2026-12-22).
- Q99: the hex boards are SVG pictures on planes tilted 25 degrees at the front of each hex, the
  badges sprites that stay upright; the boards' numbers use the system's sans-serif font (an SVG
  picture cannot load the page's fonts); top half in the occupying player's colour, bottom half
  muted yellow, improved numbers green on a green highlight as in the design (not D6's green and
  red signs); the selected own piece's board framed in the selection colour during the player's
  turn; a hidden list "Boards on the map" describes every board for screen readers and browser
  tests. Options: a 2D canvas (blocked by the immutable-data rule), HTML boards over the map.
  Shows up on the map. Approved (2026-12-22).
- Q99.5, protected file: `eslint.config.js` lets the map's JSX set the three.js material
  properties `map`, `toneMapped` and `transparent` (`react/no-unknown-property`'s list for
  `src/client/map/`); no rule is turned off. Shows up in `npm run lint`. Approved (2026-12-22).
- Q100: the map zooms by ×1.25 per button press or wheel notch, from 0.7 to 4 times the
  whole-island view (the design stops at 2.2; 4 makes the small hex boards readable), the wheel
  around the pointer; a press that moves 4 px or more is a drag and chooses no hex. Options: the
  design's 2.2; any movement counting as a drag. Shows up on the map and its three buttons. Approved (2026-12-22).
- Q101: the selected hex panel (below the tribes panel) holds the hex's picture with its large
  board, its rows, the pieces on it and every action taken from it (Forage the land to Trade);
  the bottom bar holds the selected unit, Your units, Move to, Scout, Discoveries with the
  holding places used ("1/3"), Traditions and End turn, scrolling inside its 88 px; until item
  6, Discoveries and Traditions show the card row or the traditions in the right panel, one at
  a time. Options: Attack, Create and Trade in the bottom bar as in the design (their give-up
  and Plenty choices would have to be lifted); a taller bar. Shows up on the game screen. Approved (2026-12-22).
- Q101.6, protected file: `eslint.config.js` lets an `aside` in `src/client/` take `tabIndex`
  (`jsx-a11y/no-noninteractive-tabindex`'s `tags` option), so the right panel, which scrolls,
  can be focused and scrolled by keyboard when it holds no control (axe's
  `scrollable-region-focusable`); no rule is turned off. Shows up in `npm run lint` and the
  right panel's focus outline. Approved (2026-12-22).
- Q102: the stats panel is the board of the tribe chosen in the tribes panel (own by default),
  in the design's form (meters for Food and Health, count tiles with icons, resource icons, unit
  chips), every earlier row kept in the same order; the Learnings show on the own board only,
  in three groups, each line with its source written out below it (the design has it as a
  tooltip), same-gain foraging lines joined. Options: an own-only panel with other boards in a
  window; the design's exact row order. Shows up in the right panel of the game screen. Approved (2026-12-22).
- Q103: Discoveries, Traditions and the game menu are windows over the dimmed game screen,
  closed by Close or Escape, keeping focus inside; the notices show in the open window. The
  player's own cards, Discover and Mastering move from the right panel into Discoveries (other
  boards keep their cards and Steal; abilities stay in the panel); each tech shows its
  placeholder picture, built from `docs/rulebook/art/` as hashed static files and loaded only
  with the window. A "Menu" button in the top bar opens the game menu with a Rules link to
  `/rules/` (the design's second Rules link beside it is left out). Options: windows without the
  dimmed layer; abilities in the window; the pictures copied into `public/`. Shows up on the
  game screen. Approved (2026-12-22).
- Q104: the lobby, the waiting room and the too-small message are panels in the game screen's
  look (tent icon by the site's heading, Alegreya SC titles, the primary button colour for each
  form's main action); the lobby has a "Rules" link to `/rules/` in a new tab; the end-of-match
  notice moves to the top of the right panel, framed in the primary colour. Options: the Rules
  link in the site header; the end-of-match notice as a window. Shows up on the site's screens
  and at the end of a match. Approved (2026-12-22).
- Q105: the rules page is the rulebook page itself, written into the client build at
  `/rules/` by a Vite plugin at the end of every build, with the game's SVG icons (each resource
  in its colour) and the Alegreya fonts embedded, nothing loaded from other sites; the original
  icons and font are deleted and the published rulebook was updated to the same page. Options: a
  build step in each script; a page rendered by the client; only a link to the published page.
  Shows up at `/rules/` and in the published rulebook. Approved (2026-12-22).
- Protected (WF-04), Q105: `tools/rulebook/` changed (`readPageAssets.ts`, `RULEBOOK_PATHS.ts`,
  `renderPageHead.ts`, `page/style.css`, `buildRulebookPage.test.ts`; new
  `readDesignTokens.ts`, `writeRulesPageToSite.ts`, `rulesPagePlugin.ts`; deleted
  `page/icons/*.png` and `page/font.ttf`), because the item moves the page to the game's icons
  and font and writes it into the site. No script of `check` changed. Approved (2026-12-22).
- Q106: the rules page on the site shows only the larger-screen message under 1280 pixels wide,
  like every other page (UI1.2); the published rulebook keeps the page without it. UI1.4's test
  measures links, buttons, form fields and controls by role (a field by its label), not the
  hexes inside the map's canvas. Options: the rules page left out of UI1.2 (a spec change); the
  message in the published page too. Shows up at `/rules/` in a narrow window. Approved (2026-12-22).
- Protected (WF-04), Q106: `tools/rulebook/` changed (new `withLargerScreenMessage.ts` and its
  test; `writeRulesPageToSite.ts` uses it), because UI1.2 covers the rules page too. No script
  of `check` changed. Approved (2026-12-22).
- Protected (WF-04), Q106: `.github/workflows/check.yml` runs the browser tests as three jobs,
  one per screen size, each printing a line per test, because the whole suite in one job was
  cancelled at its 20-minute limit. No limit changed. Approved (2026-12-22).
- Q107.1: `game-screen-code` measures every script and style a match needs, the first download
  and the lazily loaded map together (357.2 KB of 600 KB gzipped). Options: only the lazy part;
  the panels split into their own lazy chunk. Shows up in the check's size step and the harness
  report. Approved (2026-12-22).
- Q107.2: the simulator plays its matches on worker threads, one per processor, with a resolve
  hook for the sources' extensionless imports and no new dependency; the timing runs stay alone
  after them. The harness run went from 216 s to 83 s. Options: fewer matches or a higher limit
  (both rejected, WF-06); a loader package (a dependency). Shows up in the check's time. Approved (2026-12-22).
- Protected (WF-04), Q107: `.size-limit.js` measures `game-screen-code` beside
  `initial-download`; `tools/check/` (`measureInitialDownload.ts` becomes `measureBundleSizes.ts`,
  reading each size-limit entry's budget from its name; `checkTool.ts` saves both sizes) and
  `tools/harness/` (`createHarnessSetup.ts` names `game-screen-code` as checked in the check;
  `runProjectChecks.ts` awaits the simulation), because the budget had no check. No script of
  `check` changed. Approved (2026-12-22).
- Protected (WF-04), Q107: `tools/simulator/` changed (new `simulateInParallel.ts`,
  `simulationWorker.ts`, `resolveExtensionlessImports.ts`, `SIMULATION_OPTIONS_SCHEMA.ts`;
  `playMatchesToEnd.ts` becomes `matchesToEndOptions.ts`; `runSimulation.ts` plays through the
  workers), because the check took 5.72 of its 5 minutes. Nothing it checks changed. Approved (2026-12-22).
- Q108.1: the bottom bar's choices wrap into two rows of smaller buttons and only what does not
  fit in them scrolls inside the bar; the "Selected" summary never scrolls. UI1.3 changed to say
  so (`HARNESS:` commit). Options: Your units and Move to moved into the panels; a taller bar.
  Shows up in the bottom bar below 1920 pixels. Approved (2026-12-22).
- Q108.2: the whole island fits the room between the panels and bars, measured from a hidden
  element placed by the layout tokens. Options: the panels' sizes repeated in the map's code.
  Shows up on the map at every size. Approved (2026-12-22).
- Q108.3: four pan buttons (Pan up, left, right, down) in "Map view", around "Show the whole
  island", so a keyboard player can move the map; the design has only the three camera buttons.
  Options: arrow keys on a focusable map. Shows up at the map's bottom left. Approved (2026-12-22).
- Q108.4: the stats panel tightened to fit at 1920×1080 at a match's start: tiles 4 to a row,
  one line each for settlements, lost settlements and domestications, board actions in a grid
  (Clear the marks beside Turn 1 Influence into craft, the experience boxes 4 to a row).
  Options: the experience boxes' grid alone (still scrolled). Shows up in the stats panel. Approved (2026-12-22).
- Q108.5: a selected board with a food-type tech shows the selection frame outside and the green
  border inside. Shows up on the map. Approved (2026-12-22).
- Q109.1: the player selects their own settlement, on the map or from a new "Your settlements"
  list in the bottom bar; it shows in "Selected", is highlighted, and opens the selected hex panel
  without unit actions (a settlement has no action of its own). Options: UI2.2 and UI2.7 changed
  to units only. Shows up in the bottom bar, the map and the selected hex panel. Approved (2026-12-22).
- Q109.2: UI2.2 changed (`HARNESS:` commit) to say the hex boards show what foraging gives the
  player now, the Leader's and settlements' Food bonus included, green where better than printed.
  Options: a new view field so only the techs' gains are green. Shows up on the hex boards. Approved (2026-12-22).
- Q109.3: the selected hex panel's "Foraging gives" shows the player's own amounts, not the
  printed effect. Shows up in the selected hex panel. Approved (2026-12-22).
- Q110.1: on the site's rules page every rule number linked in the text is a click target of at
  least 24×24 pixels (an inline block), as UI1.4 asks; the published rulebook is unchanged.
  Options: exempt links in running text in UI1.4 (WCAG 2.5.8's exception). Shows up on the
  rules page. Approved (2026-12-22).
- Protected (WF-04), Q110: `tools/rulebook/` changed (new `withRuleReferenceTargets.ts` and its
  test; `writeRulesPageToSite.ts` uses it), because the rules page's rule numbers were under
  24×24 pixels (UI1.4). No script of `check` changed. Approved (2026-12-22).
- Q111.1: `screens.md` lists every difference from the approved design under UI2.1 (where the
  spec wins, and the deviations kept, each with its Q number), and UI2.6 says the stats panel
  may show another tribe chosen in the tribes panel, without its Learnings (`HARNESS:` commit).
  Kept and first recorded here: no cost line on the action buttons (the view carries no costs,
  FE-02), a one-line "Selected" summary, no count on the Traditions button, "Menu" as a word,
  end points in each tribe's line. Options: fix each to the design (costs need a view field).
  Shows up in `screens.md` and on the game screen. Approved (2026-12-22).
- Protected (WF-04), Q93 and Q111.2: `harness/required.yaml` was renumbered on master before
  this branch (commit d8eb73b, 2026-12-21): the phases after 07 took their new numbers, and the
  `screens` scenarios are required by the phase that builds each screen (11, 13, 14). The owner
  asked for the new order (Q93) but has not approved the file; no name was removed and no entry
  of a done or running phase moved. Shows up in `npm run protected`. Approved (2026-12-22).
- Q111.3: the tribes panel's mark for a tribe that has left is a known gap until 13, and phase
  13's Builds 5 adds it. Shows up in the tribes panel from 13. Approved (2026-12-22).

## Waiting for the owner

Nothing: the phase needs no secret, account or setting from the owner.

## Progress

Written by the starter (2026-12-21). Weekly usage at start: 2 % (2026-12-21) (the coordinator
passes it to `npm run phase-statistics` as `--usage-start 2` when the phase is done).

For every builder: the phases were reordered on 2026-12-21 (Q93); this phase was the old 13 and
leaves the time and away marks to 10, the chat to 12, the close vote and leaving to 13, the
account, saved-game, history and maintenance screens to 11, 13 and 14. Read Q94
(`open-questions.md`) first: it settles the font, the icons, the settlement outlines, the view
additions, the selected hex picture, the rules page and the card pictures. The approved design
is the claude.ai artifact "Dawn of Man game screen" (slug `0d1c0db8-6e3e-4e4d-bb75-7fc2426a19ec`):
`mcp__claude-artifacts__read_file` with `paths: ["project/Main.dc.html"]` saves its one design
file (about 50 KB) to the scratchpad; read only the part your item needs. It is laid out at
1920×1175 and holds the icon path data (`human`, `warrior`, `settlement`, ...), the two-tone
resource colours (`food: ['#f0b54a', '#a56a0c']`, ...), the panels' texts and example rows. Where
it and `screens.md` disagree, the spec wins (FE-01); a difference you keep goes into
`screens.md`, a later phase's part goes nowhere (Known gaps). Rules covered here are UI1.1 to
UI1.4, UI2.1 to UI2.10 and UI3.1 as the Covers section limits them; all are checked by the
approved coverage exceptions (`harness/coverage-exceptions.yaml`): browser tests that find each
part by role and name and check it shows the view's values, screenshots at the three sizes, a
24×24 click-target measure, and the phase review side by side with the design. The map is a
canvas (`role="img"`), so what a test checks on the map it reads through the panels or an
accessible text alternative, never pixels. Existing client code to extend, not duplicate:
`src/client/styles/designTokens.css` (already names the fonts and colours), `readDesignToken`,
`landColourToken`, `playerColourToken`, `eventSpotColourToken`, `hexColourToken`,
`hexEffectText`, `map/GameMap.tsx` (an orthographic R3F `Canvas`, lazy-loaded from `main.tsx`),
`map/FitScene.tsx`, `map/HexTile.tsx`, `map/UnitMarker.tsx`, `map/SettlementMarker.tsx`,
`map/EventSpotOutline.tsx`, `map/ExhaustionCounterMarker.tsx`, `GameBoard.tsx`, `GameSession.tsx`,
`TurnBar.tsx`, `TribesPanel.tsx`, `TribesList.tsx`, `TribeBoard.tsx`, `tribeBoardRows.ts`,
`TribeHoldings.tsx`, `SelectedHexPanel.tsx`, `UnitControls.tsx`, `TurnControls.tsx`,
`HeldCards.tsx`, `CardRow.tsx`, `CardTechList.tsx`, `TraditionsWindow.tsx`,
`EndOfMatchNotice.tsx`, `Lobby.tsx`, `WaitingRoom.tsx`, `SiteScreens.tsx`,
`useIsScreenLargeEnough.ts`, `MIN_SCREEN_WIDTH.ts`, the `GameStore` (FE-03), and the client
tests' helpers in `src/client/testing/` (`openGameScreen`, `StubGameMap`, `deliverView`). No new
3D helper library is needed; adding one (for example drei) is a dependency decision (WF-09).
Browser tests: each builder keeps the spec files of the screens it changes passing locally
(`npx playwright test e2e/<file> --workers=2`, after CF-06's check of port 8787), so the screen
never breaks between items; item 8 sweeps the rest. `PROTOCOL_VERSION` is 7; item 5.1 raises it
to 8 once (Q94.4) and later items keep 8. Order: 1, 2, 5.1, 5.2, 3.1, 3.2, 4.1, 4.2, 4.3, 6, 7,
9, 8, 10 (the boards' green amounts and the Learnings need item 5's view; item 8 sweeps after
every screen changed). Small items (about one commit): 1, 3.2 and 10; every other item is
**large**.

- [x] **1 Design tokens and the font** (small). Covers D4, UI3.1 (the game's look). Q94.1: add
  `@fontsource/alegreya-sc` (500, 700) and `@fontsource/alegreya-sans` (400, 500, 700), pinned,
  each release at least 14 days old, Latin subset only, imported once from the client entry;
  record each in `open-questions.md` with its purpose and size (WF-09) and as a line under For
  the owner's approval. Fill `designTokens.css` with the design's colours, the two-tone
  resource colours, the panel and bar backgrounds, radii and type sizes, so later items take
  every value from the tokens (FE-08). Check that the initial download stays within
  `initial-download` (200 KB; `npm run size`), and that the fonts are not counted as scripts.
  Done (2026-12-21), Q95; nothing differed from the phase file. For later items: every value
  of the design is a token in `designTokens.css` (paper, improved, button, resource `-dark`,
  event `-fill` and `-spot`, type sizes, radii, shadows); take values from there, never a
  literal. The panel background is now translucent, as in the design.
- [x] **2 The icons** (large). Covers D1, D11, UI2.9, the icon parts of UI2.2. Q94.2. One SVG per
  icon in one folder of the client (for example `src/client/icons/`), each with a 24×24 view
  box, drawn new on the original motif (the design's paths are the starting point; the
  original PNGs in `tools/rulebook/page/icons/` only as a reference for the motif, never
  copied or loaded): the unit badges (Human: standing figure, Warrior: beast's head, Leader:
  feathered war bonnet), the settlement tent (the tab icon's motif, D14, `public/` or wherever
  the tab icon lives), the seven resources and the counts (Food, Health, Action, Influence,
  Strength, ...), each resource in its own colour, the food, extra and working types, and the
  event spots' rock-art icons (crossed bones, footprints, an aurochs). One component (for
  example `GameIcon`) draws any of them inline with an accessible name; the map and the rules
  page read the same files. Make a picture of the whole sheet (in the scratchpad, or a browser
  screenshot) for the owner's approval line (Q94.2), and name it in the report.
  Done (2026-12-21), Q96; nothing differed from the phase file. For later items: draw an icon
  with `<GameIcon name label tone />` (`src/client/icons/GameIcon.tsx`): `name` is a
  `GameIconName` (unit kinds, "Settlement", the counts, resources, extra types,
  "Experimenting", event spots; a working type is its count or resource), `label` its
  accessible name or `null` beside a text that already names it, `tone` "own-light" (on dark
  panels), "own-dark" (on the paper boards) or "current" (the colour around it; pieces and
  types always use it). It is 1.5em square; set a stroke width or size by CSS around it. The
  raw files are `src/client/icons/<iconFileName(name)>` (paths only, `currentColor`), for the
  map's canvas textures (3.1) and the rules page (9). The icon sheet for the owner was rendered
  from these files (rebuild it with a page that inlines them if they change).
- [x] **5.1 The view: domestication range and the player's own amounts** (large). Covers ST6.4
  (the known gap of Q90), the data of UI2.2 and UI2.5. Q94.4. Add, for the viewing seat only:
  its domestication range (from `domesticate.ts`'s bonus: reuse the code that sums `range`
  there, do not repeat it), each face-up hex's own amounts where the tribe's techs, traditions
  or spirit guidance change them (reuse `techForageGainsOf`, `forageEffectOf`,
  `forageHexForTribe`), and whether the tribe has a tech for the hex's food type. Built in
  `viewFor` / `hexViewOf` / `sharedViewOf`, schemas in `src/shared/` (`SERVER_MESSAGE_SCHEMA`,
  `TRIBE_VIEW_SCHEMA` or the player view's), `PROTOCOL_VERSION` 7 to 8 (AR-10), the leak test
  and `viewFor.test.ts` extended: another seat's view never carries them. Prefer fields that are
  always set over optional ones (TS-07). Then `DomesticationChoices.tsx` offers a neighbouring
  hex only within the range, and `GameScreenSettlements.test.tsx` checks it; the phase 07 Known
  gap of Q90 is closed (note it in Q90's Where line).
  Done (2026-12-21), Q97; differs from the phase file only in shape: the viewer's data is one
  new `PlayerView` field `own` (`src/shared/OwnView.ts`), not fields on the face-up hexes, so
  `sharedViewOf` stays seat-free; the leak check is unchanged (nothing hidden), the simulator's
  open-information check (protected) covers it instead. For later items: `view.own` holds
  `domesticationRange` and `hexes`, one `{ at, effect, hasFoodTypeTech }` per face-up hex, by
  place; `effect` is what foraging gives the player (draw green where it differs from the
  hex's printed `effect` in the player's favour, 3.1 and 4.2). 5.2 adds the Learnings to `own`
  (extend `OwnView`, `OWN_VIEW_SCHEMA` in `SERVER_MESSAGE_SCHEMA.ts`, `ownViewOf` and
  `findViewProblems`' `own`); the version stays 8. Client fixtures: `sampleView` has `own`; the
  bot tests' views have an empty one.
- [x] **5.2 The view: the Learnings** (large). Covers the data of UI2.6's Learnings. Q94.4. For
  the viewing seat only, a list of what the tribe gained for good: what its techs add to
  foraging each kind of hex, its abilities and bonuses, its lasting gains (unlocked parts, home
  terrain, limits and upkeep raised or lowered, domestications), each line with where it came
  from (card or tech names, traditions, spirit guidance). The design's `learnings` rows show the
  wanted grouping (Foraging; Abilities and bonuses; ...). Reuse `techEffectsOf`, `techBonusOf`,
  `countBonusOf`, `abilityViewsOf`, `TechEffect`, the card data in `src/shared/` (`DISCOVERY_CARDS`,
  `cardTechsOf`). Engine unit tests drive it through `viewFor`; same version 8 as 5.1.
  Done (2026-12-21), Q98; nothing differed from the phase file. For later items (4.3):
  `view.own.learnings` has `foraging` (`{ hexes, connectedTo, gain, from }`: `hexes` is the
  card's wording such as "Skill", "Leafy Greens" or "Your home terrain", `gain` a `HexEffect`
  summed over the techs in `from`; lines with the same gain are not merged, the panel may join
  them), `bonuses` (`{ text, from }`, the card's effect text) and `lasting`
  (`LastingLearning`: `unlocked`, `home_terrain`, `change` with `change` one of
  `LASTING_CHANGES` and a signed `amount`, one line per source, `free`, `domestication`), each
  source a `LearningSource`. The panel words them; `sampleView` has `NO_LEARNINGS`, so a
  client test adds its own rows. `npm run check` took 4.84 of its 5 minutes; any per-view work
  in the engine shows in it.
- [x] **3.1 The hex boards and pieces on the map** (large). Covers UI2.2, D6, D11, Q94.3. The
  tilted board (25°, D6) at the front of each face-up hex except Sea and Mountain Belt: top half
  the food or extra type (round frame) and working type (hexagonal frame), bottom half in muted
  yellow the amounts beside resource icons in dark discs; large near the middle on an empty hex,
  small at the front edge when a piece is on it. Board coloured in the occupying player's
  colour, a badge per piece (item 2's icons, always upright), a tapped badge dark with a dashed
  ring and the icon in the player's colour, the selected unit or settlement strongly
  highlighted during the player's own turn, a green border on a hex whose food type the player
  has a tech for, and the player's own improved amounts in green (5.1's view fields), the event
  hexes' soft dashed outline in their spot's colour (extend `EventSpotOutline`), and each
  settlement's hex outlined in its tribe's colour: first add that line to UI2.2 in its own
  `HARNESS:` commit (Q94.3). A suggested way: draw each board as a plane in the scene with a
  canvas texture made from the SVG icons, so it tilts with the map; any way that keeps the
  boards tied to their hex while the camera moves is fine.
  Done (2026-12-21), Q99; nothing differed from the phase file. For later items: the map's
  boards come from `hexBoardsOf(view, selected)` (`src/client/map/`), one `HexBoard` per
  face-up hex but Sea and Mountain Belt (`extra`, `working`, `amounts` with `isImproved`,
  `occupant`, `badges`, `hasFoodTypeTech`, `isHighlighted`); 4.2's large board copy can draw
  `hexBoardSvg(board)` as an `<img>` (`svgDataUrl`). A hidden list "Boards on the map" beside the
  canvas describes every board (`hexBoardText`); browser tests read the map there (item 8). The
  boards are small until the camera zooms (3.2). Picture textures use `useSvgTexture`; a
  three.js material is mounted only once its texture exists (a material made without a map
  stays white).
- [x] **3.2 The camera** (small). Covers UI2.2 (zoom by buttons and wheel, back to the whole
  island, dragging). Buttons "Zoom in", "Zoom out" and "Show the whole island" (the design's
  names), each at least 24×24 px (UI1.4), reachable by keyboard (FE-06); `FitScene` gives the
  whole-island view. A drag must not count as a click on a hex.
  Done (2026-12-21), Q100; nothing differed from the phase file. For later items: the three
  buttons (44×44 px) sit bottom left of the map in a group "Map view" (`MapCameraControls`),
  drawn by `GameMap`, so the client tests' `StubGameMap` has none; 4.1's layout keeps them
  clear of the panels. `useMapCamera` holds the zoom and pan; every map piece's `onChoose` goes
  through `camera.unlessDragged`, so a new clickable piece on the map must too. Checked in a
  local browser (zoom, wheel, drag, a drag ending on a hex chooses nothing, a click does); item
  8 may add a browser test of the buttons by name.
- [x] **4.1 The layout, the top bar and the tribes panel** (large). Covers UI1.3, UI2.3 (without
  the time), UI2.4 (without away marks and time banks). The screen laid out for 1920×1080:
  scaled up evenly above it with the map taking the extra room; below it the side panels
  narrower, their contents scrolling inside, the top and bottom bars always whole. Top bar:
  round and season, whose turn it is, the 3 event spots with their event cards (item 2's
  rock-art icons). Tribes panel: each tribe's player and colour, whether they have left (the
  view already says if it does; otherwise later phases), Influence, Strength, victory points,
  age. Leave room in both for 10's time, away marks and time banks, so 10 adds them without
  moving the rest. Reuse `TurnBar`, `TribesPanel`, `TribesList`.
  Done (2026-12-21); nothing differed from the phase file. The map fills the window behind the
  panels; the panels sit in a layer (`.hud` in `GameBoard`) whose CSS `zoom` is
  `useScreenScale()` (`screenScaleOf`: 1 up to 1920×1080, then the smaller of the two ratios),
  so above 1920×1080 everything scales evenly; below it the side panels narrow
  (`--layout-side-panel-width`, `--layout-stats-panel-width`) and scroll inside. The tribes
  panel shows Playing or Waiting beside each name (the design's status slot, where 10 puts
  Away) and a line of units, settlements and end points (10 appends the time bank); the end
  points stay because the list showed them before. The site's "Dawn of Man" heading is
  visually hidden during a match. For later items: the layout's sizes are `--layout-*` tokens
  in `designTokens.css`; the left column (`.leftColumn`, top 96 to bottom 120 at 1920×1080)
  holds the tribes panel and takes 4.2's selected hex panel below it; the bottom bar (4.2) goes
  at the bottom between the left edge and the stats panel, `--layout-bottom-bar-height` high;
  the right panel (`.panel`, "Tribes and actions") is the stats panel's place and still holds
  every control and window until 4.2, 4.3 and 6 move them. The top bar keeps an empty
  `.clock` slot (`--layout-clock-width`) at its right for 10's time and 6's menu. A new panel
  goes inside `.hud`; anything the map draws over the panels (like the camera buttons) uses
  `useScreenScale` for its own `zoom`. Client tests read a tribe card with
  `testing/tribeCardText`. The map still fits the whole island to the window, so at 1280×720
  part of it lies under the stats panel until the player zooms or drags.
- [x] **4.2 The selected hex panel and the bottom bar** (large). Covers UI2.5, UI2.7. Q94.5: the
  hex's picture as the map draws it, cut to its outline, with a large copy of its board (item
  3.1's board, the green improved amounts); below it the units on the hex and the actions there
  (Forage the land, ...). Bottom bar: the selected unit or settlement and its actions, a
  Discoveries button with the number of holding places used, a Traditions button, End turn.
  Every existing action control (`UnitControls`, `UnitActions`, `AttackChoices`,
  `SettlementChoices`, `DomesticationChoices`, `TradeChoices`, `ScoutControls`, `BoardActions`,
  `WaitingChoiceControls`, `TurnControls`, ...) moves into this layout with its role and name
  kept, nothing it offers taken out.
  Done (2026-12-22), Q101; differs from the design (not the spec) in where some actions sit:
  the selected hex panel (`SelectedHexPanel`, in `.leftColumn` below the tribes panel, shown
  while one of the player's units is selected) holds the hex's picture, the "Hex board" rows,
  "On this hex" and all of `UnitActions` (Forage to Trade, with their give-up and Plenty
  fields); the bottom bar (`BottomBar`, region "Selected unit and turn") holds "Selected ...",
  Your units, Move to and Scout (or the scouting steps, or the player's waiting choice),
  Discoveries ("Discoveries 1/3"), Traditions and End turn; its controls scroll inside it.
  Discover, Master, the abilities and `BoardActions` stay on the board in the right panel.
  For later items: Discoveries and Traditions are toggles (`aria-expanded`, one open at a
  time, `GameWindow` state in `GameBoard`) that show `CardRow` or `TraditionsWindow` (now its
  content only) in the right panel; item 6 turns them into windows. The card row shows only
  while Discoveries is open: client tests call `testing/openDiscoveries`, browser tests
  `e2e/openDiscoveries.ts` (used by `rowCards`, `rowCardTechs`, `takeCard`). The right panel
  (`.panel`) is focusable (`tabIndex={0}`, Q101.6) because it may scroll with no control in
  it; keep that, or a control always in it, when 4.3 rebuilds it. `npm run check` took 5.23 and
  then 5.00 of its 5 minutes (the harness run alone about 190 s): the check-time budget has no
  room left, and the next item to add work to the check may need to look at the harness run.
  Locally, `tribeBoards.spec.ts` once timed out at 1280x720 with 2 workers and passed alone. The ability test
  (`discoveryCards.spec.ts:28`) can run past its 240 s locally when 2 workers run it at two sizes at
  once (random matches); alone at one size it took 43 s.
- [x] **4.3 The stats panel with the Learnings** (large). Covers UI2.6. Victory points, Food and
  Health against their limits, the Action, Influence and Strength counts, the resources (item
  2's icons and colours); upkeep, experience and craft, units and settlements, the exhaustion
  counters; the Learnings from 5.2's view, each line with where it came from. Reuse
  `TribeBoard`, `tribeBoardRows`, `TribeHoldings`, `SettlementHoldings`.
  Done (2026-12-22), Q102; nothing differed from the phase file. The right panel stays the
  chosen tribe's board ("Your board" by default), now in the design's stats form; every row of
  "Tracks" is kept with its text and order (`tribeBoardRows` returns `TrackRow`s with a `form`:
  tile, wide tile, line or meter, drawn by `BoardTracks`); the Learnings (`LearningsList`,
  region "Learnings", one `dl` per group named Foraging, Abilities and bonuses, Lasting) only
  on the own board. For later items: the stats panel's styles are in `StatsPanel.module.css`;
  item 6 can move "Cards held", "Complete cards", Discover, Master and the abilities into the
  Discoveries window, the panel then keeps the board actions. `GameIcon` markup now has no
  whitespace between tags, so an icon adds no text to a row. Browser test checked locally:
  `tribeBoards.spec.ts` (3 sizes). `npm run check` took 4.96 of its 5 minutes.
- [x] **6 The Discoveries and Traditions windows and the game menu** (large). Covers UI2.8,
  UI2.10 (the rules only), Q94.7. Discoveries: the card row, the cards held with their techs,
  the complete cards, with the placeholder pictures of `docs/rulebook/art/` (D2) served as
  static files and loaded only when the window opens (they count toward `game-assets`, 09).
  Traditions: the traditions and the spirit guidances. Reuse `CardRow`, `HeldCards`,
  `CardTechList`, `TraditionsWindow`, `TraditionList`, `SpiritGuidanceList`, `DiscoverControl`,
  `TechChoice`, `MasterControls`. The game menu ("Menu" in the design) holds the rules (opens
  `/rules/`, item 9; until then the link may point there already), laid out so 12's chat and
  13's close vote and leaving join it without moving the rest. Windows close by button and
  Escape, and keep focus inside while open (FE-06).
  Done (2026-12-22), Q103; nothing differed from the phase file. The windows are `GameDialog`s
  (role `dialog`, named "Discoveries", "Traditions", "Game menu") over a dimmed layer inside
  `.hud`, one at a time (`useGameWindow`, `OpenGameWindow`); Close or Escape closes, Tab stays
  inside (`useDialogFocus`), focus returns to the opener. The player's own Cards held, Discover
  techs, Mastering and Complete cards moved from the right panel into Discoveries (other
  boards keep theirs with Steal; abilities and board actions stay in the panel). Each tech in
  the window has its picture (`CardPicture`, role `img` named by the tech) from
  `docs/rulebook/art/` through `import.meta.glob` (hashed files in `dist/client/assets`, not
  in the initial download: 113.9 KB). "Menu" sits in the top bar's `.clock` slot; the menu is a
  list "Game menu" with the link "Rules" to `/rules/`. For later items: while a window is open
  the notices and rejection (`GameMessages`) show inside it, not in the right panel. Browser
  helpers: `e2e/discoveriesWindow.ts`, `e2e/closeGameWindow.ts` (`endTurn` and `useAnAbility`
  close the window first, since the dimmed layer blocks clicks on the rest); item 8 adds a
  window to the click-target test through these. Fixed in passing: `useAnAbility` read the
  Food row with `innerText`, which 4.3's upper-case labels broke; it reads `textContent` now.
  Checked locally: `traditions.spec.ts` and `discoveryCards.spec.ts` at all three sizes. 9's
  rules page fills the `/rules/` link; the lobby's link is item 7's. `npm run check` took 4.74 of
  its 5 minutes.
- [x] **7 The lobby, the waiting room, the end-of-match screen and the too-small message**
  (large). Covers UI3.1 (these screens in the game's look), UI1.2. Designed by Claude in the
  game's tokens and font (D12); nothing a screen does changes. Scenarios
  `screens.yaml` "A logged-in player who opens the site sees the lobby", "A player in a room
  that waits for players sees the waiting room" and "A player in a running match sees the game
  screen" are required from this phase; the site driver (`tools/harness/screensForThen.ts`)
  may already pass them: run them first (`npm run harness`, read only their lines) and fix only
  what fails. The lobby links the rules page (item 9). Reuse `Lobby`, `WaitingRoom`,
  `EndOfMatchNotice`, `SiteScreens`, `CreateRoomForm`, `JoinRoomForm`.
  Done (2026-12-22), Q104; nothing differed from the phase file. The three `screens.yaml`
  scenarios already passed before the change and still do. The site screens share
  `site.module.css` (panel, card, title, subtitle, field, label, input, primary button, link);
  the old `controls.module.css` is now used only by the game screen. The lobby's "Rules" link
  (`RULES_PAGE_PATH`, shared with the game menu) opens `/rules/` in a new tab; the end-of-match
  notice is first in the right panel. Checked locally: `firstPage.spec.ts` and
  `firstPath.spec.ts` at all three sizes, and screenshots of the lobby, the waiting room and the
  too-small message. For later items: 9's browser test opens Rules from the lobby as a new tab
  (link "Rules" in the region "Lobby"); 8's click-target test can use the lobby's and waiting
  room's controls, all at least 44 px high (`--control-min-height`). `ReloadRequest` still has
  its own older style (not in this item). `npm run check` took 4.79 of its 5 minutes.
- [x] **9 The rules page on the site** (large). Covers UI3.1 (the rules page), D1, D4, Q94.6. The
  rulebook tool (`tools/rulebook/`, protected: each change under For the owner's approval)
  reads item 2's icons and item 1's fonts instead of `page/icons/*.png` and `page/font.ttf`
  (`readPageAssets.ts`, `iconTag.ts`), and also writes the page into the client build so the
  Worker's assets serve it at `/rules/` (for example as a step of `npm run build`; a script
  change of `check`'s steps is protected too). The original icons and font are then deleted if
  nothing uses them. Republish the rulebook artifact (`docs/rulebook/published.json`, the
  rulebook tool's `checkRulebookIsPublished` and the memory note: it is generated from the spec)
  with `mcp__claude-artifacts__publish_files`. A browser test opens `/rules/` from the game menu
  and the lobby.
  Done (2026-12-22), Q105; nothing differed from the phase file. A Vite plugin
  (`tools/rulebook/rulesPagePlugin.ts`, in `vite.config.ts`) writes the rulebook page with its
  `art/` and `design/` pictures into `dist/client/rules/` after every client build, so build,
  dev and size all serve `/rules/`; no `check` script changed. The page draws item 2's SVG icons
  as CSS masks (resources in their token colours) and embeds the Alegreya fonts from
  `@fontsource`; nothing loads from other sites. The original PNG icons and `font.ttf` are
  deleted. The published rulebook was updated (version 1797937402-c919, `published.json`).
  `e2e/rulesPage.spec.ts` opens Rules from the lobby and from the game menu as a new tab and
  checks the heading, a rule and a design picture; passed locally at all three sizes. For later
  items: any change to `src/client/icons/` (unit and resource icons), the fonts or the resource
  colours in `designTokens.css` changes the rulebook page, so the harness check then fails
  until the rulebook is republished (`npm run rulebook`, publish `dist/rulebook/index.html`,
  record the version and hash in `docs/rulebook/published.json`). `npm run check` took 4.76 of
  its 5 minutes.
- [x] **8 The browser tests on the new screen** (large). Covers TE-04, UI1.1, UI1.2, UI1.4. Every
  spec in `e2e/` (`firstPage`, `firstPath`, `tribeBoards`, `unitActions`, `discoveryCards`,
  `traditions`, `eventSpots`) runs against the new screen by role and name with nothing it
  checks taken out; add the click-target test of UI1.4's exception (every clickable element at
  1280×720 at least 24×24 px, on the lobby, the waiting room and the game screen with its
  windows open), and the too-small message test for every page (UI1.2). Run the whole suite on
  GitHub (push and wait), not locally.
  Done (2026-12-22), Q106; differs from the phase file in three fixes the suite needed. Every
  browser test passed on GitHub in run 51054781023 (one job per screen size: 1280x720 4.7 min,
  1920x1080 6.8 min, 2560x1440 4.0 min); that run's `check` job fails only on "required budget
  game-screen-code has no check yet" (GitHub runs the harness as `phase-end`), which item 10
  adds. New: `clickTargets.spec.ts` (`clickTargetsUnder24Pixels`: lobby, waiting room with
  Accept, game screen with a unit selected and each window open, at 1280x720) and
  `largerScreenMessage.spec.ts` (waiting room, game screen, rules page; the lobby stays in
  `firstPage.spec.ts`, `expectOnlyLargerScreenMessage`). The rules page on the site now shows
  the larger-screen message under 1280 px (`tools/rulebook/withLargerScreenMessage.ts`; the
  published rulebook is unchanged). The whole suite in one job was cancelled at its 20-minute
  limit, so `check.yml` runs one job per screen size with `--reporter=list`. The map's `Canvas`
  draws on demand (`frameloop="demand"`): `firstPath` at 2560x1440 once hung for three minutes
  on GitHub while two windows redrew the map every frame. `unitActions`' forage test skipped
  neither Inhospitable hexes nor the make-room choice when the pool was full (both random
  setups); it does now. For later items: a test that needs the waiting room uses `createRoom`,
  `joinRoom` and `acceptMatch` (`startMatch` is the three together). A new thing on the map
  that changes without a React render (an animation, `useFrame`) must call `invalidate()`, as
  the map now draws only on change. GitHub's artifact storage was full during this item, so a
  failed job's traces did not upload (CF-09); its `--reporter=list` log names the failing step.
  `npm run check` passed every step; it took 4.84 minutes after the rules page and test commits,
  then 6.35 and 6.1 minutes after the map commit, every step about 30 % slower alike (the unit
  tests too, which no commit here slowed), so the machine was busier: the check-time budget has
  no room left (see 4.2), and item 10 or the finisher should look at the harness run's time.
- [x] **10 Screenshots and the game screen's size** (small). Covers UI1.1, UI1.3, budget
  `game-screen-code` (600 KB gzipped). Screenshots of the game screen at 1280×720, 1920×1080
  and 2560×1440 through `checkScreen` (they land in `harness/screens/`, the report's folder);
  `.size-limit.js` measures the lazily loaded game screen chunks (the map is lazy-loaded from
  `main.tsx`; decide what else belongs to "loaded when a match opens") against
  `game-screen-code`, and `tools/check/checkTool.ts` and `tools/harness/createHarnessSetup.ts`
  report it as they report `initial-download`. All three files are protected: lines under For
  the owner's approval.
  Done (2026-12-22), Q107; differs from the phase file in one change it needed. The game screen
  screenshots (`game-*.png` at the three sizes, with the lobby and waiting room) go through
  `checkScreen` in `firstPath.spec.ts`. `game-screen-code` counts the first download plus every
  lazily loaded script and style (357.2 KB of 600). Not in the phase file: the check took 5.72
  minutes on a quiet machine, so the simulator now plays its matches on worker threads
  (`simulateInParallel`), and the harness run fell from 216 s to 83 s; `npm run check` then
  took 3.38 minutes (the harness run 85 s). For later items: a new simulator source that the worker loads must
  import only what Node can load with type stripping (the resolve hook adds `.ts` to relative
  imports, nothing else); the budget `game-screen-code` is checked by size-limit's second
  entry, whose name ends in the budget id in brackets, as every size-limit entry's must.

### Finish

Written by the finisher, the coordinator and the releaser.

#### Finisher (2026-12-22)

- Required entries: every entry the phase builds carries phase "08" (`screens` group, `game-screen-code`).
- Local `npm run check`: green (3.34 minutes). Local `npm run harness:phase-end`: green.
- GitHub branch check, run 51066197832 (commit 1105feb): `check`, 1280x720 and 2560x1440 passed; 1920x1080 failed once in `discoveryCards.spec.ts:11` ("Your turn" not visible within 5 s, first test of the worker, with a Workers runtime restart in the server log), and passed after one rerun of the failed job. All four jobs green.
- Screenshots: made locally with `npx playwright test --workers=2` (45 passed) and committed under `harness/screens/`, including the new `eventSpots` and `traditions` folders.
- `docs/enforcement.md`: unchanged (the `game-screen-code` size-limit entry was already recorded by item 10).
- Findings: none.

#### Review findings (2026-12-22)

The phase reviewer's verdict: ready after fixes. Groups for the fixers: A = R2, R3, R10, R12,
R13 (layout and map); B = R4, R5, R9 (selection and the player's amounts); C = R6, R7 (browser
tests, after A and B); D = R1, R8, R11 (the spec's list of differences and the records, last,
so it lists what A to C leave).

- [x] **R1 (blocker)** `harness/spec/screens.md` lists no difference from the approved design,
  though the decisions keep many: Attack, Create and Trade in the selected hex panel, not the
  bottom bar (Q101.1); no cost subtitles on the bar's actions; no count on the Traditions
  button; zoom to 4, not 2.2 (Q100.1); the board numbers in a system sans-serif (Q99.1); the
  top bar's own Rules link dropped (Q103.4); each Learning's source written out, not a tooltip
  (Q102.3); the tribes line's end points; the stats panel's order and form (board actions and
  experience boxes as full-width buttons, not the design's 4-column grid). Breaks the exit
  criterion, UI2.1's coverage exception, FE-01 and WF-03. Fix: one `HARNESS:` commit adding
  "Differences from the design" under UI2.1, one line per difference with its Q number,
  recorded in `open-questions.md` and For the owner's approval; a difference that is not the
  spec winning is written into the spec as a deviation, or fixed.
  fixed: UI2.1 lists the differences, where the spec wins and the deviations kept, each with its Q number; five not recorded before are decided in Q111.1 (no cost lines, the one-line "Selected" summary, no Traditions count, "Menu" as a word, end points in the tribes' lines); UI2.6 now allows another tribe's board; Q108.4 already brought the experience boxes and board actions to the design's grid, so only the tiles 4 to a row, the row order and the holdings as lines remain from R1's stats-panel points. Nothing fixed to the design.
- [x] **R2** `GameScreen.module.css` `.barActions` (overflow auto, nowrap rows): at 1280×720 the
  bottom bar does not show whole (`firstPath` `game-1280x720.png`: "Selected / No unit" out of
  view, "Your units" cut; `unitActions` `foraged-1280x720.png`: the selected unit's button cut
  off; Move to and Scout only reachable by scrolling). Breaks UI1.3 ("the top and bottom bars
  always show whole") and UI2.7; Q101.2 chose scrolling without changing UI1.3. Fix: make the
  bar fit at 1280 (two rows, shorter unit labels, or Your units elsewhere), or record a spec
  change to UI1.3 first.
  fixed: the "Selected" summary stays at the bar's left; the choices are smaller buttons that wrap into two rows and only what does not fit in them scrolls inside the bar; the bar's own buttons are narrower below 1920 pixels. UI1.3 says so first (`HARNESS:` commit 6abc55d), Q108.1. At 1280×720 the units and the selected unit's choices of the first path now show whole.
- [x] **R3** `map/FitScene.tsx` line 28 fits the island to the whole window (`three.size`), not
  to the room between the panels, so at every size part of the island lies under the panels
  and bars (`game-1920x1080.png`, `own-board-1920x1080.png`: hexes at x≈1440-1500 under the
  right panel). "Show the whole island" does not show it whole (UI2.2). The design shifts the
  map left of the stats panel. Fix: fit to the window minus the side panels and bars (the
  `--layout-*` sizes times `useScreenScale`) and offset the centre to match.
  fixed: `GameMap` measures a hidden `.mapRoom` element placed by the layout tokens (`useMapRoom`), `FitScene` fits and centres the island in it, and the zoom buttons and the wheel zoom around it (Q108.2).
- [x] **R4** `useGameChoices.ts` line 16, `chooseHex.ts` line 10, `SelectedUnitSummary.tsx` line
  14: only the player's own units can be selected, so a settlement is never selected,
  highlighted or shown in the bottom bar, and a settlement hex with no unit cannot be chosen.
  No decision records it. Breaks UI2.2 and UI2.7 ("the selected unit or settlement") and WF-03.
  Fix: let the player select their own settlement (summary in the bar, highlight on the map,
  the selected hex panel with its actions), or record the decision and change UI2.2 and UI2.7
  in a `HARNESS:` commit.
  fixed: a hex with the player's own settlement is selected from the map or the bar's new list "Your settlements"; the "Selected" summary names it, the map highlights it, and the selected hex panel shows it without unit actions (a settlement has none of its own); Move to and Scout show only for a unit (Q109.1, client tests in `GameScreenSelectedHex.test.tsx` and `hexBoardsOf.test.tsx`).
- [x] **R5** `SelectedHexPanel.tsx` line 54: "Foraging gives" shows the printed `hex.effect`,
  while the large board above shows the player's own amounts (`view.own`), so with a Food tech
  the text says "+3 Food" beside a green "+4 Food". Breaks UI2.5. Fix: take the row from
  `view.own.hexes`, or name it as the printed amount. `e2e/unitActions.spec.ts` parses this
  row (`FORAGING_GIVES`): check the test still means the same.
  fixed: the row shows `view.own.hexes`' amounts, the same as the large board (Q109.3); `unitActions.spec.ts` still finds a hex a new tribe can pay for, now with the player's own costs, and passed locally at all three sizes.
- [x] **R6** `e2e/`: no browser test checks parts the approved coverage exceptions name: the
  map's hidden "Boards on the map" list (UI2.2, Q99.4 built it for this), the camera buttons
  "Zoom in", "Zoom out", "Show the whole island" (UI2.2; item 3.2 left them to item 8), the
  Learnings region (UI2.6), the selected hex picture (UI2.5). Only jsdom tests reach them.
  Fix: browser-test steps that read "Boards on the map" against the panels' values, press the
  three buttons in group "Map view", and read the Learnings region and the selected hex
  picture's name.
- [x] **R7** `e2e/rulesPage.spec.ts`, `clickTargets.spec.ts`: the rules page (UI3.1, at
  `/rules/`) never goes through `checkScreen` (no axe, no horizontal-scroll check, no
  screenshots) and the 24×24 measure skips it, though it has links, a search field and a theme
  toggle. Breaks plan.md's per-screen rules and UI1.1, UI1.4. Fix: `checkScreen(rules,
  testInfo, "rules-page")` in `rulesPage.spec.ts` and the page in `clickTargets.spec.ts`; fix
  small targets or record the decision.
  fixed: the lobby's Rules test checks the opened page through `checkScreen` (screenshots `rules-page` committed), and `clickTargets.spec.ts` measures the rules page at 1280×720; its 544 rule-number links were under 24 px, so the site's copy styles them as inline blocks of at least 24×24 (`withRuleReferenceTargets.ts`, protected, Q110.1); passed locally at all three sizes.
- [x] **R8** For the owner's approval: `npm run protected` lists `harness/required.yaml`
  (commit d8eb73b, Q93's renumbering, on master before this branch) and no line names it,
  though moving entries between phases needs the owner's approval (TE-04, WF-05). Fix: a line
  naming it (Q93 renumbering, no entry moved later relative to its work, no name removed), or
  a note that the owner already approved it.
  answered: not yet approved (phase 07's approvals are of 2026-12-18, the commit of 2026-12-21, and `npm run protected` lists it); a line under For the owner's approval names it (Q111.2).
- [x] **R9** `map/hexBoardsOf.ts` line 21 with `src/rules/ownForageEffectOf.ts`: a number is
  green whenever the player's amount beats the printed one, which includes the Leader's and the
  settlement's Food bonus; UI2.2 limits green to what the player's techs, traditions or spirit
  guidance improve. Q97.2 widened it on the record without changing the spec (WF-03). Fix:
  write the wider rule into UI2.2 (a `HARNESS:` commit, in R1's list), or mark only tech,
  tradition and spirit-guidance gains.
  answered: the view cannot tell a tech's gain from the Leader's and settlements' Food bonus without a new view field, so UI2.2 now says what the boards show: what foraging gives the player now, green where better than printed (`HARNESS:` commit 5fe44ef, Q109.2); the code is unchanged.
- [x] **R10 (suggestion)** `map/hexBoardSvg.ts` lines 83-90 (`borderOf`): on the selected board
  the selection colour replaces the green food-type-tech border (UI2.2); the design draws both.
  Fix: both, for example the green border inside the selection frame.
  fixed: a selected board with a food-type tech draws the selection frame outside and the green border inside (`bordersOf` in `hexBoardSvg.ts`, a unit test in `hexBoardsOf.test.tsx`), Q108.5.
- [x] **R11 (suggestion)** Known gaps: the tribes panel shows no "has left" mark (no view field
  yet; leaving is phase 13), and Covers excludes only the away marks and time banks. Fix: add
  the gap to Known gaps and to Covers' exceptions.
  fixed: in Known gaps and Covers' exceptions, and phase 13's Builds 5 now builds the mark (Q111.3).
- [x] **R12 (suggestion)** At 1920×1080 the stats panel overflows and scrolls, though the design
  fits it; the committed `own-board-1920x1080.png` and `game-1920x1080.png` show it scrolled to
  the bottom, without victory points, Food, Health or the counts. UI1.3 (scrolling is for
  smaller screens). Fix: tighten the panel to fit at 1920×1080 (for example the design's grid
  for the experience boxes and board actions), and take the screenshot with the panel at its
  top.
  fixed: the stats panel fits at 1920×1080 at a match's start (tiles 4 to a row, holdings as lines, board actions in a grid with the experience boxes 4 to a row, 2 below 1920 pixels), Q108.4; `own-board-1920x1080.png` and `game-1920x1080.png` retaken with the panel whole. Later in a match the Learnings still make it scroll inside.
- [x] **R13 (suggestion)** `map/useMapCamera.ts`: the map pans only by dragging, so a keyboard
  user cannot bring a zoomed-in part off the middle into view (FE-06). Fix: arrow keys while
  the map has focus, or pan buttons in "Map view".
  fixed: four buttons "Pan up", "Pan left", "Pan right" and "Pan down" (120 px a press) in "Map view" around "Show the whole island" (a unit test in `useMapCamera.test.tsx`; C's browser test of the camera buttons can press them), Q108.3.

#### Helper log

| Job | Minutes | Tokens | Tool calls | Result |
|---|---|---|---|---|
| Starter | 4 | 141,953 | 41 | done |
| Builder 1 | 11 | 107,357 | 41 | done |
| Builder 2 | 11 | 149,933 | 40 | done |
| Builder 5.1 | 40 | 176,123 | 92 | done |
| Builder 5.2 | 46 | 205,711 | 122 | done |
| Builder 3.1 | 18 | 192,257 | 81 | done |
| Builder 3.2 | 15 | 150,488 | 65 | done |
| Builder 4.1 | 22 | 167,508 | 62 | done |
| Builder 4.2 | 61 | 221,851 | 111 | done |
| Builder 4.3 | 16 | 162,937 | 60 | done |
| Builder 6 | 32 | 202,058 | 90 | done |
| Builder 7 | 18 | 146,201 | 65 | done |
| Builder 9 | 13 | 167,106 | 56 | done |
| Builder 8 | 88 | 200,536 | 126 | done (local check over time) |
| Builder 10 | 26 | 133,687 | 59 | done |
| Finisher | 22 | 81,714 | 22 | done |
| Phase reviewer | 6 | 241,396 | 61 | done (13 findings) |
| Fixer A | 19 | 219,683 | 83 | done |
| Fixer B | 10 | 136,904 | 52 | done |
| Fixer C | 14 | 147,836 | 64 | done |
| Fixer D | 3 | 136,828 | 39 | done |
| Releaser | 31 | 86,465 | 21 | done |
| Deployer | 3 | 68,701 | 12 | done |

## Report

Written by the releaser.

**Built.** The approved game screen at 1280x720 to 2560x1440: top bar, tribes panel, selected hex panel, stats panel (the chosen tribe's board), bottom bar with the selected unit's choices, the map with hex boards as SVG pictures on tilted planes, settlement outlines, camera buttons and pan buttons; Discoveries, Traditions and game menu as windows; the lobby, waiting room and too-small message in the same style; 31 vector icons shared by panels, map and rules page; the game's fonts served by the site; the rules page at `/rules/` made by the rulebook tool. The view carries the viewing player's own data (`own`: forage amounts, Learnings, domestication range), `PROTOCOL_VERSION` 7 to 8, saved format unchanged.

**What to try.** Play a match on the approved game screen at any size from 1280x720 to 2560x1440: read every hex's board at a glance, find each piece by its badge, open Discoveries and Traditions, read the rules from the game menu.

**Differences from the phase file.** Listed under UI2.1 in `harness/spec/screens.md` and in Q101 to Q111; the tribes panel's "has left" mark is a known gap until 13 (Q111.3).

**Decisions.** All under **For the owner's approval** (Q94 to Q111), including the protected-file changes (`eslint.config.js`, `tools/simulator/findViewProblems.ts`, `harness/required.yaml`).

**Review.** Verdict ready after fixes; findings R1 to R13, all fixed or answered (groups A to D, see Finish above).

**Checks.** Local `npm run check` and `npm run harness:phase-end` green after the fixers; the whole browser suite run once locally (51 passed, `--workers=2`) to retake the screenshots in `harness/screens/`, which Fixer A's layout had made old.
