# Phase 16: Map, panels and tech pictures

Status: done

## Goal

The owner's 18 points of 2026-12-26 (`docs/feedback-notes/2026.12.26 - ready.txt`) are in the
game: a shoreline players discover, scouting step by step, every tile chosen on the map, a new
look for the map, the panels and the home screen, a stats panel that shows the most important
things first, and a cave painting for each of the 456 techs.

## Covers

- `units.md`: U6.1–U6.5. `map.md`: M3.1–M3.3. `visibility.md`: V2.1. Their new wording is in
  the spec and on the rulebook page since item 1.1.
- `rooms.md`: RM8.8 (new).
- `screens.md`: UI1.3, UI2.1–UI2.10, UI3.1.
- Without a rule change: D4.1 (the price of stealing is shown), TB5 and TB6.2 (what can be paid for
  is shown), D7 (what techs add to tiles is shown), TL3.1.

Points of the note, by item of Builds: 1 → 14; 2 → 4; 3 → 6; 4 → 1, 2, 4 and 7; 5 → 10 and 12;
6 → 7, 8 and 9; 7 → 15 to 18; 8 → 13; 9 → 14; 10 → 5; 11 → 11; 12 → 3 and 11; 13 → 10; 14 → 12;
15 → 5; 16 → 3 and 11; 17 → 3 and 12; 18 → the order of the items.

## Builds

The note is the brief for every item: read its point in full. The working examples it names are in
`design/sketches/tmp-map-styles/` (moved there from the main folder; gitignored). To see them, run
`npx vite --config design/sketches/tmp-map-styles/vite.config.mjs` in the main folder and open
`http://127.0.0.1:5199/design/sketches/tmp-map-styles/` (also `panels/`, `home/`, `scouting/`,
`techs/`; `home/` shows its lists only with `npm run dev` running; item 18 deleted the folder at the end). Copy their look and rebuild it
by the project's rules; none of their code goes in as it is.

**First step of the phase, before the branch does anything else:** the starter commits the owner's
prepared files on the phase branch, by path: the new files in `art/` and `public/backgrounds/`.
They were left as the owner had them, and `npm run check` fails on seven of them for formatting and on
one lint error; the starter makes both pass on the branch, without changing what the files draw.
The small edits in `src/client/App.module.css`, `SiteScreens.module.css` and `SiteScreens.tsx` (the
`?background=` picker) stay uncommitted until item 14 replaces them, or are committed on the branch
if they get in the way.

### The rules and the server

1. **Scouting in steps** (large). The wording under Waiting for the owner goes into `units.md`,
   `map.md`, `visibility.md`, and the rulebook page is published. The engine keeps the scouting under
   way in its state (the unit, the hexes opened); the messages `start_scouting`, `uncover` and
   `finish_scouting` replace `scout`; nothing else is accepted until it is finished; a time-out ends
   it. A vote that closes the match, a player leaving and a restart of the room halfway all work.
   `SAVE_SCHEMA_VERSION` 8 → 9, `PROTOCOL_VERSION` 14 → 15. The harness's `scout` step sends the new
   messages in turn; the bots and the simulator use them. The scouting controls on the screen follow
   with the smallest change that works; item 7 replaces them.
2. **The hidden shoreline** (large). A view holds a face-down hex only next to a face-up one (M3.3),
   everywhere a view or a message leaves the room; an action aimed out of sight is always refused as
   `hex_face_down` (RM8.8); a face-down hex counts as no type for "connected" bonuses, which today
   gives its type away (Q151.9). The invariant `views-hide-the-shoreline`, the leak test in the
   simulator and `expectNoLeaks` in the browser tests check it. The bots explore with what they see.
3. **What the view tells the player** (large). The view gains: the price of stealing each card, the
   board actions that can be paid for now, the lines of "Your tile bonuses" with their discovered
   tiles, and for each of the player's units and tile actions the tiles that can be chosen, so the
   screen never works these out (FE-02). "Influence unspent" leaves the board; the rule stays.

### The map

4. **Sea, fog and shore** (large). `map-sea.webp` behind the map, smaller if that does not show; one
   ring of water tiles; the fog as a still picture with one fixed shape that covers every island the
   setup can make (an island test over 1,000 seeds proves it); shore and water only next to
   discovered tiles.
5. **The view and clicking** (small). The start view, + and − in the bottom right corner, the arrow
   keys, no other map buttons; clicking any discovered tile opens its panel, with what its event does.
6. **Event tiles** (large). Storm, animals (`art/tile-animals/animalDrawings.ts`, look "flat") and
   baskets in 6 versions each; the bottom borders and glows; the event colours in the top bar; the
   painted event icons (`art/event-icons/`) everywhere, larger in the top bar.
7. **Choosing on the map: moving and scouting** (large). One way of choosing for every action: glowing
   tiles, labels, the button on the tile, the sentence at the top, the keyboard, a screen reader's
   names. Move and Scout use it, with the steps of scouting; the "Move to" and scouting lists go.
8. **Choosing on the map: everything else** (large). Attack, create, the helper of a build, upgrade or
   rebuild, domesticate, exhaust, recover, the home terrain and escaping (also a choice in another
   player's turn, against its clock). Every list of tiles goes.
9. **Names of tiles** (small). `hexName.ts` and `hexNameAt.ts` name a tile by what is on it; the lists
   light up and select on the map; the server's messages, the match record and the chat are checked. A
   browser test goes through every screen and fails on a tile's number or coordinate, in texts,
   tooltips and accessible names.

### The panels

10. **Icons** (large, two builders if needed: the drawings, then the icon before every stat). The 11
    full-colour icons, the gain icons in their colours on the info boards, Health orange and Strength
    red, the six new stat icons, an icon before every stat on the game screen, and rows of buttons
    instead of drop-downs that name a stat. The icons are on the rulebook page, so it is published
    again.
11. **Stats panel, board actions and bottom bar** (large). The order of UI2.6, nothing empty, the board
    actions that say what they give, the full price on the steal button, two rows in the bottom bar
    that fit at 1280×720.
12. **The place under the tribes** (large). Find, the chat and the selected tile in one place, with their
    buttons; Find on the map; "Your tile bonuses"; the map keeps its size.
13. **Slate** (small). Every panel and window of the match (`art/rock-panels/`), readable everywhere; the
    contrast is measured on the slate's lightest patches (FE-11).
14. **Home screen** (large). The 3 backgrounds, one per visit; pale hide on every screen before a match
    (`art/hide-panels/`), readable on its darkest patches and good with all 3 pictures. It replaces the
    `?background=` picker, and the two looks that were not chosen leave `hide_panels.mjs`.

### The tech pictures

15. **The ground for 456 pictures** (large). A list in `art/tech-pictures/` with one line per tech: its
    main scene, its layout and its kind of rock, so that no main scene occurs twice and the 3 techs of
    a card have 3 kinds of rock, both checked by a test. The drawing tool split into rock, paint, fur
    and one file per card. Two sizes of each picture in `public/tech-pictures/`; small on the cards,
    large on pointing or keyboard focus, loaded only then. Until a tech has its picture, its card shows
    the placeholder. The budgets `tech-picture-small`, `tech-picture-large` and the check that shows all
    pictures side by side at card size.
16. **The first batch** (large): cards 1 to 5, 12, 25 and 26, 24 pictures, the 3 approved ones among them.
    They hold several close subjects (fire, hunting, spirits, eating), so they show whether techs can be
    told apart. The owner looks at them before item 17.
17. **The other 144 cards** (12 large parts of 12 cards, 36 pictures each, in card order). Each part
    puts all pictures so far side by side at 60 pixels wide and redraws any two that can be mixed up.
18. **The end of the placeholders** (small). `docs/rulebook/art/` leaves the repository, the game and the
    rules page; the rulebook page shows the new pictures and is published again.
    `design/sketches/tmp-map-styles/` is deleted. `docs/enforcement.md` names the new checks.

## Required scenarios

- `harness/scenarios/scouting-steps.yaml` (new): every scenario.
- `harness/scenarios/undiscovered.yaml` (new): every scenario.
- `harness/scenarios/board-help.yaml` (new): every scenario.

**Measured from this phase:** the invariant `views-hide-the-shoreline`; the budgets `home-pictures`,
`match-pictures`, `tech-picture-small` and `tech-picture-large`.

**Old scenarios.** Until item 1 is built the engine scouts in one step, and the ordinary check of the
done phases must stay green, so:

- One old scenario is changed already, in a way that passes with the old and the new rules:
  "Scouting turns up 2 hexes, costs Food, Action and Influence, and gives 1 craft" now opens two
  hexes that are both next to the unit.
- All others that scout keep their words. The step `scout` stays in the scenario format and stands for
  the new messages in turn, so they pass before and after item 1.
- Six say what the new rules contradict. They stay, and pass, until the item that builds the new rule
  takes them out in the same commit as the new wording; each has its replacement among the new ones:

  | Goes | With | In its place |
  |---|---|---|
  | scouting: "The second hex must be next to the first one" | item 1 | "The second hex is next to the unit and need not be next to the first one", "A second hex that is not next to the unit is refused" |
  | scouting: "The scouting unit cannot move onto a turned-up hex that is not next to it" | item 1 | "The scouting unit can move only onto a hex it has just opened" |
  | scouting: "Scouting turns up only as many hexes as lie face down next to the first" | item 1 | "With one face-down hex next to the unit scouting goes straight on to its last step" |
  | scouting: "Scouting must turn up a second hex when one is next to the first" | item 1 | "Scouting cannot be finished while a hex next to the unit can still be opened" |
  | techs: "Scouting 1 hex more turns up one more hex next to those already turned up" | item 1 | "A tech that adds a hex to scouting opens one more hex next to the unit" |
  | map: "Every player sees where the face-down hexes lie but nothing else about them" | item 2 | "Players see a face-down hex only when it is next to a face-up one" |

The rules of `screens.md` are checked by the browser tests, as `coverage-exceptions.yaml` says; every
item that changes a screen extends them.

## Effects on formats and budgets

- **Save format:** 8 → 9. Matches and saved games from before the deploy close. No database migration.
- **Protocol:** 14 → 15, raised once, in item 1; the later changes to the view stay in 15, since
  nothing deploys in between. Open pages ask to be reloaded.
- **`game-screen-code`** (600 KB): 415 KB before the phase. **`initial-download`** (200 KB): 142 KB;
  the hide's styles add little, its pictures count in `home-pictures`.
- **`game-assets`** (8 MB): 2.7 MB of models, unchanged; pictures have budgets of their own.
- **`home-pictures`** (300 KB): 239 KB as prepared. **`match-pictures`** (700 KB): 477 KB as prepared,
  before the fog, animals and storm.
- **Tech pictures:** at most 10 KB small and 100 KB large, so at most 50 MB for all, in 912 files. The
  Free plan allows 20,000 files of 25 MB each.
- **Actions:** a scouting is 3 accepted actions instead of 1, so 3 row writes and 3 of the day's 2,000.
  `awake-seconds-per-action` stood at 9.5 of 10; item 1 looks at it.
- **Browser tests:** the job at 2560×1440 took up to 15.3 of its 20 minutes. When it comes above 18,
  it is split over two jobs here instead of in phase 15.

## What the owner can try

On the live site: the home screen with another picture at each visit; a match that opens near your own
tribe with fog around it; scouting in 3 steps; moving, creating and building by clicking tiles; Find,
the chat and the tile's panel in one place; your tile bonuses; and a painting for every tech, large
when you point at it.

## Known gaps

None planned. The six replaced scenarios are gone when the phase ends.

## Exit criteria

Everything in `kit/process/plan.md` "What every phase must meet", and:

- Every one of the note's 18 points is ticked off against the running game, point by point.
- No screen shows a tile's number or coordinate, and no view holds land out of sight.
- All text on slate and hide has a contrast of at least 4.5 to 1 on the worst patch.
- All 456 techs have their own picture, the owner has seen the first batch, and nothing from
  `docs/rulebook/art/` is in the repository or served.
- `design/sketches/tmp-map-styles/` is deleted.

## For the owner's approval

Settled while planning (Q151). **Hard to undo** first.

- approved (2026-12-28). Q151.1 (**hard to undo**): the way a match is saved changes, because a scouting can be halfway. Running matches and saved
  games from before the deploy close and cannot be continued; accounts and match histories stay. Option: keep them, with replays
  of those matches no longer exact. Shows up once, at the deploy.
- approved (2026-12-28). Q151.3: each click of a scouting is sent and saved on its own, so a scouting counts as 3 of the 2,000 actions a day. Option: count
  it as one. Shows up nowhere in normal play.
- approved (2026-12-28). Q151.4 (spec U6.2): while a scouting is under way nothing else can be done, ending the turn included. Option: allow other actions
  in between. Shows up when a player tries.
- approved (2026-12-28). Q151.5 (spec U6.5): the craft and what techs give for scouting come with the first tile, and the last step always shows, also when
  the unit can enter neither tile. Option: give them at the end. Shows up in the stats panel.
- approved (2026-12-28). Q151.7 (spec RM8.8, new): an action aimed into the fog is refused in the same words over land and over sea. Option: none that keeps the
  shoreline hidden. Shows up only to someone who sends made-up messages.
- approved (2026-12-28). Q151.8 (spec UI2.2): attacking and recovering a tile are chosen on the map too, as the note asks for "every choice of a tile".
  An escaping unit's player clicks the tile where it ends up; where several ways lead there the game takes the first free one.
  Option: click every tile of the way. Shows up on the game screen.
- approved (2026-12-28). Q151.20 (spec UI2.2): the last step of a scouting needs a click on the tile and one on its button, as your point 6 says ("only uncovering
  is a single click"); on the test page one click moves the unit. Option: one click. Shows up in every scouting.
- approved (2026-12-28). Q151.9 (spec M3.1): a bonus such as "connected to Waterbody" counts only discovered tiles. Today an undiscovered neighbour counts, and the green
  number on a tile gives away what lies next to it. Option: count it when foraging but hide the number. Shows up on tiles at the edge of the fog.
- approved (2026-12-28). Q151.10 (spec UI2.2): the starting view has the same zoom in every match, centred on the player's own two tiles. Point 4 asks for one view
  for every match, point 10 for a view of the player's own units; their distance from the centre is the same in every match, so the view gives nothing away.
  Option: start in the middle of the fog. Shows up when a match opens.
- approved (2026-12-28). Q151.11: the new screen rules are written into the existing rules of `screens.md`, whose way of checking you approved. Option: new rule
  numbers, each with its own approval. Shows up in the spec.
- approved (2026-12-28). Q151.12, protected (WF-04), `harness/required.yaml`: 29 new scenarios, 1 invariant and 4 budgets of this phase. **Six names leave the list**
  when their replacements are built (the table under Required scenarios). Option: none, since the new rules contradict them.
- approved (2026-12-28). Q151.14: four new budgets: 300 KB of pictures for the home screen, 700 KB for a match, 10 KB for a small and 100 KB for a large tech picture. Option:
  larger pictures, which load more slowly. Shows up in the harness report.
- approved (2026-12-28). Q151.15: the pictures are drawn in a first batch of 24 and 12 batches of 36. Option: smaller batches, which take longer. Shows up in the
  order of the work.
- approved (2026-12-28). Q151.16: a visit to the home screen lasts as long as its browser tab; a reload keeps the picture. Option: a new picture at every reload. Shows up on
  the home screen.
- approved (2026-12-28). Q151.17: clicking a line of "Your tile bonuses" replaces what was chosen in Find, and choosing in Find replaces the line. Option: light up both.
  Shows up on the map.

- approved (2026-12-28). Q151.2: the version of the messages goes from 14 to 15 once for the whole phase. Option: once per item. Shows up at the deploy: open pages
  ask to be reloaded.
- approved (2026-12-28). Q151.6: M3.3 and U6.2 keep their numbers with their new wording. Option: retire them for new numbers. Shows up on the rulebook page.
- approved (2026-12-28). Q151.13: the new rule texts waited for your go-ahead to publish the rulebook page. Option: change the spec before the page. Shows up nowhere any
  more: you gave it on 2026-12-26.
- approved (2026-12-28). Q151.18: the new card pictures move from phase 15 to this phase, and phase 15 waits for 16. Option: leave them in 15. Shows up in the plan.
- approved (2026-12-28). Q151.19: the test pages lay in a folder outside the repository, and item 18 deleted them. Option: keep them. Shows up nowhere.

Settled at the start of the phase (Q152).

- approved (2026-12-28). Q152.2: of the new icons only the colours of Health and Strength are on the rulebook page. They are published together with the new rules,
  so the page is published twice in this phase, not three times. Option: publish the colours on their own. Shows up on the rulebook page.
- approved (2026-12-28). Q152.1: the version of the messages rises with the first item that changes one, since the order of the items follows your answer about
  the rulebook page. Option: wait for item 1. Shows up nowhere.
- approved (2026-12-28). Q152.3, protected (WF-04), `tsconfig.json`: `art` is added, so the drawn animals are checked like all other code. Option: leave the folder
  out of the check. Shows up nowhere; item 6 takes it out again.
- approved (2026-12-28). Q152.4, protected (WF-04), `tools/harness/readBudgetLimits.test.ts`: the test expects 22 budgets instead of 18, since this phase added four
  (Q151.14). Option: none. Shows up nowhere.

Settled while building item 3.1 (Q153).

- approved (2026-12-28). Q153.1: the board actions the view offers are those the player has the Experience or Influence for, also outside their turn. Option:
  none outside their turn. Shows up in the stats panel.
- approved (2026-12-28). Q153.4: a screen reader hears the card's number after the price on the steal button. Option: the price alone. Shows up on another
  tribe's board.
- approved (2026-12-28). Q153.2 and Q153.3, protected (WF-04), `tools/harness/viewsForThen.ts` and the new `stealPricesForThen.ts` and `tileBonusesForThen.ts`: the
  scenarios can check the three new parts of the view; the order of a bonus line's tiles does not count, and a price that a scenario does
  not name fails it. Option: none. Shows up nowhere.
- approved (2026-12-28). Protected (WF-04), `tools/simulator/findViewProblems.ts`: the simulator expects the three new parts in every view. Option: none. Shows up
  nowhere.

Settled while building item 3.2 (Q154).

- approved (2026-12-28). Q154.1: a tile can be chosen only when the game would accept the action at that moment, its cost included; outside the player's turn no tile
  can. Option: also show tiles the player cannot pay for, or in other players' turns. Shows up in which tiles glow (items 7.1 and 8).
- approved (2026-12-28). Q154.2: where several ways lead an escaping unit to the same tile, the server picks the first free one and the screen gets only the tile.
  Option: the screen picks the way. Shows up nowhere.
- approved (2026-12-28). Protected (WF-04), `tools/simulator/findViewProblems.ts`: the simulator expects the tiles that can be chosen in every view. Option: none. Shows
  up nowhere.

Settled while building item 4 (Q155).

- approved (2026-12-28). Q155.1: the fog covers every hex within 7 of the middle of the map, as on the test page. In about 1 match of 1,000 the island reaches its
  edge, and the water next to such a tile shows outside the fog once the tile is discovered. Option: a fog one ring larger. Shows up on the map.
- approved (2026-12-28). Q155.2: the fog's swirls are drawn once when a match opens and then stand still. Option: a picture file, which has to be loaded. Shows up on the map.
- approved (2026-12-28). Q155.3: the sea picture is 251 KB instead of 389 KB, with no visible difference. Option: the first file. Shows up behind the map.
- approved (2026-12-28). Q155.4: the screen is dark blue instead of beige until the sea picture has loaded. Option: beige. Shows up for a moment when a match opens.
- approved (2026-12-28). Protected (WF-04), `tools/harness/runProjectChecks.ts` and the new `measureMatchPictures.ts` and `MATCH_PICTURES.ts`: the budget
  `match-pictures` is measured. Option: none. Shows up in the harness report.

Settled while building item 1.2 (Q156).

- approved (2026-12-28). Q156.1 (spec RM7.2): a player who reaches the 2,000 actions of a day during a scouting can still finish it; those steps count. Option: wait
  until the turn's time runs out. Shows up only to a player at the daily limit.
- approved (2026-12-28). Q156.2: "finish the scouting first" and "no scouting is under way" are refusals of their own; the older choices keep their old answer.
  Option: the same two answers there. Shows up when a player tries something else during a scouting.
- approved (2026-12-28). Protected (WF-04), `harness/required.yaml`: one new scenario, "A scouting under way can be finished at the daily limit". Option: none. Shows
  up in the harness report.
- approved (2026-12-28). Protected (WF-04), `tools/harness/clientMessageForStep.ts`, `viewsForThen.ts` and the new `scoutingForThen.ts`: the scenarios can take the steps
  of a scouting and check what the view says of it; `tools/simulator/intentStep.ts` and `findViewProblems.ts`: the simulator knows the new
  steps and expects the scouting in every view. Option: none. Shows up nowhere.

Settled while building item 1.3 (Q157).

- approved (2026-12-28). Q157.1: a bot moves onto a hex it has just turned up only when its own hex gives no Food. Option: at random. Shows up only in the
  simulated matches.
- approved (2026-12-28). Q157.2: the browser tests look up a first hex the unit can enter before they scout. Option: pick blindly, which fails in some matches.
  Shows up nowhere.
- approved (2026-12-28). Q157.3, protected (WF-04), `tools/simulator/SIMULATION_COUNTS.ts` and `playSimulation.ts`: the matches simulated at the end of a phase play 400
  steps instead of 200, since a scouting now takes three and they no longer got as far as a trade. Option: leave them, and the end of the
  phase fails for lack of a trade. Shows up in the harness report.
- approved (2026-12-28). Protected (WF-04), `harness/required.yaml`: the five old scenarios that contradict the new rules leave the list, with their replacements
  already on it (the table under Required scenarios):
  - "The second hex must be next to the first one", now "The second hex is next to the unit and need not be next to the first one" and "A second
    hex that is not next to the unit is refused".
  - "The scouting unit cannot move onto a turned-up hex that is not next to it", now "The scouting unit can move only onto a hex it has just
    opened".
  - "Scouting turns up only as many hexes as lie face down next to the first", now "With one face-down hex next to the unit scouting goes
    straight on to its last step".
  - "Scouting must turn up a second hex when one is next to the first", now "Scouting cannot be finished while a hex next to the unit can still
    be opened".
  - "Scouting 1 hex more turns up one more hex next to those already turned up", now "A tech that adds a hex to scouting opens one more hex next
    to the unit".
  - Option: none, since they say what the old rules said. Shows up in the harness report.
- approved (2026-12-28). Protected (WF-04), `tools/harness/GAME_STEP_ACTIONS.ts`, `clientMessageForStep.ts`, `startGameSession.ts`, `playMatchStep.ts` and the new `SentStep.ts`
  and `sentStepsOf.ts`: the scenario step `scout` sends the new messages in turn and stops at the first refusal. Option: none. Shows up nowhere.
- approved (2026-12-28). Protected (WF-04), `tools/simulator/intentStep.ts` and `simulateMatch.test.ts`: the old message goes, and two tests that need a match with an escape
  or a closing in it take another seed (57 → 47, 3 → 11), since the bots now play differently. Option: none. Shows up nowhere.

Settled while building item 2 (Q158).

- approved (2026-12-28). Q158.1 (spec RM8.8): an action that names a place out of sight gets "that hex is face down" before any other answer but "not your turn", also when the
  player lacks the unlocked part or a choice waits. Option: only after those answers. Shows up only to someone who sends made-up messages.
- approved (2026-12-28). Q158.2 (spec M3.1): undiscovered Waterbody no longer counts for the tech "All Waterbody count as trade range". Option: count it, which tells the
  player where it lies. Shows up when trading with that tech.
- approved (2026-12-28). Q158.3 (spec M3.1), **a rule that works differently now**: an undiscovered tile can never be domesticated. Until now a tribe with "Domestication range +1"
  could domesticate one whose type fitted, without having seen it. Option: keep allowing it, which tells the player what lies there. Shows
  up when domesticating with that tech.
- approved (2026-12-28). Protected (WF-04), `harness/required.yaml`: "Every player sees where the face-down hexes lie but nothing else about them" leaves the list; in its place is
  "Players see a face-down hex only when it is next to a face-up one" (the table under Required scenarios). Option: none, since it says what the
  old rule said. Shows up in the harness report.
- approved (2026-12-28). Protected (WF-04), `tools/simulator/`: `findLeaks.ts`, `findOutcomeProblems.ts`, `findViewProblems.ts`, `MEASURED_INVARIANTS.ts` and the new `findShorelineLeaks.ts` and
  `findOutOfSightAnswers.ts` measure the invariant `views-hide-the-shoreline`, tested in the new `shorelineChecks.test.ts`. Option: none.
  Shows up in the harness report.
- approved (2026-12-28). Protected (WF-04), `tools/harness/hexesForThen.ts` and `viewsForThen.ts`: the scenarios can check whether a view holds a hex at all (`shown`). Option: none.
  Shows up nowhere.

Settled while building item 5 (Q159).

- approved (2026-12-28). Q159.1: a match opens at 1.8 times the view of the whole fog, about the nearest at which both start tiles fit on every screen. Option: nearer, on
  one of the two. Shows up when a match opens.
- approved (2026-12-28). Q159.2: zooming out stops at the whole fog and centres it. Option: a little further out, as before. Shows up on the map.
- approved (2026-12-28). Q159.3: clicking a tile the selected unit cannot move to opens its panel instead of trying the move. Option: try it and show why not. Shows
  up on the map.
- approved (2026-12-28). Q159.4: a tile's panel also opens after the match and while the player has a choice to make, without actions. Option: closed then. Shows up on
  the game screen.
- approved (2026-12-28). Q159.5: the arrow keys move the map also when a panel has the focus; Page Up and Page Down scroll it. Option: the panel scrolls. Shows up when
  playing by keyboard.

Settled while building item 6 (Q160).

- approved (2026-12-28). Q160.1: a tile with a storm and another event has no glow, only the storm; its bottom border shows both colours. Option: the other event's
  glow inside the storm. Shows up on the map.
- approved (2026-12-28). Q160.2: a tile with Easy going and Plenty shows the animals and, smaller between them, the baskets, with both glows. Option: only one of the
  two. Shows up on the map.
- approved (2026-12-28). Q160.3: a tile's exhaustion counter stays visible on a storm, and the deer or the big basket steps back for it. Option: they cover it. Shows
  up on the map.
- approved (2026-12-28). Q160.4 and Q160.5: storm and glow stay inside the selection's outline, and the coloured bottom border lies just under the board, so that the
  board's own borders stay whole. Option: over the board's lowest strip, as on the test page. Shows up on the map.
- approved (2026-12-28). Protected (WF-04), `tsconfig.json`: `art` is out again, as planned (Q152.3); the animals are in `src/client/map/events/` now. Option: none. Shows
  up nowhere.
- approved (2026-12-28). Protected (WF-04), `tools/harness/MATCH_PICTURES.ts`: the three event icons count in `match-pictures`. Option: none. Shows up in the harness report.

Settled while building item 7.1 (Q161).

- approved (2026-12-28). Q161.1: a glowing tile says "Move here"; the button that takes its place says "Move". Option: "Move" on both. Shows up on the map.
- approved (2026-12-28). Q161.2 (spec UI2.2): zoomed far out a glowing tile has a gold mark in place of its label. Option: labels that overlap. Shows up on the map.
- approved (2026-12-28). Q161.3: selecting a unit with the keyboard goes straight to its first glowing tile. Option: tab there past every panel. Shows up when playing
  by keyboard.
- approved (2026-12-28). Q161.4 (spec UI2.2): a button that shows only when Tab reaches it steps through the discovered tiles, so every panel opens without a mouse. Option:
  every tile is always a stop for Tab. Shows up when playing by keyboard.
- approved (2026-12-28). Q161.5: a click on a panel also takes the button away; dragging and zooming do not. Option: only clicks on the map. Shows up on the map.
- approved (2026-12-28). Q161.6: a unit that can move nowhere has no glowing tile and no text about it. Option: a sentence that it cannot move now. Shows up when such a
  unit is selected.

Settled while building item 7.2 (Q162).

- approved (2026-12-28). Q162.1: the reason a tile is closed comes from the server and reads "Sea: closed", "Mountain Belt: closed", "Storm: closed" or "No straight
  crossing" (M4.3). Option: only "closed". Shows up in the last step of a scouting.
- approved (2026-12-28). Q162.2 (spec UI2.2): before the first tile is uncovered, "Cancel" beside the sentence or Escape ends the scouting; other clicks on the map do
  nothing. Option: any click elsewhere cancels. Shows up in the first step.
- approved (2026-12-28). Q162.3 (spec UI2.2): the map moves when a scouting begins, if the steps at the top would cover the tiles to choose. Option: the player drags the
  map. Shows up on small screens.
- approved (2026-12-28). Q162.4 (spec UI2.2): while scouting the bottom bar shows only the scouting unit, and "Scout" shows only when the player can act. Option: the
  whole bar, with buttons that do nothing. Shows up in the bottom bar.
- approved (2026-12-28). Protected (WF-04), `tools/simulator/findViewProblems.ts`: the simulator expects the number of tiles a scouting uncovers in every view. Option:
  none. Shows up nowhere.

Settled while building item 8 (Q163).

- approved (2026-12-28). Q163.1 (spec UI2.2): the tile's panel lists the actions that need another tile under "Choose a tile for", each only while a tile can be chosen
  for it. Option: always there, and faded. Shows up in the tile's panel.
- approved (2026-12-28). Q163.2 (spec UI2.2): while choosing, the tile's panel is closed; "Cancel", Escape or another tile ends the choice. Option: the panel stays open.
  Shows up on the map.
- approved (2026-12-28). Q163.3: creating a Human asks for the second parent first, then the new Human's tile; the first question is skipped with one possible parent.
  Option: always both. Shows up when creating.
- approved (2026-12-28). Q163.4: attacking a settlement has two buttons, "Attack and take" and "Attack and destroy the settlement". Option: one button, and the question
  afterwards. Shows up in the tile's panel.
- approved (2026-12-28). Q163.5: exhausting and recovering offer the tiles around all the player's units, not only the selected one. Option: only the selected one. Shows
  up on the map.
- approved (2026-12-28). Q163.6 (spec UI2.2): the unit to lose, and the unit or settlement an ability is used with, are chosen on the map too. Option: lists. Shows up on
  the map.
- approved (2026-12-28). Q163.7: a choice that waits (the unit to lose, an escape) has no "Cancel" and keeps glowing until it is answered. Option: none. Shows up on the map.
- approved (2026-12-28). Protected (WF-04), `tools/simulator/findViewProblems.ts`: the simulator no longer expects the domestication range in a view, which nothing reads
  any more. Option: keep sending it. Shows up nowhere.

Settled while building item 9 (Q164).

- approved (2026-12-28). Q164.1 (spec UI2.2): pointing at a unit or settlement lights up its tile from the bottom bar and from the stats panel, other tribes' boards
  included, in the pale colour of a selection. Option: only the bottom bar. Shows up on the map.
- approved (2026-12-28). Q164.2 (spec UI2.2): during a scouting a click on such a name only brings the tile into view. Option: it does nothing. Shows up while scouting.
- approved (2026-12-28). Q164.3: the word "hex" stays in the older texts ("That hex is too far"), as in the rulebook; it holds no number. Option: "tile" everywhere.
  Shows up in messages.
- approved (2026-12-28). Q164.4: the browser test that looks for tile numbers reads every screen the browser tests take a picture of: texts, tooltips, names for screen readers
  and fields. It cannot read what is drawn on the map itself, only the text beside the map that describes each board. One text is let through: "hex 1"
  and "hex 2" in the rules page's figure of an escape. Option: reword the figure and let nothing through. Shows up on the rules page.

Settled while building item 10.1 (Q165).

- approved (2026-12-28). Q165.1: the six new stat icons have a darker shade of their colour on light paper, such as a discovery card. Option: the text's dark colour. Shows up on
  the cards, once item 10.2 puts the icons there.
- approved (2026-12-28). Q165.2: the land "Mountain Belt" gets no Mountain icon in a text; the example page gave it one. Option: as on the example page. Shows up once item 10.2
  puts icons in the texts.

Settled while building item 11 (Q166).

- approved (2026-12-28). Q166.1 (spec UI2.6): the board actions can also be clicked outside your turn; the server then answers "It is not your turn". Option: fade them
  outside your turn. Shows up on your own board while another player plays.
- approved (2026-12-28). Q166.2: a line of Your tile bonuses whose tiles are not on the map yet ("0 tiles") is faded and cannot be clicked. Option: leave the line out.
  Shows up under Your tile bonuses.
- approved (2026-12-28). Q166.3 (spec UI2.10): a lit line stays lit while you look at another tribe's board. Option: put it out. Shows up on the map.
- approved (2026-12-28). Q166.4: the selected tile's panel also leaves out "Forage type None" and "Foraging gives Nothing". Option: keep them. Shows up on a tile without
  foraging, such as a Mountain Belt.
- approved (2026-12-28). Q166.5: lost settlements and domesticated herds and grains are lines near the end of the board. Option: lists of their own. Shows up on every board.
- approved (2026-12-28). Q166.6: below 1600 pixels wide the bottom bar is 104 pixels high instead of 88, "Selected" stands above Scout, and the units may take two
  lines, so that everything fits. Option: keep the height and scroll. Shows up at 1280x720.
- approved (2026-12-28). Q166.7: a board action has a colon after its cost ("1 Influence: +1 craft"); the example page had none. Option: no colon. Shows up on your board.
- approved (2026-12-28). Protected (WF-04), `tools/simulator/findTribeProblems.ts`: one import follows the experience limit to `src/shared/`, since the client shows it
  too. Option: none. Shows up nowhere.

Settled while building item 12 (Q167).

- approved (2026-12-28). Q167.1 (spec UI2.10): in Find, what a tile gives is what foraging gives you now, your techs included, as its board shows. Option: only what is
  printed on the tile. Shows up in the counts and on the map.
- approved (2026-12-28). Q167.2 (spec UI2.10): a unit or settlement chosen in the bottom bar or the stats panel also shows its tile's panel in place of the chat or Find;
  choosing a tile whose panel is hidden brings the panel back. Option: only a click on the map does so. Shows up under the tribes panel.
- approved (2026-12-28). Q167.3: during a scouting, and while a tile is chosen for an action, the tile's panel is hidden and nothing takes its place. Option: show Find.
  Shows up under the tribes panel.
- approved (2026-12-28). Q167.4 (spec UI2.10): with a unit selected a search stays on the map. The tiles that can be chosen glow gold undarkened, matching or not; a matching
  one has the search's bright edge around its glow. Option: hide the search then too. Shows up on the map.
- approved (2026-12-28). Q167.5: below 1600 pixels wide Find's icons scroll inside its panel, and the open chat takes three quarters of the column, so that messages fit
  with 4 players. Option: half for each. Shows up at 1280x720.

Settled while building item 10.2 (Q168).

- approved (2026-12-28). Q168.1 (spec UI2.9): the name of a tech gets no icon, also when a stat is part of it ("Storing Food"); the tech's text does. Option: an icon inside
  the name. Shows up on the cards, in Learnings and in Abilities.
- approved (2026-12-28). Q168.2 (spec UI2.9): every drop-down on the game screen is a row of buttons, also the choice of a tech for Gathering, which names no stat. Option:
  keep a drop-down there. Shows up in the tile's panel, the stats panel and Discoveries.
- approved (2026-12-28). Q168.3: the match record has its icons in the match and on the match history pages, as it is the same table. Option: only in the match.
- approved (2026-12-28). Q168.4: a username with a stat in it gets no icon. Option: none. Shows up in the messages.
- approved (2026-12-28). Q168.5: every browser test that takes a picture of the game screen fails when a stat has no icon there. Option: a check by eye.

Settled while building item 13 (Q169).

- approved (2026-12-28). Q169.1: lists of buttons inside a panel (units, settlements, tile bonuses, Find's icons) keep one flat colour; the example page let the rock show
  through them. Option: as on the example page. Shows up in the stats panel and in Find.
- approved (2026-12-28). Q169.2: the stone edge takes the place of the empty margin inside each panel. Option: larger panels. Shows up on the whole game screen.
- approved (2026-12-28). Q169.3: every browser test that takes a picture of the game screen fails when a text on slate has a contrast under 4.5 to 1 on the slate's
  lightest or darkest patch. Option: a check by eye.
- approved (2026-12-28). Q169.4: the two slate pictures are only in `public/rock-panels/`, no longer in `art/`. Option: a copy in both. Shows up nowhere.
- approved (2026-12-28). Protected (WF-04), `tools/harness/MATCH_PICTURES.ts`: the slate and its edge count in `match-pictures`. Option: none. Shows up in the harness report.

Settled while building item 14 (Q170).

- approved (2026-12-28). Q170.1: the account and match history screens are hide also when opened over a match, as are the messages in place of the whole site (update,
  maintenance, larger screen). Option: slate over a match. Shows up when such a screen is opened during a match.
- approved (2026-12-28). Q170.2: the privacy notice, the test room page and the maintenance page have the hide and the picture too. Option: only the screens of the note.
- approved (2026-12-28). Q170.3: the waiting room's chat has a little more margin, for the laced edge. Option: a thinner edge.
- approved (2026-12-28). Q170.4: "The connection was lost. Reconnecting." in the waiting room stands on a hide panel of its own, like the other notices; it stood on the bare
  picture. Option: text with a shadow on the picture. Shows up when the connection drops in a waiting room.
- approved (2026-12-28). Protected (WF-04), `tools/harness/runProjectChecks.ts`, `HOME_PICTURES.ts`, `measureHomePictures.ts` and its test, `kilobytesOf.ts`,
  `measureMatchPictures.ts`: `home-pictures` is measured, and both picture budgets share one sum. Option: none. Shows up in the harness report.

Settled while building item 15 (Q171).

- approved (2026-12-28). Q171.1: the two new kinds of rock are red clay and yellow sandstone, as the note suggests. Option: other rocks. Shows up in the tech pictures.
- approved (2026-12-28). Q171.2: the scene of every tech is chosen by Claude, one line each in `art/tech-pictures/scenes.txt`. Option: the owner chooses them. Shows up in every
  tech picture; the first batch is shown to you before the rest are drawn.
- approved (2026-12-28). Q171.3: the large picture stands beside the tech, on the side with most room, up to 640 pixels wide, and goes when the pointer leaves. Each small
  picture is a stop for the Tab key. Option: always in the middle of the screen. Shows up in Discoveries.
- approved (2026-12-28). Q171.4: while the pictures were being painted, a list told the game which techs had one. Option: ask the server for each. Shows up nowhere any more:
  the list went with the placeholders in item 18.
- approved (2026-12-28). Protected (WF-04), `tools/harness/runProjectChecks.ts`, `measureTechPictures.ts` and its test: `tech-picture-small` and `tech-picture-large` are
  measured. Option: none. Shows up in the harness report.

Settled while building item 16 (Q172).

- approved (2026-12-28). Q172.1: Prey Respect is painted on yellow sandstone, not on pale limestone as first planned, so that it cannot be mixed up with Grief. Option: keep
  limestone with another scene. Shows up on card 12.

Settled while building item 18 (Q173).

- approved (2026-12-28). Q173.1: the rules page shows the small tech pictures only, 200 pixels wide, each fetched when it comes into view. Option: the large ones too, 40 MB
  more in the page. Shows up on the claude.ai page and on the site at `/rules/`.
- approved (2026-12-28). Q173.2: the sentence above the cards says "with a picture for each tech" instead of "with the pictures printed on them". Option: the old sentence, no
  longer true. Shows up on both rules pages.
- approved (2026-12-28). Q173.3: the site's own rules page uses the tech pictures the game already serves. Option: a second copy of them. Shows up nowhere.
- approved (2026-12-28). Protected (WF-04), `tools/rulebook/` (`RULEBOOK_PATHS.ts`, `expectedRulebookFiles.ts`, `checkPublishedRulebook.ts`, `gameDataScript.ts`,
  `renderGameDataSections.ts`, `writeRulesPageToSite.ts`, the new `withSiteTechPictures.ts`, `page/cards.js`, `page/style.css` and 3 tests): the page and
  its check use `public/tech-pictures/small/` instead of `docs/rulebook/art/`, and a new test wants a picture for each of the 456 techs. Option: none.
  Shows up on both rules pages.

Settled while fixing the review's findings (Q174).

- approved (2026-12-28). Q174.1: "Scout" shows, and its tiles glow, only when the unit can scout at that moment: not tapped, a move left, and Food, Action and Influence to
  pay for it. Option: always next to the fog, and a refusal after the click. Shows up in the bottom bar.
- approved (2026-12-28). Q174.2, protected (WF-04), `.github/workflows/check.yml`: the browser tests at 2560x1440 run in two jobs of 38 tests each, since one job took 19.0 of its 20
  minutes. Option: a longer limit. Shows up in GitHub's check.
- approved (2026-12-28). Q174.3, protected (WF-04), `kit.json`: `tools/tech-pictures/` is protected too, since the picture budgets read a file there. Option: leave it out.
  Shows up nowhere.

Settled while the ground for finding F4 was made (Q175).

- approved (2026-12-28). Q175.1: which colours count as cave paint is measured from the first batch: no small picture may have more than 0.1 % of its area in other colours. Option:
  a list of allowed paints only, which light and glow on top could still break. Shows up in `npm run check`.
- approved (2026-12-28). Q175.2: 329 of the later pictures are to be redrawn, 20 of them only in their colours; 95 stay as they are. Which ones was decided by eye, beside the first
  batch. Option: redraw only those the colour check finds (257). Shows up in the game.
- approved (2026-12-28). Q175.3: Alphabet has a new scene, a carver cutting rows of marks into a tall white stone, so that it holds no letters. Option: another scene. Shows up on its card.
- approved (2026-12-28). Q175.4: `sharp` 0.35.5, a development tool that reads the pictures for the check. It was already installed as part of the Workers tests and adds nothing to the
  game's download. Option: a browser that reads them, slower and not on hand in every check. Shows up nowhere.
- approved (2026-12-28). Protected (WF-04), `tools/tech-pictures/` (`isCavePaint.ts`, `otherColoursIn.ts`, `techPictureColours.test.ts`): the colour check of Q175.1. It allows no exception
  for any of the 456 pictures; the list of pictures still to repaint, which it had while F4 was built, is gone. Option: none. Shows up in `npm run check`.
- approved (2026-12-28). Q175.5: Symbols (28) shows single cave signs, such as rings, a ladder and a grid, as its subject, though the note wants no writing. They stay, since they are
  the tech itself. Option: another scene, without signs. Shows up on its card.
- approved (2026-12-28). Q175.6: in Body Language (7) the folded arms are told apart by tone, one paler than the other before a browner chest, and the drops in Earthenware (40) are chalk
  instead of blue-grey. Option: arms that run into the chest, and the blue-grey drops. Shows up on the two cards.

Settled while the screenshots were made smaller, finding F3 (Q176).

- approved (2026-12-28). Q176.1: the browser tests save their screenshots as WebP at quality 70 instead of PNG, so the folder is 57 MB instead of 637 MB (147 MB before this
  phase). The model previews stay PNG. Option: quality 80, about a quarter larger. Shows up in `harness/screens/`.
- approved (2026-12-28). Protected (WF-04), `tools/harness/picturesSection.ts` and its test: the harness report also shows WebP pictures, or the island screenshots would be missing
  from it. Option: none. Shows up in the report's section "Models and the island".

- approved (2026-12-28). Protected (WF-04), the new checks of the tech pictures and the match pictures: `tools/tech-pictures/` (`readTechScenes.ts`, `TechScene.ts`,
  `TECH_PICTURES_FOLDER.ts`, `techPictures.test.ts`, `techScenes.test.ts`) checks that every tech has its own picture and scene, and
  `tools/harness/measureMatchPictures.test.ts` checks the budget `match-pictures`. Option: none. Shows up in `npm run check`.

## Waiting for the owner

- [x] **The go-ahead to publish the rulebook page again** (given by the owner 2026-12-26, "Yes publish", for the whole phase) (claude.ai, "Dawn of Man rules"), for this whole phase: with the new
  rules (item 1), the new icons (item 10) and the tech pictures (item 18). Guests from outside can open the page, so Claude does not
  publish it without the owner's word. The check fails as soon as the spec and the published page differ, so the rules below are
  decided (Q151) but not yet in the spec. **Needed before item 1 is built;** Progress marks the items that can go on without it. Step for the
  owner: say "publish the rulebook page during phase 16". Claude then puts in the wording, runs `npm run rulebook`, compares the live page
  with `docs/rulebook/published.json`, publishes it and records the version and hashes there. Check: `npm run harness:check` passes with
  the wording in the spec.
  - M3.1, at the end: "It counts as no type for any rule: "connected to Waterbody" looks only at face-up hexes."
  - M3.3, in place of the old text: "Every player sees a face-down hex only when it is next to a face-up one, and sees of it only that
    it is there. Everything further away is hidden, land and open sea alike, so the outline of the island is discovered hex by hex."
  - U6.2, in place of the old text: "The player chooses one of their units and a face-down hex next to it. The cost is paid, the hex is
    turned face up and the player sees it. Then they choose a second face-down hex next to the unit, which is turned face up too. When no
    face-down hex is left next to the unit, the scouting goes on to U6.3. A scouting that has begun is finished before the player does
    anything else."
  - U6.3, in place of the old text: "Then the unit moves onto one of the hexes just turned up, if it can enter it, or stays where it is. This
    move costs nothing more. When the player's time runs out during a scouting (TL3.1), the hexes turned up stay face up and the unit stays
    where it is."
  - U6.4, in place of the old text: "Each "Scouting +1 hex" tech turns up 1 more face-down hex next to the unit, chosen after the second."
  - U6.5, at the end: "The craft, and what techs give for scouting, come with the first hex."
  - V2.1, at the end: "A face-down hex with no face-up neighbour is hidden altogether (M3.3)."
- [x] **A look at the first batch of tech pictures** (done by the owner 2026-12-27, "yes good as is, do the rest") (item 16), before the other 432 are drawn. Not needed until item 16 is done; Claude sends a
  notification with the pictures, large and at card size. Step for the owner: say "the pictures are good", or what to change. Check: the
  owner says so.

## Progress

Written by the starter (2026-12-26).

**The rulebook page may be published again during this phase** (the owner, 2026-12-26) with the new rules, icons and tech pictures; no file
is off limits any more. The page is made of the spec files named in `RULEBOOK_SECTIONS.ts`, `harness/spec/data/`, `public/tech-pictures/small/`,
`docs/design/map/`, `tools/rulebook/page/`, the 15 drawings `human`, `warrior`, `leader` and the 12 of `RESOURCE_NAMES.ts` in
`src/client/icons/`, and the tokens `--colour-resource-*`, `--font-heading` and `--font-body` in `designTokens.css`. An item that changes one of them
publishes the page itself, or `npm run harness:check` fails: `npm run rulebook`; compare the live page's version and hashes (`list_files`)
with `docs/rulebook/published.json`, and stop when someone changed it; publish `dist/rulebook/index.html` and any changed pictures to that
artifact only; check the live hashes and record them with the version.

**Marks:** [before] could be built before the go-ahead; [after] needed it. It is given, so only the order and "What needs what" count now.

**Order.** Done: 3.1, 3.2, 4, 1.1. Next 1.2, 1.3 and 2 in a row, then the first open item of 5, 6, 7.1, 8, 10.1, 11, 12, 10.2, 13, 14; 7.2 and 9
come when what they need is there; then 15, 16, 17.1 to 17.12, 18. The owner wants the pictures after the game changes (point 18).

**What needs what** (checked in the code):
- 1.1 → 1.2 → 1.3 → 2. Item 2 needs 1.3: today's scouting opens a second hex next to the first, which the new view would no
  longer hold. 7.2 needs 1.3 and 7.1. 9 needs 7.2 and 8. 18 needs 17 and the go-ahead.
- 3.1 → 11 → 12. 3.2 → 7.1 → 8. 4 → 5 → 7.1. 10.1 → 11, 12, 10.2. 15 → 16 → the owner's look → 17.
- 3 needs neither 1 nor 2, but for one scenario of `board-help.yaml` ("A connected bonus counts only the types of discovered
  hexes"), which item 2 makes pass. 4 needs neither, when it draws from the face-up hexes alone (see there).
- 6 and 14 depend on nothing. 13 depends on nothing either, but comes after 11 and 12 so that it is done once.

**For every builder:** read Q151 and Q152 (`open-questions.md`) and the points of the note first.
- **`PROTOCOL_VERSION`** goes to 15 once, with the first item that changes a message: 3.1 in this order (AR-10, Q152.1). Later items
  leave it. **`SAVE_SCHEMA_VERSION`** goes to 9 in 1.2.
- The scenarios of this phase are run and reported in the ordinary check but do not fail it; read the harness report for yours.
- The example pages were in `design/sketches/tmp-map-styles/`, deleted by item 18 ("Builds" says how to open them). Copy the look, not the code.
- `tools/harness/`, `tools/simulator/` and `harness/required.yaml` are protected (WF-04): one line each under For the owner's approval.
- At or near the size limit (TS-12): `SiteStore.ts`, `LiveMatch.ts`, `RoomRowFollower.ts`, `Room.ts`, `handleActionMessage.ts`. Put new work
  beside them.
- The full check took 3.8 and 4.0 of its 5 minutes at the start (2026-12-26). Keep new tests short, and say in the report when it goes over.
- When scenarios with a time limit ("within 2 seconds", "just within the minute") or server tests fail by time-out, look at the disk of the temp
  folder first. On 2026-12-26 C: was saturated; the check failed with and without item 3.2, and passed in 3.9 minutes with `TEMP` and
  `TMP` set to a folder in `node_modules/.cache/` on D: for that one command.

### The rules and the server

- [x] **1.1 The new wording and the page** [after] (small). The 7 texts under Waiting for the owner go into `units.md`, `map.md` and
  `visibility.md`, word for word, in a `HARNESS:` commit. In the same publication: Health orange (`#ff8540`, dark `#ad4a08`) and Strength
  red (`#f0625a`, dark `#a82a24`) in the four tokens `--colour-resource-health`, `-health-dark`, `-strength`, `-strength-dark`, so the page
  is published once for items 1 and 10 (Q152.2). Then the steps under Waiting for the owner. Check these colours in the stats panel (axe).
  - Done (2026-12-26), version 1798300996-7027; only `index.html` changed, the pictures stayed. Axe passes on both tribes' boards at all three sizes.
  - For later items: until 1.2, 1.3 and 2 are built the spec says more than the engine does. 10.1: the Health bar is still red
    (`--colour-meter-health` is `#d0533f`) beside its orange icon. The screenshots in `harness/screens/` are left to the finisher.
- [x] **1.2 Scouting in steps: engine, messages, save** [after] (large). U6.1 to U6.5, `scouting-steps.yaml`. `start_scouting`, `uncover` and
  `finish_scouting` beside today's `scout`, which goes in 1.3. A field of its own in `GameState` (unit, hexes opened), not a
  `waitingChoice`: that one has its own clock (`hasOwnClock`) and `timeOutTurn.ts` throws on a kind it does not know. While it is set,
  every other action of that player gives `choice_waiting`. View: `scouting` (`unit`, `opened`, `can_uncover`, `can_enter`) for the player whose
  scouting it is. Reuse `scoutHexes.ts`: `scoutedHexCountOf`, `canPay`, `scoutingTribe`, `findEntryRejection`. Schemas:
  `SCOUT_INTENT_ENTRIES.ts`, `CLIENT_MESSAGE_TYPES.ts`, `GAME_ACTION_SCHEMA.ts`, `SAVED_ROOM_STATE_SCHEMA.ts`, `SERVER_MESSAGE_SCHEMA.ts`. Tests: time-out,
  vote to close, leaving and a restart halfway; a hostile client (MP-10). `SAVE_SCHEMA_VERSION` 9.
  - Done (2026-12-26). `GameState.scouting` (`unit`, `opened`) and, in `OwnView`, `scouting` (`unit`, `opened`, `canUncover`, `canEnter`; null for
    everyone else). `canEnter` stays empty until the last step. All 17 scenarios of `scouting-steps.yaml` pass, and one new one about the daily
    limit (Q156.1). While a scouting is under way `tileChoices` is empty. `awake-seconds-per-action` 9.47 of 10, still with the old `scout`.
  - For later items, 1.3: the harness already sends the three new steps; only the step `scout` still sends the old message. With `scout` go
    `scoutHexes.ts`, `ScoutAction.ts`, `ScoutIntent.ts`, `SCOUT_INTENT_ENTRIES.ts` and `MOST_SCOUTED_HEXES.ts`; `scoutingSteps.test.ts` covers the new steps, but
    `createHuman.test.ts` and `tribeTracks.test.ts` scout the old way. A bot or the simulator must finish a scouting it began: until
    then even `end_turn` is refused, which is the bots' fallback (`makeBotActions.ts`). REASON_TEXTS `invalid_choice` still describes the old scouting.
  - For item 2: `findUncoverRejection.ts` answers for both `start_scouting` and `uncover`; RM8.8 goes there, before the distance.
- [x] **1.3 Scouting in steps: everything that scouts** [after] (large). The harness's `scout` step sends the new messages in turn
  (`clientMessageForStep.ts`), the bots (`scoutIntents.ts`, `scoutsForFood.ts`, `answerWaitingChoice.ts`) and the simulator use them, `scout` goes.
  The 5 scenarios marked "item 1" under Required scenarios leave, with their names in `required.yaml`. On the screen the smallest change
  that works (`ScoutControls.tsx`, `nextScoutStep.ts`, `e2e/scoutAndMove.ts`), or 7.2 straight away when 7.1 is done. Look at
  `awake-seconds-per-action`.
  - Done (2026-12-26). The old message is gone everywhere. On the screen `nextScoutStep.ts` reads the view's `scouting`; after the first hex there is no
    Cancel and no End turn. `awake-seconds-per-action` is 9.79 of 10, measured as before with the new steps (9.47 with the old message): each step of a
    scouting counts as an action, and an action adds at most 10 seconds, so the steps cost no more per action. What lies above that comes from
    refused messages and time-outs. The phase-end simulation plays 400 steps per match (Q157.3).
  - Simulator: in the phase-end matches with every part unlocked attacks are rare (1 in 39 matches), and the phase-end check fails when there is none
    (`tallyShortfalls.ts`). Look there first when a change to the bots or the view makes it fail.
  - For later items, 2: the bots start a scouting and open hexes only next to a unit, so they need nothing out of sight; the session's matches change with
    every change to the bots or the view, so look at `awake-seconds-per-action` again. 7.2: `ScoutControls.tsx`, `ScoutStep.ts`, `nextScoutStep.ts` and
    `scoutIntentFor.ts` are what is left of the lists; `e2e/scoutAndMove.ts` uses their names ("Turn up first", "Turn up another", "Move onto").
- [x] **2 The hidden shoreline** [after] (large). M3.1, M3.3, V2.1, RM8.8, `undiscovered.yaml`. One filter in `sharedViewOf.ts`, the same for
  every player. `isHexConnectedTo.ts` counts face-up hexes only (Q151.9); it also serves attack, hunting and forage bonuses. RM8.8 for every
  action that names a hex: out of sight is checked first and gives `hex_face_down`. Today `exhaustHex.ts` and `findLandEntryRejection.ts`
  answer differently for a hex that is not there; look at each `state.hexes.find` in `src/rules/` and at 1.2's messages. Open sea next to a
  face-up hex is in sight and keeps its answer. `hexes` with `shown` in `viewsForThen.ts`. The invariant `views-hide-the-shoreline`, `findLeaks.ts`,
  `expectNoHiddenGameInformation.ts`. Bots: `movesTowardUnexplored.ts` looks only at neighbours and still works. The map scenario marked
  "item 2" leaves.
  - Done (2026-12-26). `sharedViewOf.ts` leaves out every face-down hex that is not next to a face-up one (`isHexInSight.ts`). `apply.ts` answers `hex_face_down` for every
    action that names a place out of sight (`placesNamedIn.ts`), right after "not your turn" and before anything else (Q158.1). Three leaks closed: "connected" bonuses
    (`isHexConnectedTo.ts`); domesticating a face-down hex next to the unit, which the game accepted when its type fitted (a failing test showed it); and
    "All Waterbody count as trade range", which counted undiscovered Waterbody (Q158.2). All of `undiscovered.yaml` and `board-help.yaml` pass.
  - Also checked: state versions move only when a player's own view changes, so nothing out of sight moves them; messages other than views name no place; the
    escape paths and the tiles that can be chosen hold face-up hexes only; the replay export needs the site's secret and never reaches a player.
  - The checks: `findShorelineLeaks.ts` (every message in the simulator and in `expectNoLeaks`) and `findOutOfSightAnswers.ts` (after every simulated step, 5 actions
    aimed at undiscovered land and at open sea out of sight). `awake-seconds-per-action` is still 9.79 of 10: the bots never used what they no longer see.
    `server-cpu-per-action` is 3.3 of 10 ms.
  - For later items: a face-down hex in the view is always next to a face-up one, so a click in the fog can hit an `UndiscoveredTile` only there; deeper in the fog a
    click does nothing, over land and sea alike. An action the screen sends must not name a place that is not in the view. 7.2: the same holds for its steps.
- [x] **3.1 Prices, board actions and tile bonuses in the view** [before] (large). `board-help.yaml`; D4.1, TB5, TB6.2, D7, UI2.6, UI2.8.
  `steal_prices` (`stealCard.ts` holds the sum: one source), `board_actions` (`spendExperience.ts`), `tile_bonuses` (`techForageGainsOf.ts`,
  `namedTechEffectsOf`, `learningsOf` for the texts) in `OwnView`, with their fields in `viewsForThen.ts`. The steal button shows its price and "Influence
  unspent" leaves the board; the field stays in the view, since it is open information (V1.1) and scenarios read it. `PROTOCOL_VERSION` 15.
  - Done (2026-12-26). In `OwnView`: `stealPrices`, `boardActions`, `tileBonuses`; the rules and the view share one source for each. 7 of the 8
    scenarios of `board-help.yaml` pass. **Open until item 2:** "A connected bonus counts only the types of discovered hexes" (it gets
    `["0,0"]` where nothing is expected), because `isHexConnectedTo.ts` still counts face-down hexes; item 2 changes it there.
  - For later items: a view without a tribe, and test views, start from `NO_OWN_VIEW.ts`; 3.2 adds its field there, in `OWN_VIEW_SCHEMA.ts`,
    `ownViewOf.ts` and `findViewProblems.ts`. 11: `learnings.foraging` holds the same lines as `tileBonuses` without the tiles; take it out of the
    view when "Foraging" leaves Learnings. A line can have an empty `at` (no such tile discovered yet). `BoardActions.tsx` does not read
    `boardActions` yet. The card row's note still says "steal: -3 Influence, 1 more per unspent".
- [x] **3.2 The tiles that can be chosen, in the view** [before] (large). FE-02, UI2.2. In `OwnView`, for each unit and each action
  of 7.1 and 8 the hexes that can be chosen: move, attack, escape, create, helper of a build, upgrade or rebuild, domesticate, exhaust,
  recover, home terrain. Made from the engine's own rejections, never a second set of rules. Then the client's own workings go in 7.1
  and 8: `attackTargets.ts`, `createPlaces.ts`, `faceUpNeighbours.ts`, `adoptButtonsOf.ts`. Watch `server-cpu-per-action` (10 ms). Only face-up hexes,
  so nothing of the shore shows.
  - Done (2026-12-26). `OwnView.tileChoices` (`TileChoices.ts`): for each unit (`units`, found by `unit`, its tile) `move`, `attack`, `create` (per
    `partner`), `buildHelpers`, `upgradeHelpers`, `rebuild` (per `level`) and `domesticate` (per `kind`); for the tribe `exhaust`, `recover`,
    `homeTerrain` and `escape`. Made by trying each action on the engine's own functions. `server-cpu-per-action` 2.11 → 2.67 ms.
  - For later items, 7.1 and 8: a tile is listed only when the action would be accepted now, its cost included, so an empty list also means "cannot pay"
    or "too weak", and the view does not say which. Every list is empty outside the player's turn, while a choice waits, and when the match is over
    or closed (Q154). An attack can still need "take" or "destroy" and Plenty's choice, as today. `escape` holds each last tile with the
    `path` to send. After 8, `domesticationRange` has no reader left in the client; take it out of the view then.
  - For item 2: `domesticate.ts` accepts a face-down hex today when its extra type fits, which gives its type away; RM8.8 must refuse it there. The
    lists hold face-up hexes only already.

### The map

- [x] **4 Sea, fog and shore** [before] (large). UI2.2; examples `Fog.tsx`, `hiddenShore.ts`. Draw land, coast and water from the face-up hexes
  alone: a neighbour of a face-up hex that is not in the view is sea, before and after item 2. `scenerySeaOf.ts` and `FitScene.tsx`
  use all hexes today, which gives the outline and size of the island away; the fog's fixed shape replaces them. Until 1.3 keep
  every face-down hex of the view clickable under the fog, since today's scouting needs them. Test over 1,000 seeds with `createIsland.ts`.
  Serve `map-sea.webp` smaller if it does not show. Starts measuring `match-pictures` (`runProjectChecks`, protected).
  - Done (2026-12-26). `Fog.tsx` draws the fog over `FOG_HEXES` (169 hexes, the same in every match) less the discovered ones and the sea next to
    them (`foggedHexesOf.ts`); `discoveredSeaOf.ts` replaces `scenerySeaOf.ts`. The swirls are drawn once on the graphics card, so there
    is no fog file. `match-pictures` measures 251 KB, the sea only. `undiscoveredMap.spec.ts` shows one window all undiscovered land and another only
    what M3.3 allows, and compares their pictures: they are the same, but for at
    most a few pixels (under 20 allowed) on the edge between two models, probably drawn in either order.
  - For later items: `match-pictures` sums the files in `tools/harness/MATCH_PICTURES.ts` (protected); 6 and 13 add theirs. 5: zoom 1 is now the whole
    fog. 6: the fog is drawn at height 0.13 with render order 0.2, before the pieces and boards. 1.3 or 7.2: `UndiscoveredTile.tsx` is the unseen
    click target of a face-down hex. It still tells land from sea: with a unit selected, a click in the fog is refused over land and does
    nothing over sea. It goes when nothing needs it any more. `e2e/partlyDiscovered.ts` makes a half-discovered map for tests.
- [x] **5 The view and clicking** [before] (small). UI2.2, UI2.5, Q151.10. `useMapCamera.ts`, `MapCameraControls.tsx`, `chooseHex.ts`, `isSelectableHex.ts`; the
  farthest zoom shows the whole fog of item 4. With a unit selected, a click on a neighbour still moves it until 7.1.
  `e2e/mapView.spec.ts` and `mapViewButtons.ts` use the buttons that go.
  - Done (2026-12-26). `openingCameraOf.ts` gives the opening view, `usePanByArrowKeys.ts` the arrow keys; the right edge of the map's room is the CSS variable
    `--game-map-right`, which also places + and −. `selected` in `GameChoices` can now be any discovered tile, not only one with an own piece.
    What an event does was in the panel already.
  - For later items: 7.1: `chooseHex.ts` moves the selected unit at once on a click on a tile of its `move` list; a tile with an own piece is
    selected instead, so moving onto the player's own settlement still needs "Move to". Tiles without an own piece open only by
    mouse; give them a way by keyboard with the tiles to choose. 11: with a tile without an own piece selected the bottom bar still says
    "Selected: Nothing". 12: `.withChat` in `GameScreen.module.css` sets `--game-map-right`; it goes when the map keeps its size. Browser tests: `showWholeFog.ts`
    zooms all the way out, `clickMiddleOfMap.ts` clicks the tile in the middle.
- [x] **6 Event tiles** [before] (large). UI2.2, UI2.3, UI2.9. `EventSpotOutline.tsx` goes. The three event icons are not on the rulebook page. Move
  `animalDrawings.ts` to `src/client/map/` with the look "flat" only, and take `art` out of `tsconfig.json` again (Q152.3). `stableHashOf.ts` and
  `variantNameOf.ts` choose versions; neighbours must differ. Counts in `match-pictures`.
  - Done (2026-12-26). `src/client/map/events/` draws them (`EventScenery.tsx`, one per tile); `eventVersionAt.ts` picks one of 6 versions so that neighbours
    differ. The bottom border is part of the board's drawing (`eventBorderSvg.ts`), so the picture in the tile's panel has it too. The icons are
    `public/event-icons/` (moved from `art/event-icons/`, where the drawing tool stays); `match-pictures` is 296 KB. The rulebook page is made of none of
    this, so it was not published. Compared with the test page, run on the sources from the start of the phase: it no longer runs on today's.
  - `undiscoveredMap.spec.ts` failed now and then at 1920×1080, also before this item (3 of 16 runs at once): Chrome scales the drawn sea with slightly
    different seams in two windows. It now compares the map without that background (`hideDrawnSea.ts`); 16 of 16 runs pass.
  - For later items, 7.1 and 8: storm, glow and clouds are drawn below the pieces (`EVENT_RENDER_ORDERS.ts`) and cover rings on the ground; a tile to choose must
    glow above them or get a smaller `clearRimOf`, as the selected tile has. Animals are see-through pictures, drawn after everything solid. 10.1: the event
    spots are no longer `GameIcon`s; use `EVENT_PICTURES.ts`. A new `showMadeUpView` in a browser test resets the map's zoom and the selection.
- [x] **7.1 Choosing on the map, and moving** [before] (large). UI2.2. One way of choosing for every action, from 3.2's lists. The canvas has
  no parts a test or a screen reader can reach, so the tiles to choose, their labels and the button on the tile are real buttons
  over the map (FE-06, FE-10), at least 24×24. Arrow keys move the map (item 5), so the tiles are stepped through with Tab. "Move to"
  goes; `e2e/firstPath.spec.ts` and `scoutAndMove.ts` use it. `ScoutControls` stays until 7.2.
  - Done (2026-12-26). `moveChoiceOf.ts` makes a `TileChoice` (`id`, `sentence`, and `tiles` with `at`, `label`, `action`, `intent`) from the view's list;
    `useTileChoosing.ts` keeps the picked tile. `TileGlow.tsx` draws the glow above storms and below pieces; `TileChoiceButtons.tsx` are the real buttons over the
    map, `TileChoiceSentence.tsx` the sentence. The bottom bar's lists now select (`selectHex`) and the map chooses (`chooseHex`), so an own settlement can
    be moved onto and still be selected. Attacks stay in the tile's panel until 8. Compared with the pictures of the test page in `scouting/`.
  - `firstPath.spec.ts` showed a refusal by moving a second time, which the screen no longer offers; it now trains a unit before Warriors are unlocked.
  - For later items, 7.2 and 8: give `useTileChoosing` in `useGameChoices.ts` another `TileChoice`; glow, buttons, sentence, keyboard and Escape follow. A new
    `id` starts a new choice. 7.2 still has to add: a tile taken with one click ("Uncover"), one that cannot be entered and says why, and steps in place of
    the sentence. `TileGlow` works on fog too, but `tileName.ts` is what names the buttons. 8: a choice of the tribe (exhaust, home
    terrain, escape) has no selected unit. Browser tests: `tilesToChoose.ts`; the buttons stand in the order of the view's list, since names repeat.
  - For later items, 9: `tileName.ts` names a tile by what is on it already ("Village in Meadows", "Meadows with nuts"); use it for `hexName.ts` and
    `hexNameAt.ts`. `MapTileButtons.tsx` brings a tile into view with `bringIntoView` of the map's camera.
  - For the finisher to look at, from item 6's builder: a discovered Sea tile with a Plenty event shows its baskets on the water.
- [x] **7.2 Scouting on the map** [after] (large). UI2.2, U6. The steps at the top from the view's `scouting`; "Uncover" is one click, "Move
  here" and "Stay here" take the button on the tile (Q151.20); why a tile cannot be entered. The scouting lists go. Find's highlight is not
  drawn while scouting (UI2.10).
  - Done (2026-12-26). `scoutingChoiceOf.ts` makes the steps and the `TileChoice` from the view; `useScouting.ts` holds the start, `ScoutingSteps.tsx` is the
    card at the top. New in the view: `scouting.cannotEnter` (`at`, `why`), from `closedTileReasonOf.ts`, which `findLandEntryRejection.ts` now uses too, and
    `hexesPerScouting`. After a click the tiles go dark until the answer comes, so a double click uncovers one tile. Compared with the pictures in `scouting/`.
  - For later items, 8: a `TileToChoose` with `action: null` is taken with one click; `tone` is its colour; `closedTiles` are labels without a button. After an
    action the keyboard goes to the first tile of the next choice. A choice that waits at the top can use `useScoutedTilesInView.ts` as an example.
  - For later items, 12: hide Find's highlight while `choices.scouting` is not null; Find is not built yet, so nothing does this now. The Chat button lies over
    the empty corner of the steps at 1280×720 until 12 moves it. 13: the steps are a panel (`ScoutingSteps.module.css`).
  - For later items, 9: "Scouting.", "Uncovering the hex." and the refusals still say "hex"; the scouting card names a tile by its land only, as on the test page.
- [x] **8 Choosing on the map: everything else** [before] (large; two builders if needed: own actions, then the helper, home terrain and
  escaping). UI2.2, Q151.8. `AttackChoices`, `CreateChoices`, `HelperChoice`, `DomesticationChoices`, `ExhaustionChoices`, `WaitingChoiceControls`,
  `AbilityControl`, `TraditionsWindow`. Escaping has its own clock (TL2.2) in another player's turn.
  - Done (2026-12-26), all of it by one builder. A button starts a `TileAction`; `tileActionChoiceOf.ts` makes its `TileChoice` from the view's lists and
    `useTileAction.ts` holds it. `waitingTileChoiceOf.ts` does the same for an escape and the unit to lose. A tile now has a `step`: send an intent, or go
    on to the next choice. `useTilesInView.ts` (was `useScoutedTilesInView.ts`) moves the map for all of them. `domesticationRange` is out of the view.
  - For later items, 9: `placeName.ts` is gone, nothing used it any more. `hexNameAt.ts` is left in the panel's title, `unitText`, `settlementText` and
    `scoutAndMove.ts` / `moveIfPossible.ts` in the browser tests. The new texts say "tile"; the older ones still say "hex".
  - For later items, 11: the panel's `UnitActions.tsx` has the one list `TileActionList.tsx`; abilities on a unit or settlement have no drop-down now. 12: the
    tile's panel is hidden while `choices.isChoosingForAction`; Find must not take its place then. 13: `TileChoiceCard.tsx` is a panel (`.tileSentence`).
- [x] **9 Names of tiles** [after, through 7.2] (small). UI2.2. `hexName.ts`, `hexNameAt.ts` and their users (`placeName`, `placeText`, `unitText`,
  `settlementText`, `hexBoardText`, `MATCH_RECORD_ROWS.ts`). Not earlier: today's scouting lists would hold several tiles all named
  "undiscovered tile". Many browser tests find panels by `Hex <number>`; names now repeat (TE-07).
  - Done (2026-12-26). `hexName.ts` and `hexNameAt.ts` are gone; `tileName.ts` names a tile and `pieceText.ts` a piece ("Village in Meadows"). `PieceButton.tsx`
    is a unit or settlement in a list, `useListedTile.ts` keeps which one is pointed at or shown. The server's messages, the match record and the chat
    held no tile. `checkScreen.ts` now searches every screen it pictures, so a new screen is covered as soon as its test calls it; `tileNames.spec.ts`
    goes through the game screen's lists, choices and windows. Two planted names were caught: a coordinate in a tooltip and "Hex 26" in a name.
  - A keyboard choice moved the map twice when a tile out of view was brought in; `useMapCamera.ts` now moves it once.
  - Item 8's tests: `actOnMap` and `tribeBoards` (with `loseFirstUnit.ts`) pass at 1920×1080.
  - For later items, 11: `UnitRow` and the settlements should use `PieceButton` with the `tileList` that `TribeBoard` already gets. At 1280×720 the bottom bar
    still cuts off its second row. 12: the pale light of `pointed` in `MapScene.tsx` may lie on a tile Find highlights. Browser tests: names repeat,
    so use `ownUnitOn.ts` (place and name) and `selectedTilePanel.ts`.

### The panels

- [x] **10.1 Icons: the drawings** [before] (large). UI2.9; `colourIcons.ts`, `StatText.tsx`. The 11 full-colour icons, the 6 new stat icons, the
  gain icons in colour on a dark badge on the boards, and one component for an icon with its stat. None of these is on the rulebook page. The Health
  bar's own token (`--colour-meter-health`, to become `#e2702f`) is free too. The colours of the Health and Strength icons came with 1.1.
  - Done (2026-12-26). The drawings are the approved ones, unchanged, as files in `src/client/icons/`; `GameIcon` and the boards both read them. On a board
    the working icon has its own colour on a dark badge, and the food or extra type fills its round one. The rulebook page is made of none of this
    (checked with `npm run rulebook`: same `index.html`), so it was not published.
  - For later items, 10.2, 11 and 12: `<StatText text tone />` writes a text with the icon before every stat in it, amount included ("2 Food");
    `STAT_WORDS.ts` lists the words. It is used so far only for the rows of `BoardTracks.tsx` that had an icon already. It takes "age", "craft" and "action" for
    stats wherever they stand as a word, so give it texts about stats, not chat or player names. For an icon alone use `GameIcon`; the six new names
    ("Victory points", "End points", "Age", "Upkeep", "Experience", "Craft") work there too. Use the tone `own-dark` on paper. The 11 full-colour
    icons ignore the tone.
- [x] **10.2 Icons: before every stat** [before] (large). UI2.9, point 13. After 8, 11 and 12, so each place is done once. Drop-downs that name a
  stat become rows of buttons: `GiveUpChoice`, `PlentyChoiceField`, `TechChoice`.
  - Done (2026-12-27). Every text about stats on the game screen goes through `StatText`, which now also knows the tech names with a stat in them and
    leaves them alone. `ChoiceButtons.tsx` is the row of buttons. `expectStatsWithIcons` in `checkScreen` finds a stat without its icon in every
    browser test of the game screen. First, as its own commit, Q167.4: a search never darkens a tile that can be chosen.
  - Two browser tests had failed since the texts they read changed in earlier items (`eventSpots.spec.ts`, `unitActions.spec.ts`); fixed. `undiscoveredMap.spec.ts` now leaves the
    event cards and the stats panel out of its picture: the icons move their edges by part of a pixel, and the test is about the fog.
  - For later items, 13 and 14: give `StatText` the tone `own-dark` on a pale panel. `MatchRecordTable.tsx` has `own-light` and also shows on the
    match history pages, so 14 has to choose its tone by where it stands. 13: the new buttons are styled in `ChoiceButtons.module.css`. A new text
    that names a stat needs `StatText`; put a player's name beside it, not in it.
- [x] **11 Stats panel, board actions and bottom bar** [before] (large). UI1.3, UI2.6, UI2.7; `boardGroups.ts`, `ResourceRow.tsx`, `UnitRow.tsx`,
  `BoardActions.tsx`, `TileBonuses.tsx`. Shows 3.1's fields; "Foraging" leaves Learnings.
  - Done (2026-12-26). The board is built in `TribeBoard.tsx` from one component per group; what can be paid for comes from `own.boardActions` only.
    Browser test `e2e/statsPanel.spec.ts` checks the order, the lit tiles and the bottom bar at three sizes. The rulebook page is not touched.
  - For later items. 12: the lit tiles are `foundTiles` in `GameMapProps`, drawn by `src/client/map/FoundTiles.tsx` and left out while scouting in
    `GameBoard.tsx`; the chosen line lives in `useTileBonusChoice.ts` there, so Find and a line can replace each other (Q151.17). 10.2: the Learnings,
    the abilities, `HeldCards.tsx` and `GiveUpChoice` (also in "Spend experience") still need icons or rows of buttons. 13: the
    new styles are in `StatsPanel.module.css`, with the tokens `--colour-chosen-line` and `--colour-gain`.
- [x] **12 The place under the tribes** [before] (large). UI2.10, Q151.17; `FindPanel.tsx`, `SharedPlace.tsx`, `wanted.ts`. `GameLeftColumn.tsx`, `GameChat.tsx`,
  `GameChatButton.tsx`. A line of "Your tile bonuses" lights up tiles as Find does.
  - Done (2026-12-26). `SharedPlace.tsx` shows one of the three; `usePlaceUnderTribes.ts` holds what hides the tile's panel, and `useLitTiles.ts` lets Find and
    a bonus line replace each other. The browser remembers a closed Find through `findPanelMemory` in `GameScreenParts`. Compared with the `panels` page, run
    on the sources from the start of the phase. Browser test `e2e/sharedPlace.spec.ts`; `steadyMapPicture` can now leave parts of the screen out.
  - Different from the example page: the name of what is looked for has its icon, and the line with "Clear" stays in view while the icons scroll.
  - The full check took 4.15 of its 5 minutes, so item 11's 4.7 was load on the machine.
  - For later items, 10.2: the tribes panel still says "VP" and "Age"; Find is done. 13: the new panel is `.panel` in `FindPanel.module.css`, the chat's is
    `.chat` in `RoomChat.module.css` (also in the waiting room, which gets hide in 14); an edge takes room in the narrow column at 1280×720.
- [x] **13 Slate** [before] (small). UI2.1, FE-11. Counts in `match-pictures`.
  - Done (2026-12-27). `Slate.module.css` holds the one class `slab`; each panel takes it with `composes`, and it makes the boxes inside look carved.
    `expectReadableOnSlate` in `checkScreen` measures every text on slate. Compared with the `panels` page, run on the sources from the start of the phase.
  - The two pictures moved from `art/rock-panels/` to `public/rock-panels/`.
  - For later items, 14: `RoomChat` takes `surface`: `slate` in a match, `plain` in the waiting room; make `plain` the hide. Hide can be a class like `slab`, with
    its own `--colour-surface`, `--colour-surface-sunken` and `--colour-divider`. A shared panel sets its frame through that class only: Vite may write the class
    more than once, so a rule beside it that sets the same property can lose. `textsOnSlate.ts` finds slate by its picture's folder.
- [x] **14 Home screen** [before] (large). UI3.1, Q151.16. Replaces the `?background=` picker, committed as the owner left it (`SiteScreens.tsx`,
  `SiteScreens.module.css`). Starts measuring `home-pictures`. The rules page keeps its own look.
  - Done (2026-12-27): the 3 backgrounds, one per visit (`homePictureOfVisit.ts`, `HomeScenery.tsx`); the picker is gone; the hide (`Hide.module.css`,
    class `hide`) on every screen before a match, its chat, notices and the question to leave a saved game; `hide_panels.mjs` draws only the hide, now in
    `public/hide-panels/`; `home-pictures` is measured; `expectReadableOnPanels` in `checkScreen` measures text on slate and on hide.
  - Looked at: the lobby beside the example page on all 3 pictures (same hide, edge and colours), the account, history, waiting room and maintenance screens,
    a message on its own, and the notice in a match (slate). "Reconnecting" in the waiting room stood on the bare picture and now has a hide panel (Q170.4).
  - For later items: `npm run check` has little room left. With the owner's browser using 0.6 to 2 cores it took 5.25 and 5.44 minutes (over 5, nothing else
    failed) and once failed as `simulateMatch.test.ts` ("an attack waits for its escape", 1.1 s alone) hit its 5 seconds; the commit before the item took 4.97
    under such load. On a quiet machine, with `TEMP` and `TMP` on D:, the finished item passed in 4.31. Look at the load before looking at the code.
  - For the finisher: `chat.spec.ts` ("a chat of hundreds of messages") failed once at 2560x1440, as Home did not scroll to the first message, and then passed
    6 of 6. The cause is not known; the match's chat was not changed here. The new screenshots (`homePictures`, `waiting-room-reconnecting`) are not committed.

### The tech pictures

After the game changes (point 18). None of them needs 1 or 2.

- [x] **15 The ground for 456 pictures** [before, but see Order] (large). UI2.8, Q151.14. `cardPictureUrl.ts` serves the placeholder per card. Starts
  measuring `tech-picture-small` and `tech-picture-large`.
  - Done (2026-12-27): `art/tech-pictures/scenes.txt` holds a scene for each of the 456 techs, checked by `tools/tech-pictures/techScenes.test.ts`;
    `tech_pictures.mjs` is split up and gives the 3 approved pictures as they were (they differ from the approved files only by the compression); the
    window shows a tech's painting small and, on pointing or keyboard focus, large beside it; both budgets are measured (10 and 92 KB now).
  - **How to add a card (items 16 and 17).** Everything runs in the main folder.
    1. Read the card's 3 lines in `art/tech-pictures/scenes.txt`: `card | tech | rock | layout | main shape | around it`. The main shape is large and must
       alone tell the tech apart at 60 pixels; "around it" is small or faint. A better idea while drawing: change the line first. The test wants 3 kinds of
       rock on a card, no main shape twice, and a layout from its list.
    2. Write `art/tech-pictures/cards/<card>.mjs`, like `cards/25.mjs`. It exports `TECHS`: for each tech, by its exact name, `{ seed, draw }`. `draw` returns
       the SVG of the paint only, on 600 x 408; the rock comes from `scenes.txt`, and another `seed` gives other cracks. A file may hold only some of the
       card's techs for a while. Build it up as the approved ones are: `spray` for soft light on the rock, faint background in `<g opacity=".6">` with
       `fineLines`, the main scene in `pigment`, then hair, jewellery and paint on top in `fineLines`.
    3. The parts: `paint.mjs` (`stroke`, `fill`, `oval`, `dots`, `strokes`, `spray`, `shaded`, `pigment`, `fineLines`, `hand`, the colours `COAL`, `CREAM`,
       `BLOOD`, `BRIGHT`), `fur.mjs` (`fur`, `tufts`), `fire_and_stones.mjs` (`flame`, `blaze`, `stone`), `background.mjs` (`bison`, `stagAt`, `aurochs`,
       `villager`, `smallPerson`, `barbed`, `ground`: only ever small and faint; the main shape is drawn new for its tech). The rocks are in `rock.mjs`.
       On red clay, red and brown paint hardly shows: use black, white and yellow for the main shape. On limestone, white hardly shows.
    4. `node art/tech-pictures/draw.mjs 1 2 3` draws those cards (about 2 seconds a picture) and writes both sizes, `public/tech-pictures/large/` (1050 x 714) and
       `small/` (200 x 136), at the best quality that fits 100 and 10 KB, and the list `src/client/paintedTechs.json`, from which the game knows which techs
       have a painting. Never edit that list. Look at every large picture.
    5. `node art/tech-pictures/side_by_side.mjs <scratchpad>/all.png` puts all pictures so far side by side at 60 pixels wide, and under them the 24 pairs
       that are most alike, which it also prints with their likeness (1 is the same). Look at the picture, and redraw any two that can be mixed up.
    6. `npx prettier --write art/tech-pictures`, `npx vitest run --project engine tools/tech-pictures`, then commit the card files, the pictures and the list
       together.
  - `npm run check` passed in 4.91 minutes with a browser open (`TEMP` and `TMP` on D:); a run just before took 5.22, nothing else failing. The new tests
    take about 1 second alone.
  - For later items: a tech without a painting keeps its placeholder, so cards 25 and 26 show both until item 16. Item 18 also deletes
    `cardPictureUrl.ts`, the second half of `CardPicture.tsx`, `paintedTechs.json` and its test's use of it. No browser test covers the large picture yet, as the
    card row of a match is random; from item 16 on, or at the latest in 18, one can (keyboard and pointer, `Picture of <tech>`).
- [x] **16 The first batch** [before, but see Order] (large): cards 1 to 5, 12, 25 and 26. Then the owner looks (Waiting for the owner).
  - Done (2026-12-27): 21 new pictures beside the 3 approved ones, each looked at large and all side by side at 60 pixels wide; the most alike pair measures
    0.66 and is not mixed up by eye. Prey Respect moved from pale limestone to yellow sandstone, because Grief has a kneeling figure on limestone too.
    `e2e/techPictures.spec.ts` covers the large picture by pointing and by keyboard.
  - `npm run check` passed in 4.32 minutes (`TEMP` and `TMP` on D:). Item 18 also changes `e2e/PAINTED_CARD_IN_ROW.ts`, which reads `paintedTechs.json`.
  - **What items 17.1 to 17.12 need to know about drawing:**
    - `art/tech-pictures/shapes.mjs` is new: `limb([[x, y, width], ...], colour)` paints an arm, leg, trunk, branch or horn that gets thinner along a curve, `limbs`
      several at once, `shape` and `line` a smooth closed or open curve through points, `within(area, paint)` keeps fur or stripes inside a shape, `placed` moves,
      turns and scales a part, `around` gives points on an oval. A person or animal is quickest as 5 to 12 limbs and a head path in profile.
    - The main scene fills most of the 600 x 408, in one strong tone against the rock: black, cream or ochre-yellow on red clay; black, dark red or brown on
      limestone and yellow sandstone; black or cream on warm sandstone; cream, yellow or light rust (`#c2562f`) on dark rock. Black shows on dark rock only
      in front of a strong `spray` of ochre light (Migration, Fire Cult).
    - `pigment` eats thin paint: lines under about 6 wide break up or vanish there. Rain, spears and lashes need 7 or more; finer lines go in `fineLines`.
    - Two figures of one colour melt together, and so does an arm in front of its own body: give each its own tone, or part them with a lighter `spray`.
    - Long, thick fur strokes over a whole animal make it a hedgehog: keep them short and few, and let legs, neck and head stand clear of the body.
    - A brown that is nearly black turns green on yellow sandstone, and dark ochre leaves turn olive: use a redder brown (`#2e160e`, `#a4562c`).
    - Handprints and herds go where the main shape leaves room; look for ones that lie over it.
    - Draw a card, look at it large, correct it once or twice: most pictures needed one correction. Two or three cards fit in one look (2 columns, 700 pixels each).
- [x] **17 The other 144 cards** [before, but see Order; needs the owner's look at 16] (12 large parts). Cards:
  - [x] 17.1: 6 to 11, 13 to 18
    - Done (2026-12-27): 36 new pictures, each looked at large and all 60 side by side; the most alike pair (Egg Eating and Container, 0.76) is told apart by eye. `npm run check`: 4.77 minutes.
    - `art/tech-pictures/figures.mjs` is new and saves most of the work on people: `person({ size, skin, light, shade, pelt, mark, hair, look, isFront, hip, chest,
      head, arms, legs })` paints a whole figure from its joints, `face` a head alone. Both give `{ paint, lines }`: `paint` (or `painted([...])`) goes in `pigment`,
      `lines` (or `lined([...])`) in `fineLines`. `arms` are `[elbow, hand]`, `legs` `[knee, ankle, toe]`, the far one first.
    - Size 1 is a sitting or crouching figure about 260 high; a standing one of 240 to 280 needs 0.8 to 1, or it looks squat.
    - Hands that hold something need a dark rim round each finger (`Digging`), and so do arms crossed over a body of the same colour (`Body Language`).
    - People seen from above read best as a cloak with a round black head and dark legs (`Group`).
    - An outline of stones or dots reads only on a solid dark patch (`Planning`). Feathers on a head: a few loose plumes, not a war bonnet (`Social Image`).
  - [x] 17.2: 19 to 24, 27 to 32
    - Done (2026-12-27): 36 new pictures, each looked at large and all 96 side by side; no new pair measures above 0.75 (Harpoon and Learning Plants), and none is mixed up by eye. `npm run check`: 4.21 minutes.
    - `figures.mjs` has three more parts: `grip` is a big fist round something that runs up and down through `at` (`turn` tilts both, `flip` -1 brings the arm from the
      right, `elbow` moves the arm only), `openHand` a raised palm with its forearm, `turned` places a whole figure turned or smaller (a lying person: 90 with `flip` -1).
    - A mask over a `person` also has to cover the face in `lines` (`Medicine Man`). Arms raised in front of the head hide the face: put both hands behind it (`Burial Rites`).
    - A star picture needs a dark sky patch and its shape filled faintly, or the animal is not seen (`Astrology`). Curved marks on a crab or fruit soon look like a smile.
  - [x] 17.3: 33 to 44
    - Done (2026-12-27): 36 new pictures, each looked at large and all 132 side by side; the most alike pairs (Insect Eating and Comb, Eating Legumes and Fiber, 0.80) are told apart by eye. `npm run check`: 4.56 minutes.
    - `art/tech-pictures/crafts.mjs` is new: `rope(points, width, colour, dark)` a twisted cord and `scallop(x, y, size, turn, colour, dark)` a shell, both `{ paint, lines }`; `pointsAlong` gives points on a curve.
      `figures.mjs` is nearly full (300 lines): put new shared parts in `crafts.mjs` or a new file.
    - A hand or tool in front of something: paint each limb first about 7 wider in near-black, then in its colour (`Weaving`, `Bone Clay Cast`).
    - Embers need more dark coal than glow, or they look like a dish of food (`Fire Hardening`). An open mouth in profile is a dark wedge past the lips, with the heads apart (`Singing`).
    - `GameScreenCards.test.tsx` showed the placeholders of card 42; it now checks the three paintings. No test covers a placeholder in the game any more; item 18 deletes them.
  - [x] 17.4: 45 to 56
    - Done (2026-12-27): 36 new pictures, each looked at large and all 168 side by side; the most alike new pair (Migration and Volcanic Rock, 0.77) is told apart by eye. `npm run check`: 4.26 minutes.
    - `art/tech-pictures/small_parts.mjs` is new: `posed({ at, size, turn, look, skin, pelt, arms, legs, ... })` a small person about 100 high from its joints, with `RUNNING` and `STANDING` to spread into it;
      `rimmed(points, colour, rim, extra)` a limb with a dark edge (hands, tools, tusks); `fish(x, y, size, turn, colour, marks, flip)`.
    - Two curved lines or arrows facing each other read as an eye or lips at 60 pixels (`Tactics`), a dark ball with one spike as a bird's head (`Warclub`), streams of lava from one point as a person (`Volcanic Rock`).
    - Toes and other small round parts go in `fineLines`, or `pigment` melts them together (`Rhythm`). Falling animals must not touch one another (`Over Cliff Run`).
  - [x] 17.5: 57 to 68
    - Done (2026-12-27): 36 new pictures, each looked at large and all 204 side by side; the most alike new pair (Container and Gourd Container, 0.84) is told apart by eye. `npm run check`: 4.25 minutes.
    - `art/tech-pictures/camp_parts.mjs` is new: `hide(x, y, size, turn, colour, more)` a stretched animal skin, `hut(x, y, size, colour, light)` a pointed tent, `vat(x, y, size, clay, light, liquid)` a round tub.
      `crafts.mjs` has `mesh(area, step, width, colour)`, a net inside an area; under about 50 between the cords it hides what is behind it (`Fishing Net`).
    - A black face from the front with a light necklace looks like a toothy grin: give front faces a brown or ochre skin (`Water Rituals`, `Chiefdom`). Mud or paint beside a mouth looks like a moustache (`Hiding Scent`).
    - A body bent backwards needs its feet under it and its arms away from the ground, or it crawls (`Trance`). A row of people needs plain rock behind their heads and no fire at their feet (`Tribe`).
  - [x] 17.6: 69 to 80
    - Done (2026-12-27): 36 new pictures, each looked at large and all 240 side by side; the most alike new pair (Drying Leather and Animal Sacrifice, 0.81) is told apart by eye. `npm run check`: 4.36 minutes.
    - `art/tech-pictures/poses.mjs` is new: `inPose("sitting" | "standing" | "front" | "running" | "kneeling", { at, size, look, arms, ...looks })` is a whole `person` in a ready pose; joints are given
      from the hip as if at size 1, looking right, and `chest`, `head` or `legs` can be replaced. The feet are about 140 x size below `at`, the top of the head about 180 x size above it.
      `small_parts.mjs` has `inked(outline, colour, light, width, rim)`, a filled outline with a dark edge and light on it, and `rimmedLimbs(list, colour, rim, extra)`, several limbs with one edge
      round them all: the quickest way to a clear animal or hand (`Dog`, `Taming`).
    - A bare body from the front soon reads as a face: no closed circles on the chest and no curved line under them (`Statuette`). A wolf needs a thick neck, short ears and short legs, or it is a deer (`Spirit Guide`).
    - A small bright figure on dark rock is lost at 60 pixels; a dark one on a large yellow disc is seen (`Joy`).
  - [x] 17.7: 81 to 92
    - Done (2026-12-27): 36 new pictures, each looked at large and all 276 side by side; the most alike new pair (Comb and Cat, 0.79) is told apart by eye. `npm run check`: 4.24 minutes.
    - `art/tech-pictures/field_parts.mjs` is new: `ear(x, y, size, turn, colour, { rows, bristle, fat, step, rim })` an ear of grain standing on its lowest kernel, and `sheep(x, y, size, look, { wool, skin, curl })`
      a curly sheep about 230 wide; both `{ paint, lines }`.
    - The likeness figure misses pictures of the same subject on the same rock: Hide Tent beside Wood Hut had to become a white tent. Compare by eye with every earlier picture of the subject.
    - A smooth half-round tree crown looks like a mushroom: build it from overlapping circles (`Forest Gardening`). Bristles or straws on many overlapping ears turn to noise: only the front row has them (`Domestic Wheat`).
    - Yellow things on yellow sandstone need a strong dark `spray` behind them (`Straw Material`).
  - [x] 17.8: 93 to 104
    - Done (2026-12-27): 36 new pictures, each looked at large and all 312 side by side; the most alike new pair (Gourd Container and Beer, 0.86) is told apart by eye. `npm run check`: 4.43 minutes (a run just before took 5.15, every step 20% slower, nothing else failing).
    - `art/tech-pictures/beasts.mjs` is new: `ox`, `goat` and `steed` (a horse, or a donkey with `long: 34`), each `(x, y, size, look, { coat, light, shade, ... })` giving `{ paint, lines }`. `x, y` is the
      middle of the body; at size 1 an ox reaches about 175 to its nose and 105 down to its feet. `patches` paints spots inside the coat, `reach` sets an ox's horns.
    - A wall of ovals along a curve looks like a scaly snake: use blocks with gaps, a stone's width apart (`Dry Walling`). A flask with a loop at its neck looks like a small person (`Skin Bag`).
    - `inPose` arms raised to a tool overhead need the elbows well in front of the face (90 or more from the hip), or they cover it (`Hoe`). A round belly goes in a second `pigment` after the figure's `lines` (`Fertility Rites`).
  - [x] 17.9: 105 to 116
    - Done (2026-12-27): 36 new pictures, each looked at large and all 348 side by side; the most alike new pair (Comb and Bread, 0.83) is told apart by eye. `npm run check`: 4.52 minutes.
      Three scene lines changed: Seasonal Life is one tree with four crowns, because Different Skills already is a circle in four parts on the same rock; Arsenic Bronze has a skull in its fumes, Bronze Armor a crested helmet.
    - `art/tech-pictures/workshop_parts.mjs` is new: `bar(x, y, toX, toY, width, colour)` a straight rod with a dark edge and `box(x, y, w, h, colour, light)` a block, the two quickest parts for tools and buildings;
      `puffs(circles, colour)` a cloud, tree crown or cotton boll; `wheel(x, y, r, spokes, { wood, light })`, `molten(points)` glowing metal, `sparks`, `coals`, `bellows`. `steed` takes `near` and `far` legs (`Chariot` gallops).
    - A fish hung up needs a head with an eye and a clear tail, or it is a leaf (`Smoking Food`). Yellow `spray` over black coal turns green: use orange (`Forge`).
  - [x] 17.10: 117 to 128
    - Done (2026-12-27): 36 new pictures, each looked at large and all 384 side by side; the most alike new pair (Comb and Symbol System, 0.84) is told apart by eye. `npm run check`: 4.53 minutes.
    - `art/tech-pictures/trade_parts.mjs` is new: `townsman(x, y, size, look, { robe, trim, cap, arms, ... })` a robed person standing on `x, y`, about 230 high at size 1, for crowds, guards, priests and traders;
      `camel` (like `ox`), both `{ paint, lines }`; `sea(y, water, crest)` waves down to the lower edge, also `{ paint, lines }`; `jar` a two-handled jar, `coin`, `scales` and `sack`.
    - A figure behind a table or gate: its `lines` go in a `fineLines` of their own before the `pigment` of the table, or its belt is painted over the wood (`Administration`, `Merchant Bank`).
    - `camel` and `scales` lose their thin lines below about size 0.55. A yellow running dog is a fox: a dog is black and white with a light edge (`Dog Herding`).
  - [x] 17.11: 129 to 140
    - Done (2026-12-27): 36 new pictures, each looked at large and all 420 side by side; the most alike new pair (Comb and Clay Tablet, 0.87) is told apart by eye. `npm run check`: 4.58 minutes.
    - `art/tech-pictures/realm_parts.mjs` is new: `fighter(x, y, size, look, { tunic, trim, skin, arms, held, shield, cap, legs })` a person in a short tunic with bare legs, standing on `x, y` like `townsman`, for soldiers and workers;
      `rider(x, y, size, look, horse, { robe, arms, bend, held, cap })` a `steed` with someone on it (`...GALLOP` in `horse` makes it run, `long: 10` gives it a horse's ears); `helmet`, `roundShield`, `spearAt`, and `battlements` for walls and towers.
    - A shaved head: `hairColour` like the skin, and a `cap` with a dark line only along its outer edge, or it looks like a helmet (`Priesthood`). Three riders in a row fill the wall; four hide one another (`Cavalry`).
    - A giant in black needs a waist, arms clear of its body and no pointed ears, or it is a cat (`Terror Power`).
  - [x] 17.12: 141 to 152
    - Done (2026-12-27): 36 new pictures, each looked at large and all 456 side by side. All 456 techs have both sizes, with no file too many. The most alike pairs of the whole set
      (Comb and Clay Tablet, Symbol System and Clay Tablet, 0.87) and the most alike new one (Container and Entertainment, 0.80) are told apart by eye. No earlier picture changed.
      In `scenes.txt` 15 of the small surroundings were brought in line with what is painted; no main shape changed.
    - `npm run check`: 4.47 minutes. Three runs before it went over the 5 minutes (5.24, 5.34, 5.34) with nothing else failing; the last of them was the commit before this item, so it was not
      the new pictures: a busy browser tab took about one of the 4 cores, and the check passed once the browser was closed. Item 18 and the finisher: close the browser before a timed check.
    - Two knots or spots beside each other on a round shape look like angry eyes (`Infection Remedy`), a sun with a face like a smiley (`Religious Leader`). `person` in light skin is lost on
      warm sandstone: draw it with `rimmedLimbs` (`War Capture`).
- [x] **18 The end of the placeholders** [after] (small). Publishes the page. `RULEBOOK_PATHS.ts`, `expectedRulebookFiles.ts` (reads `.jpg` only) and
  `writeRulesPageToSite.ts` read `docs/rulebook/art/`; `tools/rulebook/` is protected.
  - Done (2026-12-27): `docs/rulebook/art/`, `cardPictureUrl.ts`, `paintedTechs.json` and the example pages are gone; `techPictures.test.ts` wants both sizes
    of every tech and nothing else. The page on claude.ai is version 1798385257-9342, with 456 small pictures (4 MB in all) and no old one; its live hashes
    are in `published.json`. `/rules/` on the site uses the pictures the game already serves, so nothing is deployed twice.
  - `npm run check`: 4.41 minutes. The browser tests of the large picture, the click targets and `/rules/` passed at the 3 sizes.
  - For later items: a version on claude.ai holds at most 512 files and one call changes at most 256, removals included; the page has 461 now, so
    changing all pictures at once takes several calls, and the page itself goes in the last one. The game's browser test is `e2e/techPictures.spec.ts`.

### Finish

Weekly usage at the start: 24 %. At the end: 63 % shown. This week allows twice the usual usage, so the 39 points count as 78 in the statistics, doubled as in phases 09 and 11 to 14.

#### Helper log

| Job | Minutes | Tokens | Tool calls | Result |
|---|---|---|---|---|
| Planner | 18 | 355,300 | 54 | done |
| Starter | 15 | 230,936 | 34 | done |
| Builder 3.1 | 14 | 188,849 | 26 | done |
| Builder 3.2 | 42 | 227,427 | 46 | done; slow while drive C: was busy |
| Builder 4 | 34 | 257,477 | 59 | done |
| Builder 1.1 | 7 | 159,368 | 20 | done; rulebook page published |
| Builder 1.2 | 13 | 247,543 | 25 | done |
| Builder 1.3 | 37 | 293,867 | 55 | done |
| Builder 2 | 25 | 257,287 | 41 | done |
| Builder 5 | 22 | 229,168 | 37 | done |
| Builder 6 | 39 | 349,537 | 77 | done |
| Builder 7.1 | 20 | 277,996 | 38 | done |
| Builder 7.2 | 23 | 260,680 | 46 | done |
| Builder 8 | 25 | 290,685 | 42 | done |
| Builder 9 | 31 | 284,226 | 50 | done |
| Builder 10.1 | 11 | 162,411 | 23 | done |
| Builder 11 | 55 | 176,372 | 108 | done |
| Builder 12 | 32 | 293,982 | 65 | done |
| Builder 10.2 | 32 | 290,342 | 70 | done |
| Builder 13 | 24 | 228,175 | 47 | done |
| Builder 14 | 15 | 238,194 | 41 | stopped by the owner; checks left |
| Builder 14, rest | 51 | 185,810 | 61 | done |
| Builder 15 | 23 | 231,530 | 40 | done |
| Builder 16 | 20 | 245,300 | 43 | done; the owner approved the pictures |
| Builder 17.1 | 18 | 218,320 | 32 | done |
| Builder 17.2 | 17 | 206,177 | 29 | done |
| Builder 17.3 | 22 | 206,618 | 38 | done |
| Builder 17.4 | 17 | 216,660 | 42 | done |
| Builder 17.5 | 14 | 190,343 | 30 | done |
| Builder 17.6 | 16 | 206,788 | 37 | done |
| Builder 17.7 | 14 | 197,127 | 28 | done |
| Builder 17.8 | 22 | 222,452 | 40 | done |
| Builder 17.9 | 15 | 204,592 | 33 | done |
| Builder 17.10 | 15 | 208,395 | 29 | done |
| Builder 17.11 | 15 | 206,687 | 27 | done |
| Builder 17.12 | 33 | 217,119 | 44 | done; three checks over 5 minutes while Chrome was busy |
| Builder 18 | 19 | 257,394 | 35 | done; rulebook page published |
| Finisher | 38 | 135,375 | 45 | done; F1 and F2 found |
| Phase reviewer | 15 | 147,407 | 87 | F4 to F8 |
| Fixer F1, F2, F5 to F8 | 15 | 220,169 | 25 | done |
| Fixer F4, ground and sample | 17 | 259,597 | 48 | partial; the owner then said yes to all 329 |
| Fixer F4.1 | 18 | 282,269 | 38 | done; the coordinator looked at the sheet |
| Fixer F4.2 | 16 | 244,876 | 38 | done; the coordinator looked at the sheet |
| Fixer F4.3 | 15 | 249,665 | 33 | done; the coordinator looked at the sheet |
| Fixer F4.4 | 17 | 267,252 | 38 | done; the coordinator looked at the sheet |
| Fixer F4.5 | 16 | 241,793 | 31 | done; the coordinator looked at the sheet |
| Fixer F4.6 | 22 | 270,525 | 43 | done; the coordinator looked at the sheet |
| Fixer F4.7 | 17 | 277,288 | 41 | done; the coordinator looked at the sheet |
| Fixer F4.8 | 18 | 245,193 | 34 | done; the coordinator looked at the sheet |
| Fixer F4.9 | 31 | 309,349 | 57 | done; the coordinator looked at the sheet and at the 95 kept pictures again |
| Fixer F4.10 | 24 | 170,485 | 35 | done; the coordinator looked at the sheet |
| Fixer F4, last edges and rulebook page | 11 | 183,321 | 37 | done; page published |
| Fixer F3 | 35 | 132,276 | 39 | done; screenshots are WebP, 57 MB |
| Releaser | 28 | 121,411 | 28 | done; GitHub run 52176668385 green |
| Deployer | 1 | 81,136 | 7 | blocked by the permission check; the coordinator merged and pushed after the owner's second yes |
| Deployer, live check | 3 | 123,094 | 25 | done; no match checked live (human check) |

#### Finisher (2026-12-27)

- `required.yaml` carries phase 16 for every entry the phase builds; `docs/enforcement.md` already names the new picture budgets and tests.
- Local: `npm run check` passed in 4.36 minutes and `npm run harness:phase-end` passed, both with `TEMP` and `TMP` in `node_modules/.cache/`.
- GitHub run 52131715539 (on `d201f1e`): **failed**. `check` passed (8.5 minutes); browser tests 1280x720 passed (13.7), 2560x1440 passed (19.0),
  1920x1080 failed (17.8; 75 passed, 1 failed, F1). Not rerun: it is a wrong result, not a time-out.
- `chat.spec.ts` "a chat of hundreds of messages" passed on GitHub and locally at the three sizes.
- Screenshots: 35 spec files, 198 tests passed locally with two workers (23.9 minutes). `harness/screens/` grows from 147 MB to 637 MB.
- The discovered Sea tile with a Plenty event shows its baskets on the water. This follows M1.5 (Sea hexes are Waterbody) and UI2.2: not a finding.

Findings:

- [x] **F1** `e2e/eventSpots.spec.ts` "a player sees each event spot's effect on the hexes of its type" fails when two of the player's units have the
  same name (TE-07): `eventHexUnit` in `e2e/eventSpotsOnHexes.ts` (line 36, and line 47 too) clicks `getByRole("button", { name: unit, exact: true })`
  in "Your units", and "Human in Shrublands" matched 2 buttons. Depends on the random setup; the same loop is on master.
  - Fixed (2026-12-27): it goes through the list by place and name (`ownUnitOn.ts`) and still checks every unit. `unitActions.spec.ts` made the same mistake and
    is fixed the same way; the phase's other browser tests pick by place or on a map of their own.
- [x] **F2** The browser job at 2560x1440 took 19.0 of its 20 minutes, above the 18 at which "Effects on formats and budgets" says to split it over
  two jobs in this phase (`.github/workflows/check.yml`, protected).
  - Fixed (2026-12-27): two jobs with Playwright's `--shard`, 38 tests each, together the same 76 as before. By the times of run 52131715539 they take about 9
    and 11 minutes, the setup included. The Deploy workflow looks only at the conclusion of the whole Check run, so the jobs' names do not matter to it.
  - For the releaser: 1920x1080 is still one job and took 17.8 minutes in that run.
- [x] **F3** The retaken screenshots grow `harness/screens/` by about 490 MB, for good once merged. The coordinator took that commit (f460009, never
  pushed) off the branch. After the other fixes: retake them in a much smaller form and record how.
  - Fixed (2026-12-27): retaken as WebP at quality 70 (Q176). `harness/screens/` goes from 147 MB to 57 MB, against 637 MB as PNG; the old PNG screenshots go in the
    same commit, and the 44 model previews stay PNG. The 33 spec files that take them and the one of the larger screen message passed with two workers: 204 tests, 25.7 minutes.
    Looked at 1280x720: the game screen, the Discoveries window with a large picture and with a mastered card, the lobby and the waiting room look right.

After the fixes of F1, F2 and F5 to F8 `npm run check` passed in 4.41 minutes, and so did the browser tests of the screens they touch.

Phase reviewer (2026-12-27, at `d234a7f`): ready after fixes. The shoreline, the tests, the protected files and the placeholders gave no findings; 16 of the
note's 18 points are met, point 7 is not (F4) and point 18 waits for the deploy.

- [x] **F4** (blocker) Tech pictures after the first batch break point 7 of the note: "No outlines", "No blue, green, purple or bright orange", "No writing or
  numbers", "as if the same hand painted it". Clearly blue, green or purple pixels cover over 1% of 145 small pictures, over 3% of 106 and over 8% of 63; none
  of the first 24 is above 0.3%. It starts at card 27 and is densest from card 61. Thick dark outlines from about card 69 (`inked`, `rimmed`, `rimmedLimbs`
  in `small_parts.mjs`, used in 82, 66 and 55 card files). Letters in Alphabet, signs in Writing, Clay Tablet and Symbol System. The owner's "yes good as
  is" was about the first batch only. The coordinator looked at a sheet of 12 and agrees.
  - Ground and sample done (2026-12-27): Swimming, Irrigation, Local Pastures, Farming, Monarchy, Luxury, Alphabet and Soldiers are redrawn. `techPictureColours.test.ts`
    measures every small picture (about 1 second in all): a colour stronger than any in the first batch, or any clear green, blue or purple, may cover at most
    0.1 % (the first batch: at most 0.04 %). `tools/tech-pictures/pictures-to-repaint.txt` names the 257 pictures over it, in the order of `scenes.txt`; the test
    fails when a picture is over it and not named, and when one is named and no longer over it. The last fixer deletes the list and lets the test want none.
  - `npm run check` fails at `harness:check` alone, on the 8 new pictures that the published rulebook page does not have yet; the steps after it (tests, sizes) were
    run by themselves and pass. All steps together take about 4.5 minutes.
  - The owner saw the sample, 16 failed and 16 good pictures and said on 2026-12-27: "Yes redraw the 329". The coordinator looks at a sheet of every part
    beside the first batch before the next part starts.
  - **How to redraw a picture.**
    1. The check sees colours only. Outlines, writing and a cartoon look are judged by eye, beside the first batch.
    2. Take the paints from `art/tech-pictures/palette.mjs`; a tint of your own only for light, shade and skin, in the same earth colours. Water is chalk waves on dark
       red or a pale stream on brown earth, leaves are brown, black or ochre, metal is grey, ochre or chalk.
    3. Do not use `inked`, `rimmed`, `rimmedLimbs`, `bar`, `box` or the ready parts with a dark edge (`ox`, `goat`, `steed`, `sheep`, `townsman`, `fighter`, `helmet`, `hut`,
       ...). Use `art/tech-pictures/patches.mjs`: `bulk` (a body from limbs, light above and shaded below), `patch` (a filled shape with light), `softly` (a soft lighter
       glow behind a figure that stands before its own tone, never a dark one), `hairs`, `bandsOn`, `ripples`, `planted`, `grass`, `farHerd`. `person` and `face`
       have no outlines.
    4. One or two big shapes in one strong tone, far limbs in a lighter brown than near ones; then white bands, fur strokes, a handprint, dots and a faint herd.
    5. `node art/tech-pictures/draw.mjs <cards>` prints each picture's share of other colours. A picture that passes leaves `pictures-to-repaint.txt`. The other techs
       of the card come out byte for byte as they were.
    6. The rulebook page shows the small pictures: it is published again once, at the end of F4, and until then `harness:check` says it is out of date.
  - **To redraw: 329 pictures**, in 9 parts. A `*` marks the 20 whose drawing is good and whose colours alone have to change.
  - [x] **F4.1** Cards 15 to 46, 36 pictures: 15 Sharing Food*, Fruit Eating; 21 Spearfishing; 22 Herbal Remedy*, Learning Plants, Mushroom Eating*;
    23 Poison Tips*; 24 Handaxe; 27 Solar Calendar*, Astrology; 29 Psychedelics; 33 Preservative, Storage Pit*; 34 War Paintings, Cave Paintings,
    Paint*; 35 Fiber; 36 Honey*, Wound Closure, Insect Eating; 37 Shiny Things, Water Sense; 38 Flute*, Singing; 39 Jewelry*; 40 Bone Clay Cast, Clay;
    42 Fire Hardening*, Cooking Food; 43 Sewing; 44 Glazing; 45 Fish Settlement, Bait, Fishing Hook; 46 Spearthrower*, Adze.
    - Done (2026-12-27). For the next parts: many `*` pictures also have a dark edge (a wider dark `limb` under a lighter one, a `stroke=` on a `fill`, a rim
      colour): take it away too. A pale thing on pale rock needs a dark patch under it (Jewelry lies on a hide), and a dark figure on dark rock a lighter skin, never
      a glow all round, which looks like an outline. Black arms with chalk bands and pale handles show best on red clay.
    - `C:/Temp/claude/s/512382133815/scratchpad/f41/go.sh <new functions file or -> <sheet.png> <cards> -- <techs>` puts new drawing functions into the card files,
      sets their imports, draws the cards and makes a sheet with each picture large and at 60 pixels.
  - [x] **F4.2** Cards 47 to 63, 39 pictures: 47 Tomahawk, Axe, Warclub; 48 Flakes; 49 Clothing, Wearing Furs, Skinning; 50 Sling*, Stone Knife, Stone
    Blade; 51 Food Chopping, Chopping Tool, Volcanic Rock; 52 Colour in Rites*, Ochre, Hematite Mine; 53 Melee Assault, Ambush; 54 Organizing, Big
    Game Hunting*; 55 Ivory, Tactics; 56 Shaman Drum, Percussions; 57 Drying Leather; 58 Chiefdom*, Chief; 59 Trance*; 60 Hierarchy*, Tribe*; 61
    Footwear, Buckskin Clothing, Raw Hide Plaster; 62 Smoking Leather, Greasing Leather, Scraping Skins; 63 Trading, Silent Barter, Value System.
    - Done (2026-12-27), with a clear open hand in Learning Plants. For the next parts: `patches.mjs` now has `fist` (a closed hand on an arm, its fingers set
      apart by tone; draw the held thing before it) and `mirrored` (a limb and its mirror image); `openHand` in `figures.mjs` has no outlines either, but `grip`
      does. Two pale hides or two pairs of hands near each other are told apart by a change of layout. No arrows, plus or equals signs: they read as writing.
    - The helper scripts of F4.1 are in `C:/Temp/claude/s/512382133815/scratchpad/f42/` too, with `all.mjs <sheet.png>` for all 456 at 60 pixels.
  - [x] **F4.3** Cards 64 to 76, 34 pictures: 64 Water Rituals, Oar, Logboat; 65 Fishing Net, Trapping; 66 Hiding Scent, Washing; 67 Portable Water*,
    Gourd Container, Rain Collecting; 68 Raft, Log Bridge, Water Crossing; 69 Cave Settling, Rock Shelters, Life on Ground; 70 Child Toys, Totem,
    Statuette; 71 Animism; 72 Scaffolding, Support Column, Copper Mine; 73 Amusement, Sense of Humor, Joy; 74 Fish Trap, Woven Basket, Tree Bark
    Basket; 75 Animal Sacrifice, Idea of Deity; 76 Stone Pickaxe, Antler Pickaxe, Crushing Tool.
    - Done (2026-12-27). Water is painted differently in each scene: a pale pool with rings, dark water with swirls, loose chalk dashes, ochre with brown streaks,
      dark red with scales, a chalk fall. For the next parts: broken upright chalk strips read as letters, so a waterfall is one pale patch with thin brown lines; a
      round crown on a trunk reads as a mushroom, so a tree gets separate clumps and forked branches. Check that heads stay inside the picture (a standing `inPose`
      at size 0.9 needs its hip at y 170 or lower). `person` puts the necklace under the head also when the head is turned down: mask it, as in Washing.
    - `C:/Temp/claude/s/512382133815/scratchpad/f43/` has the helper scripts too; `sub` in `e1.py` replaces code in a drawing whatever its line breaks.
  - The coordinator looked at all 95 later pictures that stay (2026-12-27): two break the rules and are corrected with F4.4: Hunting Rituals (71, dark outlines
    round the bison) and Net (65, pinkish ears, old parts with an edge).
  - [x] **F4.4** Cards 77 to 89, 38 pictures: 77 Dog, Taming; 78 Silver Mine, Gold Mine, Luxury Resources; 79 Gold Ornaments, Metal Working, Gold
    Nuggets; 80 Copper Jewelry, Copper Weapons, Copper Tools; 81 Domestic Grain, Planting, Forest Gardening; 82 Mobile Home, Hide Tent, Hide Boat; 83
    Home Decoration, Hearth, Water Carrying; 84 Home Culture, Straw Material, Mud Hut; 85 Shield, Mask, War Chanting; 86 Shared Ceremony, Diplomacy,
    Territory Claim; 87 Masonry, Mortar, Bricks; 88 Collective Raising, Different Skills, Gender Division; 89 Sulfur Pesticide, Cat, Pest Control.
    - Done (2026-12-27), with Hunting Rituals and Net. For the next parts: short bent cracks on blocks and stones read as signs, so stone gets dots or one long crack.
      A big head needs a neck of `bulk` under it (`face` draws none). A pale sheaf or feather on yellow rock lies on a dark cloth. Rings round a thin arm look like
      ribs: make the arm wide. Black open mouths look like snouts: paint them red with one chalk line of teeth. Copper is `RUST` with `STRAW` light and `BLOOD` shade,
      gold is `BRIGHT` with `CHALK` or `STRAW` light, stone and iron are grey (`#8d8073`).
    - `C:/Temp/claude/s/512382133815/scratchpad/f44/` has the helper scripts too; its `put.py` also replaces drawings written without braces.
  - [x] **F4.5** Cards 90 to 101, 35 pictures: 90 Domestic Wheat, Plant Breeding; 91 Linen Cloth, Linen Making, Domestic Flax; 92 Woolen Clothing,
    Wool, Sheep; 93 Poultry, Pig, Animal Breeding; 94 Horse, Pastoralism, Animal Husbandry; 95 Animal Milk, Cattle, Goat; 96 Beer, Malting Grain,
    Domestic Barley; 97 Animal Skins, Cannibalism, Warrior Culture; 98 Leather Armor, Leather Clothes, Skin Bag; 99 Hoe, Sickle, Digging Stick; 100
    Fertility Rites, Animal Labor, Plough; 101 Archery, Feather Ends, Bow and Arrow.
    - Done (2026-12-27), with the hare of Hunting Dog (77). For the next parts: `art/tech-pictures/flock.mjs` has `woolly` (a small sheep) and `grazer` (a small ox or
      goat), both without outlines, for herds and backgrounds. An even dark patch round a pale thing looks like an outline: let the dark cloth run out of the picture or
      give it another shape. Steam is `softly` outside `pigment`. Rows of small ears are too faint at 60 pixels: draw a few large ones.
    - `C:/Temp/claude/s/512382133815/scratchpad/f45/` has the helper scripts too; `sub` in `s.py` replaces code anywhere in a card file and says when it did not find it.
  - [x] **F4.6** Cards 102 to 114, 39 pictures: 102 Dry Walling, Quarry, Carving Tool; 103 Cart, Sled, Roller Logs; 104 Band, Language, Words; 105
    Chariot, Spoke, Potters Wheel; 106 Street Paving, Shovel, Roads; 107 Smoke Signals, Pipe, Smoking Food; 108 Pastry, Bread, Flour; 109 Monuments,
    Altar, Sacred Place; 110 Property, Caste System, Labor Division; 111 Cotton Cloth, Blanket, Seasonal Life; 112 Arsenic Bronze, Metal Fusion,
    Smelting; 113 Heavy Shield, Iron Weapons, Sword; 114 Meteoric Iron, Smithy, Forge.
    - Done (2026-12-27). For the next parts: `around` ends a full turn after 0, not after its start angle: give it the end too, or wheel spokes stand unevenly.
      Tools hung in a row read as letters (a hammer as T, an axe as P): hang them head down and slanted. Bands of flame are blended inside one patch with the `melt`
      filter, or they look like coloured outlines. Things lying on pale limestone need a dark slope or ground behind them. A small standing `inPose` needs its hip
      168 times its size below the top edge.
    - `C:/Temp/claude/s/512382133815/scratchpad/f46/` has the helper scripts too, unchanged.
  - [x] **F4.7** Cards 115 to 126, 34 pictures: 115 Bronze Armor, Bronze Weapons, Bronze Jewelry; 116 Bronze Tools, Bronze, Tin; 117 Iron Tools, Iron,
    Iron Ore Mine; 118 Sailboat, Shipyard, Sail; 119 Dog Herding, Herding; 120 Watering, Water Well; 121 Writing, Symbol System, Administration; 122
    Market, Grain Receipt, Granary; 123 Metal Money, Obsidian Money, Currency; 124 Water System, Cellars, Wine; 125 Palisade, Village, Hunting Camp;
    126 Stretcher, Household, Cooking Items.
    - Done (2026-12-27). For the next parts: a cobweb, a tent with a door and small Y-shaped sprouts read as letters, a ring of dots as a zero and one upright slit in a
      round thing as a one. Two round lights or two curved lines on a breastplate look like breasts: use one light and a zigzag. `lines` of a figure behind a wall or
      another figure show through it: clip them with `within`, as in Palisade. `put.py` keeps an old top-level helper when a new drawing has a local one of the same
      name: remove it by hand.
    - `C:/Temp/claude/s/512382133815/scratchpad/f47/` has the helper scripts too, unchanged.
  - [x] **F4.8** Cards 127 to 140, 39 pictures: 127 Treasury, Economic Power, Metal Coins; 128 Trade Routes, Merchant Bank, Merchant; 129 City State,
    Palace; 130 Terror Power, Warfare; 131 Mathematics, Library; 132 Strategic Point, Stone Wall, Watch Tower; 133 Dentistry, Trauma Healing,
    Trepanning; 134 Priesthood, Incense, Cleansing Space; 135 Horse Messenger, Cavalry, Horseback Riding; 136 Craftsmanship, Material Gather, Food
    Producing; 137 Bronze Sculpture, Metal Casting, Hammer; 138 Fertilizer, Altering Land, Slash-and-Burn; 139 Court, Clay Tablet, Code of Laws; 140
    Strategies, Mapping, Parchment.
    - Done (2026-12-27). For the next parts: Watch Tower (132) is a dark tower with a fire on top, so Lighthouse gets a pale tower, sea and another layout; Palace (129)
      has columns, a flat roof and a red stair, so Temple needs another front. Red and white bands make any tower a lighthouse. A dark arch behind a gate looks like
      an outline: let the gate fill the opening. Dark blobs with two points on top look like cats. `lines` of a figure behind a table show through it: clip them with
      `within`, as in Merchant Bank. `flock.mjs` now has `camel`; `gallopingHorse` is in card 135.
    - `C:/Temp/claude/s/512382133815/scratchpad/f48/` has the helper scripts too; its `put.py` also finds the drawings of `flock.mjs`.
  - [x] **F4.9** Cards 141 to 152, 35 pictures: 141 Entertainment, Festivals, Polytheism; 142 Stoneware, Kiln, Pit-Kiln; 143 Slave Market, Slavery,
    War Capture; 144 Culinary Art, Aristocracy; 145 Heroism, Literature, Philosophy; 146 Cheese, Yogurt, Dairy Products; 147 Religious Leader,
    Religious Power, Human Sacrifice; 148 Salting Leather, Salting Food, Salt Mine; 149 Torch, Bow Drill, Bonfire; 150 Lighthouse, Sea Trade, River
    Routes; 151 Temple, Engineering, Architecture; 152 Water Birth, Infection Remedy, Cleaning Wounds.
    - Done (2026-12-27). Lighthouse is a pale tower whose beam is bare rock between two patches of night, Temple has a high red gable and a golden god, Kiln is cut
      open, Bonfire is a square stack of logs. The colour check allows no exception any more, and `pictures-to-repaint.txt` is gone.
    - The old parts with outlines that no card used are gone: `beasts.mjs`, `field_parts.mjs`, `realm_parts.mjs`, `trade_parts.mjs` and `workshop_parts.mjs`, `rimmed` and
      `rimmedLimbs` in `small_parts.mjs`, and imports that no drawing used. All 456 pictures were drawn again afterwards: 455 came out byte for
      byte the same. Using Tools (10) misses one small dark stroke when it is drawn again, also with the code from before this part; its approved file is kept.
    - Pictures outside the 329 that still have a part with a dark edge, left as they are: `grip` (dark lines between the fingers) in Sharpening (20), Blowpipe and Herbal
      Mixture (23), Symbols (28), Club (32), Hafting (35) and Awl (43); `inked` (the cloaks) in Blessing Rituals (75). By eye also a dark edge of their own in Tribal
      Identity (60, the banner), Woodworking (46, the chisel), Catching Animals (53, the noose) and Pot Decorations (44, the pot).
    - `C:/Temp/claude/s/512382133815/scratchpad/f4-9.png` is the sheet. The rulebook page is still to be published.
  - [x] **F4.10** Thin dark edges in pictures that otherwise stay; the scenes do not change: Sharpening, Blowpipe, Herbal Mixture, Symbols, Club, Hafting, Awl,
    Blessing Rituals, Woodworking, Pot Decorations, Catching Animals, Tribal Identity, Dance Rituals (masks), Digging and Weaving (hands).
    - Done (2026-12-27). Hands are `fist` or `bulk`; the awl and the chisel have a light and a darker side; the pit in Digging is wider, so that it is no rim round
      the arms; the chisel's cut in Woodworking lies beside it. Symbols keeps its signs (Q175.5). `grip` and `inked` are gone. All 456 pictures were drawn again:
      only these 15 and Using Tools (10) changed, which lost its one small dark stroke and now matches its code.
    - Seen in the code and by eye, not on the list and left as they are: a dark edge of their own round the fingers in Hammerstone (24), the hand in Earthenware (40)
      and the bare trunk in Oak Bark Tanning (57); a thin brown one round the folded arms in Body Language (7). All four are corrected before the page is published (card 7 is not in the first batch).
    - `C:/Temp/claude/s/512382133815/scratchpad/f4-10.png` is the sheet. It was the last part before the page.
  - Fixed (2026-12-27): 329 pictures redrawn in 9 parts after the 8 of the sample, and 23 that stay were corrected: Hunting Rituals, Net, Hunting Dog, Using Tools, the 15 of
    F4.10 and the last four. 96 pictures are as they were. The colour check holds for all 456.
    - The last four: the fingers in Hammerstone and Earthenware and the bare trunk in Oak Bark Tanning have light and shade in place of a dark edge; so have the folded arms in
      Body Language, one paler than the other, before a browner chest. The drops in Earthenware were blue-grey and are chalk (Q175.6). `C:/Temp/claude/s/512382133815/scratchpad/f4-11.png` is the sheet.
    - The full `npm run check` is green in every step (4.51 minutes).
    - The rulebook page on claude.ai is version 1798405095-5323: 360 small pictures replaced in 3 calls, everything else as it was. The live hashes of all 461 files match
      `published.json`. Who can see it was not changed.
- [x] **F5** "Scout" and its gold tiles show when the game will refuse a scouting (FE-02, UI2.2, Q154.1): `canScout` in `UnitControls.tsx`, `scoutingChoiceOf.ts`
  (line 53) and `faceDownNeighbours.ts` ignore `unit_tapped`, `no_move_left` and `cannot_pay` of `startScouting.ts`. Seen with a tapped Warrior. Add a `scout`
  list per unit to `tileChoices` (`UnitTileChoices.ts`) from the engine's own rejections, use it in the client, test the three cases. Protocol 15 stays, as it is
  not live. `abilityPlacesOf.ts` does the same in a small way since before this phase; it can wait.
  - Fixed (2026-12-27): `tileChoices.units[].scout`, made by trying `startScouting.ts` on each neighbour; the button and the gold tiles come from it alone
    (Q174.1), and `faceDownNeighbours.ts` is gone. Tests cover the three refusals and the button. `abilityPlacesOf.ts` is left as it is.
- [x] **F6** Decisions in `open-questions.md` without a line under For the owner's approval: Q158.3 (domesticating a face-down hex is now always refused: a
  changed rule), Q151.2, Q151.6, Q151.13, Q151.18, Q151.19, Q154.2, Q155.2, Q155.4, Q169.4, Q171.4 (out of date since item 18) and Q173.3.
  - Fixed (2026-12-27): a line for each of the 12.
- [x] **F7** `tools/tech-pictures/` is not in `kit.json` `protectedPaths`, though the picture budgets read its `TECH_PICTURES_FOLDER.ts` (WF-20). Add it, with a line for
  the owner's approval.
  - Fixed (2026-12-27).
- [x] **F8** `decisions.md` (D2, line 24) still says the pictures of `docs/rulebook/art/` may be used; say that phase 16 replaced them.
  - Fixed (2026-12-27).

## Report

Written by the releaser (2026-12-27).

### What was built

- **The shore is discovered.** You see a face-down tile only next to a face-up one, so the outline of the island appears tile by tile.
- **Scouting in steps.** Uncover one tile, then another, then move your unit onto one of them or stay.
- **Everything is chosen on the map.** Moving, scouting, attacking, creating, building and the rest: the possible tiles glow and you click
  one. No screen lists tiles by number; a tile is named by what is on it.
- **A new look.** Sea, fog and shore on the map, drawn storms, animals and baskets on event tiles, painted icons, slate panels in a
  match and pale hide on the screens before it, with 3 background pictures.
- **Clearer panels.** The stats panel shows the most important things first, board actions say what they give, an icon stands before
  every stat, and Find, the chat, the selected tile and "Your tile bonuses" share one place.
- **A cave painting for each of the 456 techs**, small on the card and large when you point at it. The old card pictures are gone.

### What to try after the deploy

Open the home screen twice (another picture at a new visit). Start a match: it opens near your own tribe, with fog around it. Scout, move,
create and build by clicking tiles. Use Find and the chat under the tribes panel, and click a line of "Your tile bonuses". Point at a tech
to see its painting large.

**Matches and saved games from before the deploy close and cannot be continued.** Accounts and match histories stay. Open pages ask to be
reloaded.

### Differences from the plan

- The tech pictures of parts 17.1 to 17.12 first came out against your style rules: outlines, blue, green and purple, and some letters.
  337 pictures were redrawn and 23 others corrected, and a new check fails when a picture uses colours outside the cave paints. The check
  sees colours only; outlines and writing were judged by eye. Symbols keeps its cave signs, since they are the tech itself (Q175.5).
- The screenshots of the browser tests are saved in a smaller picture format (WebP): the folder is 57 MB, instead of 637 MB in the old
  format (147 MB before this phase).
- The browser tests of the largest screen size run in two jobs, since one job came too close to its time limit.
- Point 18 of your note (the order of the work) ends only with the deploy.

### Decisions

All are under **For the owner's approval** above, the protected changes included. One is **hard to undo**: the way a match is saved changes
(Q151.1), which is why running matches close. One rule works differently in a way you might notice: a tile you have not discovered can no
longer be domesticated (Q158.3).

### The review

The review found the work ready after fixes; 16 of the note's 18 points were met.

| Finding | What it was | What happened |
|---|---|---|
| F1 | A browser test failed when two units had the same name. | Fixed. |
| F2 | A browser job took 19 of its 20 minutes. | Split in two jobs. |
| F3 | The new screenshots made the repository about 490 MB larger. | Retaken as WebP. |
| F4 | Many tech pictures broke your style rules. | 337 redrawn, 23 corrected, colour check added. |
| F5 | "Scout" showed when the game would refuse it. | Fixed. |
| F6 | 12 decisions had no line for your approval. | Added. |
| F7 | The folder of the picture checks was not protected. | Protected. |
| F8 | An old decision still allowed the old card pictures. | Corrected. |

### Checks

Before the push: the full check passed in 4.46 minutes (budget 5), and the long end-of-phase run passed. The result of GitHub's check is in
the run for the pushed commit. A chat test ("a chat of hundreds of messages") failed once on this computer earlier and then passed 6 times
in a row; the cause is not known.

**Deployed** (2026-12-28): merge 3f3821f, Deploy run 52179603932 green. The live site serves the new bundle; the home
screen (another background at the next visit), the log-in, sign-up, forgotten-password, privacy and rules pages open
without errors, the rules page shows all 456 tech pictures, and the sea, event and sample tech pictures are served.
Not tried on the live site: a match (fog, scouting on the map), the waiting room and the large tech picture in
Discoveries, since creating a room asks for the human check, which automated browsers are not to get past. "What to
try after the deploy" above is for a person. Point 18 of the note is met with this deploy.
