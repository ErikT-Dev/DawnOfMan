# Phase 07: Settlements, traditions, events and scoring

Status: done

## Goal

The whole board game plays to its end: settlements, villages and cities are built, upgraded,
conquered and rebuilt, tribes domesticate, adopt traditions and receive spirit guidance, events
change the land each winter, victory points are scored, and the match ends with its winners.

## Covers

- `settlements.md`: ST1.1–ST1.3, ST2.1–ST2.5, ST3.1–ST3.5, ST4.1–ST4.2, ST5.1, ST6.1–ST6.4.
- `combat.md`: C4.1–C4.2.
- `traditions.md`: TD1.1–TD1.2, TD2.1–TD2.3.
- `map.md`: M5.1–M5.3.
- `events.md`: E1.1–E1.6, E2.1.
- `scoring.md`: SC1.1–SC1.5.
- `turns.md`: T1.4 (moved from 04, Q54.9), T6.1–T6.2, and the city and event steps of T5.4 and
  T5.7.
- `discovery.md`: D7.8, D7.17, D7.25, D7.28–D7.30.
- `actions.md`: A1.4 (every action of the list now exists).

## Builds

1. Settlements: building, levels and upgrading, what they do, conquest and destruction,
   rebuilding, domestication (ST1–ST6), and attacking a settlement (C4).
2. Traditions and spirit guidance (TD1, TD2), and home terrain (M5).
3. Events: the spots, the 24 cards, discarding and drawing each winter, and their effects on
   moving, foraging, hunting and the end of the turn (E1, E2, T5.7).
4. Victory points as they happen and at the end, shown during the game (SC1); the end of the
   game and its winners (T6).
5. The remaining tech effects (D7.8, D7.17, D7.25, D7.28–D7.30).
6. The placeholder game screen: settlements and domesticated hexes on the map, build, upgrade,
   rebuild and domesticate actions, the traditions and spirit guidances, the event spots' effect
   on hexes, victory points, and an end-of-match message with the winners.
7. Bots that build and adopt traditions, so simulated matches reach the end.

## Required scenarios

- `harness/scenarios/settlements.yaml`: every scenario (ST, C4).
- `harness/scenarios/traditions.yaml`: every scenario (TD, M5).
- `harness/scenarios/events.yaml`: every scenario.
- `harness/scenarios/scoring.yaml`: every scenario (SC, T6).
- `harness/scenarios/settlement-techs.yaml`: every scenario (the D7 rules of this phase).
- `harness/scenarios/actions.yaml`: every scenario (A1.4).

**Measured from this phase:** invariants `one-piece-per-level`, `settlements-on-food-hexes`,
`scored-points-never-drop`, `game-ends-with-the-age-6-deck`; budget `simulated-match-ends`.

## What the owner can try

Play a whole match on the live site, from the first scout to the last card of age 6: build a
settlement and raise it to a city, adopt traditions, watch the events change each winter, and see
the winners when the match ends.

## Known gaps

- A whole match has no time limit; a player who stops playing holds up the match (08).
- After the match there is no record, rematch or end-of-match screen beyond a message (10, 12).
- The game screen and the map are still placeholders (13, 14).
- Not every 2-player match ends within the budget's 400 rounds: of seeds 1 to 30, seed 16 took
  409 rounds and seed 7 over 600, when both tribes lose a [Human] to hunger early on a map with
  no Food near their start (Q87.29). The 5 seeds `npm run harness:phase-end` plays end within
  it; faster bots are left to a later phase (Q90).
- The game screen offers domestication on a neighbouring hex also to a tribe whose techs give
  no domestication range, and the server refuses it with `not_neighbouring`: the view does not
  carry the tribe's domestication range (13, Q90).

## Exit criteria

Everything in `kit/process/plan.md` "What every phase must meet", and:

- Bots play 5 seeded matches each for 2, 3 and 4 players to their end (15 in all, Q87.29,
  waiting for the owner's approval; was 100 each, Q87.14), with every invariant holding and
  every match ending within the budget's rounds.

## For the owner's approval

Written by the helpers.

- approved (2026-12-18): Q87.1: **hard to undo.** The saved format and the view change (settlements, lost levels,
  domestications, traditions, spirit guidances, the turn's Easy going move and Birth hex, the
  end of the match and its winners, every tribe's end points): `SAVE_SCHEMA_VERSION` rises to 6
  and `PROTOCOL_VERSION` to 7, once, and rooms saved by phase 06 on the live site close
  themselves on load. Options: a migration (AR-09 needs none before version 1). Shows up in
  item 1.
- approved (2026-12-18): Q87.2: a village or city of any tribe stops a build on or next to it; both [Human] of a build
  must be untapped; upgrading has no placement rule; a fixed order of rejection checks. Options:
  only the tribe's own village and city. Shows up in item 1.
- approved (2026-12-18): Item 1, protected files (WF-04): the game driver in `tools/harness/` reads `given` tribe
  `settlements` and `lost_settlements`, the steps `build`, `upgrade` and `rebuild` (`helper`,
  `level`) and `then` tribe `settlements` and `lost_settlements` (`GIVEN_MATCH_SCHEMA.ts`,
  `unhandledGameGivenValues.ts`, `GAME_STEP_SCHEMA.ts`, `clientMessageForStep.ts`,
  `tribesForThen.ts`), and the simulator describes the new intents in its step log
  (`tools/simulator/intentStep.ts`; `tools/simulator/` is in `kit.json` `protectedPaths`).
  Reason: the scenarios of item 1 use them. Options: none; the scenarios cannot run without.
- approved (2026-12-18): Q87.3: HARNESS change: having both domestications is an end-of-game point (SC1.2), so the
  scenario "Having both domestications raises the Influence count by 1 and scores 1 victory
  point" now checks `end_points: 1`, not `victory_points: 1` (it was counted twice). Options:
  score it at once and drop it from SC1.2. Shows up in `settlements.yaml`, item 3.
- approved (2026-12-18): Q87.4: a lost level stays rebuildable until the tribe has a piece of that level again; a
  rebuild needs the piece free and no part unlocked. Options: rebuildable after a new piece is
  built. Shows up in item 1.
- approved (2026-12-18): Q87.5: an attack on a settlement must say `take` or `destroy` (`invalid_choice` otherwise);
  attack and conquest are paid together; `take` with the piece in use destroys; taking over
  needs no part unlocked. Options: destroy by default. Shows up in item 6.
- approved (2026-12-18): Q87.6: only the owner's units (and city) get a settlement's Food and Strength bonuses.
  Options: anyone next to it. Shows up in item 2.
- approved (2026-12-18): Q87.7: domestication does not tap the [Human]; a wrong extra type is `invalid_choice`; "costs 1
  Production less" leaves -2 Action -2 Opportunity. Options: tap it. Shows up in item 3.
- approved (2026-12-18): Q87.8: traditions and spirit guidance need no unlocking; Choose home terrain needs `at`; Free
  exhaustion frees every Opportunity of an exhaustion, D7.28's extra included. Options: only the
  first Opportunity. Shows up in items 4 and 10.2.
- approved (2026-12-18): Q87.9: the event deck is reshuffled when a draw finds it empty, from all 24 cards except those
  already drawn in that draw. Options: shuffle all 24 (a card could then lie in two spots).
  Shows up in item 7.
- approved (2026-12-18): Q87.10: Plenty on a Birth, Experimenting, Production, Influence, Strength or Action hex needs
  the player's `choice`; a city's end-of-turn forage gets Food; Permanent Home's Birth lasts
  through the end-of-turn steps. Options: no Plenty extra for the city. Shows up in items 8 and
  10.1.
- approved (2026-12-18): Q87.11: Easy going's free move is the first move of a [Human] onto or off such a hex, before
  any tech's free move; no attack or escape enters an Inhospitable hex. Options: a tech's free
  move first. Shows up in items 7 and 8.
- approved (2026-12-18): Q87.12: only creating a [Human] (U5) scores, not training. Options: training scores too.
  Shows up in item 9.
- approved (2026-12-18): Q87.13: after the match every game action is `game_over`; winners are the highest total of
  scored and end points, ties shared. Shows up in item 9.
- approved (2026-12-18): Q87.14 (replaced by Q87.29: 5 matches per player count, not 100): the exit criterion's 300
  matches run in `npm run harness:phase-end`, split if one run would take over about 8 minutes.
  Options: fewer matches. Shows up in item 12.
- approved (2026-12-18): Q87.15: the city forages its hex as its owner's unit would, paying the hex's cost, and forages
  nothing when the cost cannot be paid; in T5.4 the city forages, then past-tense effects, then
  the craft of each village and city; another tribe's settlement refuses moves, escapes and
  creating with `cannot_enter`. Options: the city forages without paying. Shows up in item 2.
- approved (2026-12-18): Q87.16: domestications are kept as kinds, without their hexes; the second raises the Influence
  count shown at once (Influence to spend from the next morning, TB4.5) (replaced by Q89: the
  count rises from the next morning); a fixed order of
  rejection checks. HARNESS change: the scenario "Having both domestications ..." checked
  `upkeep_level: -6`, below TB7.2's lowest level; it now checks -5. Options: keep each
  domestication's hex; raise the count the next morning. Shows up in item 3.
- approved (2026-12-18): Item 3, protected files (WF-04): the game driver reads `given`/`then` tribe `domesticated` and
  the step field `kind` (`GIVEN_MATCH_SCHEMA.ts`, `unhandledGameGivenValues.ts`,
  `tribesForThen.ts`, `GAME_STEP_SCHEMA.ts`, `clientMessageForStep.ts`), and the simulator
  describes `domesticate` in its step log (`tools/simulator/intentStep.ts`). Reason: the
  scenarios of item 3 use them. Options: none.
- approved (2026-12-18): Q87.17: traditions are kept as a count for each, and the limits, upkeep level and trade range
  are computed from them; `adopt_tradition`'s order of checks (`at` with another tradition is
  `invalid_choice`); M5.2's Food comes only with a `move` of a [Human]. Options: limits raised on
  adoption; `at` ignored; Food for escapes and scouting too. Shows up in item 4.
- approved (2026-12-18): Item 4, protected files (WF-04): the game driver reads `given` tribe `traditions`, `then` tribe
  `traditions` and `home_terrain`, and the step `adopt_tradition` with its field `tradition`
  (`GIVEN_MATCH_SCHEMA.ts`, `unhandledGameGivenValues.ts`, `tribesForThen.ts`,
  `GAME_STEP_SCHEMA.ts`, `clientMessageForStep.ts`), and the simulator describes
  `adopt_tradition` in its step log (`tools/simulator/intentStep.ts`). Reason: the scenarios of
  item 4 use them. Options: none.
- approved (2026-12-18): Q87.18: spirit guidance's order of checks (`limit_reached`, then `cannot_pay`). Options: none.
  Shows up in item 5.
- approved (2026-12-18): Item 5, protected files (WF-04): the game driver reads `given`/`then` tribe `spirit_guidance`
  and the step field `number` (`GIVEN_MATCH_SCHEMA.ts`, `unhandledGameGivenValues.ts`,
  `tribesForThen.ts`, `GAME_STEP_SCHEMA.ts`, `clientMessageForStep.ts`), and the simulator
  describes `receive_spirit_guidance` (`tools/simulator/intentStep.ts`). Reason: the scenarios
  of item 5 use them. The driver's own test of a "not yet" game scenario
  (`createHarnessSetup.test.ts`) used the step `receive_spirit_guidance`, which the driver now
  handles; it now uses `then` `winners`, which no driver handles yet (item 9 must pick another
  unhandled field, or test the "not yet" report another way). Options: none.
- approved (2026-12-18): Q87.19: an attack's order of checks; a settlement with no unit on it costs its owner Health
  for the Strength it lacks (C2.5), as a unit would; the attacker forages before the settlement
  changes hands. Options: no Health loss for an empty settlement; the takeover first. Shows up
  in item 6.
- approved (2026-12-18): Item 6, protected files (WF-04): the game driver reads the step field `settlement` of
  `attack` (`GAME_STEP_SCHEMA.ts`, `clientMessageForStep.ts`), and the simulator describes an
  attack's take or destroy in its step log (`tools/simulator/intentStep.ts`). Reason: the
  scenarios of item 6 use it. Options: none.
- approved (2026-12-18): Q87.20: the state keeps the event discards and a hidden seed for the event deck's reshuffle
  (drawn after everything else when the cards are dealt, never in a view); the winter draw comes
  before the first player's winter morning; Inhospitable refuses every entry (move, escape,
  attack, scouting, creating), forage (the city's too) and hunting. HARNESS changes: a scenario
  without `events` has 3 `Empty` cards in the spots (HARNESS.md; 15 earlier scenarios met a
  random Inhospitable type otherwise), and "A recovered hex can be foraged from the next turn"
  gives an `event_deck`, as it crosses into winter. The saved state gains `eventDiscards` and
  `eventShuffleSeed` within Q87.1's raised version (no new raise). Options: the shuffle's
  numbers from public information (V2.2); `events` added to each of the 15 scenarios. Shows up
  in item 7.
- approved (2026-12-18): Item 7, protected files (WF-04): the game driver reads `given` `event_deck` and `then`
  `events` and `event_deck` (`GAME_DRIVER.ts`, `GIVEN_MATCH_SCHEMA.ts`, `startGameSession.ts`),
  and the simulator's invariant `event-cards-conserved` counts the event discards
  (`tools/simulator/findCardProblems.ts`). Reason: the scenarios of item 7 use them, and the
  discarded events would otherwise break the invariant. Options: none.
- approved (2026-12-18): Q87.21: the Easy going move needs a move the [Human] could make anyway (it is free and not
  counted, not an extra move); the end-of-turn Food is 1 per tribe; the trade range +1 counts
  for the trading tribe's [Human]; a `choice` where the hex offers none is `invalid_choice`;
  `forage` and `attack` carry `choice` as a string checked by the rules; the view shows
  `isEasyGoingMoveUsed` (within Q87.1's raised versions). Options: an extra move; Food per unit;
  the partner's hex counting; a needless choice ignored. Shows up in item 8.
- approved (2026-12-18): Item 8, protected files (WF-04): the game driver sends the step field `choice` with `forage`
  and `attack` (`clientMessageForStep.ts`). Reason: the Plenty scenarios use it. Options: none.
- approved (2026-12-18): Q87.22: every Idea received through a gain scores, except the free summer Idea (also through
  `make_room`); end points read the Influence count and the Strength count, and 4 or more
  upgrades in all give 1 point; the match ends when a round ends with the age 6 deck in play and
  empty (no flag in the state); the state and the view hold `winners` (null while playing) and
  the view's tribes `endPoints`, within Q87.1's raised versions. Options: a flag when the deck
  empties; the Strength in effect. Shows up in item 9.
- approved (2026-12-18): Item 9, protected files (WF-04): the game driver reads `given` `deck_in_play` and `then`
  `game_over`, `winners` and tribe `end_points` (`GIVEN_MATCH_SCHEMA.ts`, `GAME_DRIVER.ts`,
  `startGameSession.ts`, whose `readMatchThen` now reads the plain state fields from one list to
  stay under the complexity limit, `tribesForThen.ts`); the driver's own "not yet" test
  (`createHarnessSetup.test.ts`) now uses `then` `records`, which no driver handles yet; the
  simulator's view check compares `winners` (`tools/simulator/findViewProblems.ts`). Reason: the
  scoring scenarios use them, and the view gained `winners`. Options: none.
- approved (2026-12-18): Q87.23: "Settlement" in a tech is any of the tribe's own settlements; Permanent Home's
  `use_ability` names the hex (`at`), which is Birth for that tribe until its turn passes, for
  foraging (the city's too) and hunting (no food hex then), kept as `settlementBirthHex` in the
  state and the view (within Q87.1's raised versions); Water Carrying needs a settlement;
  Palisade's +1 Strength counts once, also for an empty settlement; Roads' free move uses the
  unit's move but no tech free move, and the Easy going move goes first; "once you have
  village" needs a village (a city is not one). Options: hunting left alone; a city counting
  as a village. Shows up in item 10.1.
- approved (2026-12-18): Item 10.1, protected files (WF-04): the game driver sends the step field `at` with
  `use_ability` (`tools/harness/clientMessageForStep.ts`). Reason: the Permanent Home scenarios
  use it. Options: none.
- approved (2026-12-18): Q87.24: Home Culture's extra Opportunity comes once from every other tribe with the tech
  whose settlement is on or next to the hex, and Free exhaustion makes it free too; "Every
  build" gives its Action to spend at once, also for an upgrade or a rebuild; Passage Rites
  counts the hex the unit attacked from (on or next to the home terrain). Options: the hex
  attacked; "Every build" raising the Action count. Shows up in item 10.2.
- approved (2026-12-18): Q87.25: the view tells the screen which event spots apply to each hex (`eventSpots`) and
  where a forage needs Plenty's choice (`needsPlentyChoice`), and Permanent Home shows as its
  own ability kind (`settlement_hex`), within Q87.1's raised versions; building, upgrading,
  rebuilding, domesticating, conquest, Plenty's choice and Permanent Home are tested on the
  screen by component tests, not a browser test, since a fresh match cannot reach a build; the
  browser test covers an event's effect on the hexes. Options: the client working out the
  event rules itself; a test-only route to set a room's state. Shows up in item 11.1.
- approved (2026-12-18): Item 11.1, protected files (WF-04): the simulator's view check builds the hexes' new fields
  `eventSpots` and `needsPlentyChoice` (`tools/simulator/findViewProblems.ts`). Reason: the
  view gained them. Options: none.
- approved (2026-12-18): Q87.26: the tradition and spirit guidance tables (times, costs, prices) moved from
  `src/rules/` to `src/shared/` so the screen shows what the engine charges; a Traditions button
  opens a window with the home terrain, the traditions and the spirit guidances, offering Adopt
  and Receive during the player's own turn (payment is the server's check); the tribes list and
  the boards show end points; at the end, "The match is over" names the winner or the tied
  winners and every game control is gone. Options: the tables in the view; a separate end
  screen (phases 10, 12). Shows up in item 11.2.
- approved (2026-12-18): Q87.27: the costs of building, rebuilding, domesticating, attacking and conquering and the
  domestication extras moved from `src/rules/` to `src/shared/` so the bots offer only what they
  can pay for; the bots adopt traditions only below upkeep level 1 and keep 1 Influence for a
  card. Options: costs in the view; bots taking `cannot_pay` rejections. Shows up in item 12.
- approved (2026-12-18): Item 12, protected files (WF-04): `tools/simulator/simulateMatch.ts` and `SimulatedMatch.ts`
  (a match stops when `winners` is set; `hasEnded`), `findStateProblems.ts`,
  `findStepProblems.ts`, `MEASURED_INVARIANTS.ts` and the new `findSettlementProblems.ts`,
  `findScoringProblems.ts` and `settlementInvariantChecks.test.ts` (the invariants
  `one-piece-per-level`, `settlements-on-food-hexes`, `scored-points-never-drop`,
  `game-ends-with-the-age-6-deck`). Reason: the item measures them. Also
  `findTribeProblems.ts` and its test: the Health bound of `tracks-within-bounds` now counts
  Healthier life (`healthLimitOf`), which the bots now adopt (the bound was the tribe's base
  limit, and a seeded match failed on Health 9 of 9). Options: none.
- approved (2026-12-18): Item 12.2, the planning bot (Q87.28): the simulator plays `chooseBotIntent`, which follows a
  plan (feed the units, keep Health, work the Opportunity/Skill/Culture/Morale chain to
  Production, master card targets before ages, take the row card needing the fewest masterings,
  choose the options that need no mastering, spend experience on Production) most of the time
  and plays as the random bot otherwise. Options: weights only in the random bot (tried: no match
  ended). Shows up in the simulator and the harness report only.
- approved (2026-12-18): Item 12.2, protected files (WF-04): `tools/simulator/buildSimulatedStep.ts` (plays
  `chooseBotIntent`); `simulateMatch.ts`, `SimulationRun.ts`, `startSimulationRun.ts` and
  the new `findStepSaveProblems.ts`, `replayNewActions.ts`, `SavedReplay.ts` (after every
  accepted action the saved state is compared and only the new log entries are replayed onto
  the replay kept so far; the full load and replay from the seed runs once at the match's end);
  `CombatTally.ts` renamed `ActionTally.ts` with settlements built and traditions adopted, in
  `tallyAcceptedAction.ts`, `totalTally.ts`, `tallyShortfalls.ts` (a phase-end run fails when
  no simulated match built a settlement or adopted a tradition), `SimulatedMatch.ts` and
  `simulateMatch.test.ts`. Reason: the full replay after every action made a match to the end
  quadratic in its length; the tally must show the new parts are played. Options: replay in
  full only every N actions (weaker between them).
- approved (2026-12-18): Item 12.2, matches to the end (Q87.29): `npm run check` plays 1 seeded match from the dealt
  start to its end for each player count, `npm run harness:phase-end` 5 (15 in all, not the
  exit criterion's 300), every invariant checked after every step; a match stops after the
  budget's 400 rounds and is then a problem. Options: 300 matches split into about 15 commands
  of 8 minutes; matches without the per-step checks (the exit criterion asks for them).
  Shows up in the harness report and the phase's exit criterion.
- approved (2026-12-18): Item 12.2, the bots (Q87.29): they plan 95 % of their steps (was 80 %), never forage a hex
  whose Food cost leaves their units unfed, forage any hex that gives Food or head for land still
  face down when no Food hex is known, and build, upgrade or rebuild when nothing is left to do
  with their cards. Options: other shares (80 % cut a turn short with a random end of turn).
  Shows up in the simulator only.
- approved (2026-12-18): Item 12.2, protected files (WF-04): `tools/simulator/SIMULATION_COUNTS.ts`,
  `SimulationOptions.ts` (`maxRounds`), `SimulatedMatch.ts` (`roundsPlayed`),
  `simulateMatch.ts` (the round stop; no leak check in a run without checks), `runSimulation.ts`
  and the new `playMatchesToEnd.ts` (the budget `simulated-match-ends`, a problem for a match
  that does not end), `simulationReport.ts` (matches to the end, settlements, traditions),
  `findLeaks.ts`, `findViewProblems.ts`, `findStepProblems.ts` (each view built once per step,
  only seats whose version moved compared), `simulateMatch.test.ts`, `cardTally.test.ts`
  (`maxRounds`). Reason: the item measures the budget, and the checks made a match to the end
  too slow. Options: none.
- approved (2026-12-18): Finding F1 (Q88): a unit that has used its moves is refused with `no_move_left` before the hex
  it would move onto, scout onto or attack is checked (was: the hex first, so a move back across
  two Waterbody or Mountain hexes said `cannot_enter`). Written into U4.2, with 3 new scenarios.
  Options: keep the order and steer the browser test away from such hexes; accept either reason
  in the test. Shows up in the reason a player sees for a second move.
- approved (2026-12-18): Finding F1, protected file (WF-04): `harness/required.yaml` gains the 3 new scenarios
  (phase 07). Reason: every scenario is on the required list. Options: none.
- approved (2026-12-18): Review R2 (Q89): an attack by a unit that has used its moves is refused with `no_move_left`
  before the target is checked, also on a hex with no enemy (was `no_enemy_there` or
  `invalid_choice`). U4.2 already says "whichever hex"; 1 new scenario. Options: narrow U4.2 to
  hexes with an enemy. Shows up in the reason a player sees for a second attack.
- approved (2026-12-18): Review R3 (Q89): the second domestication raises the Influence count from the next morning
  (TB4.5), not at once; replaces that part of Q87.16. HARNESS change: the scenario "Having both
  domestications raises the Influence count by 1 ..." now checks the count in the next morning;
  1 new scenario checks it is unchanged in the same turn. Options: write a domestication
  exception into TB4.5 and ST6.3. Shows up in the tribe's Influence count, settlement Strength
  and end points during that turn.
- approved (2026-12-18): Review R2 and R3, protected file (WF-04): `harness/required.yaml` gains the 2 new scenarios
  (phase 07). Reason: every scenario is on the required list. Options: none.
- approved (2026-12-18): Review R1 (Q90): the exit criterion now asks for 5 matches to the end per player count, as
  Q87.29 built, not 100; the 2-player seeds that run past 400 rounds (16 and 7 of seeds 1 to 30)
  are a known gap. Options: 300 matches split into about 15 commands; faster bots before the
  deploy. Shows up in the exit criteria and Known gaps.
- approved (2026-12-18): Review R6 (Q90): the game screen offers domestication only once the tribe has unlocked it (the
  view's `unlocked`); offering it on a neighbouring hex without a range tech stays a known gap
  for phase 13, since the view does not carry the range and a view change raises
  `PROTOCOL_VERSION` (AR-10). Options: offer only the Human's own hex (hides a legal choice from
  a tribe with the range tech); add the range to the view now. Shows up on the game screen.
- approved (2026-12-18): Finding F2 (Q91): the engine is right, the browser test assumed a map without event effects.
  `e2e/tribeBoards.spec.ts` now ends turns until the first player must choose a unit to lose
  (Easy going and Inhospitable hexes change how many turns that takes) and checks Health 6 of 8
  while the choice is shown, when TB3.3 sets it, since the events step after feeding can take 2
  more from a unit on an Inhospitable hex. Options: start new matches until no start hex lies
  on an event spot; a test-only seed hook. Shows up in the browser tests only.
- approved (2026-12-18): Finding F3 (Q92): the start of a match is not broken; the player who accepts first sees it
  only at the waiting room's next refresh (3 seconds, Q41), which left 2 of the default 5
  seconds for the rest on a loaded runner. Browser tests now wait for Round 1 for the refresh
  interval plus 5 seconds (`e2e/expectMatchStarted.ts`). Options: a faster refresh after
  accepting (more requests); a push from the room before the start (new server work). Shows up
  in the browser tests only.

## Waiting for the owner

Nothing: the phase needs no secret, account or setting from the owner.

## Progress

Written by the starter (2026-12-16). Weekly usage at start: 57 % (2026-12-16) (the coordinator
passes it to `npm run phase-statistics` as `--usage-start 57` when the phase is done).

For every builder: Q87 (`open-questions.md`) settles this phase's open points; read it first,
and Q74 and Q60 for the conventions phases 05 and 06 set (costs, waiting choices, card intents,
what is in effect). Rule ids are spec rules in `harness/spec/`; field, step and reason names are
those of `harness/HARNESS.md` ("A tribe in `given`", `when`, Actions, Reason codes). The game
driver and its files in `tools/harness/`, the check configs and the `package.json` scripts
`check` runs are protected: each change goes under For the owner's approval with its reason
(WF-04); the simulator in `tools/simulator/` is not. The driver does not yet read `given`
`deck_in_play`, `event_deck` and tribe `settlements`, `lost_settlements`, `traditions`,
`spirit_guidance`, `domesticated` (`GIVEN_MATCH_SCHEMA.ts`, `unhandledGameGivenValues.ts`), nor
the steps `build`, `upgrade`, `rebuild`, `domesticate`, `adopt_tradition`,
`receive_spirit_guidance` (`GAME_STEP_SCHEMA.ts`, `clientMessageForStep.ts`), nor `then`
`game_over`, `winners`, `end_points` (`startGameSession.ts`, `tribesForThen.ts`); each item adds
what its scenarios use. Every new intent gets its schema in `src/shared/` (AR-08), its place in
`GameIntent` and `CLIENT_MESSAGE_SCHEMA`, and its step in the game driver; the main switches of
`apply`, `intentOf` (`handleActionMessage.ts`), the driver's `actionFieldsOf` and the simulator's
`describeIntent` are near the complexity limit, so the new intents get a group of their own, as
`CARD_INTENT_TYPES` did (Q76). Every new reason code (`cannot_build_here`, `piece_in_use`,
`game_over`) goes into `REASON_CODES` with a plain text in `REASON_TEXTS`. Existing code to
extend, not duplicate: `Tribe`, `TribeView`, `TRIBE_VIEW_ENTRIES`, `TRIBE_SCHEMA` (server),
`TRIBE_START`, `tribeFromGiven`, `tribeViewOf`, `sharedViewOf`, `viewFor`, `changeTribe`,
`updateTribe`, `tapUnit`, `findOwnUnit`, `hexNeighbours`, `isHexConnectedTo`, `hexDistance`,
`isUnlocked`, `influenceCountOf`, `upkeepLevelOf`, `foodLimitOf`, `resourceLimitOf`,
`healthLimit` (a tribe field) and `gainHealth`, `forageHex`, `forageHexForTribe`, `forageEffectOf`,
`gainHexEffect`, `huntOnHex`, `combatStrengthOf`, `CombatBonusUnits`, `attackUnit`,
`resolveAttack`, `finishAttack`, `moveAttacker`, `escapeAttackedUnit`, `findEntryRejection`,
`moveUnit`, `moveAllowanceOf`, `exhaustHex`, `EXHAUST_COST`, `recoverHex`, `RECOVER_COST`,
`isInTradeRange`, `applyHealthAtZero`, `loseHealth`, `continueEndOfTurn`, `END_OF_TURN_STEPS`
and `END_OF_TURN_STEP_NAMES` (T5.4 has its step `city_and_past_tense`; T5.7 needs a new step
after feeding), `dealCards` (deals the events), `cardsFromGiven` (`eventsFromGiven`),
`shuffled`, `techEffectsOf`, `techBonusOf`, `countBonusOf`, and the tech effects phase 06
already reads for this phase (`TechEffect`: `settlement_birth_ability`, `free_settlement_moves`,
`settlement_exhaust_cost`, `combat_bonus` "connected to settlement", `attack_experience`
`isNearHomeTerrain`, the past effects `warrior_moved_to_home_terrain` and
`leader_connected_to_settlement`, Q74.11). The client: `GameBoard`, `SelectedHexPanel`,
`UnitActions`, `AttackChoices`, `TribeBoard`, `TribeHoldings`, `TribesPanel`, `TurnBar`,
`BoardActions`, `GameStore`, `REASON_TEXTS`. The bots: `chooseRandomIntent`, `chooseUnitIntent`
and the `*Intents.ts` files. The 14 scenarios of `actions.yaml` (A1.4) already pass; they are
required from this phase and must stay green. Order: 1 to 12 as listed; 6 needs 4 (its
scenarios give `traditions`), 7 needs 2 (a city), 10 needs 1 to 4. Small items (about one
commit): 3 and 5, which one helper can take together; every other item is **large**.

- [x] **1 Building, upgrading and rebuilding settlements** (large). Covers ST1.1 to ST1.3, ST2.1
  to ST2.5, ST5.1, TB4.3, TB7.1 and TB7.3 (the settlement, village and city parts), W4.3, A1.4
  (build, upgrade, rebuild). Scenarios: `settlements.yaml` from "Two Human build a settlement on a
  food hex and are both tapped" to "A city counts as a settlement and as a city" (18), the three
  rebuilding scenarios from "A tribe rebuilds a lost village in a new place at a lower cost" to
  "Only a level the tribe lost can be rebuilt", and "A hex with a settlement cannot be exhausted"
  and "Another tribe's settlement hex cannot be exhausted either": 23. The tribe keeps
  `settlements` (level and hex) and `lostSettlements` (Q87.4); new intents `build` (`at`,
  `helper`), `upgrade` (`at`, `helper`), `rebuild` (`at`, `helper`, `level`); Q87.2 for the
  checks. The Influence count and the upkeep level gain their settlement parts (a city counts as
  a settlement and a city, not as a village, TB7.3). This is the first shape change: raise the
  save and protocol versions to 6 and 7 (Q87.1) and update the server's saved-state schemas and
  the view schema; later items keep the raised numbers.
  Done (2026-12-16): all 23 scenarios pass. `SAVE_SCHEMA_VERSION` is 6 and `PROTOCOL_VERSION`
  7. The intents `build`, `upgrade` and `rebuild` are a group of their own
  (`SETTLEMENT_INTENT_TYPES`, `isSettlementIntent`), handled by `buildSettlement`; `apply`,
  `intentOf`, the driver and the simulator now dispatch every intent group through one grouped
  helper each (`applyGroupedAction`, `groupedIntentOf`, `isHexStep`, `describeHexIntent`),
  because their main functions had reached the complexity limit. Differs from the phase file:
  `tools/simulator/` is protected after all (`kit.json`), so `intentStep.ts` is listed for
  approval; the details Q87.2 left open are recorded under it.
  For later items: `TribeView` and `Tribe` have `settlements` (`Settlement`: `level`, `at`, in
  build order; an upgrade keeps its place) and `lostSettlements` (`SettlementLevel` list);
  `NEXT_SETTLEMENT_LEVEL`, `BUILD_COST` and `REBUILD_COST` (as `HexEffect`, paid with
  `payHexCost`) are in `src/rules/`. Conquest (item 6) adds a lost level with no duplicates
  (Q87.4). A new intent of a later item joins an existing group or the grouped helpers above,
  not the main switches. The driver reads `given`/`then` `settlements` and `lost_settlements`
  and the step fields `helper` and `level` (a plain string; the server's schema checks it).
- [x] **2 What settlements do** (large). Covers ST3.1 (Food bonus, no entry for other tribes),
  ST3.2, ST3.3, ST3.4, ST3.5, T5.4 (the city's forage and the villages' craft), C1.2 (the
  village's Strength), U4.4. Scenarios: `settlements.yaml` "A food hex connected to the tribe's
  settlement gives 1 more Food", "A hex that is not a food hex gets no Food from the settlement",
  "Another tribe's unit cannot move onto a settlement", "A village gives the tribe's units on
  connected hexes 1 more Strength", "A village gives 1 craft at the end of its owner's turn", "A
  city forages its own hex at the end of its owner's turn and still gives the village's craft",
  "A unit on the tribe's city does not forage its hex", "A hex connected to 2 settlements gets the
  Food bonus once": 8. Q87.6: the bonuses are the owner's. A city keeps the settlement's and the
  village's effects (ST3.4), so it gives the craft too; a tribe with a village and a city gets 2
  craft. The settlement's Strength for the unit on it (+1 per 2 Influence count) is item 6.
  Done (2026-12-16): all 8 scenarios pass, with unit tests in `settlementEffects.test.ts`. The
  Food bonus is in `forageEffectOf`, the village's Strength in `combatStrengthOf`, the city's
  forage (`forageCityHex`) and the craft (`gainVillageCraft`) in the `city_and_past_tense` step;
  a unit on its own city is refused in `forageHex`. Differs from the phase file: nothing; the
  city's forage details are Q87.15.
  For later items: `isConnectedToSettlement(tribe, at, levels)` and
  `LEVELS_WITH_VILLAGE_EFFECTS` (village and city) are in `src/rules/`. Another tribe's
  settlement is refused in `findEntryRejection` with `cannot_enter`, checked after
  `hex_occupied`, so an attack on an occupied settlement still passes the entry check; item 6
  must let an attack enter an empty one (C2.1, U4.4), which the entry check now refuses.
- [x] **3 Domestication** (small). Covers ST6.1 to ST6.4, TB4.3 and TB7.1 (domestication parts),
  SC1.2 (both domestications, as an end point), A1.4 (domesticate). Scenarios: `settlements.yaml`
  from "A Human on a Herds hex domesticates animals, which lowers the upkeep level by 3" to
  "Domestication range 1 lets the Human stand on a neighbouring hex": 6. "Having both
  domestications ..." checks `end_points: 1` (Q87.3), which needs the end points of item 9: give
  `end_points` the domestication part now, or leave that scenario to item 9 and say so here. New
  intent `domesticate` (`kind`, `unit`, `at`); Q87.7. "Domestication range +1 and domestication
  costs 1 Production less" (card 81) is read since phase 06; give it its effect here.
  Done (2026-12-16): 5 of the 6 scenarios pass, with unit tests in `domesticate.test.ts`.
  `domesticate` joined the settlement group (`SETTLEMENT_INTENT_TYPES`); `apply` sends it to
  `domesticate`, and `SettlementAction` (build, upgrade, rebuild) leaves it out. Card 81's range
  and Production are read from the `domestication` tech effect. Differs from the phase file:
  "Having both domestications ..." waits for item 9 (`end_points`; its Influence count and
  upkeep level are unit-tested); its `upkeep_level` was -6, below TB7.2, and is now -5
  (Q87.16).
  For later items: `Tribe` and `TribeView` have `domesticated` (`Domestication` list, in the
  order done); `hasBothDomestications` is in `src/rules/` for SC1.2's end point (item 9). The
  driver reads `given`/`then` `domesticated` and the step field `kind`.
- [x] **4 Traditions and home terrain** (large). Covers TD1.1, TD1.2, TB1.4, TB2.3, TB3.1, TB7.1
  (traditions), TR1.3 (Trade range), W4.1 and W4.4 (Free exhaustion, Free recovery), M5.1 to
  M5.3, A1.4 (adopt). Scenarios: `traditions.yaml` from "Adopting Better storage costs 1 Action
  and 1 Influence, raises the Food limit by 3 and the upkeep level by 1" to "A unit attacked on
  its tribe's home terrain has 1 more Strength": 17 ("A Human moving onto another land type gains
  no Food" and "A unit attacked on its tribe's home terrain has 1 more Strength" already pass:
  M5.3 is built since phase 05, Q66.2). The tribe keeps `traditions` (name to times); new intent
  `adopt_tradition` (`tradition`, `at`); Q87.8. The home terrain field exists since phase 05
  (`homeTerrain`); M5.2's +1 Food comes with each [Human] move onto it.
  Done (2026-12-16): all 17 scenarios pass, with unit tests in `adoptTradition.test.ts`.
  `adopt_tradition` is a group of its own (`TRADITION_INTENT_TYPES`, `isTraditionIntent`),
  handled by `adoptTradition`; the driver and the simulator treat it with the hex steps.
  `Tribe` and `TribeView` have `traditions` (`TraditionCounts`, a count for every tradition);
  `foodLimitOf`, `resourceLimitOf`, the new `healthLimitOf` (used by `gainHealth` and the
  view), `upkeepLevelOf` and `isInTradeRange` read it; Free exhaustion and Free recovery join
  the techs' free effects in `exhaustHex` and `recoverHex`; M5.2's Food is in `moveUnit`.
  Differs from the phase file: nothing; the details are Q87.17. The type is `TraditionCounts`,
  not `Traditions`, because `Traditions.ts` and `TRADITIONS.ts` differ only in case (WF-16).
  For later items: add `receive_spirit_guidance` to `TRADITION_INTENT_TYPES` (item 5). A
  `given` tribe's `traditions` is a partial record (`fullTraditionCounts` fills it); the then
  check compares the counts above 0. The driver reads `then` `home_terrain`.
- [x] **5 Spirit guidance** (small). Covers TD2.1 to TD2.3, TB3.3, TB7.1 (spirit guidance), A1.4
  (receive). Scenarios: `traditions.yaml` from "Receiving a spirit guidance costs 1 Action, 1
  Influence and its price, and lowers the upkeep level by 1" to "A price in Health above the
  tribe's Health cannot be paid": 6. The tribe keeps `spiritGuidance` (numbers); new intent
  `receive_spirit_guidance` (`number`). A Health price that reaches 0 waits for `lose_unit`, as
  TB3.3 does in the actions part (reuse `applyHealthAtZero`).
  Not started (2026-12-16): "A spirit guidance can be paid in Food" gives `traditions: { Better
  storage: 1 }` (a Food limit of 9), so item 5 needs item 4 first; build it after item 4, or
  with it.
  Done (2026-12-16): all 7 scenarios pass (the list above counts 6), with unit tests in
  `receiveSpiritGuidance.test.ts`.
  `receive_spirit_guidance` joined the tradition group (`TRADITION_INTENT_TYPES`), handled by
  `receiveSpiritGuidance`; prices are `SPIRIT_GUIDANCE_PRICES` (as `HexEffect`, paid with
  `payHexCost`, then `applyHealthAtZero`). Differs from the phase file: nothing; Q87.18.
  For later items: `createHarnessSetup.test.ts` expects `then` `winners` to be unhandled;
  item 9 must change it when the driver reads `winners`. `Tribe` and `TribeView` have
  `spiritGuidance` (`SpiritGuidance` numbers, in
  the order received); each lowers `upkeepLevelOf` by 1. The driver reads `given`/`then`
  `spirit_guidance` and the step field `number`.
- [x] **6 Attacking, conquering and destroying a settlement** (large). Covers ST3.1 (the unit
  on it), ST4.1, ST4.2, C4.1, C4.2, C2.3, C2.6, A1.4 (conquer or destroy). Scenarios:
  `settlements.yaml` "The unit on a settlement has 1 more Strength for every 2 in the Influence
  count" and from "A Warrior that beats the unit on a settlement takes the settlement over" to "A
  conquered village stays a village": 8. The `attack` intent gains `settlement` (Q87.5); the
  attack's cost check adds the conquest's (C4.1); an empty settlement defends with its own
  bonuses (C4.2) and an attack on it needs no defending unit (the attacker enters, forages and is
  tapped as in C2.6); the loser's level goes to `lostSettlements`. Needs item 4 (the scenarios
  give `traditions: { More resources: 1 }`).
  Done (2026-12-16): all 8 scenarios pass, with unit tests in `conquerSettlement.test.ts`.
  `AttackIntent` has `settlement` (`ConquestChoice`, `take` or `destroy`); the attack and the
  conquest are paid together (`payAttackCost`; `ATTACK_COST` and `CONQUEST_COST` are
  `HexEffect`s now); an attack's target is a unit or another tribe's empty settlement
  (`AttackTarget`), which defends with `settlementBonusesOf` and has nothing to escape;
  `conquerSettlement` runs in `finishAttack`, after the forage. Differs from the phase file:
  nothing; the details are Q87.19.
  For later items: an attack checks the land with `findLandEntryRejection` (split out of
  `findEntryRejection`, which adds the unit and the other tribe's settlement), so item 7's
  Inhospitable goes into `findLandEntryRejection` to refuse moves, attacks and escapes alike.
  `combatStrengthOf` adds `settlementBonusesOf` (ST3.1's +1 per 2 Influence count and the
  village's +1); item 10.1's "Hexes connected to settlement +1 Strength" must reach both
  `combatStrengthOf` and the empty settlement's defence (`attackUnit`'s `defenceStrengthOf`).
  `findOtherSettlementOwner` finds another tribe's settlement on a hex. Bots (item 12) must send
  `settlement` with an attack on another tribe's settlement, or it is `invalid_choice`.
- [x] **7 Events: the winter draw and Inhospitable** (large). Covers E1.1 to E1.4, E2.1, T1.4,
  T5.7 (Health), W1.6, M4.5. Scenarios: `events.yaml` from "At the start of a winter round the 3
  event cards are discarded and the next 3 are drawn" to "At the end of the turn a player loses 2
  Health for every unit on an Inhospitable hex": 8 ("A unit on an Inhospitable hex may leave it"
  already passes). The draw happens when the last player's turn passes to a winter round (T5.10,
  Q54.9); Q87.9 for the reshuffle (it needs the RNG in the end of the turn). The Inhospitable type
  joins `findEntryRejection` (moves, attacks and escapes, Q87.11), forage, hunt and the city's
  forage. T5.7 is a new end-of-turn step after feeding; a Health loss to 0 there follows T5.11.
  The view shows only the event deck's count (V2.2). Needs item 2 (a city).
  Done (2026-12-16): all 8 scenarios pass, with unit tests in `drawEventCards.test.ts`. The
  draw is `drawEventCards` (in `passTurn` when an even round begins); the reshuffle's random
  numbers come from the hidden state field `eventShuffleSeed`, and the discarded cards are kept
  in `eventDiscards` (Q87.20). Inhospitable is `isEventSpotHex(events, "Inhospitable", hex)`, in
  `findLandEntryRejection`, `isHexForageable` (used by `forageHexForTribe` and
  `forageCityHex`) and `huntOnHex`; T5.7 is the end-of-turn step `events`
  (`loseHealthOnInhospitableHexes`). Differs from the phase file: a scenario without `events`
  now has 3 `Empty` cards (HARNESS.md), and one foraging scenario gives an `event_deck`
  (Q87.20); the simulator's `findCardProblems.ts` is listed for approval.
  For later items: item 8 uses `isEventSpotHex` with `"Easy going"` and `"Plenty"`
  (`EVENT_SPOT_NAMES`), adds the Food of T5.7 to the `events` step in `continueEndOfTurn`, and
  passes `events` where `isHexForageable` already gets them. A scenario that crosses into a
  winter round draws 3 seeded event cards; give it an `event_deck` if they could matter. The
  driver reads `given` `event_deck` and `then` `events` and `event_deck`.
- [x] **8 Events: Easy going and Plenty** (large). Covers E1.5, E1.6, E1.2, E2.1, T5.7 (Food),
  TR1.3, W1.2. Scenarios: `events.yaml` from "The first move of a Human onto an Easy going hex
  costs no Action and leaves its move" to "An Empty event card has no effect": 10 (the last
  already passes). Q87.10 for Plenty's choice (`forage` and `attack` carry `choice`), Q87.11 for
  the free move (the tribe keeps whether its Easy going move is used this turn, cleared when its
  turn passes, like `freeMovesUsed`).
  Done (2026-12-16): all 10 scenarios pass, with unit tests in `eventSpotEffects.test.ts`. The
  Easy going move is in `moveUnit` (`isEasyGoingMoveUsed` on `Tribe` and `TribeView`, cleared in
  `passTurn`); its Food is `gainFoodOnEasyGoingHexes` in the `events` step; its trade range is in
  `isInTradeRange`. Plenty's extra is `plentyGainOf` (with `isPlentyChoiceHex`), used by
  `forageHexForTribe` (so an attack's forage too) and `forageCityHex` (Food for a choice hex),
  and its hunting Food is in `huntOnHex`. The event numbers are `EVENT_EFFECTS`, which replaced
  `INHOSPITABLE_HEALTH_LOSS`. Differs from the phase file: nothing; the details are Q87.21.
  For later items: `forage` and `attack` take an optional `choice` (a string; `PLENTY_CHOICES`
  in `src/shared/` lists the valid ones), needed on a Plenty hex whose forage type is Birth,
  Experimenting, Production, Influence, Strength or Action and refused anywhere else
  (`invalid_choice`): the bots (item 12) send it only there (`isPlentyChoiceHex`'s rule; a
  bot cannot import `src/rules/`), and the screen (item 11.1) asks for it there. The driver
  sends the step field `choice` with `forage` and `attack`.
- [x] **9 Victory points and the end of the match** (large). Covers SC1.1 to SC1.5, T6.1, T6.2,
  D2.4, T5.10. Scenarios: `scoring.yaml` every scenario (14; 4 already pass: clearing marks and
  box 10 score since phase 04). SC1.1's Idea point comes with every Idea received except the free
  summer Idea and a lost one (find where Ideas are gained: `gainResource`, the D5.1 morning);
  creating scores (Q87.12). `end_points` is computed (SC1.2), in every player's view for every
  tribe (SC1.4). The match ends at the end of the round in which the age 6 deck became empty
  (keep that it emptied, as a flag in the state); then `game_over` and `winners` (Q87.13). The
  driver reads `given` `deck_in_play` and `then` `game_over`, `winners`.
  Done (2026-12-16): all 14 scenarios pass, and "Having both domestications ..." in
  `settlements.yaml` now passes too; unit tests in `endOfMatch.test.ts`. Ideas score in
  `gainHexEffect` (every gain path but the summer Idea, which uses `gainResource` directly),
  creating in `createHuman`; `endPointsOf` computes SC1.2 (shown as `endPoints` on `TribeView`);
  `passTurn` ends the match at the end of a round with the age 6 deck in play and empty and sets
  `winners` (`winnersOf`: scored plus end points, ties shared); `apply` refuses everything after
  with `game_over`. Differs from the phase file: no flag in the state for the emptied deck (it
  can only have emptied in the round that ends, Q87.22); `tools/simulator/findViewProblems.ts`
  is listed for approval.
  For later items: `PlayerView` and `GameState` have `winners` (`ReadonlyArray<Seat> | null`,
  null while playing); `TribeView` has `endPoints`. Every action after the end is `game_over`:
  the simulator (item 12) must stop a match when `winners` is set, and the screen (item 11.2)
  shows them. The driver reads `given` `deck_in_play` and `then` `game_over` and `winners`.
- [x] **10.1 Settlement techs: foraging and abilities** (large). Covers D7.8, D7.17, D7.25, D7.2.
  Scenarios: `settlement-techs.yaml` from "Settlement 1 Food gives 1 more Food when the
  settlement's hex is foraged" to "Water Carrying can be used once per turn": 9. The ability
  `use_ability` gains `at` for "turn settlement hex into Birth this turn" (Q79.1 left it for 07);
  Q87.10 for how long the Birth lasts. Also give their effect to the other settlement texts read
  since phase 06 that no scenario names: "Hexes connected to settlement +1 Strength", "Skill
  connected to settlement +1 Skill", "Settlement connected to Mountain +1 Food", "Food connected
  to settlement +1 Food" and its Master form, "Moving to and from settlement is free" (a free move
  that uses nothing up), "Increase Action count by 1 once you have village" and its city form,
  "When [Leader] was connected to settlement"; add unit tests where no scenario reaches them.
  Done (2026-12-16): all 9 scenarios pass, with unit tests in `settlementTechs.test.ts` for
  the texts no scenario names. `hexMatches` matches "settlement" (the tribe's own, any level),
  so every "Settlement ..." and "... connected to settlement" forage bonus works through
  `techForageGainsOf`; Palisade's Strength is in `settlementBonusesOf` (so both
  `combatStrengthOf` and the empty settlement's defence); Roads is in `moveUnit`
  (`allowanceOf`); the village and city count conditions in `countBonusOf`; the [Leader] past
  effect in `pastTenseGainsOf`. Permanent Home is `turnSettlementHexIntoBirth`, and
  `hexForagedBy` turns the hex into Birth for the forage, the city's forage and the hunt.
  Water Carrying needs a settlement in `payForAbility` and `abilityViewsOf`. Differs from the
  phase file: nothing; the details are Q87.23.
  For later items: `use_ability` takes `at`; `Tribe` and `TribeView` have `settlementBirthHex`
  (`HexKey | null`). Permanent Home has no `AbilityView` yet (`abilityViewsOf` shows none for
  `settlement_birth_ability`): item 11.1 adds a view kind and the screen's choice of the
  settlement hex, and item 12 lets the bots use it. Water Carrying now shows as an `ability`
  with `usesLeft` 0 while the tribe has no settlement. The driver sends `at` with
  `use_ability`.
- [x] **10.2 Settlement techs: exhausting, every build and home terrain** (large). Covers D7.28,
  D7.29, D7.30. Scenarios: `settlement-techs.yaml` from "Another tribe pays 1 Opportunity more to
  exhaust a hex connected to a Home Culture settlement" to "Passage Rites gives nothing extra for
  an attack by a unit away from the home terrain": 7 (the last already passes). "Every build"
  counts builds, upgrades and rebuilds; its Action can be spent at once (D7.29). Also the home
  terrain texts read since phase 06: "Skill connected to your home terrain +1 Skill", "Morale
  connected to your home terrain +1 Morale", "When [Warrior] moved to your home terrain"; unit
  tests where no scenario reaches them. Q87.8 for Free exhaustion and D7.28.
  Done (2026-12-16): all 7 scenarios pass, with unit tests in
  `exhaustBuildAndHomeTerrainTechs.test.ts`. D7.28's extra is in `exhaustHex` (skipped by Free
  exhaustion like the rest of the cost); "Every build" is `gainBuildBonuses` in
  `buildSettlement` (through `gainAbilityGain`, so its Action can be spent at once);
  D7.30 is in `gainAttackBonuses`, which now takes the hexes and the hex attacked from. The
  home terrain forage texts and "When [Warrior] moved to your home terrain" already worked
  (`techForageGainsOf`, `pastTenseGainsOf`); the forage texts got unit tests. Differs from
  the phase file: nothing; the details are Q87.24.
  For later items: nothing new in the view or the intents; no protected file changed.
- [x] **11.1 The placeholder screen: settlements, domestication and events on the map**
  (large). Settlements, villages and cities and domesticated hexes on the map (text or simple
  marks; the art is phase 14), the build, upgrade, rebuild and domesticate controls on the
  selected unit or hex, the attack's take or destroy choice, Plenty's choice on a forage, the
  ability's settlement hex, and each event spot's effect shown on the hexes of its type (UI2.2's
  outline as a placeholder). Browser tests by role and name (FE-10) for building and one event
  effect; the screens at the three sizes stay usable (FE-05).
  Done (2026-12-16): settlements are tent marks on the map (1 to 3 by level, the owner's
  colour), each event spot a dashed ring in its colour on the hexes of its type; the selected
  hex panel shows the settlement and each event's effect; the selected [Human] has Build,
  Rebuild, Upgrade (with a "Second Human" choice), Domesticate, the attack's take or destroy
  and a "Plenty's choice" field; Permanent Home chooses one of the tribe's settlement hexes; the
  tribe board lists settlements, lost settlements and domestications. Component tests in
  `GameScreenSettlements.test.tsx`; the browser test `e2e/eventSpots.spec.ts` checks every
  start hex's event rows against the top bar's cards at the three sizes. Differs from the phase
  file: domestications are shown with the tribe, not on the map (Q87.16); building has
  component tests, not a browser test, because a fresh match cannot reach a build (Q87.25);
  `tools/simulator/findViewProblems.ts` is listed for approval.
  For later items: each face-up `HexView` has `eventSpots` and `needsPlentyChoice` (the bots of
  item 12 can send `choice` where it is true instead of copying `isPlentyChoiceHex`'s rule);
  `AbilityView` has the kind `settlement_hex` (Permanent Home, `usesLeft`), for which
  `abilityIntents` in `src/bots/` returns nothing yet: item 12 lets the bots use it (an `at`
  from the tribe's `settlements`). `EVENT_SPOT_NAMES` and `EventSpot` are in `src/shared/`.
  `IntentButtonList` (a list of named intent buttons) is the client's reusable button list.
- [x] **11.2 The placeholder screen: traditions, spirit guidance, points and the end** (large).
  A Traditions button and window with the traditions (times adopted and left, cost) and the 11
  spirit guidances (price, received), the home terrain, every tribe's victory points and end
  points as they stand (SC1.4), and an end-of-match message with the winners; after it the game
  controls are gone. Browser test for adopting a tradition; the end of the match is covered by
  component tests (a whole match is too long for a browser test).
  Done (2026-12-16): the Traditions button (below the unit controls) opens "Traditions and
  spirit guidance": the home terrain, each tradition (effect, "Adopted n of m times", cost)
  and each spirit guidance (price, received), with "Adopt ..." and "Receive spirit guidance
  n" buttons during the player's own turn. The tribes list shows victory points and end points;
  the board adds End points, Traditions and Spirit guidance rows. When `winners` is set, "The
  match is over" names the winner (or the tied winners) in place of the unit controls, and
  `isFreeToAct` and the board actions turn every other control off. Component tests in
  `GameScreenTraditions.test.tsx`; the browser test `e2e/traditions.spec.ts` adopts Better
  storage at the three sizes. Differs from the phase file: the tradition and spirit guidance
  tables moved to `src/shared/` (Q87.26); no protected file changed.
  For later items: the bots (item 12) can read `TRADITION_TIMES` and `SPIRIT_GUIDANCE_PRICES`
  from `src/shared/` now, since `src/bots/` may import it.
- [x] **12 Bots, the simulator, the invariants and the budget** (large). The bots build,
  upgrade, rebuild, domesticate, adopt traditions and receive spirit guidance, choose take or
  destroy and Plenty's choice; the simulator plays matches to their end. Measure invariants
  `one-piece-per-level`, `settlements-on-food-hexes`, `scored-points-never-drop`,
  `game-ends-with-the-age-6-deck` (add them to `MEASURED_INVARIANTS`) and budget
  `simulated-match-ends` (400 rounds). The exit criterion: 100 seeded matches each for 2, 3 and
  4 players to their end in `npm run harness:phase-end` (Q87.14; `SIMULATION_COUNTS` has 40 per
  player count and 200 rounds now); `npm run check` stays within its 5 minutes (budget
  `check-time`). The simulator's tally (Q74.12) gains counts that show the new parts are played
  (settlements built, traditions adopted, matches ended); a phase-end run fails when one is 0.
  Partly done (2026-12-16), item 12.1: the bots build, upgrade, rebuild, domesticate, adopt
  traditions, receive spirit guidance, attack settlements with `take` or `destroy`, send
  Plenty's `choice` where `needsPlentyChoice` is true and use Permanent Home (unit tests in
  `src/bots/chooseRandomIntentSettlements.test.ts`); the costs moved to `src/shared/` (Q87.27).
  The simulator stops a match when `winners` is set (`SimulatedMatch.hasEnded`) and measures
  the four invariants (in `MEASURED_INVARIANTS`, tests in `settlementInvariantChecks.test.ts`).
  Left for item 12.2: the budget `simulated-match-ends`, the tally counts, the matches to the
  end and their run, `SIMULATION_COUNTS`.
  For item 12.2 (findings, 2026-12-16): (1) no simulated match ends yet. Seeded runs of 20,000
  steps (about 700 to 2,300 rounds) never emptied the age 6 deck from any start: the tribes
  starve down to 1 unit early, then cannot forage Production, so their fully discovered cards
  wait for mastering (D6.1, -1 Production) and fill the holding places, and no more cards are
  taken. The bots need a plan that keeps 2 or more units fed and finds Production when
  `masterTargets` is not empty (a quick try that forages and moves toward Production hexes and
  scouts for them did not help alone while the tribes had 1 unit). (2) Run time: with every
  invariant checked a step costs about 25 ms, of which about 85 % is `findSaveProblems`, which
  replays the whole action log after every accepted action (quadratic in the match's length);
  without checks a step costs about 1.5 to 2.5 ms. A 2-player round takes about 7 to 10 steps,
  a 4-player round about 17. Long matches need the replay check only now and then and at the
  end (or an incremental replay), and the 300 matches to the end of Q87.14 cannot fit in one
  10-minute command even without checks unless they end in about 150 rounds: split them by
  player count (an environment variable, TE-08) or fewer matches, recorded under Q87.14. (3)
  The budget is required in every `npm run check` once the phase is done, so the check's own
  run must play at least one match to the end within its 5 minutes. (4) The tally:
  `CombatTally`/`tallyAcceptedAction` count only attacks, escapes and trades; settlements built,
  traditions adopted and matches ended are not counted yet.
  Partly done (2026-12-16), item 12.2 first part: (1) the bots: `chooseBotIntent` (Q87.28) and
  the fixes in `forageIntents`, `huntIntents`, `freeNeighbours` and `scoutIntents`. Seeded
  2-player matches from the dealt start (no hostile steps, no checks) now end: seeds 1 to 5 in
  283, 372, 420, 311 and 208 rounds; with 20 % hostile steps seed 1 took 437. The tribes are
  still bound by Production most of the time (counted per round: about 75 % of tribe-rounds wait
  for Production with a mastering target open). `later_age` starts end in 58 to 341 rounds
  (it picks a deck from 0 to 5, so some are full matches). (2) The save check is incremental
  (Q87.28): `npm run check` now takes 2.84 minutes (was 3.57). (3) `ActionTally` counts
  settlements built and traditions adopted; `tallyShortfalls` names them when 0.
  Left for the next part: (a) matches played to the end in `runSimulation`, the measurement of
  `simulated-match-ends` (most rounds of a match played to its end; a match that does not end
  is a problem), a problem when no match ended, the new counts in `simulationReport`, and
  `SIMULATION_COUNTS`. (b) Run time is the blocker for Q87.14: a checked match costs about
  6 ms a step at the start and 19 ms later (a checked 2-player dealt match to the end: 4,615
  steps, 87 s; `later_age` matches: 9 to 54 s). A CPU profile puts most of it in the engine
  reading tech texts on every call (`techTextsOf`, `effectTextsOfTech`, `namedTechEffectsOf`,
  `readTechEffect`) and `axialOf`; 300 checked matches to the end would take hours, so either
  the engine reads each card's techs once (a constant table, src/rules) or Q87.14 takes far
  fewer matches (decide on the record). (c) Seeded matches built no settlement (tally 0): the
  planning bot spends the Production a settlement needs; give building a place in the plan once
  the cards are served, or the phase-end tally fails. (d) The 400-round budget is met by most
  but not all 2-player dealt matches (420 and 437 seen); the bots must get faster (Production)
  before 100 such matches can all end within it.
  Partly done (2026-12-16), item 12.2 second part: (a) `runSimulation` plays matches from the
  dealt start to their end (`playMatchesToEnd`: 1 per player count in `npm run check`, 5 in
  `npm run harness:phase-end`, Q87.29), measures `simulated-match-ends` (seed 1: 242, 160 and
  266 rounds), names a match that does not end within the budget's rounds as a problem, and
  `simulationReport` shows the matches to the end, settlements built and traditions adopted.
  (b) Speed: the engine reads every card text once and a tribe view its tech effects once; the
  simulator's checks build views once per step. A checked 4-player match to the end fell from
  39 to 31 seconds and an unchecked one from 13 to 6; `npm run check` takes 3.72 minutes. (c)
  The bots build once their cards are served (5 settlements over 30 2-player matches to the
  end), plan 95 % of their steps, keep their Food for feeding and explore for Food (Q87.29).
  Left: (d) the 2-player budget. Seeds 3, 6 and 9 of the 2-player matches take 444, 554 and
  496 rounds, so `npm run harness:phase-end` fails `simulated-match-ends` (and names them);
  3 and 4 players meet it except rarely (one 3-player seed of 20 took 429). The long matches
  are those where both tribes lose a [Human] to hunger in their first 3 to 7 rounds (start
  hexes with no Food near them: scouting costs Food and Influence, and a tribe with one
  [Human] can never create another). The next helper improves the bots' first rounds (for
  example both [Human] heading for Food at once, keeping Influence and Food for scouting while
  no Food is known, foraging Health when Health runs low) and measures with the matches
  without checks first (about 3 to 6 seconds each), then runs `npm run harness:phase-end`.
  Stopped (2026-12-16), item 12.2 (d): done so far, in `src/bots/`: a [Human] is lost last
  when a tribe must lose a unit (`unitToLose`, a [Warrior] first; the random answer once lost a
  tribe's last [Human] and left it a [Warrior] that cannot forage); in rounds 1 to 8 a unit with
  no Food within 2 hexes scouts before the cards (`exploreForFood`), and scouting for Food moves
  onto the turned-up hex (`scoutsForFood`); the bots feed only when the shortfall would take
  Health below 5 (`isHungry`, ending the walk back and forth between a Food hex and a far
  target); forages count the techs' forage bonuses before making room (`forageBonusesOf`: the
  view's hex effect is the printed one, and a forage giving up a resource the bonuses used up
  was rejected `pool_full` turn after turn); an ability that gives the needed resource is used
  when nothing else is planned (`abilityForNeed`); 99 % of steps are planned, and a random
  fallback that would exhaust, recover or attack ends the turn instead. Measured without checks
  over 2-player seeds 1 to 60: mean 354 rounds, 12 over 400 before; mean 327, 12 over 400
  after; units lost in the first 15 rounds over seeds 1 to 30: 27 before, 15 after. Seeds 1 to 5
  are not yet all within 400. Tried and dropped: ending the turn whenever the plan has nothing
  (no match ended), filtering abilities out of the fallback (mean 396), spending spare Action
  on abilities (mean 395). Next: the bottleneck is Production (about 9 forages per Production
  forage) and the free Idea (1 per 2 rounds, so a 2-player match needs about 150 rounds at
  best); look at the Production chain of a tribe with 1 [Human], then measure 3 and 4 players
  too and run `npm run harness:phase-end`. Measuring tools (outside the repository) are in the
  helper's scratchpad. Uncommitted changes: no.
  Done (2026-12-17), item 12.2 (d): the bottleneck was a full resource pool, not the walking.
  Tech bonuses make a forage give 3 or 4 of a resource, the pool (6) filled with what the
  Production chain no longer needed (Opportunity once Skill is 2, an Idea with nothing to
  discover), and the forage that chain needed had no room; the bots never chose a forage that
  gives something up, so tribes waited 100 to 300 rounds. Now `spareResources` names what the
  chain does not need, a forage gives up the most spare resource (`forageIntents`) and the
  planned forage may give up a spare one (`forageForNeed`), and a tribe with a full pool adopts
  More resources while it adds no upkeep cost (`moreResourcesIntent`; tests in
  `chooseBotIntent.test.ts`). Measured without checks: 2 players over seeds 1 to 30 mean 356
  rounds before, 238 after (seeds 1 to 5: 196, 186, 238, 174, 162); 3 players over seeds 1 to
  15 mean 227 to 150; 4 players over seeds 1 to 10 mean 153 to 113. `npm run harness:phase-end`
  passes: `simulated-match-ends` measured 239 of 400 (15 checked matches to the end, 6 minutes).
  Tried and dropped: foraging Birth for a third [Human] once it adds no upkeep (no gain, Health
  losses), foraging Food in place whenever Food is short (mean 397: Health is the cheaper
  buffer). For later items: the 2-player tail remains where both tribes lose a [Human] in their
  first rounds (start hexes with no Food near): over seeds 1 to 30, seed 16 took 409 rounds and
  seed 7 did not end within 600 (two 1-[Human] tribes spending their single Action on Insect
  Eating instead of walking to the hexes they need). Seeds 1 to 5 of every player count are
  within the budget, so the phase-end run passes; a later bot change can move any seed, so
  measure seeds 1 to 5 before committing one.

### Finish

- Finisher: local `npm run check` green (4.17 min), `npm run harness:phase-end` green. GitHub check on 6caa059 (run 49925767092): browser-tests green, check failed at `npm run test`: branch coverage of `src/rules/` 89.96% against 90% (GitHub counts the engine project only; locally the server project adds coverage, 94.27%). Fixed with three engine tests for adopting Choose home terrain (engine alone now 90.4%); lesson in proposed-rules.md.
- Finisher, second GitHub check, run 50113048967 on c382bb4: check job green (engine tests alone meet the coverage threshold). The first attempt's browser-tests job was cancelled at its 20-minute limit; the rerun (11.6 min) passed 29 and failed 1.
  - **F1** (fixed, see below): `e2e/firstPath.spec.ts:147` "the first player scouts, moves onto a turned-up hex and a second move is rejected" at 1280x720. `moveBackAndSeeItRejected` (line 54-65) clicks the unit's hex it came from as the move target and expects `REASON_TEXTS.no_move_left`; the alert instead read the terrain text ("A unit cannot enter that hex: Mountain Belt never, Sea only once ..."), so the move back was refused for the terrain of the hex it came from (a Mountain or Waterbody hex), not for the used move. The map is random per run, which is why the earlier run (6caa059) passed. A fixer decides whether the engine should check the used move before the terrain (spec) or the test should choose a start hex that is not Mountain or Waterbody (TE-07 style). Seen once, not a time-out, so not rerun again.
    - fixed: the spec did not say which refusal comes first; decided on the record (Q88): a unit that has used its moves is refused with `no_move_left` before the hex it would enter is checked (move, scout with a move, attack). U4.2 says so, 3 new scenarios cover it, the rulebook page is version 1797530584-7229. The browser test is unchanged and now passes on every map.

- Phase review (2026-12-17): ready after fixes. Findings:
  - **R1** Exit criteria (lines 67-68) still ask for 100 matches per player count; Q87.29 built 5 (15 in all). The Q87.14 approval line contradicts Q87.29. Known gaps does not list the 2-player seeds that do not end within 400 rounds (seed 16: 409, seed 7: over 600, of seeds 1 to 30). Fix: mark Q87.14 replaced by Q87.29, state the reduced criterion as waiting for approval, add the known gap.
    - fixed: Exit criteria ask for 5 matches per player count (Q87.29, waiting for approval), the Q87.14 approval line says it is replaced by Q87.29, and Known gaps lists the 2-player seeds past 400 rounds (Q90).
  - **R2** `src/rules/attackUnit.ts:80-84`: `no_enemy_there` and the conquest choice (`invalid_choice`) are checked before `no_move_left`, against U4.2 and Q88. Fix: check the used moves right after `findAttackerRejection`, add a scenario (no-move Warrior attacking an empty hex), or narrow U4.2 if an empty hex is not "a hex it tries to attack".
    - fixed: U4.2 already covers an empty hex ("whichever hex"), so no spec change (Q89). `attackUnit` now checks the used moves right after the unit and the neighbouring hex, before the target, the settlement choice and the terrain. New scenario in `combat.yaml`, required from phase 07.
  - **R3** `src/rules/domesticate.ts:72-76`: the second domestication raises the stored `influenceCount` at once, which feeds settlement Strength (ST3.1) and `endPointsOf` before the next morning, against TB4.5; building a settlement does not. Q87.16 did not write the deviation into the spec. Fix: write the exception into TB4.5/ST6.3 on the record, or stop raising the stored count (then `tribesForThen.ts`, protected, reads `influenceCountOf`).
    - fixed: followed TB4.5, no spec change (Q89, replaces that part of Q87.16). `domesticate` no longer raises the stored count; the next morning's `influenceCountOf` includes both domestications. The scenario "Having both domestications ..." now checks the count in the next morning (HARNESS change on the record); a new scenario checks it is unchanged in the same turn. `tribesForThen.ts` unchanged: the view's `influenceCount` is the stored count, which now follows TB4.5.
  - **R4** `src/client/DOMESTICATION_EXTRA_TYPES.ts` duplicates `src/shared/DOMESTICATION_EXTRAS.ts` (WF-08). Fix: use the shared one in `DomesticationChoices.tsx`, delete the client file.
    - fixed: `DomesticationChoices.tsx` uses `DOMESTICATION_EXTRAS`; the client copy is deleted.
  - **R5** (suggestion) The first Finisher bullet appears twice under Finish. Fix: delete the copy.
    - fixed: the copy is deleted.
  - **R6** (suggestion) `src/client/DomesticationChoices.tsx:20-37` offers Domesticate buttons the server always refuses (`not_unlocked`, `not_neighbouring`). Fix if the view carries the data; otherwise a known gap for phase 13.
    - fixed in part (Q90): the view carries `unlocked`, so Domesticate is offered only once domestication is unlocked (new client test). The view does not carry the domestication range, so a neighbouring hex is still offered without a range tech: known gap for phase 13 (a view change raises `PROTOCOL_VERSION`, AR-10).

- Releaser: local `npm run check` green (3.16 min), `npm run harness:phase-end` green. GitHub check on 9df0365 (run 50162265042): check job green; browser-tests failed twice (the rerun of the failed job included), 29 passed and 1 failed each time, the same test at 2560x1440.
  - **F2** `e2e/tribeBoards.spec.ts:17` "players act on their boards, see each other's, and lose a unit at Health 0", step "the tribes starve until the first player's Health reaches 0". First attempt: `toContainText` on the first player's Tracks (5000 ms, line before 59); rerun: line 59, the heading "Choose a unit to lose" never appears after the last End turn (`END_TURNS_UNTIL_HEALTH_IS_0` turns). Likely cause: since phase 07 the winter events, traditions or settlements change Health or hunger on a random map, so the fixed turn count no longer reaches Health 0 (or the loop ends a turn early or late). A fixer reproduces it (the page's error-context in the run's artifact, or a local run of this spec with `--workers=2`), and decides whether the test must read the turn count from the view or the engine behaviour is wrong (spec). Not a time-out, so not rerun again.
    - fixed (Q91): the engine follows the spec; the test assumed a map without event effects. Attempt 1 failed on "Health6 of 8" with Health 4 (Health reached 0 in feeding, then T5.7 took 2 from the unit kept on an Inhospitable hex, T5.11); the rerun had an Easy going hex (+1 Food a turn), so 3 turns were not enough. The test now ends turns until the choice appears (`e2e/endTurnsUntilHealthIs0.ts`) and checks Health 6 of 8 while the choice is shown. Local: the spec passed on 12 random maps (`--workers=2` once, `--workers=1 --repeat-each=3`); a `--workers=2 --repeat-each=3` run timed out under local load (FE-12), not in the new steps.
  - **F3** run 50174460088 (rerun once): `e2e/discoveryCards.spec.ts:28` "a player takes a card with an ability, discovers the ability and uses it" at 2560x1440 fails in `startMatch` (e2e/startMatch.ts:17): the heading "Round 1" is not visible within 5000 ms after the match starts. First attempt also failed `e2e/unitActions.spec.ts` "a player foraging ... sees the unit tapped" at 2560x1440 at the same step; it passed on the rerun. The log shows "Uncaught Error: restarted by the people who run the site" in the server during the run. 29 passed. A fixer decides whether the start of a match is slow at 2560x1440 on the runner (load) or the start needs a longer wait or a different signal. Not fixed yet.
    - fixed (Q92): load on the designed waiting-room refresh, not a bug. The player who accepts first sees the start only at the next refresh (every 3 seconds, Q41); locally that player saw Round 1 1.8 to 4.1 seconds after the second Accept (the other player about 0.2 seconds), so the default 5-second wait left about 1 second of margin, which the 2-core runner drawing a 2560x1440 map used up. The ability test starts up to 15 matches per size, so it hit it most. `e2e/expectMatchStarted.ts` now waits for Round 1 for `WAITING_ROOM_REFRESH_MS` plus 5 seconds, used by `startMatch` and `firstPath.spec.ts` (same wait). The server's "restarted by the people who run the site" is `firstPath.spec.ts` restarting its own room on purpose, once per size (3 times in the log), unrelated. Attempt 1's `unitActions.spec.ts` failure was a different step (the tapped unit "Human on Hex 10, Wetlands, tapped" not found after foraging, not `startMatch`) and passed on the rerun; not investigated here. Local: `discoveryCards.spec.ts` and `firstPath.spec.ts` at 2560x1440 pass with `--workers=2`.

#### Helper log

| Job | Minutes | Tokens | Tool calls | Result |
|---|---|---|---|---|
| Starter | 8 | 207,906 | 58 | done |
| Builder 1 | 15 | 199,096 | 78 | done |
| Builder 2 | 14 | 141,147 | 56 | done |
| Builder 3 (and 5) | 19 | 182,830 | 70 | done (item 3; item 5 needs item 4) |
| Builder 4 and 5 | 22 | 199,224 | 66 | done |
| Builder 6 | 14 | 168,147 | 59 | done |
| Builder 7 | 19 | 174,100 | 68 | done |
| Builder 8 | 15 | 175,574 | 80 | done |
| Builder 9 | 16 | 180,380 | 78 | done |
| Builder 10.1 (stopped at the usage limit, resumed) | not reported | 188,545 | not reported | done |
| Builder 10.2 | 11 | 148,026 | 75 | done |
| Builder 11.1 | 25 | 244,606 | 112 | done |
| Builder 11.2 | 16 | 160,655 | 59 | done |
| Builder 12 | 34 | 232,549 | 108 | partial (12.1 done) |
| Builder 12.2 | 41 | 275,514 | 153 | partial |
| Builder 12.2, rest (stopped at the usage limit, resumed) | not reported | 309,770 | not reported | partial |
| Builder 12.2, finding (d) | 51 | 251,274 | 112 | stopped |
| Builder 12.2, finding (d), rest | 48 | 223,254 | 116 | done |
| Finisher | 61 | 115,326 | 72 | partial (finding F1) |
| Fixer F1 | not reported | not reported | not reported | done |
| Phase reviewer | 5 | 182,179 | 52 | done (R1 to R6) |
| Fixer R2, R3 | 10 | 107,380 | 41 | done |
| Fixer R1, R4, R5, R6 | 6 | 95,871 | 25 | done |
| Releaser | 44 | 77,777 | 35 | partial (finding F2) |
| Fixer F2 | 31 | 121,408 | 64 | done |
| Releaser (second run) | 37 | 70,808 | 28 | partial (finding F3) |
| Fixer F3 | 16 | 110,996 | 49 | done |
| Releaser (third run) | 16 | 65,051 | 13 | done |
| Deployer | 3 | 69,139 | 9 | done |

## Report

Written by the releaser (2026-12-17).

**Built.** Settlements (village, city, lost levels), traditions and spirit guidances, domestication, the yearly events, scoring and the end of the match with its winners, in the engine, bots, simulator, invariants and client. `SAVE_SCHEMA_VERSION` is 6 and `PROTOCOL_VERSION` 7 (Q87.1, hard to undo).

**To try.** Play a whole match on the live site: build a settlement and raise it to a city, adopt traditions, watch the events change each winter, and see the winners at the end.

**Differences from the phase file.** See the decisions Q87.x to Q90 in `docs/plan/open-questions.md` and the list under For the owner's approval. The exit criterion asks for 5 matches per player count, not 100 (Q87.29, waiting for approval).

**Review.** F1 fixed (Q88: a used move is refused before the terrain). F2 (the starvation browser test in `e2e/tribeBoards.spec.ts` failed on random maps with event effects) fixed in the test (Q91): the engine follows the spec, the test now ends turns until the choice appears. F3 (a browser test did not see Round 1 within 5 seconds of the start on GitHub) fixed in the tests (Q92): the first player to accept sees the start at the waiting room's next refresh (3 seconds), so the tests now wait that long plus 5 seconds. R1 fixed (exit criteria and known gaps). R2 and R3 fixed (Q89). R4 and R5 fixed. R6 fixed in part (Q90): Domesticate is offered only once unlocked; the missing domestication range in the view is a known gap for phase 13.

**Final local checks.** `npm run check` green (3.16 minutes); `npm run harness:phase-end` passed (about 5.6 minutes).

After F2 only the browser test and plan notes changed; `npm run check` is green again locally. The first branch check (run 50162265042) failed on F2 only.
