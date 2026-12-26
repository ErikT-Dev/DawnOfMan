# Phase 16: Map, panels and tech pictures

Status: approved

## Goal

The owner's 18 points of 2026-12-26 (`docs/feedback-notes/2026.12.26 - ready.txt`) are in the
game: a shoreline players discover, scouting step by step, every tile chosen on the map, a new
look for the map, the panels and the home screen, a stats panel that shows the most important
things first, and a cave painting for each of the 456 techs.

## Covers

- `units.md`: U6.1–U6.5. `map.md`: M3.1–M3.3. `visibility.md`: V2.1. Their new wording is under
  Waiting for the owner until the rulebook page may be published.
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
`techs/`; `home/` shows its lists only with `npm run dev` running). Copy their look and rebuild it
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

- Q151.1 (**hard to undo**): the way a match is saved changes, because a scouting can be halfway. Running matches and saved
  games from before the deploy close and cannot be continued; accounts and match histories stay. Option: keep them, with replays
  of those matches no longer exact. Shows up once, at the deploy.
- Q151.3: each click of a scouting is sent and saved on its own, so a scouting counts as 3 of the 2,000 actions a day. Option: count
  it as one. Shows up nowhere in normal play.
- Q151.4 (spec U6.2): while a scouting is under way nothing else can be done, ending the turn included. Option: allow other actions
  in between. Shows up when a player tries.
- Q151.5 (spec U6.5): the craft and what techs give for scouting come with the first tile, and the last step always shows, also when
  the unit can enter neither tile. Option: give them at the end. Shows up in the stats panel.
- Q151.7 (spec RM8.8, new): an action aimed into the fog is refused in the same words over land and over sea. Option: none that keeps the
  shoreline hidden. Shows up only to someone who sends made-up messages.
- Q151.8 (spec UI2.2): attacking and recovering a tile are chosen on the map too, as the note asks for "every choice of a tile".
  An escaping unit's player clicks the tile where it ends up; where several ways lead there the game takes the first free one.
  Option: click every tile of the way. Shows up on the game screen.
- Q151.20 (spec UI2.2): the last step of a scouting needs a click on the tile and one on its button, as your point 6 says ("only uncovering
  is a single click"); on the test page one click moves the unit. Option: one click. Shows up in every scouting.
- Q151.9 (spec M3.1): a bonus such as "connected to Waterbody" counts only discovered tiles. Today an undiscovered neighbour counts, and the green
  number on a tile gives away what lies next to it. Option: count it when foraging but hide the number. Shows up on tiles at the edge of the fog.
- Q151.10 (spec UI2.2): the starting view has the same zoom in every match, centred on the player's own two tiles. Point 4 asks for one view
  for every match, point 10 for a view of the player's own units; their distance from the centre is the same in every match, so the view gives nothing away.
  Option: start in the middle of the fog. Shows up when a match opens.
- Q151.11: the new screen rules are written into the existing rules of `screens.md`, whose way of checking you approved. Option: new rule
  numbers, each with its own approval. Shows up in the spec.
- Q151.12, protected (WF-04), `harness/required.yaml`: 29 new scenarios, 1 invariant and 4 budgets of this phase. **Six names leave the list**
  when their replacements are built (the table under Required scenarios). Option: none, since the new rules contradict them.
- Q151.14: four new budgets: 300 KB of pictures for the home screen, 700 KB for a match, 10 KB for a small and 100 KB for a large tech picture. Option:
  larger pictures, which load more slowly. Shows up in the harness report.
- Q151.15: the pictures are drawn in a first batch of 24 and 12 batches of 36. Option: smaller batches, which take longer. Shows up in the
  order of the work.
- Q151.16: a visit to the home screen lasts as long as its browser tab; a reload keeps the picture. Option: a new picture at every reload. Shows up on
  the home screen.
- Q151.17: clicking a line of "Your tile bonuses" replaces what was chosen in Find, and choosing in Find replaces the line. Option: light up both.
  Shows up on the map.

## Waiting for the owner

- [ ] **The go-ahead to publish the rulebook page again** (claude.ai, "Dawn of Man rules"), for this whole phase: with the new
  rules (item 1), the new icons (item 10) and the tech pictures (item 18). Guests from outside can open the page, so Claude does not
  publish it without the owner's word. The check fails as soon as the spec and the published page differ, so the rules below are
  decided (Q151) but not yet in the spec. **Needed before item 1 is built;** items 3, 5, 6, 13 and 14 can go on without it. Step for the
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
- [ ] **A look at the first batch of tech pictures** (item 16), before the other 432 are drawn. Not needed until item 16 is done; Claude sends a
  notification with the pictures, large and at card size. Step for the owner: say "the pictures are good", or what to change. Check: the
  owner says so.

## Progress

Written by the starter.

## Report

Written by the releaser.
