# Phase 06: Discovery and ages

Status: done

## Goal

Tribes take, hold, steal, discover and complete the 152 discovery cards, their techs take effect,
ages advance and unlock the parts of the game, and mastering works.

## Covers

- `discovery.md`: D1.1–D1.3, D2.1–D2.5, D3.1–D3.3, D4.1, D5.1–D5.5, D6.1–D6.3, and the tech
  effects D7.1–D7.7, D7.9–D7.16, D7.18–D7.24, D7.26–D7.27, D7.31. The effects on settlements,
  traditions and home terrain (D7.8, D7.17, D7.25, D7.28–D7.30) come in 07.
- `ages.md`: AG1.1–AG1.4 (finishing AG1.2).
- `actions.md`: A2.1–A2.3.
- `trade.md`: TR1.7–TR1.8.
- `turns.md`: T4.1, the past tense, with its first effect (moved from 04, Q54.10).

## Builds

1. The card row, the age decks coming in, taking, holding places, stealing, discovering and
   completing cards (D1–D6).
2. Tech effects read from `data/cards.yaml` as the D7 rules say: forage bonuses, abilities,
   "Master:", "Pay:", "Choose one:", brackets, connected, past tense, starved and attacked,
   limits and counts, and the effects on moving, scouting, combat, hunting and trade.
3. Ages, unlocking by age and by tech, the upkeep level dropping with each age (AG1), and
   mastering (A2).
4. The placeholder game screen: the card row and the held cards with their techs as text,
   discovering and choosing, mastering, abilities and payments, the tribe's age and what it has
   unlocked.
5. Bots that take cards and discover techs, so simulated matches move through the ages.

## Required scenarios

- `harness/scenarios/discovery.yaml`: every scenario (D1–D6).
- `harness/scenarios/techs.yaml`: every scenario (the D7 rules of this phase, TR1.7–TR1.8).
- `harness/scenarios/ages.yaml`: every scenario (AG1, A2).

**Measured from this phase:** invariants `holding-places-respected`,
`age-matches-complete-cards`.

## What the owner can try

Play on the live site through the ages: take cards from the row, discover their techs with
Ideas, complete cards, reach age 1 and master it to unlock trade and exhausting, then age 2 for
[Warrior] and attacks. Every part locked in 05 can now be reached in a live match.

## Known gaps

- Settlements, villages and cities, domestication, traditions and events are unlocked but do not
  exist until 07; techs about them have no effect yet.
- The game does not end when the age 6 deck empties, and victory points are not counted (07).
- Cards are shown as numbers and text; the card pictures and the Discoveries window come in 13.
- The card and ability browser tests play unseeded matches and fail about 1 run in 100 by design
  (Q82.4, Q83.5, Q86.4); a seeded start for browser tests needs a test-only server route.

## Exit criteria

Everything in `kit/process/plan.md` "What every phase must meet", and:

- Every one of the 212 different tech texts in `data/cards.yaml` is read by the engine into a
  known effect, or is one of the D7 effects listed for 07; a test fails on any other. (The
  approved text said 219; the cards hold 212 different texts, Q74.11.)

## For the owner's approval

Written by the helpers.

- Q74.1: **hard to undo.** The saved format and the view change (held cards' masterings and
  choices, mastered ages, abilities used, purchases, Gathering's choice, the turn's moves and
  hunts, a drawn card): `SAVE_SCHEMA_VERSION` and `PROTOCOL_VERSION` rise once, to 5, and rooms
  saved by phase 05 on the live site close themselves on load. Options: a migration (AR-09
  needs none before version 1). Shows up in item 1.1. Approved (2026-12-16).
- Q74.2: a discovery names exactly 2 techs, or 1 when only 1 is left on the held cards;
  anything else is `invalid_choice`. Options: allow 1 when 2 are left. Shows up in item 1.2. Approved (2026-12-16).
- Q74.3: a card with no "Master:" tech is mastered only once all 3 techs are discovered
  (`nothing_to_master` before). Options: at any time. Shows up in item 2. Approved (2026-12-16).
- Q74.4: a tech mastered twice (or with "Master again:") completes its card at the first
  mastering and can still be mastered the second time from the complete card. Options: the card
  waits for both. Shows up in item 2. Approved (2026-12-16).
- Q74.5: ages 1 up to the tribe's age can be mastered, each once; age 0 and ages not reached
  are `nothing_to_master`. Shows up in item 2. Approved (2026-12-16).
- Q74.6: Gathering copies another player's "<food type> +1 Food" (the 7 food types) that the
  player lacks; the choice is made at discovery when one exists, otherwise later once with
  `choose_later`. Options: the later choice always. Shows up in item 3.2. Approved (2026-12-16).
- Q74.7: drawing a card (Trading, Different Skills) from an empty deck is `card_not_available`
  and never brings the next deck into play. Shows up in item 3.2. Approved (2026-12-16).
- Q74.8: brackets: the first tech with a text gives its effect, every further one the bracket
  effect; the first boat tech gives M4.4, further ones +1 Food on Waterbody. Shows up in items
  3.1 and 3.4. Approved (2026-12-16).
- Q74.9: readings of effects the D7 rules do not spell out ("Opportunity +1", exhaustion and
  recovery costing 0, Food limit +3, trade range, the [Leader]'s free second move, the attack
  effects, "When attacked the attacker receives -1 Health", "Every mastering"), written into the
  spec as D7.32 with scenarios. Options: readings in the code only. Shows up in items 3.1 to 3.4. Approved (2026-12-16).
- Q74.10: with Planning or Watch Tower the escape always waits for the owner's choice; Watch
  Tower allows 2 or 3 hexes and gives +1 Opportunity per escape. Shows up in item 3.3. Approved (2026-12-16).
- Q74.11: tech texts about settlements, villages, cities, home terrain, domestication, "Every
  build" and "Every train" are read now and act from 07; the exit criterion's count is 212, not
  219. Options: leave them unread until 07. Shows up in item 3.1. Approved (2026-12-16).
- Q74.12: the simulator reports cards taken, techs discovered, cards completed, ages mastered
  and the highest age; a phase-end run fails when any count is 0. Shows up in item 5. Approved (2026-12-16).
- Q75.1: `take_card` refuses in the order `card_not_available`, `holding_places_full`,
  `cannot_pay`; `steal_card` the same, `card_not_available` also for a card of the player's own
  or one no tribe holds. Options: the cost first. Shows up in item 1.1. Approved (2026-12-16).
- Q75.2: taking from the row of an empty age 6 deck leaves the other cards in the row (no next
  deck; the game's end is 07). Options: discard them. Shows up in item 1.1. Approved (2026-12-16).
- Q75.3: until item 3.1, a tech is in effect when discovered on a held card and not "Master:";
  the receiving bonus (D2.5) is a gain like a hex's, so `take_card` and `steal_card` take
  `make_room` for a full pool. Shows up in item 1.1. Approved (2026-12-16).
- Q75.5: protected file change: the game driver (`tools/harness/GAME_DRIVER.ts`,
  `GIVEN_MATCH_SCHEMA.ts`, `unhandledGameGivenValues.ts`, `GAME_STEP_SCHEMA.ts`,
  `clientMessageForStep.ts`, `startGameSession.ts`, `tribesForThen.ts`) gains `given` `decks`,
  `cards_taken`, tribe `unspent_influence` and an optional `discovered`, the steps `take_card`
  and `steal_card`, and `then` `card_row`, `discards` and tribe `holding_places`, so the item's
  scenarios run. Shows up in item 1.1. Approved (2026-12-16).
- Q76.1: `discover` refuses in the order `tech_not_held`, `invalid_choice` (count, choices),
  `cannot_pay`. Options: the cost first. Shows up in item 1.2. Approved (2026-12-16).
- Q76.2: a "Choose one:" tech needs one of its two printed options; a choice for a tech that
  offers none or is not discovered in the step is `invalid_choice` (Gathering's too, until item
  3.2). Options: ignore extra choices. Shows up in item 1.2. Approved (2026-12-16).
- Q76.4: each held card in the view and the save keeps `mastered` and `chosen`, and each tribe
  `complete` (its complete cards), within version 5. Shows up in item 1.2. Approved (2026-12-16).
- Q76.5: protected file change: the game driver (`tools/harness/GAME_DRIVER.ts`,
  `GAME_STEP_SCHEMA.ts`, `clientMessageForStep.ts`, `GIVEN_MATCH_SCHEMA.ts`, `tribesForThen.ts`)
  gains the step `discover` (`techs`, `choices`), a held card's `mastered` and `chosen` in
  `given`, and `then` tribe `complete`, so the item's scenarios run. Shows up in item 1.2. Approved (2026-12-16).
- Q77.1: `master` carries one `target` (`tech`, `card` or `age`). Options: three optional
  fields side by side. Shows up in item 2. Approved (2026-12-16).
- Q77.2: `master` refuses `nothing_to_master` (also for a tech not discovered, a card not held
  and age 0) before `cannot_pay`. Options: `tech_not_held` or `card_not_available` for those.
  Shows up in item 2. Approved (2026-12-16).
- Q77.3: a tribe's `complete` in the view and the save holds its complete cards with their
  techs, masterings and choices, and the tribe keeps `masteredAges`, within version 5. Options:
  card numbers only. Shows up in item 2. Approved (2026-12-16).
- Q77.4: the upkeep level is lowered by the tribe's age; the age is the highest of its complete
  cards' ages and never drops. Shows up in item 2. Approved (2026-12-16).
- Q77.6: a held card never keeps `card` in `mastered` (HARNESS.md mentions it): a card's own
  mastering completes it at once. Shows up in item 2. Approved (2026-12-16).
- Q77.7: protected file change: the game driver (`tools/harness/GAME_DRIVER.ts`,
  `GAME_STEP_SCHEMA.ts`, `clientMessageForStep.ts`, `GIVEN_MATCH_SCHEMA.ts`,
  `unhandledGameGivenValues.ts`, `tribesForThen.ts`) gains the step `master` (`tech`, `card`,
  `age`), tribe `mastered_ages` in `given` and `then`, and `then` `complete` as card numbers,
  so the item's scenarios run. Shows up in item 2. Approved (2026-12-16).
- Q78.1: Q74.9's readings written into the spec as D7.32 (a table of text and effect), with
  4 new `techs.yaml` scenarios for the readings item 3.1 builds (Food limit, Every mastering,
  "Opportunity +1" as a choice, Waterbody food hexes); protected file change:
  `harness/required.yaml` lists them under phase 06. Options: readings in the code only. Shows
  up in item 3.1. Approved (2026-12-16).
- Q78.2: one reader turns every one of the 212 tech texts into a typed effect, the 07 texts
  included (they act from 07), so no text stays unread; a text joined by "and" gives both
  effects. Options: list the 07 texts as unread. Shows up in item 3.1. Approved (2026-12-16).
- Q78.3: what is in effect: discovered texts, "Master:" texts once per mastering ("Master
  again:" gives its second text at the second), only the chosen option of a "Choose one:" tech;
  a card given as complete has no choice made. Shows up in item 3.1. Approved (2026-12-16).
- Q78.4: brackets go by held cards first, then complete cards, techs top to bottom; a bracket
  starting with a number keeps the subject ("Production +1 Food"). Shows up in item 3.1. Approved (2026-12-16).
- Q78.5: the Food and resource limits, the Action and Influence counts and the upkeep level are
  worked out from the techs in effect each time (the view shows the total); "+1 Strength" is
  added to the tribe's Strength when the tech comes into effect. Options: store them all. Shows
  up in item 3.1. Approved (2026-12-16).
- Q78.6: a forage bonus is gained after the hex's printed cost is paid, never toward it;
  "Settlement" bonuses match no hex until 07. Shows up in item 3.1. Approved (2026-12-16).
- Q78.7: "Every mastering +1 Morale" is lost with a full pool (`master` has no `make_room`); the
  leaderless Food comes in the morning. Shows up in item 3.1. Approved (2026-12-16).
- Q79.1: new intents `use_ability` (with `makeRoom`, so a gain may make room), `pay` and
  `choose_later`; protected file change: the game driver (`GAME_DRIVER.ts`,
  `GAME_STEP_SCHEMA.ts`, `clientMessageForStep.ts`) plays the three steps and reads the step
  field `choice`; the driver's step list and the step schema now share one list built from
  `CLIENT_MESSAGE_TYPES` (new file `GAME_STEP_ACTIONS.ts`), since a third copy of the list
  failed the duplication check. Options: no `makeRoom` on abilities. Shows up in item 3.2. Approved (2026-12-16).
- Q79.2: the tribe keeps `abilitiesUsed` (cleared each turn) and `purchases` (for good) in the
  save and the view, within version 5; a draw this turn is read from them. Shows up in item 3.2. Approved (2026-12-16).
- Q79.3: a tech without the ability, purchase or Gathering in effect, a missing or wrong option,
  and an ability needing a settlement (until 07) are `invalid_choice`. Options: `tech_not_held`
  for a tech not held. Shows up in item 3.2. Approved (2026-12-16).
- Q79.4: an Action or Influence an ability gives is spendable this turn, not a count rise.
  Options: a count rise like a hex's printed Action. Shows up in item 3.2. Approved (2026-12-16).
- Q79.5: tapping (D7.24) names the unit's hex; no unit there `no_such_unit`, another kind
  `invalid_choice`, tapped `unit_tapped`. Shows up in item 3.2. Approved (2026-12-16).
- Q79.8: Gathering copies only a tech another tribe discovered whose printed text is exactly
  "<food type> +1 Food" and whose text the player does not have; the copy is kept in the card's
  `chosen`. Shows up in item 3.2. Approved (2026-12-16).
- Q79.9: a draw checks the turn's draw or trade first (`limit_reached`), then a free holding
  place, then the deck; two draw techs each draw once a turn. Shows up in item 3.2. Approved (2026-12-16).
- Q80.1: four scenarios for D7.32's attack readings ("Attack +X", "Attacked enemy loses 1
  Health more", "Earn 1 extra experience from attack", "When attacked the attacker receives -1
  Health") in `techs.yaml`; protected file change: `harness/required.yaml` gains them for phase
  06. Shows up in item 3.3. Approved (2026-12-16).
- Q80.2: the tribe keeps its turn's moves and hunts in the save (not the view), within version
  5; past-tense gains count units, and an attack counts as the attacker's move. Options: count
  moves. Shows up in item 3.3. Approved (2026-12-16).
- Q80.4: "When attacked" gains and the attacker's Health loss come at once in the attack,
  before the escape choice; an attacker brought to 0 Health chooses its unit loss after the
  attacked player. Options: after the escape. Shows up in item 3.3. Approved (2026-12-16).
- Q80.5: an Action from "Attack +X" is spendable at once; "Attack +X" is gained after the
  attacker's forage. Shows up in item 3.3. Approved (2026-12-16).
- Q80.7: with Planning every free line but the one back is offered, without it only the line
  away while free; Watch Tower adds a 3-hex version of each offer; with either the escape always
  waits. Shows up in item 3.3. Approved (2026-12-16).
- Q81.1: four scenarios for D7.32's remaining readings ("Trade range +N", "[Leader] second move
  is free", "Hex exhaustion costs 0 Opportunity", "Hex recovery costs 0 Culture") in
  `techs.yaml`; protected file change: `harness/required.yaml` gains them for phase 06. Shows
  up in item 3.4. Approved (2026-12-16).
- Q81.2: each second move takes the cheapest unused second-move tech of the unit's kind, and
  applies to `move` only. Options: the player names the tech. Shows up in item 3.4. Approved (2026-12-16).
- Q81.3: the first moves of the turn are the free ones (as many as the free move techs); the
  tribe keeps `freeMovesUsed` in the save, within version 5. Options: the player chooses. Shows
  up in item 3.4. Approved (2026-12-16).
- Q81.4: with a boat tech only Waterbody to Waterbody is freed; Waterbody and Mountain stay
  apart. Shows up in item 3.4. Approved (2026-12-16).
- Q81.5: `trade` takes `resources` and `makeRoom`; a resource no tech gives is
  `invalid_choice`; Influence 1 per different resource taken, less TR1.7, none within the free
  trades; short of it `cannot_pay`. Options: take every reward and pay what it can. Shows up in
  item 3.4. Approved (2026-12-16).
- Q81.7: hunting and scouting bonuses into a full pool are lost; extra scouted hexes must each
  be next to one turned up. Shows up in item 3.4. Approved (2026-12-16).
- Q81.8: protected file change: the game driver (`GAME_STEP_SCHEMA.ts`,
  `clientMessageForStep.ts`) sends the trade step's `resources` and `make_room`. Shows up in
  item 3.4. Approved (2026-12-16).
- Q82.1: the card data (`AGE_N_CARDS`, `DISCOVERY_DECKS`, `cardTechsOf`, `choiceOptionsOf`,
  `masteringsOf`) moves to `src/shared/` so the screen shows each tech's text; the first
  screen's download grows from 85.6 to 93.7 KB (budget 200). Options: techs in the view, a
  lazy chunk. Protected file change: `tools/simulator/findCardProblems.ts` imports
  `DISCOVERY_DECKS` from `src/shared/`. Shows up in item 4.1. Approved (2026-12-16).
- Q82.2: card controls show only in the player's own turn with no choice waiting, as hints from
  the view (steal for cards with no tech discovered; master from `masteringsOf`; ages 1 to the
  tribe's age not mastered). Options: show all and let the server refuse. Shows up in item 4.1. Approved (2026-12-16).
- Q82.4: the browser test plays up to 4 turns until a row holds a card with a Master tech (no
  seed can be chosen; under 1% chance of none). Options: a seed route for tests. Shows up in
  item 4.1. Approved (2026-12-16).
- Q83.1: the view carries each tribe's `abilities` (ability, tap, draw, purchase and Gathering's
  later choice, with uses left) and `tradeResources`, and the viewer's `gatheringOptions`,
  computed by the engine within protocol version 5. Options: the effect reader in `src/shared/`,
  or the client reading texts. Shows up in item 4.2. Approved (2026-12-16).
- Q83.4: the trade rewards start unticked (each costs Influence). Options: all ticked. Shows up
  in item 4.2. Approved (2026-12-16).
- Q83.5: the ability browser test starts up to 15 matches until the first row holds Wide Diet or
  Insect Eating (under 1% chance of none). Options: a seed route for tests. Shows up in item
  4.2. Approved (2026-12-16).
- Q83.6: protected file change: `tools/simulator/findViewProblems.ts` builds the expected view
  with `gatheringOptions`. Shows up in item 4.2. Approved (2026-12-16).
- Q84.1: the bots choose a card action in 4 of their steps when one is open (master and discover
  before take, abilities and steal rarely), read from the view only. Options: bots that plan a
  card. Shows up in item 5. Approved (2026-12-16).
- Q84.2: the simulator's stocked start also gives each tribe an age 1 card with two techs
  discovered and the resources to finish and master it, since no dealt match leaves age 0 in
  200 steps. Options: longer matches. Shows up in item 5. Approved (2026-12-16).
- Q84.6: the engine reads each card's tech texts once when it loads (same effects, a simulated
  match 7 times faster). Shows up in item 5. Approved (2026-12-16).
- Q84.7: protected file changes in `tools/simulator/`: the card counts and their report line,
  `holding-places-respected` and `age-matches-complete-cards` measured, complete cards counted
  by `discovery-cards-conserved`, two hostile steps, the stocked start. Shows up in item 5. Approved (2026-12-16).
- Q85.1: a third simulated start, `later_age`: a seeded deck in play from age 0 to 5 with 2
  cards left after the row, earlier decks discarded, each tribe a complete card of the age
  before (its parts unlocked, its ages mastered) and a card of the deck's age or the next with
  two techs discovered. Dealt, everything unlocked and later age matches are a third each.
  Options: longer matches. Shows up in review finding R1. Approved (2026-12-16).
- Q85.2: the simulator also counts parts unlocked by mastering an age, decks coming into play
  and ages skipped; a phase-end run fails when any is 0 or no tribe moved into age 2 or later.
  Options: count only. Shows up in review finding R1. Approved (2026-12-16).
- Q85.3: protected file changes in `tools/simulator/`: the later age start, the start kinds,
  the new counts, their report lines and phase-end failures. Shows up in review finding R1. Approved (2026-12-16).
- Q86.1: each tribe's view carries `masterTargets`, computed by the engine from the rule that
  accepts a mastering; the client's and the bots' copies of the rule are gone, and
  `PROTOCOL_VERSION` rises from 5 to 6 (the save format stays 5). Options: keep version 5 while
  it is not deployed. Shows up in review finding R5. Approved (2026-12-16).
- Q86.2: the `limit_reached` and `invalid_choice` texts name this phase's causes (abilities,
  purchases, Gathering's later choice, draws, trades, taps). Options: a reason code per case.
  Shows up in review finding R4. Approved (2026-12-16).
- Q86.4: the card and ability browser tests stay unseeded (about 1 failure in 100 runs by
  design), a known gap. Options: a test-only seed route on the server. Shows up in R6. Approved (2026-12-16).

## Waiting for the owner

Nothing: the phase needs no secret, account or setting from the owner.

## Progress

Written by the starter (2026-12-15). Weekly usage at start: 27% (the coordinator passes it to
`npm run phase-statistics` as `--usage-start 27` when the phase is done).

For every builder: Q74 (`open-questions.md`) settles this phase's open points; read it first,
and Q60 for the conventions phase 05 set (costs, waiting choices, meeting, unlocked parts).
Rule ids are spec rules in `harness/spec/`; the cards are `harness/spec/data/cards.yaml` (152
cards, each tech with `name`, `effect` and sometimes `unlocks`; tech names are unique). Field,
step and reason names are those of `harness/HARNESS.md` ("A tribe in `given`", `when`, Actions,
Reason codes). The game driver and its files in `tools/harness/`, the check configs and the
`package.json` scripts `check` runs are protected: each change goes under For the owner's
approval with its reason (WF-04); the simulator in `tools/simulator/` is not. The driver does
not yet read `given` `decks`, `deck_in_play`, `cards_taken`, tribe `mastered_ages`,
`unspent_influence` and a held card's `mastered` and `chosen` (`GAME_DRIVER.ts`,
`GIVEN_MATCH_SCHEMA.ts`, `unhandledGameGivenValues.ts`), nor the steps `take_card`,
`steal_card`, `discover`, `master`, `use_ability`, `pay`, `choose_later`
(`GAME_STEP_SCHEMA.ts`, `clientMessageForStep.ts`), nor `then` `card_row`, `discards`, tribe
`holding_places`, `complete`, `mastered_ages` (`startGameSession.ts`, `tribesForThen.ts`); each
item adds what its scenarios use. Existing code to extend, not duplicate: `AGE_0_CARDS` to
`AGE_6_CARDS`, `AgeCard`, `DISCOVERY_DECKS` (and its test against the cards file),
`cardsFromGiven`, `dealCards`, `CARD_ROW_SIZE`, `HeldCard` (shared), `ageOfCompleteCards`,
`isUnlocked`, `shareUnlockedPartsOfMeetingTribes`, `forageHex`, `forageEffectOf`,
`forageHexForTribe`, `huntOnHex`, `combatStrengthOf`, `attackUnit`, `resolveAttack`,
`escapeAttackedUnit`, `freeEscapePaths`, `answerEscape`, `moveUnit`, `findEntryRejection` (M4.4
has its place there), `scoutHexes`, `tradeWithTribe`, `TRADE_DISTANCE_WITHOUT_RANGE`,
`EXHAUST_COST`, `beginMorning`, `continueEndOfTurn` and `END_OF_TURN_STEPS` (T4.1 has its
place in T5.4), `actionCountOf`, `influenceCountOf`, `upkeepLevelOf`, `changeTribe`,
`gainResource`, `tribeViewOf`, `viewFor`, `REASON_CODES`, `REASON_TEXTS`, the client's
`CardRow`, `TribeHoldings`, `TribeBoard`, `BoardActions`, `GameStore`. `SAVE_SCHEMA_VERSION`
and `PROTOCOL_VERSION` rise once in this phase, to 5 (Q74.1), in item 1.1; later items keep the
raised number. Every new intent gets its schema in `src/shared/` (AR-08), its place in
`GameIntent` and `CLIENT_MESSAGE_SCHEMA`, and its step in the game driver; every new reason code
(`card_not_available`, `holding_places_full`, `tech_not_held`, `nothing_to_master`) goes into
`REASON_CODES` with a plain text in `REASON_TEXTS`. Order: 1.1, 1.2, 2, 3.1, 3.2, 3.3, 3.4,
4.1, 4.2, 5. Every item is **large** (about two or three commits); none is small enough to pair.

- [x] **1.1 The cards, the card row, taking, holding and stealing** (large). Covers D1.1 to
  D1.3, D2.1 to D2.3, D2.5 (taking and stealing), D3.1, D3.2, D4.1, A1.4 (take, steal). Scenarios:
  `discovery.yaml` from "Taking a card from the row costs 1 Influence" to "A card cannot be
  stolen while all holding places are full" except "A complete card frees its holding place"
  (item 2): 15. The card data (`AGE_N_CARDS`) gains each tech's effect text and `unlocks`,
  checked against the cards file by its test. New intents `take_card` (`card`) and
  `steal_card` (`card`); reasons `card_not_available` (not in the row; a card of the player's
  own, or with a discovered tech, for stealing), `holding_places_full`, `cannot_pay`. D2.2's
  discard on every second card counts `cardsTaken` over the game; D2.3 brings the next deck in
  only when a row card is taken from a row whose deck is empty. Stealing costs 3 plus the
  owner's `unspentInfluence` (T5.9, already kept by phase 04). Holding places are 3 plus one per
  "Can hold 1 discovery card more" in effect (D3.1); the view shows `holding_places`. D2.5's
  "When you receive a discovery card" bonus is built here as the first effect read from the
  card text (taking, stealing; drawing reuses it in 3.2). This is the first shape change: raise
  the save and protocol versions to 5 (Q74.1) and update the server's saved-state schemas and
  the view schema. D2.4 (the age 6 deck ends the game) is 07.
  Done (2026-12-15), Q75: the 15 scenarios pass. Differs: `take_card` and `steal_card` also take
  `makeRoom` for the receiving bonus; the view's `holdingPlaces` is computed, not saved.
  For later items: `AgeCard.techs` are now `CardTech` (`name`, `effect`, `unlocks`);
  `techEffectsInEffectOf` (discovered, non-"Master:" techs of held cards) is the one place that
  decides what is in effect: item 2 adds mastered techs and complete cards there, item 3.1
  replaces it with its reader. `receiveDiscoveryCard` adds a held card and gives the D2.5 bonus
  (reuse it for drawing, 3.2). `gainHexEffect` gives one gain like a hex's. Card intents are
  grouped by `isCardIntent` (`CARD_INTENT_TYPES`) to keep `apply`, `intentOf`, the driver's
  `actionFieldsOf` and the simulator's `describeIntent` under the complexity limit; those four
  switches are at 14, so the next intents need a similar group. The game driver reads `given`
  `decks` and `cards_taken`, not `deck_in_play` yet.
- [x] **1.2 Discovering techs** (large). Covers D5.2, D5.3, D5.5 (in effect at once), D6.3 (the
  choice at discovery), D7.5, AG1.2 (by tech), A1.4 (discover). Scenarios: `discovery.yaml`
  "Discovering costs 1 Idea and 1 Action", "The two techs discovered can be on different cards",
  "The only tech left to discover can be discovered alone", "Discovering needs an Idea", "A tech
  already discovered cannot be discovered again", "A tech on a card the player does not hold",
  "The choice of a tech whose whole choice is a Master effect is made when it is discovered", "A
  Choose one tech cannot be discovered without its choice"; `ages.yaml` "Discovering a tech that
  names a locked part unlocks it", "A Master tech unlocks its part before it is mastered", "A
  Choose one tech unlocks its part whichever effect is chosen". New intent `discover` (`techs`,
  `choices`); Q74.2 for the count; reasons `tech_not_held`, `invalid_choice`, `cannot_pay`. A
  held card keeps `discovered`, `mastered` and `chosen` (the `cards` field of HARNESS.md); the
  shared `HeldCard` grows with them. Unlocking by tech adds the tech's `unlocks` to `unlocked`
  at discovery (whatever is chosen); the next accepted action shares them with the tribes met
  (phase 05's meeting). Gathering's choice at discovery is 3.2; until then a `choices` entry for
  Gathering may be refused. The free summer Idea (D5.1) exists since phase 04.
  Done (2026-12-15), Q76: the 11 scenarios pass. Differs: each tribe also keeps `complete` (the
  numbers of its complete cards; given `complete` is now kept) for `then` `complete`; the driver
  reads a held card's `mastered` and `chosen` in `given` already. For later items: `discover`
  joined `CARD_INTENT_TYPES`; each switch over card intents lives in its own helper
  (`applyCardAction`, `cardIntentOf` in `handleActionMessage.ts`, `cardFieldsOf` in
  `clientMessageForStep.ts`, `describeCardIntent` in the simulator), so `master` and later
  intents can join there without raising the main switches' complexity. `HeldCard.chosen` is a
  record of tech name to option; `choiceOptionsOf` reads a "Choose one:" text's two options and
  `cardTechsOf` a card's techs. `techEffectsInEffectOf` still reads the raw "Choose one:" text,
  not the chosen option (item 3.1). Item 2 completes a card into `complete` (a card completed at
  discovery, such as card 88 with the non-Master option, fails until then).
- [x] **2 Mastering, completing cards and ages** (large). Covers A2.1 to A2.3, D6.1, D6.2, D6.3
  (completing), D3.3, AG1.1 to AG1.4, A1.4 (master). Scenarios: `discovery.yaml` "A complete card
  frees its holding place", "A card with no Master tech is complete once it is also mastered", "A
  choice between a Master effect and another is not a Master tech when the other is chosen", "A
  choice between a Master effect and another waits for mastering when the Master effect is
  chosen", "The card is complete once the chosen Master effect is mastered"; `ages.yaml` every
  scenario except the three of item 1.2 and "A tech that can be mastered twice gives its effect
  each time" and "A tech with a Master again effect gives its second effect when mastered again"
  (item 3.1, which needs the forage effects; the mastering itself is built here). New intent
  `master` (`tech`, `card` or `age`): -1 Action -1 Production, +2 craft (TB6.2's craft gain),
  `nothing_to_master` (Q74.3 to Q74.5), `cannot_pay`. A card is complete when its 3 techs are
  discovered and each "Master:" one (by D6.3's choice) is mastered, plus the card's own mastering
  when it has none; it then leaves the held cards for `complete` (phase 05 already keeps
  `complete` and its age through `ageOfCompleteCards`). Mastering an age adds AG1.3's parts to
  `unlocked` and the age to `mastered_ages`. AG1.4: `upkeepLevelOf` drops by the tribe's age
  (check how phase 04 computes it; the scenario "Completing an age 3 card in age 1" expects -3
  with 2 units and age 3).
  Done (2026-12-15), Q77: the 19 scenarios of the item pass (the two left to 3.1 run and fail
  only on their forage effects). Differs: `master` carries a `target` (`kind` tech, card or
  age); a tribe's `complete` is now its complete cards (`HeldCard`, with masterings and
  choices), not their numbers, and the tribe keeps `masteredAges`. For later items:
  `masteringsOf(tech, chosen)` says how often a tech is mastered (0, 1 or 2, D6.3's choice
  included); `completeFinishedCards` runs after discovering and mastering; complete cards stay
  in `tribe.complete` and `techEffectsInEffectOf` reads them too, adding each mastering of a
  "Master:" tech as its text after "Master:" (once per mastering, so Stone Circle twice); item
  3.1 replaces it with its reader. `master` joined `CARD_INTENT_TYPES`. The upkeep level
  subtracts `tribe.age` (`upkeepLevelOf` and `upkeepCostOf` take `age`).
- [x] **3.1 Reading the tech effects, and the passive ones** (large). Covers D7.1 (forage, food,
  extra and land type bonuses), D7.3, D7.5 (the effect chosen), D7.6, D7.7, D7.12 to D7.16,
  D7.19, D7.20, D7.21 ("+1 Strength" alone), D5.5 and A2.3 (effects of mastered techs), D1.3,
  and the exit criterion. First, in its own `HARNESS:` commit, write Q74.9's readings into
  `discovery.md` as D7.32, with a scenario in `techs.yaml` for "Increase Food limit by 3" and
  any other reading this item builds (in `required.yaml`, phase 06; protected, under For the
  owner's approval). Then one reader from effect text to a typed effect (a discriminated union),
  used by every later item, and a test that reads every one of the 212 different texts and
  fails on any text that is neither read nor on the list of 07 texts (Q74.11). Effects in effect
  for a tribe: discovered non-Master techs, mastered Master techs (once per mastering), the
  chosen option, complete cards' techs, Gathering's copy (3.2), with brackets (Q74.8).
  Scenarios: `techs.yaml` "A forage type bonus", "A food type bonus", "An extra type bonus", "A
  Choose one tech gives only the effect chosen", both bracket scenarios, the three connected
  scenarios, "A plain plus 1 Strength tech", "Increase resource limit by 3", "Lower upkeep level
  by 1", "Increase Action count by 1", "Two techs with the same effect each give it", "While
  the tribe has no Leader", the three "Increase Influence count" scenarios; `discovery.yaml` "A
  discovered tech is in effect at once", "A Master tech is not in effect until it is mastered",
  "A Master tech is in effect once it is mastered", "The related techs printed on a card have no
  effect"; `ages.yaml` "A tech that can be mastered twice gives its effect each time", "A tech
  with a Master again effect". Forage bonuses go through `forageHex`/`forageEffectOf`; counts
  through `actionCountOf`/`influenceCountOf` (from the next morning, TB4.5); limits where phase
  04 computes them. "Every mastering +1 Morale" goes into item 2's mastering here.
  Done (2026-12-15), Q78: D7.32 and 4 new scenarios first (`HARNESS:` commit); the item's
  scenarios and the 4 new ones pass. Differs: no list of 07 texts is needed, since every text is
  read (Q78.2); limits, counts and the upkeep level are computed from the techs, not stored
  (Q78.5). For later items: `techEffectsOf(tribe)` gives the typed effects in effect
  (`TechEffect`, read by `readTechEffect`); filter by `kind`. `eventGainsOf(tribe, event)` gives
  the gains of "When starved", "When attacked", "Every build" and the like; `gainHexEffects`
  gains a list of `HexEffect`s (positive amounts only). An ability's and a purchase's `cost` keeps
  the printed negative amounts. Gathering's copy (3.2) goes into `techEffectsOf` (it reads
  texts through `effectTextsOfTech`, then `resolveBrackets`). `foodLimitOf`, `resourceLimitOf`,
  `countBonusOf` and `techBonusOf` are where limits and counts come from; never read
  `tribe.foodLimit` or `tribe.resourceLimit` directly in the rules. The D7.32 readings of hex
  exhaustion and recovery costing 0 (`free_exhaustion`, `free_recovery`) are read but built by
  no item yet: item 3.4 (or 3.2) should build them with a scenario.
- [x] **3.2 Abilities, purchases, Gathering and drawing a card** (large). Covers D7.2, D7.4,
  D7.15 (own limits), D7.24, D7.26, D7.27, D2.5 (drawing). Scenarios: `techs.yaml` the four
  ability scenarios, the three Pay scenarios, "Two abilities with the same effect each have
  their own limit", both tap scenarios, the five Gathering scenarios, the five drawing scenarios
  ("When no trade occurs" to "Drawing with the craft version"). New intents `use_ability`
  (`tech`, `unit`, `choice`), `pay` (`tech`), `choose_later` (`tech`, `choice`); Gathering's
  choice in `discover`'s `choices` (Q74.6). An ability's uses are counted per tech per turn and
  cleared at the tribe's next turn; `limit_reached` beyond the limit, for a second purchase and
  a second later choice; an ability with "or" needs `choice` (`invalid_choice`). A purchase's
  morning gain goes into `beginMorning`; its count rise from the next morning (TB4.5). Drawing
  (Q74.7) reuses item 1.1's holding check and receiving bonus, marks the turn so `trade` is
  `limit_reached`, and is refused once the tribe has traded (`traded_with` not empty).
  Done (2026-12-15). The full check failed 5 of 5 times first, then passed on the same
  committed code (194 s, test step 32 s, transform 10 s): the slow runs came from load on the
  machine at that time, not from this item. The three "draws every turn order" tests were
  close to vitest's 5 s limit anyway (3.9, 3.4 and 2.6 s in the test step; 1,200 islands at 1.9
  ms each), so the island maker was made faster with the same islands for every seed (a hash of
  1,200 matches is unchanged): `placeLandPockets` counts the fitting lands of a free hex from its
  neighbours' lands, and `createIslandShape`'s reach search keeps only the last two layers. The
  three tests now take 2.2, 2.1 and 2.1 s, the test step 23 s; the full check passes (179 s).
  Q79: the 20 scenarios pass. Differs: `use_ability` also takes `makeRoom`;
  a tech without the ability (or purchase, or Gathering) in effect is `invalid_choice`; the
  tribe keeps `abilitiesUsed` and `purchases` (in the view), and a draw this turn is read from
  them. For later items: `namedTechEffectsOf(tribe)` gives each effect with its tech's name
  (`techEffectsOf` is built on it); `abilityOfTech`, `purchasedRewardsOf`, `hasDrawnThisTurn`,
  `gatheringOptionsOf` (the techs Gathering may copy, for the bots and 4.2's control) and
  `payHexCost` (a printed cost, also used by foraging) are there to reuse. The new intents
  joined `CARD_INTENT_TYPES`. Hex exhaustion and recovery costing 0 (D7.32) are left to 3.4.
- [x] **3.3 Past tense, starved, attacked, combat and escaping** (large). Covers T4.1, D7.9,
  D7.10, D7.11, D7.18, D7.21 (combat bonuses, C1.2), C3.6, and Q74.9's attack readings.
  Scenarios: `techs.yaml` from "A past tense effect gives nothing before the end of the turn" to
  "A Human plus 1 Strength tech is a bonus in combat" (9), and the four C3.6 scenarios ("Watch
  Tower lets an escaping unit move 3 hexes" to "An escape longer than the techs allow"). The turn
  remembers each [Human]'s and [Warrior]'s moves (from, to) and the hunts; the past-tense gains
  come in T5.4's place in `continueEndOfTurn` (phase 04 left it empty, Q54.10); "were connected"
  looks at the end of the turn. "When starved" comes right after the feeding step. "When
  attacked" and "the attacker receives -1 Health" happen at once in the attack, also in another
  player's turn. Combat bonuses go into `combatStrengthOf`. Escaping (Q74.10): Planning and
  Watch Tower make the `escape` choice always wait; Watch Tower allows 3-hex lines and paths
  (`freeEscapePaths`, `answerEscape`) and +1 Opportunity per escape. Add the attack readings'
  scenarios to D7.32 (a `HARNESS:` commit).
  Done (2026-12-15), Q80: four scenarios for D7.32's attack readings first (`HARNESS:` commit,
  in `required.yaml`); the item's 13 scenarios and the 4 new ones pass. Differs: an attack
  counts as the attacker's move for past-tense effects; `AttackAwaitingEscape` gains
  `isAttackerUnitLossDue` (Throwing can take the attacker to 0 Health). For later items: each
  tribe keeps `turnMoves` (kind, from, to; `withTurnMove`, also from `moveAttacker`) and
  `turnHunts` (in `huntOnHex`), cleared when its turn passes; `unitTracksOf` follows each unit's
  moves, so a second move (3.4) counts the same unit once. `gainWhatFits` gains a list into a
  full pool without making room; `gainAttackBonuses` gives "Attack +X" and the extra
  experience; `escapeTechsOf` says whether an escape may choose its direction or go 3 hexes.
  Item 3.4's Hunting bonuses go into `huntOnHex` next to `turnHunts`.
- [x] **3.4 Moving, scouting, hunting and trading techs** (large). Covers D7.1 (Hunting,
  Scouting, Trade), U6.4, D7.22, D7.23, M4.4, D7.31, TR1.5 (tech rewards), TR1.7, TR1.8, and
  Q74.9's trade range and [Leader] readings. Scenarios: `techs.yaml` "A Hunting bonus", the two
  Scouting scenarios, the three second-move scenarios, both free-move scenarios, "Hunting
  connected to your unit", the four trade scenarios, both boat scenarios. Second moves: each
  second-move tech lets one more unit of its kind move a second time per turn at its price;
  `moves_used` reaches 2 and a third is `no_move_left`. M4.4 goes into `findEntryRejection`.
  Trade (Q60.12 left these to 06): the step's `resources` takes the tech rewards, paying 1
  Influence per different resource (less with TR1.7, never below 0); trade range adds to
  `TRADE_DISTANCE_WITHOUT_RANGE`; TR1.8 lets two [Human] each connected to a Waterbody hex
  trade at any distance. Add the trade range and [Leader] readings' scenarios to D7.32.
  Also build D7.32's "Hex exhaustion costs 0 Opportunity" (`free_exhaustion`, in `exhaustHex`)
  and "Hex recovery costs 0 Culture" (`free_recovery`, in `recoverHex`), each with a scenario in
  `techs.yaml` added in a `HARNESS:` commit (in `required.yaml`, phase 06; protected) (Q79.10).
  Done (2026-12-15), Q81: four scenarios for D7.32's trade range, [Leader] second move, free
  exhaustion and free recovery first (`HARNESS:` commit, in `required.yaml`); the item's 12
  failing scenarios and the 4 new ones pass. Differs: second moves and free moves apply to
  `move` only; the cheapest unused second-move tech is taken first; the tribe keeps
  `freeMovesUsed` (save only); `trade` also takes `makeRoom`; "Moving to and from settlement is
  free" waits for 07. For later items: `moveAllowanceOf(tribe, unit)` says whether a unit may
  move and at what price (bots and the placeholder screen can read the same rules only through
  the view: a unit's `movesUsed` and the tribe's techs); the trade intent's `resources` is
  optional (none taken when left out), so the client's `TradeChoices` and the bots' `tradeIntents`
  still send none: item 4.2 adds the choice of resources, item 5 the bots'. `isInTradeRange` and
  `tradeRewardsOf` hold trade's range and rewards; `isHexConnectedTo` is the shared "connected
  to a type" check.
- [x] **4.1 The card row, held cards, discovering and mastering on the placeholder screen**
  (large). Covers UI2 as far as the placeholder screen goes (the design comes in 13). The card
  row with a take control for each card, each tribe's held cards with their techs as text
  (discovered, mastered, chosen) and steal controls where allowed by the view's data, a
  discover control choosing 2 techs (1 when one is left) and the option of each "Choose one:"
  tech, master controls for techs, cards and ages, the tribe's age, holding places, complete
  cards and unlocked parts. Texts for the new reasons and pending intents. Component tests with
  the fake host; a browser test that takes a card, discovers and masters (run only that spec
  locally, `--workers=2`, after stopping any old `wrangler dev`, CF-06).
  Done (2026-12-15), Q82: component tests (`GameScreenCards.test.tsx`) and the browser test
  `e2e/discoveryCards.spec.ts` pass (3 viewports, locally `--workers=2`). Differs: the card data
  moved to `src/shared/` for the tech texts (Q82.1); the browser test plays up to 4 turns to
  find a card with a Master tech (Q82.4); the board's Tracks gain "Mastered ages" and "Holding
  places" (used of places). For later items: card controls show when `isFreeToAct(view)` (own
  turn, nothing waiting); the take and steal controls send no `makeRoom` and the discover
  control offers no Gathering choice: item 4.2 adds both (Q82.3), next to its ability choices
  (`DiscoverControl`, `CardRow`, `HeldCards`; `GiveUpChoice` is the existing make-room control).
  A held tech's text is "<name>, <state>: <effect>" (`heldTechText`), and each card's techs are
  the list "Card N techs"; the bots (item 5) can read the same shared data (`cardTechsOf`,
  `masteringsOf`, `choiceOptionsOf`) from `src/shared/`.
- [x] **4.2 Abilities, payments and later choices on the placeholder screen** (large). Controls
  for each ability in effect (with its unit or option), each purchase not yet bought, and
  Gathering's later choice; the free moves and second moves need no control. Component tests;
  extend 4.1's browser test with an ability.
  Done (2026-12-15), Q83: component tests (`GameScreenAbilities.test.tsx`), engine tests
  (`viewForAbilities.test.ts`) and the new browser test in `e2e/discoveryCards.spec.ts` pass (3
  viewports, locally `--workers=2`). Differs: the view gains each tribe's `abilities` and
  `tradeResources` and the viewer's `gatheringOptions` (Q83.1); take, steal and trade send
  `makeRoom`, discovering Gathering offers its choice, and trade offers its tech rewards (Q82.3,
  item 3.4's note); the ability browser test starts new matches instead of playing turns
  (Q83.5); `tools/simulator/` is protected after all (`kit.json`), so `findViewProblems.ts`'s
  change is listed (Q83.6). For later items: the bots (item 5) can read `tribe.abilities`
  (`usesLeft`, `choices`, the tap unit kind), `tribe.tradeResources` and
  `view.gatheringOptions` instead of the card texts; `GATHERING_EFFECT` is now in
  `src/shared/`; `NamedTechEffect` carries its `text`.
- [x] **5 Bots, the simulator and the invariants** (large). The bots learn `take_card`,
  `steal_card`, `discover` (with choices), `master` (techs, cards, ages), `use_ability`, `pay`
  and `choose_later` from the `PlayerView` only, weighted so that tribes take cards, discover,
  complete and master ages. The simulator reports the counts of Q74.12, and a phase-end run fails
  when any is 0. The invariants `holding-places-respected` and `age-matches-complete-cards` are
  measured from this phase (`MEASURED_INVARIANTS.ts`; `findCardProblems` is the place); the
  hostile steps cover a `take_card` of a card not in the row and a `discover` of a tech not held.
  Check that `npm run check` stays under 5 minutes (phase 05 took 3.04).
  Done (2026-12-15), Q84: bot tests (`chooseRandomIntentCards.test.ts`, a trade with rewards),
  simulator tests (`cardTally.test.ts`, `cardInvariantChecks.test.ts`, the two hostile steps).
  Differs: the stocked start now holds an age 1 card (Q84.2), since dealt matches never leave
  age 0; `discovery-cards-conserved` had missed complete cards (Q84.4); the engine's tech
  reading was made faster (Q84.6), as matches with cards took 20 s each. The existing bot tests'
  random sequences gained one draw (the bot passing over the card actions); their expectations
  are unchanged. For later items: a phase-end run plays 120 matches at about 3 s each.

### Finish

Found by builder 4.1, for the owner (outside this phase, not changed): `.prettierignore` lists `rules/`, which also leaves every file under `src/rules/` unchecked by Prettier.

#### Finisher results (2026-12-15)

- Required entries: every scenario, invariant and budget of this phase carries phase "06" in `harness/required.yaml`; `npm run harness:check` 794 scenarios, 0 problems.
- Local `npm run check`: green (566 tests, coverage 97.04 lines, 93.26 branches). Screenshots of `discoveryCards.spec.ts` committed under `harness/screens/`. No new check applies, so `docs/enforcement.md` is unchanged.
- Local `npm run harness:phase-end`: FAILED, see F3.
- GitHub branch check, run 49610348628 (sha 72dfb45): `check` job failed (F1), `browser-tests` job failed (F2), 23 browser tests passed. Neither failure is a time-out, so no rerun.

**F1. Coverage on GitHub is below the threshold.** `check` job fails at `npm run test`: "Coverage for branches (87.16%) does not meet global threshold (90%)"; GitHub reports All files 95.85 lines, 87.16 branches. Locally the same 71 test files and 566 tests give 97.04 and 93.26. Low files in the CI table include `stealCard.ts` 35.29, `takeCard.ts` 81.81, `...tForAbility.ts` 50, `useAbility.ts`, `viewFor.ts`. Find what covers them locally and not on GitHub (a test whose run depends on the machine or an environment variable, or the harness project's matches) and make the engine tests cover them on their own.

Fixed (fixer A, 2026-12-15): see R2. The `engine` project alone now gives 90.65% branches (was 87.19% locally, 87.16% on GitHub).

**F2. Browser test fails on GitHub.** `e2e/firstPath.spec.ts:157` "two players play the first path through refresh and room restart", 1280x720, at `moveAgainAndSeeItRejected` (line 72): expected "That unit has used its moves this turn." but the alert said "A unit cannot enter that hex: Mountain Belt never, Sea only once crossing the sea is unlocked, ..." (`enterNeighbour` picked a hex the unit cannot enter). Trace is in the run's artifacts. The test must pick a neighbour the unit can enter; the engine's answer is correct.

Fixed (fixer D, 2026-12-15): the second move goes back to the hex the unit came from (`scoutAndMove` returns it), which it can always enter, so the alert is always `no_move_left` (Q86.3). `firstPath.spec.ts` passed locally at all three sizes.

**F3. Phase-end run: `server-cpu-per-action` over its budget.** `harness:phase-end` measured 10.6 ms (limit 10); a plain `npm run harness` run right after measured 8.97 ms; phase 02 measured 0.2 ms. The unit is the slowest of each action's fastest of 5 repeats (TE-09), so this is a real slowdown of one accepted action in the session since phase 02, not a load spike. Find the slow action (likely view building or tech reading) and speed it up; do not raise the budget.

Fixed (fixer B, 2026-12-15): see R3. The timing session measured 8.68 ms before the fix and 2.22 ms after on the same machine (slowest of the fastest of 5 repeats); the local `npm run harness:phase-end` after the fix (commit ce25291) passed, with `server-cpu-per-action` at 2.19 ms (limit 10); `npm run check` green.

#### Phase review (2026-12-15)

Verdict: ready after fixes. The rules checked match the spec; the refusal orders match Q75.1, Q76.1 and Q77.2; every protected change is on the approval list.

**R1 (blocker). Simulated matches never move through the ages.** Highest age 1; every age-1 mastering comes from the stocked start (Q84.2), whose tribes start with `unlocked: LOCKED_PARTS`, so mastering unlocks nothing. Never exercised: the next deck coming into play (D2.3), decks 2-6, age skipping (AG1.1), the upkeep drop past 1 (AG1.4), unlocking by age (AG1.3). Fix: a third start kind (`later_age`) with `deckInPlay` a seeded age 1-5, earlier decks (nearly) emptied, complete cards one age lower and only the parts those ages unlock; some phase-end matches with a near-empty age-0 deck; `cardTallyShortfalls` fails when the highest age is below 2, no deck came into play, or no age mastering unlocked a part. Files: `tools/simulator/startStateFor.ts`, `STOCKED_TRIBE.ts`, `cardTallyShortfalls.ts`.

Fixed (fixer C, 2026-12-15): a third simulated start, `later_age` (Q85.1), a third of the matches: a seeded deck in play from age 0 to 5 that holds the row and 2 more cards, earlier decks discarded, each tribe a complete card of the age before with that age's parts and masterings, and a card to complete of the deck's age (even seats) or the next (odd seats, so completing it skips an age). The counts add parts unlocked by mastering an age, decks coming into play and ages skipped, and the highest age is now one a tribe moved into during the match; a phase-end run fails when any of them is 0 or the highest age is below 2 (Q85.2). Local `npm run harness:phase-end` passed (289 s): over 120 matches 165 ages mastered unlocked 114 parts, the next deck came into play 63 times, 44 ages skipped, highest age 6, no invariant broken. `npm run check` green (3.3 minutes). Differs from R1: `STOCKED_TRIBE.ts` is unchanged (the later age start reuses its resources); the near-empty deck is the later age start's own deck in play, from age 0 to 5, not a separate kind of dealt match.

**R2 (F1's cause).** The GitHub figure is the `engine` project alone (`npx vitest run --project engine --coverage` = 87.16%); locally the `server` project's coverage of `src/rules` is added (93.26%). Files covered only through server tests: the `*_EFFECT_RULES.ts` tables, `readGains.ts`, `placeLandPockets.ts`, `createIslandShape.ts`, `createIsland.ts` and about one branch each in others (likely the reader tables are hit only at module load through Q84.6's cache). Never run by any test: a successful steal (`stealCard.ts`) and a successful tap (`tapUnitForAbility.ts`). Fix: engine tests in `src/rules/` that call every reader rule with a text each, a successful `steal_card` and a successful tap.

Fixed with F1 (fixer A, 2026-12-15): engine tests through `apply`, `createStateFromGiven` and `readTechEffect` for a successful steal (with the owner's unspent Influence added to the cost, full holding places), take refusals, a successful tap and an already tapped unit, the past tense triggers "2 [Human] moved", "2 of your [Human] were connected", "[Leader] was connected to your unit" and "moved from", exhaust refusals (not unlocked, face down, not connected, all counters on the map), count bonuses that wait for their condition, and texts of a known kind with an unknown word. `npx vitest run --project engine --coverage` (the GitHub figure) went from 87.19% to 90.65% branches (lines 97.78). About 30 of the branches still uncovered are the `?? ""` fallbacks in the `*_EFFECT_RULES.ts` tables, which no test can reach: `readByRules` already turns every missing group into `""`. "Every train" gains (Weapons) do not act yet; they come in phase 07, as planned.

**MP-04 check of fixer B's change (fixer A, 2026-12-15).** `src/server/acceptAction.test.ts`: an accepted action whose only changes are hidden from every player (a face-down hex's land, the order of the discovery and event decks) raises only the acting player's state version; a change every player sees raises every version. The spec has no information hidden from one seat only (V1.1, V1.2, V2.1-V2.3): the shared part of a view is what every seat sees, so "the shared part changed" is the same as "every seat sees a change", as before the change. No fix needed.

**R3 (F3's cause).** `src/server/acceptAction.ts` builds `viewFor` before and after for every seat, then `viewMessageFor` once more; `tribeViewOf` re-reads the techs about 7 times (`foodLimitOf`, `resourceLimitOf`, `holdingPlacesOf`, `abilityViewsOf`, `tradeResourcesOf`, `upkeepLevelOf`, `upkeepCostOf`); `viewFor` adds `gatheringOptionsOf`; `withStrengthOfNewTechs` (`apply.ts`) reads every tribe's techs twice per card action; Q84.6's cache misses bracket-resolved texts and "Master:" bodies. Fix: build tribe views once per state for all seats; read `namedTechEffectsOf` once in `tribeViewOf` and pass the effects down; precompute the resolved and Master-body texts too.

Fixed (fixer B, 2026-12-15): a profile showed 97% of an action's time in `acceptAction`, building 12 full views per action (4 seats, before, after and the message), and nearly half of that in sorting the hexes (`comparePlaces` split each place's text on every comparison). The seat-independent part of a view (`sharedViewOf`, everything but seat, version, Gathering options and waiting choice) is now built once per state and shared by every seat's view; the hexes are sorted on places read once each; when the shared part changed, every seat sees a change without comparing whole views. Views and messages are unchanged (same fields, same order). The tech reading itself is unchanged: with views built twice per action instead of 12 times, `tribeViewOf` is about 0.5 ms of an action, so passing the effects down and precomputing more texts would change many engine signatures for little gain; `withStrengthOfNewTechs` is under 0.1 ms per action. Answered: not done.

**R4. Reason texts miss this phase's causes.** `src/client/REASON_TEXTS.ts`: `limit_reached` does not mention ability limits (D7.2), a second purchase (D7.4), a second later Gathering choice (D7.26), draw and trade limits (D7.27, Q79.9); `invalid_choice` does not mention an ability, purchase or Gathering not in effect, a missing or wrong option (Q79.3), a wrong tap unit kind (Q79.5), a trade resource no tech gives (Q81.5). Fix: extend both texts, with a component test.

Fixed (fixer D, 2026-12-15): both texts name every cause listed (Q86.2); `GameScreenAbilities.test.tsx` checks each cause in the alert after a refused ability.

**R5. The mastering rule exists in three copies.** `src/rules/masterTarget.ts`, `src/client/masterTargetsOf.ts`, `src/bots/masterIntents.ts`. Fix: the engine computes the mastering targets and sends them in the view (as Q83.1 does for abilities); record it with Q82.2.

Fixed (fixer D, 2026-12-15): each tribe's view carries `masterTargets`, from the engine's `masterTargetsOf`, which keeps the targets the mastering rule (`masteredBy`, moved out of `masterTarget.ts`) accepts; `MasterControls` and the bots' `masterIntents` read them, and `src/client/masterTargetsOf.ts` is gone. `PROTOCOL_VERSION` 5 to 6; save format unchanged (Q86.1). Engine test `masterTargetsOf.test.ts` (each target listed is accepted by `apply`).

**R6 (bears on F2). Browser tests depend on unseeded random matches.** `e2e/takeAMasterCard.ts` and `e2e/useAnAbility.ts` fail about 1% of runs by design (Q82.4, Q83.5). F2: `LANDS_NO_UNIT_ENTERS` in `e2e/firstPath.spec.ts` misses the hard-to-cross extra-to-extra step; fix by moving the unit back to the hex it came from (always enterable). Longer term: a seeded start for browser tests.

Fixed for F2, answered for the rest (fixer D, 2026-12-15): see F2. The seeded start is not built in this phase: it needs a test-only server route; it is a known gap (Q86.4).

**R7. Prettier does not check `src/rules/`** (`.prettierignore` lists `rules/`). Answered: not fixed in this phase. Anchoring the entry changes a protected config and reformats the whole engine, outside this phase's scope; it goes to the owner with the phase's approval (see the note above).

Fixer groups, in this order: B = F3, R3 (speed of views and tech reading); A = F1, R2 (engine coverage); C = R1 (simulator through the ages); D = F2, R6, R4, R5 (browser tests, reason texts, mastering targets).

#### Helper log

| Job | Minutes | Tokens | Tool calls | Result |
|---|---|---|---|---|
| Starter | 6 | 184,212 | 50 | done |
| Builder 1.1 | 41 | 225,450 | 110 | done |
| Builder 1.2 | 11 | 161,421 | 65 | done |
| Builder 2 | 16 | 172,511 | 70 | done |
| Builder 3.1 | 22 | 253,053 | 106 | done |
| Builder 3.2 | 68 | 266,145 | 151 | failed (check slow) |
| Builder 3.2 (check) | 13 | 124,793 | 45 | done |
| Builder 3.3 (resumed after the usage limit; counts after resuming) | 14 | 220,793 | 29 | done |
| Builder 3.4 | 20 | 216,546 | 107 | done |
| Builder 4.1 | 19 | 187,629 | 97 | done |
| Builder 4.2 | 21 | 220,034 | 105 | done |
| Builder 5 | 42 | 212,127 | 102 | done |
| Finisher | 27 | 94,466 | 38 | partial (F1-F3) |
| Phase reviewer | 9 | 158,279 | 88 | done (R1-R7) |
| Fixer B (F3, R3) | 13 | 104,824 | 36 | done |
| Fixer A (F1, R2) | 16 | 152,728 | 79 | done |
| Fixer C (R1) | 19 | 143,969 | 52 | done |
| Fixer D (F2, R6, R4, R5) | 16 | 146,031 | 69 | done |
| Releaser | 27 | 78,685 | 21 | done |
| Deployer | 2 | 65,178 | 9 | done |

## Report

Written by the releaser (2026-12-16).

**Built.** Cards, discovery and ages in the engine, bots, simulator, invariants and client: taking and stealing cards from the row, discovering techs with Ideas, completing and mastering cards and ages, abilities, purchases, trades, Gathering options, holding places, and the mastering targets sent in each tribe's view. Simulated matches now move through the ages (a `later_age` start).

**To try.** Play through the ages on the site: take cards, discover, complete, master age 1 to unlock trade and exhausting, then age 2.

**Differences from the phase file.** See the decisions Q74 to Q86 in `docs/plan/open-questions.md` and the list under For the owner's approval. The stocked start holds an age 1 card (Q84.2); the later age start replaces R1's separate near-empty deck kind (Q85). `PROTOCOL_VERSION` is 6; the save format is unchanged (Q86.1).

**Review.** F1 and R2 fixed (engine coverage 90.65% branches on the `engine` project, as GitHub measures it); F2 and R6 fixed in the test, the seeded browser start left as a known gap (Q86.4); F3 and R3 fixed (`server-cpu-per-action` 2.19 ms); R1 fixed (Q85); R4 and R5 fixed (Q86.2, Q86.1); R7 answered, goes to the owner (Prettier ignores `src/rules/`).

**Final local checks.** `npm run check` green (3.18 minutes); `npm run harness:phase-end` passed (298 s).
