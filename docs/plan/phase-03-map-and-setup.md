# Phase 03: Map and setup

Status: done

## Goal

Every match is set up as the spec says: a new island from the seed, face-down hexes, the start
hexes, the tribes' starting values, the decks and the event spots, and the turn order drawn at
random. Players explore the island by scouting, and each sees only what they may.

## Covers

- `map.md`: M1.1–M1.6, M2.1–M2.3, M3.1–M3.3.
- `setup.md`: S1.1–S1.2, S2.1–S2.5, S3.1, S4.1–S4.3.
- `visibility.md`: V1.1–V1.2, V2.1–V2.3.
- `units.md`: U6.1–U6.5 (scouting, brought forward from phase 05 so the island can be explored).
- `rooms.md`: RM1.13 (turn order and colours drawn at random).
- In part: T3.2 (the morning refills Action and Influence; the rest in 04), TB6.2 (scouting
  gives craft; craft is shown, its use comes in 04).
- The site's browser tab icon (D14): a spec rule for it is written first, on the record.

## Builds

1. The island maker (S2): pockets of land types, the Mountain Belt range, the Sea bays, the
   ring of sea as scenery, and start hexes at the distances of S2.4 for 2, 3 and 4 players.
2. Setup: turn order and colours (S1.2, RM1.13), starting values (S3.1), the 7 age decks and the
   card row (S4.1, S4.2), the event deck and spots (S4.3).
3. Face-down hexes in the state and in `viewFor` (M3, V2.1): the view gives only the position of
   a face-down hex, never its number, land or forage type. Hidden deck orders and the seed stay
   on the server (V2.2, V2.3).
4. Scouting (U6), with its costs paid from the starting Food, Action and Influence.
5. The placeholder game screen: face-down hexes drawn as the island's outline (M3.3), a Scout
   action on a selected unit, the tribe's Food, Action, Influence and craft, the card row's
   card numbers and the 3 event spots shown as text, and the turn order with colours.
6. Rooms of 3 and 4 players, chosen when the room is created (the full room rules come in 10).
7. The site's tab icon (D14): a new vector drawing of the settlement's tent, in the style of the
   game screen design's icons (D11; reference `docs/design/map/settlements.jpg`), as an SVG
   favicon with a PNG fallback, linked from `index.html`. A spec rule for it goes into
   `harness/spec/screens.md` in a `HARNESS:` commit first (WF-03, WF-05). The icon is a line
   under For the owner's approval with a picture of it at tab size and larger: the owner
   confirms it before the deploy, and a rejected icon is redrawn before anything deploys.

## Required scenarios

- `harness/scenarios/map.yaml`: every scenario.
- `harness/scenarios/setup.yaml`: every scenario.
- `harness/scenarios/visibility.yaml`: every scenario.
- `harness/scenarios/scouting.yaml`: every scenario.

**Measured from this phase:** invariants `face-up-stays-face-up`, `discovery-cards-conserved`,
`card-row-valid`, `event-cards-conserved`.

## What the owner can try

Create a room for 2, 3 or 4 players: every match has a new island, seen at first only as its
outline and each player's start hexes. Scouting turns up hexes next to a unit, which can then
move onto them. A second player sees the same face-up hexes and nothing of the face-down ones
(the browser's developer tools show no hidden hex either). The browser tab shows the site's
tent icon.

## Known gaps

- Food is only spent: no foraging and no feeding until 04 and 05, so a tribe can scout about 3
  times in the match.
- Mountain Belt and Sea can never be entered for now; the rest of M4 (crossing the sea,
  Mountain and Waterbody steps, boats) comes in 05.
- Tapped units are shown but not yet stopped from moving or scouting (U3.2, phase 05).
- The card row and event spots are shown as numbers and names; taking cards comes in 06, events
  take effect in 07.
- The map is in flat colours (14).

## Exit criteria

Everything in `kit/process/plan.md` "What every phase must meet", and:

- The simulator makes 1,000 islands for each player count, and every one meets S2.1–S2.5.

## For the owner's approval

Written by the helpers.

- Q45.2 (approved 2026-12-12): **hard to undo.** The saved format changes (the island with face-down hexes, the
  decks, the card row, the event spots and the tribe's board): `SAVE_SCHEMA_VERSION` and
  `PROTOCOL_VERSION` rise, and rooms saved by phase 02 on the live site close themselves on
  load (AR-09). Options: a migration of phase 02 saves (their placeholder island cannot become
  a new island). Shows up in item 3.
- Q45.1 (approved 2026-12-12): the tab icon's rule UI3.2 is covered by a coverage exception (a browser test checks the
  icon links load; the owner confirms the drawing), approved by the owner early so the check
  stays green; see Waiting for the owner. Options: an unapproved exception (check red until the
  approval), a site scenario (the site driver serves no built client). Shows up in item 7.
- Q45.3 (approved 2026-12-12): the tribe's whole board (Health, resources, experience, marked boxes, held cards and
  their discovered techs, besides Food, Action, Influence and craft) is in the state and the
  view now, because the required V1.1 scenario checks it; only scouting and the morning change
  it in this phase. Options: none that lets the scenario pass. Shows up in item 2.1.
- Q45.4 (approved 2026-12-12): "Scouting +1 hex" (U6.4) comes with techs in phase 06, where its scenario is; phase 03
  scouts 2 hexes. Shows up in item 4.
- Q45.5 (approved 2026-12-12): the view shows the number of cards left in the event deck and in each discovery deck,
  never their cards or order (V2.2); the scenario's `event_deck: hidden` is read that way.
  Shows up in item 2.2.
- Q45.6 (approved 2026-12-12): the turn order is drawn by the engine's setup from the match seed, with the island,
  the decks and the events, instead of by the room (S1.2, RM1.13, AR-07). Options: keep the
  draw in the room. Shows up in item 2.1.
- Q46 (approved 2026-12-12): how the island test measures S2.1 and S2.2: no gaps = every place off the island
  reaches the open sea; about as wide as tall = width to height 0.8 to 1.25; uneven coast =
  coast hexes at 3 or more distances from the centre; pockets spread = every land type's hexes
  reach at least 5 apart; Mountain Belt on any two neighbouring inland hexes, Sea on any 4
  coast hexes. Options: other numbers, or numbers written into the spec. Shows up in item 1.1
  (`createIsland.test.ts`).
- Q47 (approved 2026-12-12): start hexes come from a fixed list of every valid layout (50 for 2 players, 1 for 3, 5
  for 4), turned and mirrored at random per match; "the same list of numbers" is read strictly
  (per start hex, which also meets the looser reading). Options: the looser reading (more
  layouts for 3 players), a search on each island. Shows up in item 1.2 (`START_LAYOUTS.ts`).
- Q48 (approved 2026-12-12): the tribe's board and the turn order (item 2.1): `createMatch(players, seed)` draws the
  turn order and returns it to the room, which seats the accounts in that order; colours stay
  tied to seats (`PLAYER_COLOURS` moved to `src/shared/`). `PROTOCOL_VERSION` and
  `SAVE_SCHEMA_VERSION` rise to 2 in this item (the change of Q45.2, **hard to undo**). A given
  `resources` is the whole pool; tapped units are in the state and view, refused moves come in
  05. Options: in Q48. Shows up in item 2.1.
- Protected (WF-04), item 2.1: the game driver's files `tools/harness/GAME_DRIVER.ts` (given
  `seed`), `GIVEN_MATCH_SCHEMA.ts` (the tribe's board values, `tapped`, `seed`),
  `tribesForThen.ts` (then the tribe's board values) and `unhandledGameGivenValues.ts` (the new
  given fields), so the setup and visibility scenarios can run. No check was loosened.
- Q49 (approved 2026-12-12): the decks, the card row and the event spots (item 2.2): the card data in the engine
  (card numbers and tech names, checked against `data/cards.yaml`); the event cards kept as their
  types; decks dealt after the turn order (item 3 puts the island before them); the view shows
  the deck in play, cards taken, card row, discards, the 3 event cards and the cards left per
  deck, never deck cards or the seed; given cards are taken out of the decks. No new
  `PROTOCOL_VERSION` (Q48.2). Options: in Q49. Shows up in item 2.2.
- Protected (WF-04), item 2.2: the game driver's `GAME_DRIVER.ts` (given `card_row`, `discards`,
  `events`; then `deck_in_play`, `cards_taken`, `decks`), `GIVEN_MATCH_SCHEMA.ts` (those given
  fields), `startGameSession.ts` and `viewsForThen.ts` (reading them, and view `card_row`,
  `discards`, `events`, `event_deck`, `seed`), and the new `decksForThen.ts`, so the deck
  scenarios of `setup.yaml` and `visibility.yaml` can run. No check was loosened.
- Q50 (approved 2026-12-12): face-down hexes and the new island (item 3): a view hex is `face_up` (place, number,
  land) or `face_down` (place only); the island maker turns the start hexes face up and the
  Humans stand on them; until items 4 and 5.1 the screen draws and offers moves only on face-up
  hexes and the bot moves only onto them, so the browser test that moves a Human fails until 5.2;
  the room's tests use an ended turn as their accepted action. No new `PROTOCOL_VERSION`
  (Q48.2). Options: in Q50. Shows up in item 3.
- Protected (WF-04), item 3: the game driver's `viewsForThen.ts` (then `view` `hexes`) and the
  new `hexesForThen.ts` (a face-down hex's number, land and forage read `hidden`), so the
  face-down scenario of `map.yaml` can run. No check was loosened.
- Q51 (approved 2026-12-12): scouting (item 4): the forage type of every hex in the state, the save and a face-up view
  hex; which reason code answers which wrong choice (a second hex not next to the first is
  `invalid_choice`, as the scenario says); a `scout` message turns up 1 to 6 hexes so U6.4 needs
  no new shape; the morning refills Influence; the bot scouts. No new `PROTOCOL_VERSION` (Q48.2).
  Options: in Q51. Shows up in item 4.
- Q52 (approved 2026-12-12): the tab icon (item 7): rule UI3.2 and its exception, approved by the owner on
  2026-12-12; the owner already confirmed the drawing (the plain tent, drawn in Blender) on
  2026-12-12; it is served unchanged as `public/favicon.svg`, with a 32 x 32 px PNG fallback.
  Picture at tab size (16 and 32 px) and larger: `docs/design/tab-icon.png`. Options: a larger
  PNG or a `.ico` file. Shows up in item 7.
- Q53 (approved 2026-12-12): the view lists the hexes by place (q, then r) instead of in the state's order, so the
  order of the list tells nothing about face-down hexes (fix of review finding R1, V2.1,
  MP-02); the leak check now reports a view whose hexes are not listed by place. Options:
  sorting the state's hexes by place in `createIsland` (a `given` state could still leak by its
  order). No new `PROTOCOL_VERSION`: the message shape is unchanged. Shows up in the fixes.
- Protected (WF-04), item 4: the game driver's `GAME_DRIVER.ts` (step `scout`, then `hexes`),
  `GAME_STEP_SCHEMA.ts` and `clientMessageForStep.ts` (the scout step's `unit`, `reveal`,
  `move_to`), `hexesForThen.ts`, `viewsForThen.ts` and `startGameSession.ts` (hexes read from
  the state and from views, with their forage type), and `createHarnessSetup.test.ts` (its example
  of a step no driver handles was `scout`, now `forage`), so the scouting scenarios and map scenario 4
  can run. No check was loosened.

## Waiting for the owner

Written by the starter. Needed only by item 7 (the tab icon); every other item goes on without
it.

1. [x] (2026-12-12, the owner answered "approved") **Approve the coverage exception for the tab icon's rule** (Q45.1, D14). Phase 03 adds the
   rule **UI3.2** to `harness/spec/screens.md`: "The site's browser tab shows the site's icon, a
   tent drawn in the game screen's icon style (D11, D14), as an SVG with a PNG fallback." No
   scenario can see a tab icon, so the rule is checked another way, by this exception in
   `harness/coverage-exceptions.yaml`:
   `rule: UI3.2, kind: instead, how: "A browser test checks that the page links the SVG icon and
   the PNG fallback and that both load; the owner confirms the drawing, shown at tab size and
   larger, with the phase's approval."`
   The harness check counts an exception only once you have approved it, so the rule waits for
   your answer. Steps: tell Claude "approved" (or what to change) for this exception. This is
   not the approval of the drawing itself, which you see before the deploy.
   Claude checks: the owner says so; Claude then writes the exception with the date of your
   answer in its `approved` field.

## Progress

Written by the starter. For every builder: Q45 (`open-questions.md`) settles this phase's open
points; read it first. Rule ids are spec rules in `harness/spec/`. Each new dependency gets a
line in `open-questions.md` (WF-09) and under For the owner's approval; each changed protected
file too (WF-04): the game driver and its files in `tools/harness/`, `tools/harness/
runProjectChecks.ts`, the check configs and the `package.json` scripts `check` runs are
protected (the simulator in `tools/simulator/` is not, Q44.1). The kit's runner
(`kit/tools/harness-runner/`) is never changed. Phase 02's Progress notes describe the engine,
the room, the drivers, the store and the screen this phase extends (`createMatch`,
`createStateFromGiven`, `apply`, `viewFor`, `handleRoomMessage`, `startRoomMatch`,
`GAME_DRIVER.ts`, `GameStore`, `GameScreen`); read the "For later items" lines there for the
item you build. Order: 1.1, 1.2, 2.1, 2.2, 3, 4, 5.1, 5.2, 6; 7 when the owner has approved its
exception (Waiting for the owner 1), at the latest before 5.2's browser tests are final.

- [x] **1.1 The island maker: shape and land pockets** (large). A pure function in `src/rules/`
  that makes the island from a seeded RNG (`createSeededRng`): all 84 hexes of `HEXES` around a
  centre, one piece with no gaps, about as wide as tall, an uneven coast (S2.1); each of the 8
  land types in 2 to 4 pockets of 1 to 5 neighbouring hexes, spread over the island, no two
  pockets of one type touching, hexes placed at random within their type (S2.2; the types have 9
  or 10 hexes each); the 2 Mountain Belt hexes neighbours and neither touching the open sea, each
  of the 4 Sea hexes touching the open sea (S2.3). Covers S2.1, S2.2, S2.3, M1.1, M1.6, M2.1 to
  M2.3. The approved coverage exceptions of S2.1 to S2.3 (`harness/coverage-exceptions.yaml`)
  name the check: an engine test that builds the island from 1,000 seeds and checks every
  condition (the phase's exit criterion counts 1,000 per player count; item 1.2 adds the start
  hexes to the same test). Keep it fast enough for `npm run check` (aim under 10 seconds for
  3,000 islands). Reuse `hexDistance`, `HEXES`, the hex coordinates of `HARNESS.md` and the
  client's `hexNeighbours` idea (the client's copy cannot be imported, AR-01: write the
  engine's own). Not yet used by `createMatch` (item 3).
  Done: `createIsland(rng)` returns the 84 hexes as face-down `MapHex`es in hex number order;
  `createIslandShape` (shape from random coast waves, no trigonometry, so replays are exact),
  `placeLandPockets` (pockets grown from the most constrained free hex, retried on a dead end),
  new helpers `hexNeighbours`, `shuffled`, `pickAtRandom`, `ISLAND_CENTRE`, `PlacedLand`. Test
  `createIsland.test.ts`: 1,000 seeds, about 2 s to build them and 1.5 s to check. Q46 records
  how the test reads the spec's words. For later items: 1.2 must keep the start hexes on land
  that is not Mountain Belt or Sea; the shape reaches at most 7 hexes from the centre and has
  hexes 4 and 5 out in most directions but not all, so pass the start places in (for example
  as places the shape must hold and the Mountain Belt and Sea must avoid) rather than hoping;
  `shuffled` and `pickAtRandom` are there for the turn order and the decks (2.1, 2.2).
- [x] **1.2 The island maker: start hexes** (large). Start hexes for 2, 3 and 4 players (S2.4):
  never Mountain Belt or Sea, one 4 and one 5 hexes from the centre, a player's two 7 apart, at
  least 3 from every other player's, and the same list of distances to the other players' start
  hexes for every player. Q9 checked that such starts exist for every player count. One way:
  find valid start layouts per player count once (a search in a test or tool), keep them as a
  constant, and per match turn and mirror one at random and build the island around it (item
  1.1 must then keep those places on land that is not Mountain Belt or Sea); any other way that
  meets S2.4 for every seed is fine. The 1,000-seed test checks S2.4 for 2, 3 and 4 players
  (approved exception of S2.4). S2.5 (start hexes face up with a [Human] on each) is item 3.
  Done: `createIsland(players, rng)` now returns `{ hexes, startHexes }` (`Island`), with
  `startHexes[n]` the pair `[4 from the centre, 5 from the centre]` of the n-th seat in
  layout order; `drawStartLayout` picks one of `START_LAYOUTS` (Q47) and turns and mirrors it;
  `createIslandShape(rng, mustHold)` always holds the start places; Mountain Belt and Sea avoid
  them. The test builds 1,000 islands per player count (3,000) and checks S2.1 to S2.4 on all,
  about 6 s to build and 1 s to check (the test's own hex helpers are cached). For later items:
  item 3 places the [Human]s on `startHexes` (seat order is the layout's; the turn order draw of
  2.1 decides which seat plays first) and calls `createIsland` with the match's player count.
- [x] **2.1 Setup: the tribe's starting values and board, and the turn order** (large). The
  tribe in the state gets every value of S3.1 (Food 3 and limit 6, Health 8 and limit 8,
  resource pool with 1 Production and limit 6 (T2.1), Action count 2, Influence count 1 and the
  Influence left, Strength 0, upkeep level 0, experience 0, craft 0, 3 exhaustion counters,
  victory points 0, age 0, no home terrain) and the board fields the V1.1 scenario names (marked
  boxes, held cards with their discovered techs, unlocked abilities for `given.unlocked` of
  map.yaml) (Q45.3); the view shows them all (TB8.1, V1.1); `createStateFromGiven` and the game
  driver's `given`/`then` take them (`food`, `health`, `resources`, `experience`, `craft`,
  `marked_boxes`, `cards`, `unlocked`, `action_count`, `influence_count`, `influence`, the
  limits, `upkeep_level`, `age`, `victory_points`, `strength`). The turn order draw moves into
  `createMatch(players, seed)` (Q45.6, S1.2, RM1.13): the room passes its accounts in joining
  order and the seed, the setup returns the seats; colours follow turn order (PLAYER_COLOURS).
  An engine test starts matches from many seeds and checks every turn order occurs (approved
  exception of RM1.13). The driver's `given.players` and `given.seed` make a match through
  `createMatch`. Covers S1.1, S1.2, S3.1, T2.1, V1.1, TB8.1 in part, RM1.13. Scenarios: every
  scenario of `setup.yaml` except the deck one (2.2), "Every player sees the whole board of
  every other tribe" (`visibility.yaml`). Until item 3, `createMatch` keeps the placeholder
  island.
  Done: `createMatch(players, seed)` returns `{ state, turnOrder }` (`MatchStart`): the turn
  order is drawn first from `createSeededRng(seed)` with `shuffled`; `startRoomMatch` seats
  `accounts[turnOrder[i]]` on seat i + 1. `Tribe` is `TribeView` with engine units; starting
  values in `TRIBE_START` (S3.1); `tribeFromGiven` applies `given`; `viewFor` shows the whole
  tribe; `TRIBE_VIEW_SCHEMA` (shared) checks the view and the saved state. Units have
  `isTapped`. `PROTOCOL_VERSION` and `SAVE_SCHEMA_VERSION` are 2 (Q48.2). Engine tests: every
  turn order occurs over 400 seeds for 2, 3 and 4 players, colours follow seats (RM1.13's
  exception). The driver takes `given.seed`; the replay check (`replayMatch`) now takes the
  seed. Differs from the phase file: nothing.
  For later items: `createMatch` draws from one `rng` in the order turn order, then island and
  decks (2.2 and 3 continue the same `rng` after `shuffled`); do not raise `PROTOCOL_VERSION`
  or `SAVE_SCHEMA_VERSION` again in this phase (Q48.2); 2.2 should check held cards' tech names
  against its card data (Q48.7); test views use `sampleTribe` (`src/shared/testing/`); the
  driver's then `tribes` fields are listed in `tribesForThen.ts` and the given ones in
  `GIVEN_MATCH_SCHEMA.ts` and `unhandledGameGivenValues.ts`. The morning still refills only
  Action (Influence is item 4).
- [x] **2.2 Setup: decks, card row and event spots** (large). From `harness/spec/data/cards.yaml`
  (152 cards): 7 age decks each shuffled on its own, the age 0 deck in play, its top 3 face up as
  the card row (S4.1, S4.2); the 24 event cards of E2.1 (5 Empty) shuffled, the top 3 in the 3
  spots, 21 in the event deck (S4.3); all drawn from the match seed after the turn order and the
  island (Q45.6). The view shows the card row, the discards, the 3 event cards, the deck in play
  and the number of cards left in each deck and in the event deck, never deck cards or their
  order, nor the seed (V1.2, TB8.2, V2.2, V2.3, Q45.5). The driver takes `given.card_row`,
  `discards`, `events` and `then`/`view` `deck_in_play`, `cards_taken`, `decks`, `event_deck`,
  `seed`. Scenarios: "The age 0 deck is in play with its top 3 cards in the card row"
  (`setup.yaml`) and the other three of `visibility.yaml`. Invariants `discovery-cards-conserved`,
  `card-row-valid`, `event-cards-conserved` get checks in `tools/simulator/` and their ids in
  `MEASURED_INVARIANTS.ts` (Q44 "For later items"). The approved exception of S4.3 names an
  engine test: 3 face up, 21 in the deck, an order that changes with the seed. The leak test
  (`views-hide-hidden-information`) also looks for deck cards and their order.
  Done: `dealCards(rng)` (called by `createMatch` after the turn order) deals the 7 decks
  (`DISCOVERY_DECKS`, from `AGE_0_CARDS` to `AGE_6_CARDS`, data test against `cards.yaml`) and
  the event cards (`EVENT_CARDS`, shared); `GameState` gains `decks` (by age, top first),
  `deckInPlay`, `cardRow`, `discards`, `cardsTaken`, `events`, `eventDeck`; `PlayerView` gains
  `deckInPlay`, `cardsTaken`, `cardRow`, `discards`, `decksLeft`, `events`, `eventDeckLeft`
  (both schemas too; `sampleCardsView` in `src/shared/testing/` for test views).
  `cardsFromGiven` applies given `cardRow`, `discards`, `events` and held cards, keeping every
  card in one place, and checks held cards' techs (Q48.7). Engine test `dealCards.test.ts`
  (S4.3's exception); simulator `findCardProblems.ts` for the three invariants, now in
  `MEASURED_INVARIANTS`; `findLeaks` also looks for deck cards and deck orders. Q49 records the
  readings. Differs from the phase file: nothing.
  For later items: item 3 must call `createIsland` between the turn order and `dealCards` in
  `createMatch` (Q45.6 order); a new view field needs `findViewProblems`' `openInformation` too;
  the event discards (E1.3) and taking cards (D2) come in 06 and 07, and `then` `decks` already
  reads card lists.
- [x] **3 Face-down hexes and the new island in every match** (large). `createMatch` uses the
  island maker (1.1, 1.2) instead of `PLACEHOLDER_ISLAND` and `PLACEHOLDER_START_HEXES` (delete
  them when unused), every hex face down except the start hexes, a [Human] on each start hex
  (S2.5, M3.1). `viewFor` gives a face-down hex only its position: no hex number, land, food or
  extra type or forage type (M3.3, V2.1); `HexView` and its schema change, `PROTOCOL_VERSION`
  and `SAVE_SCHEMA_VERSION` rise (Q45.2, **hard to undo**: the owner gets a notification when it
  lands). Moving onto a face-down hex is `hex_face_down`, off the island `cannot_enter`
  (M1.6). The leak test treats a face-down hex's number, land and forage as hidden (MP-09); the
  invariant `face-up-stays-face-up` gets a check in `tools/simulator/`; `units-on-face-up-hexes`
  now has face-down hexes to test. Replay from seed and action log stays exact (MP-07,
  `replay-is-exact`). Scenarios: every scenario of `map.yaml` except "A hex turned face up by
  scouting stays face up for every player" (needs item 4). Approved exception of S2.5. Check
  `state-row-size` and `saved-match-size` still fit.
  Done: `createMatch` calls `createIsland(players, rng)` between the turn order and `dealCards`;
  the island maker turns the start hexes face up, and seat n's Humans stand on
  `startHexes[n - 1]`; `PLACEHOLDER_ISLAND` and `PLACEHOLDER_START_HEXES` are deleted.
  `HexView` is `FaceUpHexView | FaceDownHexView` (`kind` `face_up` / `face_down`, schema in
  `SERVER_MESSAGE_SCHEMA`); `viewFor` shows every hex. The driver reads view `hexes`
  (`hexesForThen.ts`); `findLeaks` reports any field beyond kind and place on a face-down hex;
  `findStepProblems` checks `face-up-stays-face-up` (now measured). Map scenarios 1, 2, 3 and 5
  pass. Q50 records the readings. Differs from the phase file: nothing.
  For later items: a new match's units have only face-down neighbours, so nothing moves until
  scouting; the client (`GameMap`, `UnitControls`) and the bot ignore face-down hexes for now
  (5.1 draws them as the outline; 4 makes the bot scout); `e2e/firstPath.spec.ts` "moveAHuman"
  fails until 5.1/5.2 (scout first, then move); the face-up view has no forage type yet, which
  map scenario 4 and the scouting scenarios read (`forage: Food`): item 4 adds the forage type
  (`data/hexes.yaml` `work`) to the engine's hex data and `FaceUpHexView`, and `hexesForThen`
  must then read it; the room's tests (`Room.test.ts`) use `end_turn` as their accepted action,
  `handleRoomMessage.test.ts` turns one neighbour face up to move.
- [x] **4 Scouting** (large). The `scout` intent (`unit`, `reveal` hexes in order, optional
  `move_to`) in `src/shared/` with its schema (AR-08), the engine action and the driver step
  (`{ action: scout, unit, reveal, move_to }`). Rules: -1 Food -1 Action -1 Influence
  (`cannot_pay`, A1.5) and one of the unit's moves (`no_move_left`, U4.2) (U6.1); the first hex
  a face-down neighbour of the unit, the second a face-down neighbour of the first, 2 hexes when
  2 can be turned, fewer only when fewer lie face down next to the first (`not_face_down`,
  `not_neighbouring`, `invalid_choice`) (U6.2); the optional move onto a turned-up hex next to
  the unit that it can enter, at no extra cost (`not_neighbouring`, `cannot_enter`,
  `hex_occupied`) (U6.3); +1 craft per scout (U6.5, TB6.2 in part; TB6.3's experience at 5 craft
  is phase 04, and 3 Food allow at most 3 scouts). A rejected scout changes nothing (MP-10). The
  morning refills Action and Influence to their counts (T3.2 in part). U6.4 waits for phase 06
  (Q45.4). Reason codes exist in `REASON_CODES.ts` except `not_face_down` and `invalid_choice`
  (add them). The bot (`src/bots/chooseRandomIntent.ts`) chooses scouts too, and the simulator
  plays them (`SIMULATED_STEP_KINDS.ts`, `buildSimulatedStep.ts`). Scenarios: every scenario of
  `scouting.yaml` and "A hex turned face up by scouting stays face up for every player"
  (`map.yaml`). The state version moves for every player who sees the turned-up hexes (RM8.4).
  Done: `scout` intent (`unit`, `reveal`, optional `moveTo`; `SCOUT_INTENT_ENTRIES` shared by the
  client message and the saved action schemas), engine `scoutHexes` (move's target checks moved
  to `findEntryRejection`), `SCOUT_COST`, `SCOUT_CRAFT`; the morning refills Influence; the
  forage type (`FORAGE_TYPES`) in `HEXES`, `MapHex`, `FaceUpHexView` and both schemas; reason
  codes `not_face_down`, `invalid_choice` with placeholder texts. The bot scouts (and the
  simulator with it, through `chooseRandomIntent`; `SIMULATED_STEP_KINDS` lists hostile steps
  only, so it did not change). The driver takes the scout step and reads top-level `then` `hexes`.
  Every scouting scenario and map scenario 4 pass. The state version already moved for every
  player whose view changes (`acceptAction`). Q51 records the readings. Differs from the phase
  file: nothing.
  For later items: 5.1 sends `{ type: "scout", unit, reveal, moveTo? }` (leave `moveTo` out
  rather than `undefined`, exactOptionalPropertyTypes); a face-up view hex now has `forage`;
  word the new `REASON_TEXTS` and fix `cannot_pay`'s text, which still says "Action"; the
  e2e "moveAHuman" still fails until 5.1/5.2.
- [x] **5.1 The placeholder game screen** (large). On the existing screen (`GameScreen`,
  `GameMap`, `UnitControls`, `TribesList`, `TurnBar`): face-down hexes drawn as the island's
  outline in one flat colour (M3.3); a Scout action on the selected unit choosing the first hex,
  the second and an optional move, by mouse and by keyboard (FE-06; lists of buttons like "Move
  to"), sending the `scout` intent and showing rejections (FE-04); the tribe's Food, Action,
  Influence and craft; the card row's card numbers and the 3 event spots as text; the turn order
  with colours. The client never decides legality (FE-02): which hexes can be chosen comes from
  the view (face-down neighbours). Rejection texts for the new codes in `REASON_TEXTS`. Unit
  tests with `FakeGameRooms` and `StubGameMap`. Covers M3.3, V1.2 and TB8.2 on the screen.
  Done: `GameMap` draws every hex, face-down ones in `--colour-hex-face-down` (`hexColourToken`),
  and they can be clicked. `GameSession` now only picks the screen; `GameBoard` lays it out with
  `useGameChoices` (selection and the scout plan). With a unit selected, "Scout" shows when a
  face-down hex lies next to it (`faceDownNeighbours`); `ScoutControls` then lists "Turn up
  first", "Turn up second" (skipped when no face-down hex lies next to the first) and "Move onto"
  (the turned-up hexes next to the unit, plus "Stay where it is"), with "Cancel scouting"; the
  same choices work by clicking the map (`nextScoutStep`, `chooseScoutHex`). `TribeStats` shows
  Food, Action, Influence and craft; `CardRow` the card numbers; the top bar (`TurnBar`) the 3
  event spots ("Event spots" list, UI2.3); the tribes list is now an ordered list "Turn order".
  `REASON_TEXTS` worded for `cannot_pay`, `not_face_down`, `invalid_choice`. Differs from the
  phase file: nothing.
  For later items: in the browser, scout with "Your units" (a unit), "Scout", then the buttons of
  the lists "Turn up first", "Turn up second" (may be absent) and "Move onto" (names
  "Face-down hex q,r", "Stay where it is"); after an accepted scout with a move the unit's button
  reads "Human on Hex n, Land". The "Move to" list still lists only face-up neighbours.
- [x] **5.2 Browser tests** (large). Extend `e2e/firstPath.spec.ts` (or a new spec importing
  `test` from `e2e/test.ts`, FE-14) with "What the owner can try": a match, a scout by one
  player, the hexes face up in the second window, a move onto a turned-up hex; the leak check on
  every server message now includes face-down hexes' numbers, lands and forage types and deck
  cards (MP-09, `e2e/WorkerTraffic.ts`); screenshots at the three sizes. Locally
  `--workers=2` (FE-12), nothing on port 8787 first (CF-06); restart `npm run dev` after client
  changes.
  Done: `e2e/firstPath.spec.ts` now scouts instead of moving: each player scouts with a Human
  and moves onto a turned-up hex (`scoutAndMove`: picks a second hex next to the unit too, and
  retries another target or first hex when the move is rejected `cannot_enter` on Sea or
  Mountain Belt, so no seed fails it); the first player's second move is rejected
  `no_move_left`; the other window's latest view shows the turned-up hexes face up
  (`areFaceUp`, from the room messages of `WorkerTraffic`); new screenshot
  `game-other-player`. The leak check rebuilds the room's state from its replay export (the room
  id read from the local D1's SQLite file with `node:sqlite`, `readRoomState`; `wrangler d1
  execute` took up to a minute under load) and runs the simulator's `findLeaks` on
  every room message (face-down hexes, deck cards and orders, seed, tokens), and checks that
  every message holds no field beyond `SERVER_MESSAGE_SCHEMA` (`expectNoHiddenGameInformation`).
  Differs from the phase file: nothing.
  For later items: a browser test that needs the room's state uses `readRoomState(request,
  code, players)`; it works only against the local D1 (`npm run dev`, as on GitHub). On this
  machine two Playwright workers on this spec ran 5 to 10 times slower than one and timed out
  on 5-second waits; with `--workers=1` all three sizes pass in about 30 s each.
- [x] **6 Rooms of 3 and 4 players** (small). The lobby's create form offers size 2, 3 or 4
  (RM1.2 in part; private rooms only, public rooms in phase 10; Q33.2): the server and the
  engine already take 2 to 4 (Q33.2). The waiting room shows "Players (n of size)". Unit tests;
  a browser test of a 3-player room only if it stays short (the full room rules are phase 10).
  Done: `CreateRoomForm` has a "Players" list (2, 3 or 4 players, 2 first) and sends the chosen
  size (`SiteStore.createRoom(username, size)`); the waiting room already showed "Players (n of
  size)". Tests: the lobby sends size 3 and shows "Players (1 of 3)" (`SiteScreens.test.tsx`);
  rooms of 3 and 4 players fill and start their match through the Worker
  (`handleSiteIntent.test.ts`, its `roomOfReply` helper now reads `size`).
  Differs from the phase file: no browser test of a 3-player room; the Worker test already
  starts real 3- and 4-player matches, and the full room rules are phase 10.
- [x] **7 The tab icon** (small). Waits for the owner's approval of the exception (Waiting for
  the owner 1, Q45.1). Then, first, one `HARNESS:` commit: rule UI3.2 in
  `harness/spec/screens.md` (text in Waiting for the owner 1) and its exception in
  `harness/coverage-exceptions.yaml` with the date of the owner's answer, recorded in
  `open-questions.md` (WF-05). Then the icon: a new vector drawing of the settlement's tent in
  the style of the game screen design's icons (D11, D14; reference
  `docs/design/map/settlements.jpg`, never an original board game image, D1), as an SVG favicon
  with a PNG fallback, linked from `index.html`; a browser test checks both links load. Add a
  line under For the owner's approval with a picture of the icon at tab size (16 and 32 px) and
  larger (a PNG under `docs/design/`, named in the line): the owner confirms it before the
  deploy.
  Owner's answers (2026-12-12): the exception is approved. The owner asked for the icon to be
  drawn in Blender and chose the **plain tent** (transparent background) over a dark-badge
  version. The drawing exists:
  `C:/Temp/claude/s/298960241775/scratchpad/icon/tent_icon.py` (Blender 5.3, run as the
  `art/blender/README.md` says, arguments: output folder and size) writes `tent.svg` (the
  approved icon, projected from the model's faces), `tent_badge.svg` (not chosen) and
  `tent_render.png`. It is the settlement tent of `art/blender/settlements.py`. Move the script
  into `art/blender/` with a row in its README, use its `tent.svg` as the favicon unchanged and make the PNG fallback from it. The
  For the owner's approval line says the owner already confirmed this drawing on 2026-12-12.
  Done: rule UI3.2 and its exception (approved 2026-12-12) in their own `HARNESS:` commit
  (Q52.1); `art/blender/tent_icon.py` moved in with a README row; its `tent.svg` is
  `public/favicon.svg` byte for byte, and `public/favicon.png` is it rasterised at 32 x 32 px
  (Q52.2); `index.html` links both; the browser test "links the tab icon as an SVG with a PNG
  fallback that both load" (`e2e/firstPage.spec.ts`) checks the links, status and content
  types; the picture for the owner is `docs/design/tab-icon.png`.
  Differs from the phase file: nothing.

#### Finish

Finisher (2026-12-12):

- Every entry the phase builds (scenario files map, setup, visibility, scouting; invariants
  face-up-stays-face-up, discovery-cards-conserved, card-row-valid, event-cards-conserved)
  carries phase "03" in `harness/required.yaml`.
- Local: `npm run check` green (2.07 min); `npm run harness:phase-end` green. The whole
  browser suite was not run locally.
- GitHub run 48987852729 (Check): browser-tests success; check job **failure** at `npm run
  test`: "Coverage for branches (89.45%) does not meet global threshold (90%)". All 259 tests
  pass. Not a time-out, so not rerun.
- Screenshots: the run kept no artifacts and `kit/` has no screenshot module file, so none were
  copied. `docs/enforcement.md`: no new check applies.
- **F1** Branch coverage of `src/rules/` is 96.93% locally but 89.45% on GitHub. Locally only
  `cardsFromGiven.ts` (92.85) and `scoutHexes.ts` (85.71) have branches below 100. On GitHub
  also `createIsland.ts` 77.77 (lines 52, 72, 112: undefined-return retry paths),
  `createIslandShape.ts` 83.87, `createMatch.ts` 50 (line 31), `dealCards.ts` 75 (line 19),
  `hexDistance.ts` 50 (line 5, `?? 0`), `endTurn.ts` 87.5, `placeLandPockets.ts` 87.27, a
  start-layout file 83.33 (line 22). The same 40 files and 259 tests run and the seeds are
  fixed, so the two environments count defensive branches (`??`, `=== undefined ? [] : ...`,
  retry returns) differently. Fixer: reproduce the CI count first (for example `CI=true npm
  run test`, or the Node and vitest versions of `.github/workflows/check.yml`), then reach
  those branches through the public API with tests, or restructure so no unreachable branch
  exists. Do not lower the threshold.
  - fixed (2026-12-12): reproduced with `npx vitest run --coverage --project engine` (89.45%,
    the CI figure exactly). Locally the server project's tests, run in `workerd`, add their
    coverage of `src/rules/` to the engine's; on GitHub they do not, so the local 96.93% was an
    artifact of that merge. The engine tests alone now reach 92.5%: unit tests for five
    scouting cases (no hex, one hex beside another face-down hex, one lone hex, a move not next
    to the unit, no move left), and `hexDistance` and `dealCards` restructured without their
    unreachable `??` fallbacks (a shared `axialOf`). Threshold unchanged.

Phase reviewer (2026-12-12), verdict not ready:

- **R1 (blocker)** The order of the view's hex list gives away every face-down hex.
  `createIsland.ts` (line 100) sorts the 84 hexes by hex number and `viewFor` keeps that order,
  so the face-down hex at position i is hex i+1, and `HEXES` gives its land and forage (V2.1,
  M3.3, MP-02, MP-09, CLAUDE.md 9). The reviewer confirmed it on seeds 1-3 (80 of 80 hexes).
  No check caught it: `findLeaks` (`faceDownHexesShown`) looks only at fields, and
  `openInformation` in `findViewProblems.ts` expects state order. Fix: an order independent of
  hidden data (for example by place q, r, in `viewFor` or in the state from `createIsland`
  on); make `openInformation` expect it; extend `findLeaks` to report a view whose hex order
  follows hidden data; an engine test through `createMatch` and `viewFor`; check that
  `replay-is-exact` and the save size budgets still pass.
  - fixed (2026-12-12): `viewFor` lists the hexes by place (`comparePlaces`, q then r);
    `openInformation` expects that order; `findLeaks` reports "the hexes in an order other than
    by place"; engine test through `createMatch` and `viewFor` (fails without the fix); the
    reviewer's script now matches 2, 0 and 0 of 80 by chance. Q53.
- **R2 (suggestion)** Known gaps line 65 says Mountain Belt and Sea entry rules come in 05,
  but the engine already refuses entry with `cannot_enter`. Reword: "Mountain Belt and Sea can
  never be entered for now; the rest of M4 (crossing the sea, Mountain and Waterbody steps,
  boats) comes in 05."
  - fixed (2026-12-12): Known gaps reworded as suggested.
- **R3 (suggestion)** Known gaps miss that a tapped unit can still scout and move (U3.2; only
  reachable through `given` in this phase). Add: "tapped units are shown but not yet stopped
  from moving or scouting (U3.2, phase 05)".
  - fixed (2026-12-12): added to Known gaps.

Fixer groups: one fixer for F1, R1, R2 and R3.

#### Helper log

| Job | Minutes | Tokens | Tool calls | Result |
|---|---|---|---|---|
| Starter | 6 | 136,729 | 30 | done |
| Builder item 1.1 | 15 | 150,685 | 57 | done |
| Builder item 1.2 | 7 | 107,802 | 25 | done |
| Builder item 2.1 | 15 | 192,055 | 79 | done |
| Builder item 2.2 | 13 | 162,977 | 68 | done |
| Builder item 3 | 11 | 159,177 | 55 | done |
| Builder item 4 (resumed after a usage limit) | 12 | 163,023 | 45 | done |
| Builder item 5.1 | 7 | 130,230 | 22 | done |
| Builder item 5.2 | 26 | 152,303 | 74 | done |
| Builder items 6 and 7 | 10 | 114,235 | 46 | done |
| Finisher | 10 | 86,053 | 27 | failed (F1, branch coverage on GitHub) |
| Phase reviewer | 4 | 138,082 | 45 | done (R1 blocker, R2, R3) |
| Fixer F1, R1, R2, R3 | 15 | 127,047 | 44 | done |
| Releaser | 10 | 69,317 | 14 | done |
| Deployer | 2 | 63,670 | 10 | done |

## Report

**Built.** The island maker (84 hexes, land pockets, Mountain Belt, Sea bays, ring of sea, start hexes for 2, 3 and 4 players); setup from the match seed (turn order, colours, tribes' starting values, 7 age decks, card row, event deck and spots); face-down hexes in the state and in `viewFor`; scouting (U6) with its costs; the placeholder game screen showing face-down hexes, Scout, the tribe's values, card row, event spots and turn order; rooms of 3 and 4 players; the tent tab icon (SVG with PNG fallback).

**To try.** As in "What the owner can try": create rooms for 2, 3 and 4 players, scout, view from a second player, check the developer tools for hidden hexes, look at the tab icon (`docs/design/tab-icon.png`).

**Differences from the phase file.** None in scope; scouting is 2 hexes until techs in phase 06 (Q45.4). The saved format and protocol version rose (Q45.2, hard to undo).

**Decisions.** Q45 to Q53 and the protected-file changes listed under For the owner's approval.

**Review.** R1 (blocker, view hex order leaked face-down hexes): fixed by listing hexes by place, with leak check and engine test (Q53). R2 and R3 (Known gaps wording): fixed. F1 (branch coverage 89.45% on GitHub): fixed by engine tests reaching the branches without the server tests. Local `npm run check` and `npm run harness:phase-end` pass.
