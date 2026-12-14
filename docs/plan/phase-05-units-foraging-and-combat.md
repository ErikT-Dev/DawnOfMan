# Phase 05: Units, foraging and combat

Status: done

## Goal

Units do everything the spec gives them: they move with every restriction, are created and
trained, forage the land, exhaust and recover hexes, hunt, attack and escape, and [Human] trade.
Locked parts of the game are refused until they are unlocked.

## Covers

- `units.md`: U1.1–U1.4, U2.1–U2.3, U3.1–U3.3, U4.1–U4.5, U5.1–U5.2, U7.1–U7.3.
- `map.md`: M4.1–M4.5.
- `working.md`: W1.1–W1.6, W2.1, W3.1–W3.4, W4.1–W4.4.
- `combat.md`: C1.1–C1.2, C2.1–C2.7, C3.1–C3.6, C5.1–C5.4.
- `trade.md`: TR1.1–TR1.6.
- In part: AG1.2 (what is unlocked is kept per tribe, locked actions are refused, and unlocking
  by meeting works; unlocking by age and by tech comes in 06).

## Builds

1. Units: kinds, limits, tapping, moving with M4 and the moves of each kind, creating (U5) and
   training (U7).
2. Foraging (W1, W2), upgrade hexes and their upgrade counts (W3), exhausting and recovering
   (W4).
3. Combat: Strength (C1), attacking (C2), escaping (C3) with its choice outside the actions (the
   `escape` step), and hunting (C5). Attacking a settlement (C4) waits for settlements in 07.
4. Trade (TR1.1–TR1.6) with the trade range of the tribes' [Human].
5. Unlocked parts per tribe, the `not_unlocked` rejection, and unlocking by meeting (AG1.2).
6. The placeholder game screen: actions on the selected unit (move, scout, create, train,
   forage, hunt, attack, exhaust, recover, trade), the hex's forage type and what foraging it
   gives, tapped units, exhaustion counters, and the escape choice.
7. Bots that forage, hunt and attack, so the simulator reaches combat and trade.

## Required scenarios

- `harness/scenarios/units.yaml`: every scenario.
- `harness/scenarios/moving.yaml`: every scenario (U4 and M4).
- `harness/scenarios/foraging.yaml`: every scenario.
- `harness/scenarios/combat.yaml`: every scenario.
- `harness/scenarios/trade.yaml`: every scenario.
- `harness/scenarios/meeting.yaml`: every scenario (unlocking by meeting).

**Measured from this phase:** invariants `unit-limits`, `exhaustion-counters-conserved`.

## What the owner can try

Play on the live site: forage hexes for Food and resources, create new [Human], hunt, and keep a
tribe fed through the rounds. Two tribes whose units meet share what they have unlocked.

## Known gaps

- Nothing is unlocked yet in a live match, since ages and techs come in 06: trade, exhausting,
  recovering, [Warrior] and [Leader] (so training and attacks) are refused there. The scenarios
  test all of them with the parts unlocked in `given`.
- Tech effects on units, foraging and combat ("Scouting +1 hex", second moves, Strength bonuses)
  come in 06.
- Attacking a settlement comes with settlements in 07.
- The parts of units, foraging and combat that need settlements or events come in 07: a city's
  own forage (W1.5), no exhausting a settled hex (W4.3), the settlement parts of moving and
  creating (U4.4, U5.1), the settlement bonuses to Strength (C1.2), the Plenty choice (W1.2)
  and Inhospitable hexes for foraging and hunting (W1.6, C5, E1.4).
- The escape choice and the choice of a unit to lose have no time limit (08).

## Exit criteria

Everything in `kit/process/plan.md` "What every phase must meet", and:

- In simulated matches with every part unlocked, bots attack, escape and trade, and every
  invariant holds.

## For the owner's approval

Written by the helpers.

- approved (2026-12-14): Q60.1 (its complete cards superseded by Q65.3): **hard to undo.** The saved format and the view change (hex types and effects,
  exhaustion counters, new units, upgrades, complete cards, tribes traded with, the escape
  choice): `SAVE_SCHEMA_VERSION` and `PROTOCOL_VERSION` rise once, to 4, and rooms saved by phase
  04 on the live site close themselves on load. Options: a migration (AR-09 needs none before
  version 1). Shows up in item 1.1.
- approved (2026-12-14): Q60.2: `HEXES` gains each hex's food or extra type and its effect; the view's face-up hexes
  carry them; the placeholder screen shows the printed effect, a player's improved amounts come
  in 13. Options: each player's amounts in the view now. Shows up in items 1.1, 2.1 and 6.1.
- approved (2026-12-14): Q60.3: a unit created this turn is refused every action that names it (`unit_just_created`)
  but counts for connections and can be attacked. Options: only moving refused. Shows up in
  item 1.2.
- approved (2026-12-14): Q60.4: Food and Health costs need that much; paying Health down to 0 is allowed and TB3.3
  applies at once. Options: refuse a cost that takes Health to 0. Shows up in item 2.1.
- approved (2026-12-14): Q60.5: the [Leader]'s +1 Food counts for hunting and food hexes connected to the tribe's
  [Leader]. Options: only the [Leader]'s own hunting. Shows up in items 2.1 and 3.1.
- approved (2026-12-14): Q60.6: escaping: only the line straight back is left out; every escape hex follows the moving
  rules; a free line away needs no choice; a blocked one asks even with one option; C3.4 also
  takes a tribe's last unit. Options: refuse an attack on a last unit that cannot escape. Shows
  up in items 3.2 and 3.3.
- approved (2026-12-14): Q60.7: the order of an attack (cost, Health, escape, the attacker moves and forages, tapped,
  experience, meeting), with the rest waiting while the escape choice waits and a `lose_unit`
  choice after it. Shows up in items 3.2 and 3.3.
- approved (2026-12-14): Q60.8: while another player's choice waits, other players' actions are `not_your_turn` and the
  chooser's other actions `invalid_choice`. Shows up in item 3.3.
- approved (2026-12-14): Q60.9 (keeping the complete cards superseded by Q65.3): the game driver reads `given` `complete`; the age is the highest among complete cards,
  their techs come in 06. Shows up in item 3.1.
- approved (2026-12-14): Q60.10: meeting is checked after every accepted action and answered choice, repeated until
  nothing changes. Options: only units newly connected. Shows up in item 5.
- approved (2026-12-14): Q60.11 (its supply counted from the map superseded by Q71.3): exhaustion counters lie on hexes; exhausting an exhausted hex is `cannot_exhaust`
  (harness: its row in `HARNESS.md` widened), recovering a hex with no counter
  `invalid_choice`. Options: `invalid_choice` for both. Shows up in item 2.2.
- approved (2026-12-14): Q60.12: trade range is 1 plus the trading tribe's (0 until 06); only the trading tribe needs
  trade unlocked; tech rewards come in 06. Shows up in item 4.
- approved (2026-12-14): Q60.13: the simulator plays part of its matches with every part unlocked and fails a
  phase-end run without attacks, escapes and trades. Options: a match setting in the engine.
  Shows up in item 7.
- approved (2026-12-14): Q61.1: each hex's printed effect is looked up by its number, not copied into the saved state;
  the view carries it. Options: copy it into every saved hex. Shows up in item 1.1.
- approved (2026-12-14): Q61.2: a tapped unit cannot scout either (`unit_tapped`, U3.2 "act"). Options: only moving
  refused. Shows up in item 1.1.
- approved (2026-12-14): Q62.1: the new [Human] may go on a hex next to a parent from which the entry check (M4) passes.
  Options: check from both parents, or only the entered hex. Shows up in item 1.2.
- approved (2026-12-14): Q62.2: creating or training is `unit_limit` only when it makes a limit worse, so a tribe outside
  the limits after a loss (TB3.4) may still train what breaks nothing further. Options: refuse
  anything that leaves the tribe outside the limits. Shows up in item 1.2.
- approved (2026-12-14): Q62.3: training a [Leader] is `no_such_unit`; training ignores tapping (U7.3). Shows up in item
  1.2.
- approved (2026-12-14): Q62.4: the order of the create and train checks, the unit first and the cost last. Shows up in
  item 1.2.
- approved (2026-12-14): Q62.5: protected file change: the game driver (`tools/harness/GAME_STEP_SCHEMA.ts`,
  `clientMessageForStep.ts`, `GAME_DRIVER.ts`) gains the steps `create` (`parents`, `at`) and
  `train` (`at`), so the `units.yaml` scenarios can run. Shows up in item 1.2.
- approved (2026-12-14): Q63.1: the forage checks run in the order unit, [Warrior], `cannot_forage`, `cannot_pay`, then
  `pool_full`. Shows up in item 2.1.
- approved (2026-12-14): Q63.2: `forage` carries an optional `makeRoom`, as `spend_experience` does. Options: a
  `make_room` waiting choice after the forage. Shows up in item 2.1.
- approved (2026-12-14): Q63.3: each tribe keeps `upgrades` (state and view, version 4 already); a Strength upgrade
  raises the board Strength at once, in effect from the next morning. Shows up in item 2.1.
- approved (2026-12-14): Q63.4: protected file change: the game driver (`tools/harness/GAME_STEP_SCHEMA.ts`,
  `clientMessageForStep.ts`, `GAME_DRIVER.ts`, `GIVEN_MATCH_SCHEMA.ts`,
  `unhandledGameGivenValues.ts`, `tribesForThen.ts`) gains the step `forage` (`at`, `make_room`)
  and `given`/`then` tribes `upgrades`, so the foraging scenarios can run; its test
  `createHarnessSetup.test.ts`, which used `forage` as an example of a step no driver handles,
  now uses `receive_spirit_guidance` (the same assertion). Shows up in item 2.1.
- approved (2026-12-14): Q64.1: the exhaust checks run in the order unlocked, on the map (`cannot_exhaust`), face up,
  connected, no counter yet (`cannot_exhaust`), a counter left (`limit_reached`), the cost.
  Shows up in item 2.2.
- approved (2026-12-14): Q64.2: the recover checks run in the order unlocked, connected, a counter on the hex
  (`invalid_choice`), the cost. Shows up in item 2.2.
- approved (2026-12-14): Q64.3: any unit of the tribe connects a hex for exhausting and recovering, tapped or new; the
  unit is not tapped. Options: only untapped units. Shows up in item 2.2.
- approved (2026-12-14): Q64.4 (its supply counted from the map superseded by Q71.3): each hex keeps `exhaustedBy` and `isRecovered` (state and view, version 4 already); the
  supply is 3 less the counters on the map; a recovered hex is `cannot_forage` until the turn
  ends. Shows up in item 2.2.
- approved (2026-12-14): Q64.5: protected file change: the game driver (`tools/harness/GAME_STEP_SCHEMA.ts`,
  `clientMessageForStep.ts`, `GAME_DRIVER.ts`, `GIVEN_MATCH_SCHEMA.ts`, `startGameSession.ts`,
  `viewsForThen.ts`) gains the steps `exhaust` and `recover` (`at`) and `given`/`then` hexes
  `exhausted_by` and `recovered`, so the exhausting and recovering scenarios can run;
  `clientMessageForStep.ts` sends the steps that carry only `at` through one branch, to stay
  within the complexity limit. Shows up in item 2.2.
- approved (2026-12-14): Q65.1: the hunt checks run in the order unit, food hex (`not_a_food_hex`), [Human] from age 2
  (`cannot_hunt`), the cost. Shows up in item 3.1.
- approved (2026-12-14): Q65.2: a food hex is one whose forage type is Food; exhausted or recovered, it can still be
  hunted on; Food above the limit is lost. Shows up in item 3.1.
- approved (2026-12-14): Q65.3: `given` `complete` sets the tribe's age (the highest age among the cards); the complete
  card numbers are kept in the state from 06, when cards complete. Options: keep them in the
  state and the view now. Shows up in item 3.1.
- approved (2026-12-14): Q65.4: protected file change: the game driver (`tools/harness/GAME_STEP_SCHEMA.ts`,
  `GAME_DRIVER.ts`, `GIVEN_MATCH_SCHEMA.ts`, `unhandledGameGivenValues.ts`) gains the step `hunt`
  (`at`) and `given` tribes `complete`, so the hunting scenarios can run. Shows up in item 3.1.
- approved (2026-12-14): Q66.1: the attack checks run in the order unit, [Human] (`no_such_unit`), neighbouring,
  `no_enemy_there`, `cannot_enter`, `no_move_left`, `strength_too_low`, the cost. Shows up in
  item 3.2.
- approved (2026-12-14): Q66.2: Strength in combat is the Strength in effect (half for a [Human], rounded down), +1
  connected to the [Leader] where the unit stands, +1 home terrain for the attacked unit only.
  Shows up in item 3.2.
- approved (2026-12-14): Q66.3: `attack` carries an optional `makeRoom` for its forage; a forage that cannot be made or
  paid is left out, a `makeRoom` the pool does not hold refuses the attack (`pool_full`).
  Options: no `makeRoom`. Shows up in item 3.2.
- approved (2026-12-14): Q66.4 (its known gap superseded by Q67.3, which closes it): Health 0 from an attack becomes 6 at once and the attacked player's `lose_unit` waits
  after the attack (only with more than one unit left); `apply` takes actions only from the seat
  a waiting choice belongs to. Known gap for 3.3: if the attacker's forage also brings it to 0,
  only its choice waits. Shows up in item 3.2.
- approved (2026-12-14): Q66.5 (superseded by Q67): until item 3.3, a blocked line away with another free option escapes along the first
  free one instead of asking. Shows up in item 3.2.
- approved (2026-12-14): Q66.6: protected file change: the game driver (`tools/harness/GAME_STEP_SCHEMA.ts`,
  `clientMessageForStep.ts`, `GAME_DRIVER.ts`, `GIVEN_MATCH_SCHEMA.ts`,
  `unhandledGameGivenValues.ts`) gains the step `attack` (`from`, `to`, `make_room`) and `given`
  tribes `home_terrain`, so the attack scenarios can run. Shows up in item 3.2.
- approved (2026-12-14): Q67.1: the `escape` choice in the state and the view carries the attacked unit's hex and the
  escapes it may choose; the rest of the attack waits in the state, outside the view. Options:
  the whole attack in the choice and the view. Shows up in item 3.3.
- approved (2026-12-14): Q67.2: the cost and the Health loss come before the escape choice, the attacker's move,
  forage, tapping and experience after it; the forage's `pool_full` is checked when the attack is
  made. Shows up in item 3.3.
- approved (2026-12-14): Q67.3: further due choices wait in the state's `queuedChoices`: after an attack the attacked
  player's `lose_unit` first, then the attacker's own from its forage (closes Q66.4's gap).
  Options: every due choice in the view at once. Shows up in item 3.3.
- approved (2026-12-14): Q67.4: `escape` carries a `path` of 1 to 6 hexes; anything but an offered escape is
  `invalid_choice`. Shows up in item 3.3.
- approved (2026-12-14): Q67.5: the placeholder screen and the bots already answer the escape choice with the offered
  escapes (the switches over the choices are exhaustive); 6.2 and 7 test and use them. Shows up
  in item 3.3.
- approved (2026-12-14): Q67.6: protected file change: the game driver (`tools/harness/GAME_STEP_SCHEMA.ts`,
  `GAME_DRIVER.ts`, `clientMessageForStep.ts`) gains the step `escape` (`path`), so the escape
  scenarios can run; `clientMessageForStep.ts` sends `make_room` and `escape` through one branch,
  to stay within the complexity limit. Shows up in item 3.3.
- approved (2026-12-14): Q68.1: a trade whose `with` names the trading tribe or a seat with no tribe is
  `invalid_choice`. Options: `out_of_trade_range`. Shows up in item 4.
- approved (2026-12-14): Q68.2: a trade checks `not_unlocked`, `invalid_choice`, `limit_reached`,
  `out_of_trade_range`, then `cannot_pay`. Shows up in item 4.
- approved (2026-12-14): Q68.3: trade range is hex distance (1 plus the trade range, 0 until 06), over any hexes; Food
  above the limit is lost. Shows up in item 4.
- approved (2026-12-14): Q68.4: each tribe carries `tradedWith` in the state and the view, seen by every player; the
  version stays 4. Shows up in item 4.
- approved (2026-12-14): Q68.5: protected file change: the game driver (`tools/harness/GAME_STEP_SCHEMA.ts`,
  `GAME_DRIVER.ts`, `clientMessageForStep.ts`, `GIVEN_MATCH_SCHEMA.ts`,
  `unhandledGameGivenValues.ts`, `tribesForThen.ts`) gains the step `trade` (`with`, `gain`) and
  `given`/`then` tribes `traded_with`, so the trade scenarios can run; `clientMessageForStep.ts`
  sends the steps with no field through one branch, to stay within the complexity limit. Shows
  up in item 4.
- approved (2026-12-14): Q68.6: every [Human] counts for trade range, tapped or new, on both sides: a trade is the
  tribe's action and taps no unit (TR1.2, as Q64.3 for exhausting). Options: only the trading
  tribe's untapped [Human] (U3.2's "cannot act"). No spec change; pinned by a unit test. Shows
  up in review R3.
- approved (2026-12-14): Q72.1: the rejection texts for `no_such_unit`, `not_neighbouring` and `invalid_choice` name
  every case phase 05 gave them, replacing Q57.4's scouting-only `invalid_choice` text.
  Options: a reason code per case (a protocol change). Shows up in review R2.
- approved (2026-12-14): Q69.1 to Q69.4: the placeholder screen's unit actions offer forage, hunt and train for any
  selected unit, attack on neighbouring enemy units, create with a neighbouring unit of the
  player, and trade with every other tribe; the server refuses the rest. The selected hex is
  the selected unit's hex; a give-up choice goes with forage and attack; units read tapped and
  new; boards show hex upgrades. Options: kind filters in the client, selecting any hex now.
  Shows up in item 6.1.
- approved (2026-12-14): Q70.1 to Q70.3: exhaust and recover offer the selected unit's hex and its face-up neighbours,
  without a counter and with one; the selected hex shows "Exhaustion" (a player's counter,
  recovered this turn, or none) and the map a disc in the owner's colour; the browser tests
  reach foraging only, and creating a [Human] and the escape choice are tested with the fake
  host, since a live match cannot reach them reliably. Options: offer every connected hex; a
  test-only route to start a match from a given state. Shows up in item 6.2.
- approved (2026-12-14): Q71.1, Q71.2: every other simulated match starts with every part unlocked and each tribe
  stocked with a [Warrior], Strength 1, an Action upgrade and attack resources; the simulator
  counts attacks, trades and escapes (an attacked unit kept) and a phase-end run fails on a 0.
  Options: only the parts unlocked (no attacks in practice); count only escape choices. Shows
  up in item 7.
- approved (2026-12-14): Q71.3: bug fix: the exhaustion supply now follows the counters (exhausting takes one,
  recovering gives it back to its owner, `given` maps set it); before, the board always showed
  3. Options: compute the supply for the view only (a saved-format change). Shows up in item 7.
- approved (2026-12-14): Q73.1: harness: the `limit_reached` row in `harness/HARNESS.md` also names a tribe with no
  exhaustion counter left (W4.1), as Q64.1 refuses it. Options: a new reason code (a protocol
  change). Shows up in review R6.
- approved (2026-12-14): Q71.4 to Q71.7: the simulator's acting seat is a waiting choice's owner; hostile `escape`
  steps from another seat and off the offered paths; `unit-limits` checks the counts only and
  Sea is allowed once crossing the sea is unlocked; the bots' weighted play;
  `HARD_TO_CROSS_EXTRAS` and `heldAmountOf` moved to `src/shared/` for reuse. Shows up in item
  7.

## Waiting for the owner

Nothing: the phase needs no secret, account or setting from the owner.

## Progress

Written by the starter (2026-12-14). The owner's weekly usage at the start of the phase was
**6%** (ST-01, `rules/statistics.md`): the coordinator passes it to `npm run phase-statistics`
as `--usage-start 6` when the phase is done.

For every builder: Q60 (`open-questions.md`) settles this phase's open points; read it first,
and Q54 and Q59 for the waiting choices and Health at 0 that this phase reuses. Rule ids are spec
rules in `harness/spec/`; field, step and reason names are those of `harness/HARNESS.md` ("A
tribe in `given`", "A hex in `given` and `then`", `when`, Actions, the game's reason codes). The
game driver and its files in `tools/harness/`, the check configs and the `package.json` scripts
`check` runs are protected: each change goes under For the owner's approval with its reason
(WF-04); the simulator in `tools/simulator/` is not protected (Q44.1). Phase 02 to 04 Progress
notes describe the engine, room, drivers, store and screen this phase extends (`apply`,
`moveUnit`, `findEntryRejection`, `createStateFromGiven`, `tribeFromGiven`, `beginMorning`,
`continueEndOfTurn`, `applyHealthAtZero`, `changeTribe`, `gainResource`, `gainExperience`,
`actionCountOf`, `influenceCountOf`, `tribeViewOf`, `viewFor`, `GAME_DRIVER.ts`,
`GIVEN_MATCH_SCHEMA.ts`, `GAME_STEP_SCHEMA.ts`, `clientMessageForStep.ts`,
`unhandledGameGivenValues.ts`, `tribesForThen.ts`, `hexesForThen.ts`, `GameStore`, `GameScreen`,
`UnitControls`, `WaitingChoiceControls`, `REASON_TEXTS`). `SAVE_SCHEMA_VERSION` and
`PROTOCOL_VERSION` rise once in this phase, to 4 (Q60.1), in item 1.1; later items keep the
raised number. Every new intent gets its schema in `src/shared/` (AR-08), its place in
`GameIntent` and `CLIENT_MESSAGE_SCHEMA`, and its step in the game driver; every new reason code
goes into `REASON_CODES` with a plain text in `REASON_TEXTS`. A tribe's unlocked parts already
exist (`unlocked`, read from `given`); item 1.2 adds `not_unlocked` and one helper for "is this
part unlocked", which items 2.2, 4 and 7 reuse. Order: 1.1, 1.2, 2.1, 2.2, 3.1, 3.2, 3.3, 4, 5,
6.1, 6.2, 7. Items 3.1, 4 and 5 are **small**; the rest are **large**.

- [x] **1.1 Moving with every restriction** (large). Covers U2.1, U3.2 (moving), U4.1 to U4.3,
  U4.5, M4.1 to M4.5. Scenarios: all of `moving.yaml`; `units.yaml` "Only one unit can stand on a
  hex", "A tapped unit cannot move". `HEXES` (and its test against `data/hexes.yaml`) gains each
  hex's food or extra type and its effect as gains and costs (Q60.2; the effect is used from
  item 2.1, so read it here only if knip accepts it, otherwise in 2.1); Sea counts as Waterbody,
  Mountain Belt as Mountain (M1.5). Extend `findEntryRejection`/`moveUnit` rather than adding a
  second path: Sea needs `crossing the sea` unlocked (M4.2, `cannot_enter`), M4.3 looks at the
  hex the unit stands on and the one it enters (M4.4's boat techs come in 06: leave a place for
  it, no code), a tapped unit is `unit_tapped`. Keep phase 02's check order (Q33.4) and add
  `unit_tapped` after `no_such_unit`. M4.5 holds as long as only the entered hex and M4.3 are
  checked. The face-up hex view gains the food or extra type (and the effect if read here):
  this is the first shape change, so raise `SAVE_SCHEMA_VERSION` and `PROTOCOL_VERSION` to 4
  here (Q60.1) and update the server's saved-state schemas and the view schema. The escape (3.2,
  3.3), creating (1.2) and attacking (3.2) reuse the same entry check, so make it callable for
  a unit of a given tribe from a given hex.
  Done (2026-12-14): all 12 of `moving.yaml` and the two `units.yaml` scenarios pass, with no
  change to the game driver. Differs: the printed effect is a separate table looked up by hex
  number (`HEX_EFFECTS`, `hexEffectOf`), not copied into the saved hex (Q61.1); a tapped unit
  also cannot scout (Q61.2). For later items: `findEntryRejection(state, { tribe, from, to })`
  is the entry check (M4 with the tribe's `crossing the sea`); `findActingUnit(state, seat, at)`
  gives the tribe and unit or `no_such_unit`/`unit_tapped`, the place to add
  `unit_just_created` (1.2); `hexEffectOf(hex)` gives a hex's printed effect as gains (positive)
  and costs (negative) by `HexEffectName`; `MapHex.extra` holds the food or extra type.
  `SAVE_SCHEMA_VERSION` and `PROTOCOL_VERSION` are 4.
- [x] **1.2 Creating and training units** (large). Covers U1.1 to U1.3 (the kinds), U2.2, U2.3,
  U3.3, U5.1, U5.2, U7.1 to U7.3, TB3.4, AG1.2 (`not_unlocked` for training). Scenarios: the
  rest of `units.yaml` except the five foraging ones (2.1): creating (9) and training (6). New
  intents `create` (`parents`, `at`) and `train` (`at`); reason codes `unit_just_created`,
  `unit_limit`, `not_unlocked`. Creating costs Birth equal to the units the tribe has and no
  Action (A1.4); the new [Human] goes on a hex next to either parent that it could move onto
  (the entry check of 1.1, `not_neighbouring` when it is not next to one), and is marked new
  until its tribe's next morning (Q60.3): every action that names it is `unit_just_created`.
  The parents stay untapped (U5.1); a tapped parent is not refused, since U5.1 does not ask
  for untapped parents. A parent that is not a [Human] is `no_such_unit` (the TB3.4
  scenario). Training costs -1 Action -1 Influence -1 Production -1 Birth -3 Morale, needs
  `Warrior` or `Leader` unlocked, keeps the unit's tapping and moves, and must leave U2.2 and
  U2.3 holding (`unit_limit`). The Action count rises with the new unit from the next morning
  (already, through `actionCountOf` in `beginMorning`). Game driver: steps `create`, `train`.
  For later items: the unit-limit check is reused by the `unit-limits` invariant (7).
  Done (2026-12-14): all 15 creating and training scenarios of `units.yaml` pass; the game
  driver gained the steps `create` and `train` (Q62.5, protected). Differs: the entry check
  passes from either parent next to the hex (Q62.1); `unit_limit` only when a limit gets worse
  (Q62.2); a [Leader] is `no_such_unit` for training (Q62.3). For later items: each unit has
  `isNew` (state and view), cleared in `beginMorning`; `findOwnUnit(state, seat, at)` gives
  `no_such_unit`/`unit_just_created` without the tapped check, and `findActingUnit` adds
  `unit_tapped`, so every action through it refuses a new unit. `isUnlocked(tribe, part)` is the
  unlocked check (2.2, 4 and 7 reuse it). `UNIT_LIMITS` and `unitLimitExcesses(kinds)` give the
  limits for the `unit-limits` invariant (7). `REASON_TEXTS` has texts for `unit_just_created`,
  `unit_limit` and `not_unlocked`; `pendingIntentText` for `create` and `train`.
- [x] **2.1 Foraging and the upgrade hexes** (large). Covers U1.1 to U1.4 (foraging and the
  [Leader]'s Food), W1.1 to W1.3, W1.6 (exhausted hexes come in 2.2, Inhospitable in 07),
  W2.1, W3.1 to W3.4, TB2.1, TB3.1 (gains within limits). Scenarios: `foraging.yaml` from "A
  Human forages the hex it stands on for no Action and is tapped" to "Sea is never foraged" (17);
  `units.yaml` "A Warrior does not forage", "A Human forages the hex it stands on", "A Leader
  forages and gives its connected food hexes 1 more Food", "A Leader forages its own hex with 1
  more Food", "A food hex not connected to the Leader gets no bonus". New intent `forage`
  (`at`; `choice` comes with Plenty in 07). An untapped [Human] or [Leader] on the hex
  (`no_such_unit` for a [Warrior], `unit_tapped`, `unit_just_created`), no Action, taps it.
  Costs are checked in full first (`cannot_pay`, Q60.4), then gains: build the Food and Health
  gain helpers here (phase 04 left them to their first user), every resource through
  `gainResource` (with `make_room`), Health costs through the Health-at-0 path
  (`applyHealthAtZero`). The [Leader]'s +1 Food for a food hex connected to it (Q60.5). The
  upgrade hexes: the tribe gains `upgrades` (`Influence`, `Strength`, `Action`; `given` and
  `then` `upgrades`), the cost rises by 3 per upgrade of that kind (W3.3), the Influence and
  Action counts add their upgrades from the next morning (`influenceCountOf`, `actionCountOf`;
  TB4.3's "hex upgrades"), a Strength upgrade raises the board Strength (in effect from the next
  morning, Q54.6). `cannot_forage` for Mountain Belt, Sea and (from 2.2) exhausted hexes. Put
  "forage this hex for this tribe" in one function: the attack (3.2) forages through it too.
  Game driver: step `forage`, `given`/`then` `upgrades`.
  Done (2026-12-14): all 17 `foraging.yaml` scenarios of the item and the 5 `units.yaml` ones
  pass; the game driver gained the step `forage` and `given`/`then` `upgrades` (Q63.4,
  protected). Differs: `forage` carries an optional `makeRoom` (Q63.2). For later items:
  `forageHexForTribe(state, seat, at, makeRoom)` forages a hex for a tribe (`cannot_forage`,
  `cannot_pay`, gains, Health at 0), the attack (3.2) reuses it and 2.2 adds exhausted hexes to
  its `cannot_forage` check; `gainFood`, `gainHealth` gain within the limits; `tapUnit(tribe,
  at)` taps; `isConnectedToLeader(tribe, at)` and `LEADER_FOOD_BONUS` give hunting's +1 Food
  (3.1); each tribe has `upgrades` (state and view, not yet shown on the board: 6.1).
- [x] **2.2 Exhausting and recovering hexes** (large). Covers W1.6 (exhausted), W4.1 to W4.4,
  AG1.2 (`not_unlocked`). Scenarios: `foraging.yaml` from "An exhausted hex cannot be foraged"
  to "Recovering costs 1 Influence and 2 Culture" (13), except "A unit can hunt on an exhausted
  hex" (3.1). Harness first, in its own `HARNESS:`
  commit: the `cannot_exhaust` row of `HARNESS.md` also covers a hex that already has a counter
  (Q60.11). The hex keeps `exhaustedBy` (a seat or none) and a recovered mark cleared when the
  turn ends; the tribe's supply is 3 less its counters on the map (Q60.11), set from `given`
  hexes too. New intents `exhaust` and `recover` (`at`); reason codes `limit_reached` (no counter
  left) and `cannot_exhaust`. Exhaust: unlocked, a face-up hex (`hex_face_down`) connected to
  one of the tribe's units (`not_neighbouring`), -1 Action -1 Opportunity plus 1 per counter on
  the map. Recover: unlocked, a hex with a counter connected to one of its units, -1 Influence
  -2 Culture; the counter goes back to its owner. Hunting stays allowed on an exhausted hex
  (3.1). The view shows the counters and the recovered mark (V1.2). Game driver: steps
  `exhaust`, `recover`; `given` and `then` hexes `exhausted_by`, `recovered` (`hexesForThen.ts`).
  For later items: the `exhaustion-counters-conserved` invariant (7) checks the supply against
  the map.
  Done (2026-12-14): the 12 `foraging.yaml` scenarios of the item and `actions.yaml`
  "Exhausting costs ..." and "Recovering costs ..." pass; `HARNESS.md`'s `cannot_exhaust` row
  widened (its own `HARNESS:` commit); the game driver gained the steps `exhaust`, `recover` and
  `given`/`then` hexes `exhausted_by`, `recovered` (Q64.5, protected). Differs: the supply is not
  stored but counted (`exhaustionCountersOnMap`), and a place off the map is `cannot_exhaust`
  (Q64.1); any unit connects, tapped or new (Q64.3). For later items: `MapHex` and the face-up
  hex view carry `exhaustedBy` and `isRecovered`; `EXHAUSTION_COUNTERS` less
  `exhaustionCountersOnMap(state, seat)` is a tribe's supply (6.2, and the invariant in 7);
  `isConnectedToUnit(tribe, at)` is M2.3 for any unit; `isAtOnlyIntent` (and
  `AT_ONLY_INTENT_TYPES`) handles the intents that carry only `at` in one branch, so add `hunt`
  there (3.1) to keep `intentOf`, `describeIntent` and the driver within the complexity limit;
  `apply`'s switch moved into `applyAction`, which is at the complexity limit (14): the next
  intent needs it split. `REASON_TEXTS.limit_reached` speaks of exhaustion counters only: widen
  it with trade (4).
- [x] **3.1 Hunting** (small). Covers C5.1 to C5.4 (C5.4's techs in 06), U1.4 (hunting), W4.2
  (hunting on an exhausted hex). Scenarios: `combat.yaml` from "A Warrior hunts on a food hex for
  4 Food and is tapped" to "A tapped unit cannot hunt" (7); `foraging.yaml` "A unit can hunt on
  an exhausted hex" (needs 2.2). New intent `hunt` (`at`): a unit of the tribe on a food hex
  (`not_a_food_hex`), untapped, not new, -1 Action, tapped; +4 Food for a [Warrior] or [Leader],
  +1 for a [Human] before age 2 (`cannot_hunt` from age 2), +1 when the hex is connected to the
  tribe's [Leader] (Q60.5), through the Food gain helper of 2.1. The game driver reads `given`
  `complete` (Q60.9): the tribe keeps its complete card numbers and its age is the highest age
  among them (`DISCOVERY_DECKS`/`AGE_n_CARDS`). Game driver: step `hunt`, `given` `complete`.
  Done (2026-12-14): the 7 hunting scenarios of `combat.yaml`, `foraging.yaml` "A unit can hunt
  on an exhausted hex" and `actions.yaml` "Hunting costs 1 Action and taps the unit" pass; the
  game driver gained the step `hunt` and `given` tribes `complete` (Q65.4, protected). Differs:
  `complete` only sets the tribe's age (`ageOfCompleteCards`); the card numbers are not kept in
  the state yet (Q65.3). `applyAction` now sends the intents that carry only `at` to
  `applyAtOnlyAction` (through `isAtOnlyIntent`), and `pendingIntentText` is a lookup table, both
  to stay within the complexity limit. For later items: `huntOnHex` holds the hunt; C5.4's
  techs (06) add to `HUNTING_FOOD` there; new intents that carry only `at` go into
  `AT_ONLY_INTENT_TYPES` and `applyAtOnlyAction`.
- [x] **3.2 Strength and attacking** (large). Covers C1.1, C1.2 (the [Leader] and home terrain
  bonuses; settlement and tech bonuses come in 07 and 06), C2.1 to C2.7, C3.1, C3.4, C3.5, U1.2,
  U1.3, U1.4 (Strength), U3.1, U3.3, M5.3, W1.4. Scenarios: `combat.yaml` from "A Warrior
  attacks a weaker unit" to "An attacker that cannot pay the cost of the attacked hex does not
  forage it" (15), and "A unit that cannot move 2 hexes is lost and its tribe gains 6 Health".
  One pure helper for a unit's Strength on a hex (C1), from its tribe's Strength in effect
  (Q54.6). New intent `attack` (`from`, `to`): a [Warrior] or [Leader] (`no_such_unit` for a
  [Human]), untapped, not new, with a move left (`no_move_left`), on a neighbouring hex
  (`not_neighbouring`) holding another tribe's unit (`no_enemy_there`), which it could move onto
  apart from that unit (the entry check of 1.1, `cannot_enter`), with lower Strength
  (`strength_too_low`), paying -2 Action -1 Opportunity -1 Skill -1 Morale (`cannot_pay`). Then
  the order of Q60.7. In this item the escape is the line straight away when free, else the
  loss of C3.4 when nothing is free; the choice when the line is blocked and another option is
  free is built in 3.3, whose scenarios fail until then. The attacker
  forages through 2.1's function (W1.4: not foraged when it cannot pay or the hex cannot be
  foraged) and earns experience through `gainExperience`. Health loss through the Health-at-0
  path; a `lose_unit` due then waits for the attacked player (Q60.7, Q60.8: needs `apply` to
  accept a choice from a seat whose turn it is not; if no scenario needs it before 3.3, build it
  there). The game driver reads `given` `home_terrain`. Game driver: step `attack`.
  Done (2026-12-14): the 15 attack scenarios of `combat.yaml`, "A unit that cannot move 2 hexes
  is lost and its tribe gains 6 Health" and `actions.yaml` "An attack costs ..." pass; the game
  driver gained the step `attack` and `given` tribes `home_terrain` (Q66.6, protected). Differs:
  `attack` carries an optional `makeRoom` (Q66.3); `apply` already takes a waiting choice only
  from its `by` seat, in any turn (Q66.4, Q60.8), since a `lose_unit` after an attack needs it.
  For later items: `combatStrengthOf(state, fighter)` is C1 (06 and 07 add tech and settlement
  bonuses there); `escapeAttackedUnit` does the escape: the line away (`escapeLineAway`) when
  free, else the first of `freeEscapePaths` (free lines other than back, else 2-step paths),
  else the loss of C3.4. Item 3.3 replaces "the first of `freeEscapePaths`" with the `escape`
  choice, holding the rest of `resolveAttack` (attacker's move, forage, tap, experience,
  `lose_unit` due) until the answer, and settles Q66.4's known gap. The 5 escape-choice
  scenarios fail or miss the `escape` step until then ("The attacker waits ..." is accepted now).
- [x] **3.3 The escape choice** (large). Covers C3.2, C3.3, TL2.1 (the choice outside the
  actions; its time limit comes in 08). Scenarios: `combat.yaml` "When the straight line is
  blocked the attacked player chooses another straight line", "The attacked unit escapes along
  the straight line its owner chooses", "An escape cannot bend while a straight line is free",
  "The attacker waits while the attacked player chooses the escape", "When no straight line is
  free the unit escapes 2 hexes along any path". A new `WaitingChoice` kind `escape` (`by` the
  attacked seat), holding what the rest of the attack needs (the attacked unit, the attacker's
  hexes), in the state and the view (`WAITING_CHOICE_SCHEMA`); `apply` takes a choice from its
  `by` seat even in another player's turn and refuses everything else as Q60.8 says. New intent
  `escape` (`path`, two hexes in order): a straight line other than the one back while one is
  free, any path of 2 steps only when none is (Q60.6), `invalid_choice` otherwise. After the
  answer the attack completes (Q60.7) and the turn goes on with its player. Game driver: step
  `escape` with `path`; `then` `pending` `escape`.
  Done (2026-12-14): the 5 escape-choice scenarios of `combat.yaml` pass, with the rest of
  `combat.yaml`; the game driver gained the step `escape` (Q67.6, protected; `then` `pending`
  already read any kind). Differs: the choice carries the offered `paths` and the attacked hex,
  and the rest of the attack waits in the state's `attackAwaitingEscape`, outside the view
  (Q67.1); the forage's `pool_full` is checked when the attack is made (Q67.2); Q66.4's gap is
  closed by `queuedChoices` (Q67.3); the screen and the bots already answer the choice (Q67.5).
  For later items: `resolveAttack` pays and wounds, `escapeAttackedUnit` escapes at once or
  sets the choice, `finishAttack` does the rest (attacker's move, forage, tap, experience, due
  `lose_unit` choices), and `answerEscape` runs it after the answer; meeting (5) runs after
  `apply`, so it also covers an answered escape. `apply` brings the next of `queuedChoices`
  after any accepted answer. `WaitingChoiceControls` and `waitingChoiceNotice` have an `escape`
  case without tests (6.2); `answerWaitingChoice` picks an offered path (7);
  `choiceHostileStep` does not send `escape` yet (7). `REASON_TEXTS` needed nothing new.
- [x] **4 Trade** (small). Covers TR1.1 to TR1.6, AG1.2 (`not_unlocked`). Scenarios: all of
  `trade.yaml`. New intent `trade` (`with`, `gain`: `Food` or `Action`); reason codes
  `out_of_trade_range`, `limit_reached`. Needs trade unlocked; a [Human] of the tribe within
  distance 1 plus the trading tribe's trade range of a [Human] of the other tribe (Q60.12);
  once per turn per tribe (`traded_with` on the tribe, cleared at the end of the trading
  tribe's turn); -1 Action; +1 Food through the Food gain helper or +1 Action left this turn
  (spendable at once). The other tribe is unchanged. Game driver: step `trade`, `given`/`then`
  `traded_with`.
  Done (2026-12-14): all 9 `trade.yaml` scenarios and `actions.yaml` "A trade for Food costs 1
  Action and no Influence" pass; the game driver gained the step `trade` and `given`/`then`
  tribes `traded_with` (Q68.5, protected). Differs: `with` naming the own seat or a seat with no
  tribe is `invalid_choice` (Q68.1); the intents that carry no field go through
  `isTypeOnlyIntent` (`TYPE_ONLY_INTENT_TYPES`) in `intentOf` and the simulator's
  `describeIntent`, to stay within the complexity limit; and a bug fix from 3.3: the logged
  action schema (`GAME_ACTION_SCHEMA`) did not read `escape`, so a room reloaded after an escape
  could not read its log. For later items: `tradeWithTribe` holds the trade (06 adds the trade
  range, the tech rewards and their Influence there); `TribeView.tradedWith` lists the seats
  traded with this turn; `REASON_TEXTS` has `out_of_trade_range` and a widened `limit_reached`;
  `pendingIntentText` has `trade`.
- [x] **5 Unlocking by meeting** (small). Covers AG1.2 (meeting), M2.3. Scenarios: all of
  `meeting.yaml` (the escape one needs 3.2, the new [Human] one 1.2). One pure helper run by
  `apply` after every accepted action and answered choice (Q60.10): every two tribes with a unit
  each on neighbouring hexes share their unlocked parts, repeated until nothing changes, kept in
  the order of `LOCKED_PARTS`. Nothing new in the game driver.
  Done (2026-12-14): all 5 `meeting.yaml` scenarios pass, with no change to the game driver.
  Differs: nothing. `apply` runs `shareUnlockedPartsOfMeetingTribes` on every accepted action
  and answered choice (Q60.10); while an escape choice waits, the attacker and the attacked
  unit stand next to each other and so meet, as they already did before the attack. For later
  items: `shareUnlockedPartsOfMeetingTribes(state)` is the meeting; unlocking by age and by tech
  (06) adds to `unlocked`, and the next accepted action shares it with the tribes met.
- [x] **6.1 The unit actions on the placeholder screen** (large). Covers UI2.5 and UI2.7 as far
  as the placeholder goes (the design comes in 13). Controls on the selected unit for every
  action the view allows: move (exists), scout (exists), create (choose the second parent and
  the hex), train, forage, hunt, attack (choose the hex), trade (choose the tribe and Food or
  Action); the selected hex shows its food or extra type, its forage type and its printed effect
  (Q60.2); units show tapped and new. The client decides nothing (FE-02): it offers what the
  view shows and the server refuses the rest, with the reason shown (FE-04); every new reason
  code gets its text in `REASON_TEXTS`. Pending intents through `GameStore` as the existing
  controls do. Unit tests with the fake host (FE-10: by role and name).
  Done (2026-12-14): `GameScreenUnitActions.test.tsx` covers every new control with the fake
  host. Differs: the selected hex is the selected unit's hex, trade shows with any selected unit,
  and a give-up choice goes with forage and attack (Q69); the board's Tracks gained "Hex
  upgrades". For later items: `UnitActions` holds the selected unit's actions (6.2 can add
  exhaust and recover beside them, choosing the hex with `faceUpNeighbours`); `GiveUpChoice`
  now takes its `label`; `unitText(view, unit)` names a unit with tapped and new;
  `SelectedHexPanel` is where 6.2's exhaustion counter and recovered mark belong.
- [x] **6.2 Exhaustion, the escape choice and the browser tests** (large). Controls for exhaust
  and recover (choose the hex), the exhaustion counters on hexes and in each tribe's supply on
  its board, the recovered mark, and the escape choice in `WaitingChoiceControls` (choose a
  line or a path of 2 hexes, shown only to the attacked player; others see that a choice waits,
  as `lose_unit`). Browser tests (`e2e/`, import `test` from `./test`, FE-14) for foraging,
  creating a [Human] and the escape choice where the live match can reach them (attacks need
  [Warrior], locked in live matches: test the escape choice with the fake host in unit tests
  if no live match can reach it, and say so), at 1280x720, 1920x1080 and 2560x1440 with
  screenshots, axe and no horizontal scroll; run only these locally with `--workers=2` (FE-12),
  after stopping any old `wrangler dev` (CF-06). The whole suite runs on GitHub.
  Done (2026-12-14): `GameScreenUnitActions.test.tsx` covers exhaust, recover, the counter and
  the recovered mark; `GameScreenChoices.test.tsx` the escape choice and its notice; the new
  `e2e/unitActions.spec.ts` forages in a live match at the three sizes with screenshots, axe and
  no horizontal scroll (run locally with `--workers=2`; it and `tribeBoards.spec.ts` pass).
  Differs: creating a [Human] and the escape choice are tested with the fake host only, since a
  live match cannot reach them reliably (Q70.3); the map draws an exhaustion counter as a disc
  in its owner's colour (Q70.2). For later items: `startMatch`, `playerOn`, `inTurnOrder`,
  `endTurn`, `checkScreen` and the `Player` type are shared browser-test helpers in `e2e/`
  (moved out of `tribeBoards.spec.ts`); the finisher copies the new `foraged` screenshots (or
  `forage-refused`, on the rare match where no start hex is payable).
- [x] **7 Bots, the simulator and the invariants** (large). Exit criterion: in simulated
  matches with every part unlocked, bots attack, escape and trade, and every invariant holds.
  `src/bots/chooseRandomIntent.ts` and `answerWaitingChoice.ts` learn the new intents from the
  `PlayerView` only (create, train, forage, hunt, attack, exhaust, recover, trade, escape),
  favouring foraging and hunting so tribes stay fed and reach the costs of training and
  attacking. The simulator (Q60.13) plays part of its matches with every part unlocked and
  reports the attacks, escapes and trades made; a phase-end run fails when any is 0. The
  invariants `unit-limits` and `exhaustion-counters-conserved` are measured from this phase
  (`MEASURED_INVARIANTS.ts`); the hostile steps (`choiceHostileStep.ts`) cover an `escape` sent
  by the wrong seat or with a wrong path. Check that the simulator's run time keeps `npm run
  check` under 5 minutes.
  Done (2026-12-14): the bots (`chooseUnitIntent` and one file per kind of intent) play every
  new intent from the view; every other simulated match starts with every part unlocked; in the
  normal run's 15 such matches the bots made 23 attacks, 16 escapes and 7 trades, with every
  invariant holding; `unit-limits` and `exhaustion-counters-conserved` are measured
  (`findLimitProblems`); the hostile steps gained `escape_by_other_seat` and `escape_off_path`.
  `npm run check` took 3.04 minutes. Differs: the unlocked matches also start stocked (a
  [Warrior], Strength 1, an Action upgrade, attack resources), since with only the parts
  unlocked the bots made no attacks (Q71.1); an escape counts as an attacked unit kept (Q71.2);
  a bug fix found by the new invariant: the exhaustion supply never changed (Q71.3); the
  simulator's acting seat is a waiting choice's owner (Q71.4). For later items: the finisher's
  `npm run harness:phase-end` now also fails when the unlocked matches make no attacks,
  escapes or trades (not run by this builder); `STOCKED_TRIBE` and the bots' `WEIGHTS` are
  where to tune if a later change makes those counts fall; 06 unlocking by age and tech needs
  no simulator change.

#### Finish

Finisher (2026-12-14):
- Every required.yaml entry the phase builds carries phase "05" (scenarios, `unit-limits`, `exhaustion-counters-conserved`).
- Local `npm run check`: green (3.1 minutes; rules coverage branches 92.94%). Local `npm run harness:phase-end`: green (the unlocked matches made attacks, escapes and trades).
- GitHub run 49320004645 (branch check): browser-tests job passed (the whole suite). The check job FAILED at `npm run test`: `ERROR: Coverage for branches (88.6%) does not meet global threshold (90%)` on GitHub, where all 60 files and 406 tests passed. Locally the same command reports 92.94%. The harness test (`runProjectHarness.test.ts`) passed on GitHub in `npm run check` before the test step. Not a time-out, so not rerun.
  - F1: branch coverage of `src/rules/` is 88.6% on GitHub against 90% needed (local 92.94%). Lowest files in the GitHub table: `...dExperience.ts` (71.42% branches, lines 21-25,41), `tradeWithTribe.ts` (82.14 stmts, 62.5% branches, lines 30,33,43,53,60), `resolveAttack`-adjacent files are 100%. Find why GitHub and local differ (a seeded or environment-dependent test path; locally unchanged between runs) and add tests for the uncovered branches in the new phase 05 rules files; do not lower the threshold.
    - fixed (fixer A, 2026-12-14): `apply`-level unit tests with exact reason codes for the uncovered branches of `tradeWithTribe` (not_unlocked, limit_reached, out_of_trade_range, cannot_pay, the Action gain), `attackUnit` (no_such_unit for a Human, not_neighbouring, no_enemy_there, no_move_left, hex_face_down, cannot_pay), `spendExperience` (cannot_pay, boxes 3, 5 and 10), `huntOnHex` (not_a_food_hex, cannot_pay) and `forageHex` (no unit, Warrior). `npx vitest run --coverage --project engine`: branches 88.6% -> 91.45% (674/737). Threshold and check configs unchanged. The rest of the listed files (`createHuman`, `forageHexForTribe`, `answerEscape`, `exhaustHex`) still have uncovered rejection branches; not needed for the threshold.
- Screenshots: the branch check uploads none (proposed rule); made locally with `npx playwright test e2e/unitActions.spec.ts e2e/tribeBoards.spec.ts --workers=2` into `harness/screens/`: new `unitActions.spec.ts/` set and regenerated `tribeBoards.spec.ts/` set. The first 1280x720 runs of both specs failed once on the cold start (heading "Round 1" not found); both passed alone at 1280x720 on the second run, and passed on GitHub.
- `docs/enforcement.md`: no check applies that did not before.

Phase review (2026-12-14), verdict ready after fixes:
- On F1: `npx vitest run --coverage --project engine` reproduces GitHub's 88.6% locally; on Windows another project adds coverage of `src/rules/`. Check F1 with that command. Missing branches are mostly rejection branches of the new phase 05 files (`tradeWithTribe`, `attackUnit`, `createHuman`, `huntOnHex`, `forageHex`, `forageHexForTribe`, `answerEscape`, `exhaustHex`), tested only by scenarios; add `apply`-level unit tests with exact reason codes.
- R1: `tools/simulator/simulateMatch.test.ts` "plays the same match again from the same seed" times out at 5000 ms under coverage (3 of 4 runs); give it its own timeout or fewer `maxSteps`, keeping the assertion.
  - fixed (fixer A, 2026-12-14): the test now has its own timeout of 30 s (`TWO_MATCHES_TIMEOUT_MS`), `maxSteps` and the assertion unchanged; it passed in the coverage runs (about 7 s under coverage).
- R2: `src/client/REASON_TEXTS.ts` texts for `no_such_unit`, `not_neighbouring` and `invalid_choice` describe only their old cases; widen them and add a client test for one new case (FE-04).
  - fixed (fixer B, 2026-12-14): the three texts now name every case (wrong unit kind; moving, scouting, attacking, a new Human's parents and hex, the hex connected for exhausting or recovering; a waiting choice, scouting, an escape off the offered paths, recovering without a counter, a trade with no other tribe), Q72.1; `GameScreenUnitActions.test.tsx` checks a refused trade's `invalid_choice` text.
- R3: trading counts tapped [Human]s (`tradeWithTribe.ts:15-26`), an interpretation not recorded; record it in Q68 and the approval list and pin it with a test.
  - fixed (fixer B, 2026-12-14): decided to keep it: every [Human] counts, tapped or new, on both sides, since a trade is the tribe's action and taps no unit (Q68.6, approval list); no spec change; `tradeWithTribe.test.ts` pins a trade between two tapped [Human].
- R4: Known gaps miss W1.5, W4.3, U4.4/U5.1 settlement parts, C1.2 settlement bonuses, W1.2 Plenty, W1.6/C5 Inhospitable hexes (E1.4); add one line, they come in 07.
  - fixed (fixer C, 2026-12-14): one Known gaps line names them all, coming in 07 (settlements and events).
- R5: the approval list holds superseded lines (Q66.5, Q66.4's gap, Q60.9/Q60.1 vs Q65.3, Q60.11/Q64.4 vs Q71.3); mark each "superseded by Qnn".
  - fixed (fixer C, 2026-12-14): checked against open-questions.md and marked: Q66.5 (by Q67), Q66.4's known gap (by Q67.3, which closes it), Q60.1's and Q60.9's complete cards (by Q65.3), Q60.11's and Q64.4's supply counted from the map (by Q71.3). Q57.4 is a phase 04 decision, not in this list; Q72.1 already says it replaces Q57.4's text.
- R6: `harness/HARNESS.md` `limit_reached` row does not name exhaustion counters; widen it in a `HARNESS:` commit on the record.
  - fixed (fixer C, 2026-12-14): the row now also names a tribe with no exhaustion counter left (W4.1), in its own `HARNESS:` commit; Q73.1 in open-questions.md and under For the owner's approval.

Fixer groups: A = F1, R1 (tests and coverage); B = R2, R3 (texts and trade decision); C = R4, R5, R6 (phase file and harness text).

#### Helper log

| Job | Minutes | Tokens | Tool calls | Result |
|---|---|---|---|---|
| Starter | 7 | 192,061 | 40 | done |
| Builder 1.1 | 13 | 154,084 | 67 | done |
| Builder 1.2 | 13 | 157,945 | 67 | done |
| Builder 2.1 | 15 | 173,129 | 69 | done |
| Builder 2.2 | 16 | 168,853 | 61 | done |
| Builder 3.1 | 9 | 137,478 | 41 | done |
| Builder 3.2 | 13 | 178,283 | 60 | done |
| Builder 3.3 | 15 | 174,710 | 65 | done |
| Builder 4 and 5 | 15 | 163,849 | 57 | done |
| Builder 6.1 | 8 | 138,518 | 35 | done |
| Builder 6.2 | 12 | 141,156 | 54 | done |
| Builder 7 | 29 | 284,474 | 140 | done |
| Finisher | 20 | 90,699 | 46 | partial |
| Phase reviewer | 11 | 213,443 | 70 | done |
| Fixer A (F1, R1) | 9 | 97,646 | 34 | done |
| Fixer B (R2, R3) | 6 | 104,015 | 30 | done |
| Fixer C (R4, R5, R6) | 5 | 92,307 | 23 | done |
| Releaser | 22 | 72,202 | 17 | done |
| Deployer | 2 | 63,300 | 11 | done |

## Report

Written by the releaser.

**Built:** units (humans, scouts, hunters, tribe members), foraging and hunting, trading with tribes, escape answers, exhaustion counters and combat (attacks, `resolveAttack`) in the pure engine, with their scenarios, view fields and client reason texts. See Builds and the scenario list above for the detail.

**To try:** the items under "What the owner can try" above.

**Differences from the phase file:** none beyond the decisions under "For the owner's approval" (Q-numbered, some superseded as marked there).

**Decisions:** all listed under "For the owner's approval"; trading counts tapped [Human]s (Q68), the `limit_reached` harness row also covers exhaustion counters (HARNESS commit).

**Review findings and what happened:**
- F1 (engine-only branch coverage 88.6% on GitHub): fixed by apply-level unit tests; `npx vitest run --coverage --project engine` now gives 91.45% branches locally.
- R1 (simulateMatch timeout under coverage): fixed.
- R2 (client reason texts): fixed (Q72).
- R3 (trading counts tapped Humans): recorded in Q68 and pinned by a test.
- R4 (known gaps for phase 07): added.
- R5 (superseded approval lines): marked superseded (Q73).
- R6 (`limit_reached` harness row): widened in a HARNESS commit.

**Checks run by the releaser:** `npm run check` green, `npm run harness:phase-end` green, engine-only coverage green.
