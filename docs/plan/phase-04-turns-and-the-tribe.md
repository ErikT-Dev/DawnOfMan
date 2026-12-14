# Phase 04: Turns and the tribe

Status: done

## Goal

Rounds and turns run as the spec says, from the morning to every step of the end of the turn,
and each tribe has its whole board: resources, Food, Health, the counts, experience, craft,
upkeep and their limits.

## Covers

- `turns.md`: T1.1–T1.3, T2.1, T3.1–T3.4, T5.1–T5.13, except the steps of T5.4 and T5.7 that
  need cities and events (07). T1.4 is built in 07 (Q54.9) and T4.1 in 06 (Q54.10).
- `tribe.md`: TB1.1–TB1.4, TB2.1–TB2.3, TB3.1–TB3.4, TB4.1–TB4.5, TB5.1–TB5.5, TB6.1–TB6.3,
  TB7.1–TB7.4, TB8.1–TB8.2.
- `actions.md`: A1.1–A1.3, A1.5.

## Builds

1. Rounds, seasons and the parts of a turn (T1–T3), the Idea of summer rounds (T1.3), and the
   production of the beginning of the game (T2.1).
2. The end of the turn in order (T5): the place of past-tense effects (T4.1 itself in 06),
   upkeep, feeding, unspent Influence, the next turn, Health reaching 0 during the steps, counts
   taking effect from the next turn, and being short of Food.
3. The tribe (TB): the resource pool and making room in it (`make_room`), Food, Health and their
   limits, the counts, Strength, experience boxes and clearing marks, craft and its exchange,
   the upkeep level and its cost.
4. Losing a unit when Health reaches 0 (TB3.3) as a choice outside the actions (the `lose_unit`
   step), without a time limit until 08.
5. The placeholder game screen: the player's board with every value of TB8.1, the shared board of
   TB8.2 for every tribe, the round and season, the experience boxes, and the choice of which unit
   to lose.

## Required scenarios

- `harness/scenarios/turns.yaml`: every scenario.
- `harness/scenarios/tribe.yaml`: every scenario.
- `harness/scenarios/upkeep.yaml`: every scenario.

**Measured from this phase:** invariants `pool-within-limit`, `tracks-within-bounds`,
`counts-not-negative`.

## What the owner can try

Play rounds on the live site and watch each tribe's board: the summer Idea, Action and Influence
refilled each morning, Food paid for every unit and Health lost when Food runs short, upkeep paid
at the end of each turn, experience spent on its boxes, and a unit lost when Health reaches 0.

## Known gaps

- Food can only be spent: foraging comes in 05, so tribes starve within a few rounds.
- Upkeep counts only what exists: settlements, traditions and ages add to it in 06 and 07.
- Choosing which unit to lose has no time limit (08).
- The next event cards are not drawn at the start of a winter round (T1.4): they come with the
  events in 07 (Q54.9).
- Past-tense effects (T4.1) come with the first past-tense tech in 06 (Q54.10); the end of the
  turn has their step, which does nothing yet.

## Exit criteria

Everything in `kit/process/plan.md` "What every phase must meet", and:

- Bots play 200 seeded rounds without breaking an invariant, for 2, 3 and 4 players.

## For the owner's approval

Written by the helpers.

- Item 2, protected (WF-04): the game driver learns the steps `influence_to_craft`,
  `spend_experience` (with `box` and `make_room`) and `clear_marks` (`GAME_DRIVER.ts`,
  `GAME_STEP_SCHEMA.ts`, `clientMessageForStep.ts`), and reads `then` tribes through the engine's
  `tribeViewOf`, so `upkeep_level` is computed (`startGameSession.ts`). It no longer reads `given`
  `upkeep_level` (`GIVEN_MATCH_SCHEMA.ts`, `unhandledGameGivenValues.ts`): a computed value
  (HARNESS.md "`given`"); no scenario gives it. Approved (2026-12-14).
- Q54.1: **hard to undo.** The saved format and the view change (the waiting choice, the
  Influence left unspent, the Strength in effect, box 10's uses, a gain waiting for room):
  `SAVE_SCHEMA_VERSION` and `PROTOCOL_VERSION` rise once, and rooms saved by phase 03 on the live
  site close themselves on load. Options: a migration (AR-09 needs none before version 1). Shows
  up in item 1, which raised both to 3. Approved (2026-12-14).
- Item 1, protected (WF-04): the game driver no longer reads `given` `action_count` and
  `influence_count` (`tools/harness/GIVEN_MATCH_SCHEMA.ts`, `unhandledGameGivenValues.ts`). They
  are computed values (HARNESS.md "`given`"), now computed from what the tribe holds; a scenario
  that gives one is reported as not handled instead of being silently ignored. No scenario gives
  them. Approved (2026-12-14).
- Q54.2: the summer Idea meeting a full pool waits as a choice `make_room` at the start of the
  player's actions (give up a resource, or let the Idea go); harness: a new pending kind, step
  and scenarios. Options: a spec change that a morning gain into a full pool is lost; a gain
  waiting through the actions. Shows up in item 3. Approved (2026-12-14).
- Item 3, protected (WF-04): `harness/required.yaml` gains the five new `turns.yaml` scenarios of
  Q54.2 under `turns` (phase 04). Approved (2026-12-14).
- Item 3, protected (WF-04): the game driver learns the step `make_room` (with an optional
  `make_room`) and `then` `pending` (`GAME_DRIVER.ts`, `GAME_STEP_SCHEMA.ts`,
  `clientMessageForStep.ts`, `startGameSession.ts`). It does not read `given` `pending` yet: no
  scenario gives one, so a scenario that does is reported as not handled. Approved (2026-12-14).
- Item 4, protected (WF-04): the game driver reads `then` `unspent_influence` from the view's
  new `unspentInfluence` (`tools/harness/tribesForThen.ts`), for the `turns.yaml` scenario "The
  Influence left at the end of the turn is noted". It does not read `given`
  `unspent_influence`: no scenario gives one, so a scenario that does is reported as not handled. Approved (2026-12-14).
- Item 5, protected (WF-04): the game driver learns the step `lose_unit` with `at`
  (`GAME_DRIVER.ts`, `GAME_STEP_SCHEMA.ts`, `clientMessageForStep.ts`), for the four
  `turns.yaml` scenarios of TB3.3; `then` `pending` already reads the new choice's kind. Approved (2026-12-14).
- Q54.3: `make_room` sent when the gain fits in the pool is ignored. Options: `invalid_choice`.
  Shows up in item 2. Approved (2026-12-14).
- Q54.4: Health stops at 0; the rest of that loss is not carried over, and Health becomes 6 while
  the unit choice waits. Options: carry it over. Shows up in item 5. Approved (2026-12-14).
- Q54.5: feeding counts the units at the start of T5.6; a unit lost in feeding was already
  counted, one lost in upkeep is not fed. Shows up in items 4 and 5. Approved (2026-12-14).
- Q54.6: combat and the Influence count use the Strength in effect since the tribe's morning;
  the upkeep level counts the board's Strength. Options: board Strength everywhere. Shows up in
  items 1 and 4. Approved (2026-12-14).
- Q54.7: the tribe counts its uses of box 10 for the upkeep level; clearing the marks keeps the
  count. Shows up in item 2. Approved (2026-12-14).
- Q54.8: the match starts with every tribe's Production and the first player's round 1 morning
  (with the summer Idea). Shows up in item 1. Approved (2026-12-14).
- Q54.9: T1.4 (new event cards each winter round) moves to phase 07 with E1.3's reshuffle and
  its scenario. Options: the draw now without a reshuffle. Shows up in phase 07. Approved (2026-12-14).
- Q54.10: the past tense (T4.1) is built in phase 06 with its first effect; phase 04 builds the
  T5.4 step empty. Options: a record of moves now with nothing reading it. Shows up in item 4. Approved (2026-12-14).
- Q54.11: the placeholder board shows every TB8.1 value the state holds now; every tribe's board
  can be opened (V1.1). Shows up in item 7.1. Approved (2026-12-14).
- Q54.12: the 200 rounds of the exit criterion are counted over the simulator's phase-end
  matches per player count. Shows up in item 6. Approved (2026-12-14).
- Q55: the bots spend Influence and experience and clear marks when they would end their turn,
  and answer both waiting choices; the simulator counts completed rounds and fails the phase-end
  run below 200 per player count; four new hostile steps for the board and the choices (an
  action while another player's choice waits is the existing out-of-turn step). Options: a
  share of every step for the board actions; the rounds only in the report. Shows up in item 6. Approved (2026-12-14).
- Q56: the view gains the season and each tribe's upkeep cost, computed by the engine (FE-02;
  versions stay 3); another tribe's board opens by choosing the tribe in the tribes list, one
  board at a time; the tribes list shows Influence count, Strength, victory points and age.
  Options: the client computing season and cost; every board open at once. Shows up in item
  7.1. Approved (2026-12-14).
- Q57: the board actions are buttons on the player's own board (refusals shown in words, nothing
  disabled by the client); one "Give up when the pool is full" choice goes with every box
  spent; a waiting choice replaces the unit controls for its player, and the others see a line
  saying whose choice waits; `cannot_pay`, `box_marked` and `pool_full` reworded. Options:
  buttons disabled from the view; asking for the resource only after a `pool_full` refusal;
  choosing the unit to lose on the map. Shows up in item 7.2. Approved (2026-12-14).
- Q58, protected (WF-04), the owner's request: `.github/workflows/check.yml` no longer uploads
  the screenshots or the harness report to GitHub (the account's artifact storage was full); the
  failure traces of the browser tests are kept 1 day instead of 3. Screenshots are made locally
  and committed in `harness/screens/`. Approved (2026-12-14).
- Q59.1 (extends Q54.4, review R1): each payment of the upkeep is its own payment; when one takes
  Health to 0, Health becomes 6 and the unit choice waits before the next payment, and the rest
  are paid against the new Health afterwards (Health 2, level 10, no Food or Culture ends the
  upkeep at 4). Options: every payment first, then the choice. Shows up in the end of the turn. Approved (2026-12-14).
- Q59.2 (review R9): the Influence left unspent is set back to 0 in the tribe's next morning
  (T5.9 "until their next turn"). Options: keep it until the tribe's next end of turn. Approved (2026-12-14).
- Q59.3 to Q59.5 (review R5, R4, R2): the upkeep-level check of `tracks-within-bounds` holds by
  construction and stays as a guard; `HARNESS.md`'s `pending` row reworded (a `HARNESS:`
  commit); T1.4 and T4.1 moved out of this phase's Covers into the Known gaps and the Covers of
  07 and 06. Approved (2026-12-14).

## Waiting for the owner

Nothing: the phase needs no secret, account or setting from the owner.

## Progress

Written by the starter (2026-12-13). The owner's weekly usage at the start of the phase was
**93%** (ST-01, `rules/statistics.md`): the coordinator passes it to `npm run phase-statistics`
as `--usage-start 93` when the phase is done. The weekly usage was reset to **0%** during the
phase (the owner, 2026-12-14, before item 7.1 was finished). At the end of the phase it was **6%**.
The phase statistics give the usage as 0% to 6%, so they cover only the work after the reset (items
7.1 and 7.2, the finish, review, fixes, release and deploy); the usage from 93% up to the reset
was not noted.

For every builder: Q54 (`open-questions.md`) settles this phase's open points; read it first.
Rule ids are spec rules in `harness/spec/`; field and step names are those of
`harness/HARNESS.md` ("A tribe in `given`", the steps, the reason codes). The game driver and
its files in `tools/harness/`, the check configs and the `package.json` scripts `check` runs
are protected: each change goes under For the owner's approval with its reason (WF-04); the
simulator in `tools/simulator/` is not protected (Q44.1). Phase 02 and 03 Progress notes
describe the engine, room, drivers, store and screen this phase extends (`createMatch`,
`createStateFromGiven`, `tribeFromGiven`, `apply`, `endTurn`, `viewFor`, `handleRoomMessage`,
`GAME_DRIVER.ts`, `startGameSession.ts`, `tribesForThen.ts`, `GameStore`, `GameScreen`).
`SAVE_SCHEMA_VERSION` and `PROTOCOL_VERSION` rise once in this phase (Q54.1), in the first item
that changes the state's or a message's shape; later items keep the raised number. Order: 1, 2,
3, 4, 5, 6, 7.1, 7.2. Every item is **large**; none is small.

- [x] **1 The morning, the rounds and the counts** (large). Covers T1.1, T1.2, T1.3, T2.1,
  T3.1, T3.2, T3.3, TB4.1 to TB4.5, D5.1 (the free Idea). Scenarios: `turns.yaml` "In a summer
  round each player receives 1 Idea in their morning", "In a winter round no Idea is received",
  "A free Idea is lost when the player already holds one", "Action and Influence are counts
  refilled each morning, not stock that adds up", "After the last player's turn the next round
  begins with the first player"; `tribe.yaml` "The Action count is 1 for every unit", "The
  Influence count rises with a Warrior and with a Leader", "The Influence count rises when the
  tribe's Strength is higher than every other tribe's", "Equal highest Strength gives no extra
  Influence". The morning (today in `endTurn.ts`) recomputes the counts (T5.12, TB4.5): the
  Action count with `actionCountOf`, the Influence count (TB4.3: 1, +1 for a [Warrior], +1 for a
  [Leader], +1 for 6 units, +1 for Strength in effect higher than every other tribe's; the
  settlement, village, city and domestication lines come with 07, techs and hex upgrades with
  05/06), takes the Strength in effect from the board's Strength (Q54.6), refills Action and
  Influence, resets the moves, and in a summer round (odd round, T1.2) gives 1 Idea unless the
  tribe holds one (TB1.3); an Idea into a full pool waits for item 3 (until then it is lost).
  `createStateFromGiven`/`tribeFromGiven` compute the counts from what the given tribe holds
  (HARNESS.md: computed values are not given; today `influenceCount` comes from the start),
  with the given Strength in effect. `createMatch` runs the first player's morning (Q54.8). Put
  the counts in one pure helper (for example `influenceCountOf`) that later phases extend.
  First item to change the state: raise `SAVE_SCHEMA_VERSION` and `PROTOCOL_VERSION` here if the
  state or view shape changes (Strength in effect). Game driver: `then` `action_count`,
  `influence_count` may already be read; check `GIVEN_MATCH_SCHEMA.ts` and `tribesForThen.ts`.
  Done (2026-12-13): all 9 scenarios pass. `PROTOCOL_VERSION` and `SAVE_SCHEMA_VERSION` were
  raised to 3 here (Q54.1): `TribeView` and the state's tribe gained `strengthInEffect`. The
  morning is `beginMorning(state)` (`src/rules/beginMorning.ts`), run by `endTurn` after the turn
  passes and by `createMatch`; the Influence count is `influenceCountOf(tribe, tribes)`, the
  Action count still `actionCountOf`. `createMatch` is now `createMatchSetup` (S3.1, T2.1's
  Production, no morning) plus the first player's morning; `createStateFromGiven` builds on
  `createMatchSetup`, since `given` defaults to 1 Production with no Idea. A given tribe's
  Strength in effect is its given `strength`. Differs from the phase file: nothing.
  For later items: the summer Idea into a full pool is lost in `withSummerIdea`
  (`beginMorning.ts`); item 3 replaces that with the `make_room` choice. `resourcesHeldCount`
  counts the pool for the gain helper of item 2. Board Strength gained in a turn (box 5) only
  needs `strength` raised: the morning copies it to `strengthInEffect`.
- [x] **2 The tribe's tracks and the actions on them** (large). Covers TB1.1 to TB1.3, TB2.1,
  TB3.1, TB5.1 to TB5.5, TB6.1 to TB6.3, A1.1, A1.2, A1.3, A1.5, SC1.1 (the victory points of
  TB5.5). Scenarios: all of `tribe.yaml` not in item 1; `turns.yaml` "Actions can be taken in any
  order and each result applies at once", "An action the player cannot pay for in full cannot
  be taken", "A player cannot act in another player's turn", "Only the actions of the list can
  be taken", "Counts that change in a turn take effect from the next morning", "The new count is
  refilled from the next morning" (these two need item 1). New intents in `src/shared/` (schema,
  `GameIntent`, `CLIENT_MESSAGE_SCHEMA`): `influence_to_craft` (-1 Influence, +1 craft, TB6.2),
  `spend_experience` with `box` (1, 3, 5, 10; `EXPERIENCE_BOXES` exists) and an optional
  `makeRoom` resource, `clear_marks` (-6 experience, needs a marked box, `box_marked` otherwise,
  +1 victory point). One gain helper for every later gain: adds a resource to the pool within
  the resource limit; with `make_room` naming a held resource it gives that one up first;
  naming one not held is `pool_full`; given when the gain fits, it is ignored (Q54.3); an Idea
  while holding one is lost (TB1.3). One helper each for Food (lost above the Food limit,
  TB2.1), Health (never above the Health limit; the loss side is item 4/5), experience (0 to 10,
  TB5.1), craft (at 5 it drops by 5 and gives 1 experience, TB6.3; kept 0 to 4). Boxes: 1 gives
  Morale, 3 Production, 5 Strength +1 (board Strength; in effect from the next morning, Q54.6),
  10 lowers upkeep (count of box-10 uses in the tribe, Q54.7) and +1 victory point; a marked box
  is `box_marked`, too little experience `cannot_pay` (A1.5); a box is marked even when its gain
  is lost to a full pool (scenario 2). The game driver needs the steps `influence_to_craft`,
  `spend_experience` (`box`, `make_room`), `clear_marks`, and `then` `marked_boxes`,
  `victory_points`, `upkeep_level` if missing (protected: list each change). `unknown_action`
  for `raw` may already work (phase 02).
  Done (2026-12-13): all 16 `tribe.yaml` scenarios and the 6 named `turns.yaml` scenarios pass
  (and `upkeep.yaml` 1 and 6). New intents `influence_to_craft`, `spend_experience` (`box`,
  optional `makeRoom`), `clear_marks`; reason codes `box_marked`, `pool_full` (with plain texts in
  `REASON_TEXTS`, which item 7.2 may reword). Helpers in `src/rules/`: `gainResource(tribe,
  resource, makeRoom)` (Result; the Idea rule, Q54.3, `pool_full`), `gainCraft`, `gainExperience`,
  `changeTribe(state, seat, change)` for actions on one tribe, `upkeepLevelOf`, `tribeViewOf`
  (moved out of `viewFor`). The state's tribe no longer stores `upkeepLevel` (computed by
  `upkeepLevelOf` in the view, the driver and the simulator) and gained `boxTenUses` (Q54.7; a
  given marked box 10 counts as one use); the saved state is read with `server/TRIBE_SCHEMA.ts`.
  A box is checked `box_marked` before `cannot_pay`; clearing with no mark is `box_marked` before
  `cannot_pay`. Differs from the phase file: no Food or Health gain helper yet, since nothing in
  this item gains them and knip rejects unused files (their first users build them: item 4 for
  Health losses, 05 for foraging); `upkeepLevelOf` is built here, as the box 10 scenario checks
  `upkeep_level` (units beyond 2, Warrior, Leader, every 4 Strength, box 10 uses, kept -5 to 16);
  scouting's craft now goes through `gainCraft`, so craft from scouting at 4 turns into
  experience (TB6.3); the summer Idea goes through `gainResource`.
  For later items: item 3 replaces `withSummerIdea` in `beginMorning.ts` (it calls `gainResource`
  with no `makeRoom`); item 4 reuses `upkeepLevelOf` and adds the cost table; every gain of a
  resource, craft or experience goes through the three gain helpers.
- [x] **3 The summer Idea meeting a full pool** (large). Covers TB1.2 (morning gains), D5.1,
  T1.3. Q54.2: harness first, in its own `HARNESS:` commit: the pending kind `make_room` in
  `HARNESS.md` (`given` `pending`, the steps) and `scenario-format.yaml`; a step `make_room`
  with an optional `make_room` resource (left out: let the Idea go); a new scenario in
  `turns.yaml`, for example "A summer Idea meeting a full pool waits for the player to make
  room" (pool full, round 2 turn 2 ends, round 3 begins with `pending: { kind: make_room, by:
  1 }`, the answer gives up a resource and the Idea is in the pool), plus one that a move while
  it waits is `invalid_choice`; add both names to `required.yaml` under `turns` (phase "04",
  protected: list it). Then the engine: a `pending` in the state (shared with item 5's
  `lose_unit`: one union on `kind`), set by the morning, answered by the `make_room` intent;
  while it waits, the player's other actions are `invalid_choice`, other players'
  `not_your_turn`. The view shows the waiting choice to every player (V1.2: every action and its
  result). Game driver: `given`/`then` `pending` and the step. Item 7.2 adds the screen for it.
  Done (2026-12-13): the five new `turns.yaml` scenarios pass (the choice waits, giving up a
  resource, letting the Idea go, another action while it waits is `invalid_choice`, giving up a
  resource not held is `pool_full`). The state and the view hold `waitingChoice: WaitingChoice |
  null` (`src/shared/WaitingChoice.ts`, a union on `kind`, now only `make_room` with `by` and
  the `resource` waiting; `WAITING_CHOICE_SCHEMA` reads it in the saved state and the view). The
  morning (`withSummerIdea` in `beginMorning.ts`) sets it when the tribe holds no Idea and its
  pool is full. `apply` answers a waiting choice before anything else: the `make_room` intent
  (`MakeRoomIntent`, optional `makeRoom`) goes to `answerMakeRoom`, which gains the resource
  through `gainResource` and clears the choice; any other intent of that player is
  `invalid_choice`; `make_room` with no choice waiting is `invalid_choice`. Other players get
  `not_your_turn` from the turn check, which comes first. Differs from the phase file: the
  state's field is `waitingChoice`, not `pending` (the client already has pending actions);
  the driver reads `then` `pending` but not `given` `pending` (no scenario gives one); the bot
  does not answer the choice yet (item 6; its pools never fill today).
  For later items: item 5 adds `{ kind: "lose_unit"; by }` to `WaitingChoice` and its schema,
  and turns `applyWhileChoiceWaits` in `apply.ts` into a switch on the choice's kind (a choice
  by a player whose turn it is not, such as `escape`, will need the turn check moved after it).
  Item 6's bot answers `make_room` from `view.waitingChoice`. Item 7.2 shows the choice from
  the view's `waitingChoice`.
- [x] **4 Upkeep and the end of the turn** (large). Covers T3.4, T5.1, T5.4 (as an empty step,
  Q54.10), T5.5, T5.6, T5.9, T5.10, T5.12, T5.13, TB2.2, TB3.2, TB7.1 to TB7.4. Scenarios: all
  of `upkeep.yaml`; `turns.yaml` "At the end of the turn upkeep is paid, then every unit eats 2
  Food, and Food short costs Health", "Tapped units are untapped in the upkeep step", "The
  Influence left at the end of the turn is noted". The upkeep level is computed from what the
  tribe holds (TB7.1: units beyond 2 +2 each, [Warrior] +1, [Leader] +3, every 4 board Strength
  +1, box 10 uses -1 each; settlements, traditions, ages, domestications, spirit guidance and
  techs come with 06/07), kept from -5 to 16 (TB7.2), as one helper (`upkeepLevelOf`) used by
  the state built from `given`, the end of the turn and the view (`upkeepLevel` in `TribeView`
  exists; keep it computed, never stored stale). The cost (TB7.4) as a table constant. The end
  of the turn runs the steps in order: T5.4 (nothing yet), T5.5 (pay Food as T5.13, Culture and
  Opportunity: 1 Health per one not paid; untap all units), T5.6 (2 Food per unit counted at the
  start of the step, Q54.5), T5.9 (note the Influence left: `unspentInfluence`), T5.10 (next
  turn, round after the last seat; T6.1's game end comes with the age 6 deck). Resources gained
  in these steps while the pool is full are lost (T5.1; none in this phase). Health losses go
  through one helper that stops at 0 (Q54.4); item 5 makes 0 wait for the unit choice; until
  then build the steps so that they can stop at any step and go on later (the state records the
  next step to run). Reuse: `endTurn.ts` (the morning of item 1).
  Done (2026-12-13): all 6 `upkeep.yaml` scenarios and the 3 named `turns.yaml` scenarios pass.
  `endTurn` runs `END_OF_TURN_STEPS` (`EndOfTurnStep`: `city_and_past_tense`, doing nothing yet
  (Q54.10); `upkeep`; `feeding`; `unspent_influence`) on the player's tribe in order, then passes
  the turn and runs the next morning. Helpers: `loseHealth` (stops at 0, Q54.4), `payFood`
  (T5.13), `payUpkeep` (the thresholds of `UPKEEP_COSTS` reached by `upkeepLevelOf`, in the
  table's order: Food through `payFood`, Culture and Opportunity 1 Health each when not held;
  then untaps every unit), `FOOD_PER_UNIT`. The tribe and `TribeView` gained `unspentInfluence`
  (set at T5.9, kept until the tribe's next end of turn; shown to every player, since others pay
  it when stealing, D4.1); the protocol and save versions stay 3. Unit tests in
  `endTurn.test.ts` (level 16, an Opportunity not held, Health stopping at 0). Differs from the
  phase file: the state does not record a next step yet, since nothing stops the steps before
  item 5; the steps are a named list, so item 5 records the step to resume from (in the
  `lose_unit` waiting choice, or in the state) and runs the rest of the list from it.
  For later items: item 5 checks Health 0 after each step that can lose Health (`upkeep`,
  `feeding`; Q54.5: feeding counts the units at the start of its step, so a unit lost in
  feeding was already paid for) and resumes `END_OF_TURN_STEPS` from the next step, then
  `passTurn` (private in `endTurn.ts`); a loss mid-step still runs that whole step first, since
  `payUpkeep`/`payFood` run in one go. Every scenario that ends a turn now pays Food: a tribe
  with the default 3 Food and 2 units ends at 0 Food and 7 Health (item 6's bots starve, and
  item 5 makes them lose units).
- [x] **5 Losing a unit when Health reaches 0** (large). Covers TB3.3, T5.11 (TB3.4 needs units'
  creation, 05). Scenarios: `turns.yaml` "When Health reaches 0 at the end of the turn the
  player chooses a unit to lose and Health becomes 6", "The unit chosen is removed and the next
  turn begins", "A tribe keeps its last unit when Health reaches 0", "The unit to lose cannot be
  chosen by another player". When Health reaches 0: with more than one unit, Health becomes 6
  and `pending: { kind: lose_unit, by }` waits (the item 3 union); with one unit, Health becomes
  6 and the steps go on. The `lose_unit` intent (`at`: one of the player's units, else
  `no_such_unit`) removes the unit and runs the rest of the end of the turn from the recorded
  step (Q54.4, Q54.5). Other players' actions while it waits: `not_your_turn`; the choosing
  player's other actions: `invalid_choice`. No time limit (08). Phase 07's spirit guidance
  (`traditions.yaml`) and phase 05's attacks will reuse the same choice mid-actions, so keep the
  "Health reaches 0" helper independent of the end of the turn. Game driver: step `lose_unit`
  with `at`, `then` `pending: none`.
  Done (2026-12-13): the four named `turns.yaml` scenarios pass. `WaitingChoice` is now
  `MakeRoomChoice | LoseUnitChoice` (`{ kind: "lose_unit"; by }`, in its schema too). New
  intent `lose_unit` with `at` (`LoseUnitIntent`, `LOSE_UNIT_INTENT_ENTRIES`, the client
  message and `GAME_ACTION_SCHEMA`). `applyHealthAtZero(state, seat)` (TB3.3, independent of
  the end of the turn): at Health 0 it sets Health to `HEALTH_AFTER_UNIT_LOSS` (6) and, with more
  than one unit, sets the `lose_unit` choice. `endTurn` is `continueEndOfTurn(state,
  END_OF_TURN_STEPS)`: after each step it calls `applyHealthAtZero`; when a choice waits it
  stops and keeps the steps not yet run in the state's new `endOfTurnStepsLeft` (null when no
  end of turn waits; in the saved state, versions stay 3). `answerLoseUnit` removes the
  player's unit at `at` (`no_such_unit` otherwise), clears the choice and, when
  `endOfTurnStepsLeft` is set, continues the end of the turn from there (feeding counts the units
  left, so a unit lost in upkeep is not fed; a second 0 in feeding asks again). `apply`'s
  `applyWhileChoiceWaits` switches on the choice's kind; any other intent of the choosing
  player is `invalid_choice`, `lose_unit` with no choice waiting is `invalid_choice`, other
  players get `not_your_turn` (the turn is still the choosing player's). Unit tests in
  `endTurn.test.ts`. Differs from the phase file: the bot already answers `lose_unit` (a random
  unit of its own), since starving bots would otherwise stall the simulator in `npm run check`;
  `handleRoomMessage` now sends every action message to `handleActionMessage` after the
  `resync` and `send_chat` checks instead of listing each action type (the new case took it over
  the complexity limit); the `apply.test.ts` six-unit test gives its tribe 16 Food so that it
  does not starve; the item 4 unit test "stops Health at 0" now checks Health 6 and the choice.
  For later items: item 6's bot still has to answer `make_room`; its `lose_unit` answer exists
  in `chooseRandomIntent` (`unitToLose`). The simulator's hostile steps for `lose_unit` are
  item 6's. `lose_unit` removes the first of the player's units at `at`; when units can share
  a hex (05), the intent may need the unit's kind. Phase 05/07 reuse `applyHealthAtZero` after
  an attack or a price in Health: with `endOfTurnStepsLeft` null, `answerLoseUnit` only removes
  the unit. Item 7.2 shows the choice from `view.waitingChoice` (`kind: "lose_unit"`) and sends
  `{ type: "lose_unit", at }`; `pendingIntentText` already reads "Choosing the unit to lose.".
- [x] **6 Bots, the simulator and the invariants** (large). Exit criterion: bots play 200
  seeded rounds for 2, 3 and 4 players without breaking an invariant (Q54.12). The bot
  (`src/bots/chooseRandomIntent.ts`, PlayerView in, intent out) also turns Influence into craft,
  spends experience on an unmarked box it can pay for, clears marks, and answers its waiting
  choices (`make_room` at random among held resources or none, `lose_unit` at random among its
  units). The simulator (`tools/simulator/`) learns the new steps and their hostile versions
  (a box already marked, a `make_room` not held, `lose_unit` by another seat or on a hex
  without the player's unit, any action while another player's choice waits), and checks the
  invariants `pool-within-limit`, `tracks-within-bounds`, `counts-not-negative`
  (`harness/invariants.yaml`) after every action; add them to `MEASURED_INVARIANTS`. Report the
  rounds played per player count; raise `SIMULATION_COUNTS` if phase-end mode plays fewer than
  200 rounds per player count. Mind the budgets (`harness/budgets.yaml`): the end of the turn is
  one accepted action and one write (DO-03); a waiting choice adds one action each.
  Done (2026-12-13): no invariant broken. Rounds completed at phase end (40 matches of 200 steps
  each): 2505 (2 players), 1408 (3), 1141 (4); in `npm run check` (10 matches): 592, 355, 276;
  `SIMULATION_COUNTS` stays. The bot (Q55.1) answers `make_room` (a random held resource or
  none, `answerWaitingChoice.ts`) and `lose_unit`, and when it would end its turn takes, half of
  the time, one board action it can pay for (`chooseTrackIntent.ts`: `influence_to_craft`,
  `spend_experience` on an unmarked box, with a held resource given up when the pool is full,
  `clear_marks` at 6 experience). The simulator checks `pool-within-limit`,
  `tracks-within-bounds`, `counts-not-negative` (`findTribeProblems.ts`, in
  `MEASURED_INVARIANTS`), counts completed rounds per match and, at phase end, reports a problem
  below `phaseEndRoundsPerPlayerCount` (200) per player count (Q55.2); the report's table gains
  a "Rounds completed" column. Hostile kinds `box_already_marked`, `make_room_not_held`,
  `lose_unit_by_other_seat`, `lose_unit_without_unit` (`CHOICE_STEP_KINDS`,
  `choiceHostileStep.ts`, Q55.3); an action while another player's choice waits is the existing
  `out_of_turn`. Budgets unchanged (2 rows per action). Differs from the phase file: nothing;
  no protected file changed. For later items: the bots now build experience, marked boxes and
  craft, so item 7's screens can be checked against simulated boards; the phase-end simulator
  takes about 200 s.
- [x] **7.1 The placeholder boards** (large). Covers TB8.1, TB8.2 (Q54.11), UI2.3, UI2.4 and
  UI2.6 in their placeholder form. The stats panel (`TribeStats.tsx`) becomes the tribe's board
  with every TB8.1 value the view holds: Food and limit, Health and limit, the pool and its
  limit, Action and Influence counts and what is left, Strength, the upkeep level and its cost,
  experience and the marked boxes, craft, the units and which are tapped, the exhaustion
  counters, the held cards with their discovered techs, the age and the unlocks, the home
  terrain, the victory points. Every tribe's board can be opened (V1.1), for example by choosing
  a tribe in the tribes list. The shared board (`TribesList.tsx`, `TurnBar.tsx`): every tribe's
  Influence count, Strength and victory points side by side, the round with summer or winter,
  whose turn it is, the card row (`CardRow.tsx`) and the 3 event cards. The upkeep cost shown
  comes from the view (add it to `TribeView` if needed, FE-02: the client computes no rules).
  Split components over ~150 lines (FE-07); real roles and names (FE-06, FE-10). Unit tests in
  `GameScreen.test.tsx` against a fake host.
  Done (2026-12-14): `TribeStats.tsx` is replaced by `TribesPanel` (which board is shown, the
  player's own first), `TribesList` (the shared board: each tribe's Influence count, Strength,
  victory points and age, and a button per tribe that opens its board), `TribeBoard` (every
  track of TB8.1 the view holds, from `tribeBoardRows.ts`) and `TribeHoldings` (the pool against
  its limit, the units with tapped ones marked, the cards held with their discovered techs). The
  top bar shows the season. The view gained `season` (`seasonOf`, also used by the morning) and
  each tribe's `upkeepCost` (`upkeepCostOf`, the thresholds of `UPKEEP_COSTS` reached), Q56;
  versions stay 3. The side panel's label is now "Tribes and actions" and the tribes list's
  "Tribes". Differs from the phase file: nothing.
  For later items: item 7.2 puts its board controls in or beside `TribeBoard` (shown only on the
  player's own board) and the choices in the side panel; the browser tests can open a board with
  the tribe's button (its name is the player's name and colour, "(you)" for the player).
- [x] **7.2 The actions, the choices and the browser tests** (large). Controls on the game
  screen for turning Influence into craft, spending experience on each box (with the resource to
  give up when the pool is full), clearing the marks, the `make_room` choice of item 3 and the
  `lose_unit` choice (choose one of your units, on the map or from a list), each shown only to
  the player whose choice it is, while others see that a choice waits; rejection texts in
  `REASON_TEXTS` for `box_marked` and `pool_full` (and `cannot_pay` worded for any cost).
  Browser tests (`e2e/`, import `test` from `./test`, FE-14) for the boards and a unit lost at
  Health 0 at 1280x720, 1920x1080 and 2560x1440 with screenshots, axe and no horizontal scroll;
  run only these locally with `--workers=2` (FE-12), after stopping any old `wrangler dev`
  (CF-06). The whole suite runs on GitHub.
  Done (2026-12-14): `BoardActions` (on the player's own board only: "Turn 1 Influence into
  craft", the "Give up when the pool is full" choice, the list "Experience boxes" with "Spend N
  experience", "Clear the marks"); `TurnControls` shows the player's waiting choice
  (`WaitingChoiceControls`: lists "Resources to give up" and "Units to lose") in place of the
  unit controls, or a line for the other players (`waitingChoiceNotice`); `REASON_TEXTS`
  reworded (Q57). Unit tests in `GameScreenChoices.test.tsx` (the screen tests' `openGameScreen`
  and `deliverView` moved to `src/client/testing/`). Browser test `e2e/tribeBoards.spec.ts`: a
  board action, a refused box, the other player's view of that board, three turns of starving
  to Health 0, the unit chosen and lost; screenshots, axe and no horizontal scroll at the three
  sizes (passed locally, 3 of 3). `secondWindow`, `screenshot` and `hasHorizontalScrolling` moved
  out of the first specs into `e2e/` for reuse; the axe helper stays in each spec, since knip
  reports `@axe-core/playwright` unused when only a non-spec e2e file imports it. Differs from
  the phase file: the unit to lose is chosen from a list only, not on the map; the `make_room`
  choice is checked by unit tests only (a full pool takes too many turns in a browser test).

#### Finish

Written by the finisher.

- `harness/required.yaml`: the groups `turns`, `tribe` and `upkeep` carry phase 04 and list
  exactly the scenarios of their files (23, 16 and 6); the invariants `pool-within-limit`,
  `tracks-within-bounds` and `counts-not-negative` carry phase 04.
- Local (2026-12-14): `npm run check` green (2.9 min; protected changes waiting for approval:
  `harness/required.yaml` and seven files in `tools/harness/`: `clientMessageForStep.ts`,
  `GAME_DRIVER.ts`, `GAME_STEP_SCHEMA.ts`, `GIVEN_MATCH_SCHEMA.ts`, `startGameSession.ts`,
  `tribesForThen.ts`, `unhandledGameGivenValues.ts`); `npm run harness:phase-end` green (277 s).
- GitHub run 49262124008 (Check, commit 1499548): `check` success, `browser-tests` success, no
  rerun. The moved helpers (`secondWindow`, `screenshot`, `hasHorizontalScrolling`) work in
  `firstPath.spec.ts` and `firstPage.spec.ts` there.
- Screenshots: the run's upload failed ("Artifact storage quota has been hit", CF-09), so they
  were made locally with `npx playwright test e2e/firstPage.spec.ts e2e/firstPath.spec.ts
  --workers=2` and committed in `harness/screens/` (the first page, lobby, waiting room, game and
  the new game-other-player at the three sizes; the tribe boards' were committed by item 7.2).
  Locally, with two workers, the restart test of `firstPath.spec.ts` timed out at 1280x720 and
  1920x1080 (180 s); rerun with one worker, both passed (40 s each), so it was load (FE-12), and
  GitHub passed it.
- `docs/enforcement.md`: no new check applies (the three invariants run in the existing
  simulator).
- Findings: none.

Phase review (2026-12-14), verdict "ready after fixes". Findings for the fixer:

- **R1** (T5.11, WF-03): `payUpkeep` makes every payment of the upkeep step before
  `applyHealthAtZero` runs, so after Health reaches 0 mid-step the rest of the Food shortfall and
  unpaid Culture/Opportunity cost nothing (Health 2, level 10, no Food or Culture: the code ends
  at 6, TB3.3 at once gives 4). Not on the record (Q54.4 covers one payment). Apply TB3.3 after
  each payment, or extend Q54.4 and its approval line.
  fixed: each upkeep payment is its own end-of-turn step (`upkeepStepsOf`), so TB3.3 applies
  after each one and the choice waits before the next; the reviewer's example ends the upkeep at
  4; two unit tests in `endTurn.test.ts`; Q59.1 extends Q54.4, with its approval line.
- **R2**: T1.4 (moved to 07, Q54.9) and T4.1 (moved to 06, Q54.10) are still in this phase's
  Covers and Builds item 2 and missing from Known gaps; phase 07's Covers lacks T1.4 and phase
  06's lacks T4.1.
  fixed: Covers and Builds item 2 reworded, both in Known gaps, T1.4 in 07's Covers and T4.1 in
  06's (Q59.5).
- **R3**: commit 082902a (Q58, the workflow) has not run on GitHub; the releaser's push runs
  it and confirms `check` and `browser-tests` pass. Add a line about it to Finish.
  fixed: the releaser's push (commit b687a1d) ran the changed workflow, GitHub run 49269603992
  (Check): `check` success, `browser-tests` success, no rerun.
- **R4**: `harness/HARNESS.md` line 93 describes `pending` as a TL2 choice, but `make_room`
  has no TL2 time (Q54.2); reword in a `HARNESS:` commit, on the record.
  fixed: the row now calls `lose_unit` and `escape` TL2 choices and `make_room` a choice in the
  player's own turn (`HARNESS:` commit, Q59.4).
- **R5**: the upkeep-level part of `tracks-within-bounds` (`findTribeProblems.ts` 57-62) checks
  the already clamped `upkeepLevelOf`, so it cannot fail; record that it holds by construction,
  or drop that part.
  answered: it holds by construction (the level is computed and limited by `upkeepLevelOf`);
  the check stays as a guard that fails if the limit is ever removed (Q59.3).
- **R6** (TS-11): `endTurn.ts` exports `continueEndOfTurn` and `endTurn`; move the first to its
  own file.
  fixed: `continueEndOfTurn.ts`.
- **R7** (WF-08): `payUpkeep.ts` declares a private `UpkeepPayment` duplicating
  `src/shared/UpkeepPayment.ts`; the bot's `CLEAR_MARKS_EXPERIENCE` duplicates
  `CLEAR_MARKS_COST` (move it to `shared/`).
  fixed: `payUpkeep.ts` is replaced by `payUpkeepPayment.ts`, which uses the shared type;
  `CLEAR_MARKS_COST` moved to `src/shared/` and the bot imports it.
- **R8**: `tribeTracks.test.ts` "rejects clearing the marks without 6 experience and leaves the
  state unchanged" does not assert the unchanged state.
  fixed: the test compares the state with a copy taken before the action.
- **R9** (T5.9): unspent Influence is kept until the tribe's next end of turn, not "until their
  next turn"; clear it in the tribe's morning, or record the choice.
  fixed: the tribe's morning sets it back to 0; a unit test in `endTurn.test.ts` (Q59.2). The
  scenarios that give `unspent_influence` give it to a tribe whose turn it is not.

#### Helper log

| Job | Minutes | Tokens | Tool calls | Result |
|---|---|---|---|---|
| Starter | 6 | 160,593 | 41 | done |
| Builder 1 | 11 | 141,441 | 46 | done |
| Builder 2 | 12 | 164,889 | 59 | done |
| Builder 3 | 13 | 141,490 | 53 | done |
| Builder 4 | 10 | 121,054 | 44 | done |
| Builder 5 | 10 | 145,469 | 50 | done |
| Builder 6 | 17 | 154,683 | 61 | done |
| Builder 7.1 | 7 | 124,741 | 33 | done |
| Builder 7.2 | 15 | 149,911 | 54 | done |
| Finisher | 23 | 91,106 | 36 | done |
| Phase reviewer | 5 | 177,483 | 46 | ready after fixes |
| Fixer R1-R9 | 9 | 119,456 | 38 | done |
| Releaser | 20 | 90,414 | 33 | done |
| Deployer | 5 | 91,784 | 19 | done |

## Report

Written by the releaser.

**Built.** Rounds and seasons (summer and winter), the morning (Action and Influence counts refilled, the Strength in effect, the summer Idea) and the production at the start of the game; the end of the turn in order: the past-tense step (empty until 06), upkeep paid one payment at a time, feeding, being short of Food, unspent Influence noted, the next player's morning; the tribe's whole board: the resource pool and `make_room` when a gain meets a full pool, Food and Health with their limits, the counts, Strength, experience boxes and clearing their marks, craft and the Influence exchange, the upkeep level and its cost; losing a unit when Health reaches 0 as a waiting choice (`lose_unit`); bots that use the board and answer the choices, and a simulator that plays 200 rounds or more for 2, 3 and 4 players under the three new invariants; the placeholder game screen with the player's board (every TB8.1 value), the shared board of every tribe, the round and season, the board actions as buttons, and the choices of which unit to lose and what to give up.

**To try.** As in "What the owner can try": play rounds on the live site, open each tribe's board from the tribes list, watch the summer Idea and the refilled counts, the Food paid and the Health lost when Food runs short, the upkeep at the end of the turn, spend experience on its boxes, and lose a unit when Health reaches 0.

**Differences from the phase file.** T1.4 moved to 07 (Q54.9) and T4.1 to 06 (Q54.10); the Covers and Known gaps say so (Q59.5). The unit to lose is chosen from a list, not on the map (Q57). The `make_room` choice is checked by unit tests and scenarios, not in a browser test (a full pool takes too many turns). The saved format and protocol version rose to 3 (Q54.1, hard to undo: rooms saved by phase 03 close themselves on load).

**Decisions.** Q54.1 to Q54.12 (the save and protocol versions, **hard to undo**; the summer Idea into a full pool waits as `make_room`; `make_room` sent when the gain fits is ignored; Health stops at 0 and becomes 6 while the choice waits; feeding counts units at the start of T5.6; Strength in effect since the morning for combat and Influence; box 10's uses counted for the upkeep level; the match starts with Production and the first morning; T1.4 to 07; T4.1 to 06; the placeholder board's values; the 200 rounds counted over the phase-end matches), Q55 (bots, the simulator's round count, four hostile steps), Q56 (season and upkeep cost in the view; one tribe's board open at a time), Q57 (board actions as buttons, refusals in words, the waiting choice replaces the unit controls), Q58 (protected: `.github/workflows/check.yml` uploads no screenshots or harness report; failure traces kept 1 day; the owner's request), Q59.1 to Q59.5 (each upkeep payment is its own step, unspent Influence cleared in the morning, the upkeep-level guard kept, the `pending` row reworded, T1.4 and T4.1 moved). Protected changes waiting for approval: `.github/workflows/check.yml`, `harness/required.yaml` and seven files in `tools/harness/` (`clientMessageForStep.ts`, `GAME_DRIVER.ts`, `GAME_STEP_SCHEMA.ts`, `GIVEN_MATCH_SCHEMA.ts`, `startGameSession.ts`, `tribesForThen.ts`, `unhandledGameGivenValues.ts`), each listed under For the owner's approval.

**Review.** Verdict "ready after fixes". R1 (upkeep payments after Health reached 0 cost nothing): fixed, each payment is its own step and TB3.3 applies after each (Q59.1). R2 (T1.4 and T4.1 still in Covers): fixed, moved to the Known gaps and to phases 07 and 06 (Q59.5). R3 (the changed workflow not yet run on GitHub): fixed, GitHub run 49269603992 on commit b687a1d passed `check` and `browser-tests` with no rerun. R4 (`HARNESS.md`'s `pending` row): fixed in a `HARNESS:` commit (Q59.4). R5 (an upkeep-level check that cannot fail): answered, it holds by construction and stays as a guard (Q59.3). R6 (two exports in `endTurn.ts`): fixed, `continueEndOfTurn.ts`. R7 (duplicated `UpkeepPayment` and clearing cost): fixed, both come from `src/shared/`. R8 (a refusal test not checking the unchanged state): fixed. R9 (unspent Influence kept too long): fixed, cleared in the tribe's morning (Q59.2). Finisher findings: none.

**Checks.** Local (2026-12-14, after the fixes): `npm run check` green (3.1 min; the first run timed out once in `createMatch.test.ts` "draws every turn order of 2 players from some seed" at 5 s under load, the file alone runs it in 0.9 s, and the rerun passed); `npm run harness:phase-end` green (226 s).
