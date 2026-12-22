# Phase 10: Time limits

Status: done

## Goal

Every turn and every choice outside the actions has its time limit, kept by the server: free
time, the time bank, turns that end when time runs out, choices made at random, and players
shown as away.

## Covers

- `time.md`: TL1.1–TL1.7, TL2.1–TL2.2, TL3.1–TL3.3, TL4.1. Closing a match when everyone is
  away (TL4.2–TL4.3) comes with saved games in 13.

## Builds

1. The clock in the engine, from the time passed in with each action (AR-02): free time, the
   time bank in milliseconds, unused free time returned (TL1).
2. Choices outside the actions with their 30 seconds (TL2), and the random choice when time
   runs out (TL3.2), drawn from the match's seeded RNG.
3. The room's one alarm (DO-04), set at each turn or choice deadline, ending the turn or making
   the choice when it fires (TL3.1); actions at or after the deadline refused with
   `out_of_time` (TL3.3); `time_out` entries in the action log.
4. Away players (TL4.1): every player sees who is not connected.
5. The game screen (UI2.3, UI2.4), in the approved design and the room phase 08 left for it:
   the time left in the turn and the player's free time and time bank in the top bar, and each
   tribe's time bank and away mark in the tribes panel.

## Required scenarios

- `harness/scenarios/time.yaml`: every scenario (TL1–TL3, TL4.1).

**Measured from this phase:** invariant `time-bank-within-bounds`; budgets
`alarm-writes-per-turn`, `awake-seconds-per-action` (the estimate; checked against a live room in
15).

## What the owner can try

Play on the live site and leave a turn alone: the free time runs out, then the time bank, and
the turn ends by itself. Close a browser: the other players see that player as away, and their
turns still end on time.

## Known gaps

- A match whose players are all away stays open; closing it comes in 13.

## Exit criteria

Everything in `kit/process/plan.md` "What every phase must meet", and:

- A browser test with a shortened clock shows a turn ending by itself and the next player's
  turn starting, in two windows.

## For the owner's approval

Written by the helpers.

- approved (2026-12-23). Q124.1 (**hard to undo**): the state keeps the running clock and every bank in milliseconds,
  every action carries the time the server received it, and the log holds `time_out` entries;
  unfinished matches saved before the deploy close on load (save version 7 to 8) and the
  protocol goes from 9 to 10. Option: a migration of version 7 saves. Shows up after the deploy.
- approved (2026-12-23). Q124.2: every action carries `receivedAt`; the engine computes deadlines, and a time-out is an
  engine action `time_out` that takes effect at the deadline, however late the alarm runs.
  Option: `now` passed beside the action. Shows up in replays.
- approved (2026-12-23). Q124.3: a choice lasts until the smaller of 30 seconds and its 5 free seconds plus the bank;
  its unused free time is not added to the bank (TL2.2 says so). Option: always 30 seconds.
  Shows up when a player with an empty bank chooses.
- approved (2026-12-23). Q124.4: while any choice waits, the turn's clock stops, also for the turn player's own choice;
  each queued choice gets its own 30 seconds (TL2.2 says so). Option: both clocks run. Shows up
  when a Health price takes Health to 0.
- approved (2026-12-23). Q124.5: `make_room` stays on the turn's clock and its gain is lost at a time-out (Q54.2).
- approved (2026-12-23). Q124.6: the random choice is drawn from a seed in the state, so replays repeat it.
- approved (2026-12-23). Q124.7: a message from a player whose turn or choice timed out is `out_of_time` until their
  next turn or choice starts; due time-outs are made before any message is handled. Option:
  `not_your_turn` after the time-out. Shows up in the rejection a late player sees.
- approved (2026-12-23). Q124.8 (harness): the six choice scenarios of `time.yaml` reach their choice through actions
  (an attack, an end of turn at Health 1) instead of `given.pending`, which their map could not
  make; expected values unchanged; `given.pending` leaves the format. Option: build a given choice
  in the driver. Shows up in `time.yaml`, `HARNESS.md`, `scenario-format.yaml`.
- approved (2026-12-23). Q124.9: `then.log` lists the entries the room added (time-outs), not the players' actions.
- approved (2026-12-23). Q124.10: the game driver reports `left` as false for every tribe until leaving comes in 13.
- approved (2026-12-23). Q124.11: away comes from the room's open connections, not the saved state; a connect or
  disconnect sends new views without a write or a new state version. Option: away saved. Shows
  up in the tribes panel.
- approved (2026-12-23). Q124.12: one alarm per room at the earliest deadline, set only when it changes, deleted at the
  match's end, set again on load if missing; no new binding (CF-03).
- approved (2026-12-23). Q124.13 (harness): `alarm-writes-per-turn` is measured as alarm calls divided by turns in the
  simulator; the limit stays 2. Option: a maximum per turn. Shows up in the harness report.
- approved (2026-12-23). Q124.14: the top bar shows the time until the turn ends by itself and the player's free time
  and bank; a waiting choice shows its seconds beside its controls; the tribes panel shows each
  bank and "Away" in the status slot; the client counts down from the view with the server's
  time. Option: show only the time limit left. Shows up on the game screen.
- approved (2026-12-23). Q124.15: a Worker variable `CLOCK_SCALE`, never set on the live site, shortens the clock of
  matches started while it is set; the time browser test runs its own local server with it.
  Option: a local-only create-room option. Shows up in the browser tests only.

- approved (2026-12-23). Item 1.1 (protected, WF-04): `tools/simulator/cardTally.test.ts`,
  `createMemoryRoomStorage.test.ts` and `simulateMatch.test.ts` give their hand-made actions
  `receivedAt: 0`, because every logged action now carries the time it was received (Q124.2).
  No check changed.
- approved (2026-12-23). Q125 (item 1.2): the saved setup keeps the match's start time and the replay export carries
  the setup (save version 8, not deployed); time-outs logged as `time-out-<round>-<seat>`; the
  view's banks are the bank at the clock's start, counted down from the view's `clock` and the
  message's `serverTime`; `given.clock`; simulated messages 1 second apart until 3.2. Options
  in Q125. Shows up in replays and the protocol (10).
- approved (2026-12-23). Item 1.2 (protected, WF-04): the game driver (`tools/harness/GAME_DRIVER.ts`,
  `startGameSession.ts`, `GIVEN_MATCH_SCHEMA.ts`, `unhandledGameGivenValues.ts`,
  `tribesForThen.ts`, `viewsForThen.ts`, new `WAIT_STEP_SCHEMA.ts` and `liveTribeViewsOf.ts`)
  gains `given.clock`, the tribe's `time_bank` (given and then), the step `wait`, `then.log` and
  `left` (Q124.9, Q124.10), as item 1.2 asks. The simulator (`tools/simulator/simulateMatch.ts`,
  `startSimulationRun.ts`, `startStateFor.ts`, `laterAgeStartFor.ts`, `findViewProblems.ts`
  and the tests `cardInvariantChecks`, `choiceHostileStep`, `createMemoryRoomStorage`,
  `findTribeProblems`, `invariantChecks`, `settlementInvariantChecks`) passes a start time and
  a message time, and the view invariant expects the view's new `clock`. No check weakened.
- approved (2026-12-23). Q126 (item 2): a stopped turn clock takes the bank used so far off the tribe, so a tribe's
  bank in the state is its bank when its clock last started; the random choice has its own seed
  in the state; choice time-outs are logged as `choice-time-out-<deadline>-<seat>`; a seat whose
  choice timed out may act again once a clock of theirs runs, their own turn going on included.
  Options in Q126. Shows up in replays and when a choice runs out. The rulebook page shows the
  new TL2.2 (version 1797969665-3f95).
- approved (2026-12-23). Q127 (item 3.2): bots take 1 to 5 seconds a step (1 to 47 in the budgets' session, about 2
  hours for its 300 actions) and leave a turn (2%) or a choice (20%) until it runs out; the
  simulator keeps the room's alarm as `Room` does and runs it at its deadline through
  `makeDueTimeOuts`; `alarm-writes-per-turn` is writes over turns started; the awake estimate
  counts 10 seconds after every connect, message and alarm run in the session, over the
  players' accepted actions (about 9.5 of 10; on the high side, checked in 15);
  `room-requests-per-session` counts alarm runs; at the phase end the simulation fails if no
  turn or no choice ran out. Options in Q127. Shows up in the harness report.
- approved (2026-12-23). Item 3.2 (harness, WF-05): `harness/budgets.yaml`, the `measured` texts of
  `alarm-writes-per-turn` (an average over turns, Q124.13) and `awake-seconds-per-action` (how
  it is estimated, Q127); limits unchanged.
- approved (2026-12-23). Item 3.2 (protected, WF-04): the simulator (`tools/simulator/simulateMatch.ts`,
  `runSimulation.ts`, `simulationReport.ts`, `SIMULATION_COUNTS.ts`, `SimulationOptions.ts`,
  `SIMULATION_OPTIONS_SCHEMA.ts`, `SimulationRun.ts`, `SimulatedMatch.ts`,
  `startSimulationRun.ts`, `matchesToEndOptions.ts`, `findStateProblems.ts`,
  `MEASURED_INVARIANTS.ts`; new `nextStepTime.ts`, `moveSimulatedAlarm.ts`, `wakeRoom.ts`,
  `tallyTurnStart.ts`, `timeTallyShortfalls.ts`, `findTimeBankProblems.ts`, `TimeTally.ts`,
  `NO_TIME_TALLY.ts`, `HIBERNATION_IDLE_MS.ts`) gets a simulated clock, the room's alarm,
  time-outs, invariant `time-bank-within-bounds` and the two budgets; the tests
  `simulateMatch.test.ts`, `cardTally.test.ts` (the new `longestThinkMs` option) and
  `invariantChecks.test.ts` gain cases. No check weakened.
- approved (2026-12-23). Q128 (item 4): away is counted from the room's connections on load and at the start without
  sending anything, and on every connect and close; a change sends every player a view with
  `isAway` per tribe, same state version, no write; a second window changes nothing. Option:
  send only to the other players. Shows up in the tribes panel (5.1).
- approved (2026-12-23). Item 4 (protected, WF-04): the game driver (`tools/harness/GAME_DRIVER.ts`,
  `startGameSession.ts`) gains `given.away`, the seats whose players are not connected, as
  `HARNESS.md` defines it. No check weakened.
- approved (2026-12-23). Q129 (item 5.1): the top bar shows "Turn ends in", "Free time" and "Time bank" beside Menu;
  during a choice the turn's time reads "Paused" (the view carries only the choice's clock) and
  the chooser sees "Time left to choose" under the choice; each tribe's line ends with its live
  "Time bank" and "Away" replaces Playing or Waiting; the client counts down from the view and
  the server's time. Option: carry the stopped turn's time in the view. Shows up on the game
  screen.
- approved (2026-12-23). Q130 (item 5.2): the setup and the state carry `clockScale` (1 unless the Worker's
  `CLOCK_SCALE` is a positive number), and the engine scales every TL1 and TL2 duration by it;
  the save format gains it and stays version 8, never deployed. Option: raise the save version
  to 9. Shows up in the time browser test only.
- approved (2026-12-23). Item 5.2 (protected, WF-04): `playwright.config.ts` starts a second local server for the time
  browser test (`e2e/SCALED_CLOCK_SERVER.ts`: port 8789, `CLOCK_SCALE` 0.05, its own state
  folder) beside the main one, so the other browser tests keep real clocks. No check weakened.
- approved (2026-12-23). Q125.2 amended (review finding R1): the room's own action ids start with `server:`
  (`server:time-out-<round>-<seat>`, `server:choice-time-out-<deadline>-<seat>`), and a
  browser's action whose id starts with `server:` is rejected with `malformed_message` (RM8.3
  amended in the spec), so no player can take a time-out's place in the action log and freeze
  the room. Options: log time-outs under a seat no player has, or insert with conflict
  handling. Shows up in the protocol (a rejection) and in replays (the ids).
- approved (2026-12-23). Review finding F1 (protected, WF-04): `tools/simulator/simulateMatch.test.ts` gains a case
  that plays seed 57 (3 players, every part unlocked, 200 steps) through an attack waiting for
  its escape, so the normal check catches the saved state that lost the attack's time. No check
  weakened.
- approved (2026-12-23). Review finding R2 (protected, WF-04, Q131.2): `kit.json` `protectedPaths` gains
  `e2e/SCALED_CLOCK_SERVER.ts`, the second browser-test server's command that the protected
  `playwright.config.ts` runs. Option: move the command into `playwright.config.ts`. No check
  weakened.
- approved (2026-12-23). Review finding R3 (harness, WF-05, Q131.3): four scenarios in `time.yaml` for TL2.2 and
  Q126.4 (a choice ended by the bank, a queued choice's own 30 seconds, the turn player's own
  choice stopping the turn clock, playing on after one's own choice timed out), required in
  phase 10 (`required.yaml`, protected). Option: unit tests only. Shows up in the harness
  report.

## Waiting for the owner

Written by the starter (2026-12-22). Nothing: the phase needs no secret, account or dashboard
setting. Alarms are part of the Durable Object API the room already uses (Q124.12).

## Progress

Written by the starter (2026-12-22). Weekly usage at start: 29%

For every builder: read Q124 (`open-questions.md`) first; it settles the save and protocol
versions, time in the engine, choices and their clocks, the random choice, `out_of_time`, the
choice scenarios, `then.log`, `left`, away players, the alarm and its budget, the screen and the
shortened clock. The rules are `harness/spec/time.md` (TL1 to TL4.1; TL4.2 and TL4.3 come in 13)
and UI2.3, UI2.4 in `screens.md`; the scenarios are every one of `time.yaml` (phase 10 in
`harness/required.yaml`), plus invariant `time-bank-within-bounds` and budgets
`alarm-writes-per-turn` and `awake-seconds-per-action`. HARNESS.md already defines `given.clock`
(seconds used in the turn, with `given.time_bank` the bank as it stands, the clock already taken
off), `given.away`, the tribe's `time_bank` (seconds, decimals allowed), the step `wait`
(`seconds`) and `then.log`. Code to reuse and extend: `src/rules/apply.ts` (the engine's entry;
no RNG argument: randomness comes from seeds in the state, `createSeededRng`, `nextSeedOf`,
`pickAtRandom`), `endTurn.ts`, `continueEndOfTurn.ts`, `beginMorning.ts`, the waiting choices
(`GameState.waitingChoice`, `queuedChoices`, `answerLoseUnit.ts`, `answerEscape.ts`,
`answerMakeRoom.ts`, `AttackAwaitingEscape`), `createMatch.ts`, `createStateFromGiven.ts`,
`viewFor.ts`, `tribeViewOf.ts`; on the server `handleRoomMessage.ts`, `handleActionMessage.ts`
(the `stateVersion` check, where `out_of_time` must come first), `acceptAction.ts`,
`saveAcceptedAction.ts`, `Room.ts` (`connectedAccounts`, the hibernation handlers, no alarm yet),
`startRoomMatch.ts`, `SAVE_SCHEMA_VERSION.ts`, `PROTOCOL_VERSION.ts`, `REASON_CODES.ts` (`out_of_time`
is not there yet; 1.1 adds it). The game driver is `tools/harness/GAME_DRIVER.ts` and
`startGameSession.ts` (protected, WF-04: each change gets its line under For the owner's
approval); its rejected-message check needs every due time-out made by the `wait` before the
next message, deadlines included ("at or after"). No hostile check may leave state changed by a
rejected message: make due time-outs part of the `wait` or the alarm, never of a rejection.
Order: 1.1, 1.2, 2, 3.1, 3.2, 4, 5.1, 5.2 (4 can go at any point after 1.2).

- [x] **1.1 The turn clock in the engine** (large). TL1.1 to TL1.6, TL3.1, the engine half of
  TL3.3. The state gains the turn's clock (time used, running since, as Q124.2) and each tribe's
  bank in ms (TL1.2, 900 000 at the start); every `GameAction` carries `receivedAt`; the match's
  first turn starts at the match's start time (`createMatch`, `startRoomMatch`), each next turn
  when the previous one's end of turn finishes. Pure helpers for the time limit by round
  (TL1.1 table), the free time (75 s, 165 s in round 1) and the deadline; `end_turn` takes the
  bank used and returns the unused free time up to 900 s (TL1.5); an action at or after the
  deadline is `out_of_time`; the engine action `time_out` ends the turn at the deadline as
  `end_turn` would (T3.4, with the bank emptied as far as used), its time being the deadline.
  Unit tests for each rule through `apply`. Raise `SAVE_SCHEMA_VERSION` to 8 (Q124.1) and update
  the saved-state schema. No server or driver change yet beyond what compiles.
  Done (2026-12-22): `GameState.turnClock` (`usedMs`, `runningSince`, null when stopped) and
  `timedOutSeats`; `Tribe.timeBankMs`; `GameAction` is `PlayerAction` (intent, `by`,
  `receivedAt`) or `TimeOutAction`; helpers `turnTimeLimitMsOf`, `turnFreeTimeMsOf`,
  `turnDeadlineOf`, `isOutOfTime`, `endTurnClock`, `withClockHandedOn`, `timeOutTurn`,
  `turnTribeOf`; tests in `src/rules/turnClock.test.ts`; `out_of_time` in `REASON_CODES` with
  its text in `REASON_TEXTS`; save version 8, saved-state and logged-action schemas updated.
  Differs: the match's first turn starts at time 0 (`createMatchSetup`, `createStateFromGiven`),
  and the server stamps every action `receivedAt: 0` (`UNTIMED_RECEIVED_AT` in
  `handleActionMessage.ts`), so no time passes on the server yet; `createMatch` and
  `startRoomMatch` take no start time yet, since their callers in `tools/simulator/` are
  protected. A `time_out` before its deadline, or while an escape or `lose_unit` choice waits,
  throws (the room only makes due time-outs; choices come in 2). `make_room` waiting at a
  time-out is dropped (Q124.5).
  For later items: 1.2 threads the room's clock into `handleRoomMessage`/`handleActionMessage`
  (replacing `UNTIMED_RECEIVED_AT`) and a start time into `createMatch`/`startRoomMatch`; it
  calls `isOutOfTime(state, seat, receivedAt)` before the `stale_state` check and
  `turnDeadlineOf(state)` to find due time-outs, applied as
  `{ type: "time_out", by: state.turn, receivedAt }` through `apply`; it removes `timeBankMs`
  from `STATE_ONLY_TRIBE_FIELDS` in `viewFor.test.ts` when the view gets the bank. In 1.1 the
  turn's clock keeps running while a choice waits; 2 stops it (`runningSince: null`, `usedMs`
  kept) and gives choices their clock, and must also remove a seat from `timedOutSeats` when a
  choice of that seat starts (`withClockHandedOn` already does it for a new `waitingChoice`).
- [x] **1.2 Time in the room, the view and the game driver** (large). TL1.7, TL3.3 and the turn
  scenarios of `time.yaml` (all but the choice and away ones). The room stamps `receivedAt` from
  an injected clock (TE-03; `Date.now()` only in `Room.ts`), makes due time-outs before handling
  a message (Q124.7) with a server action id (such as `time-out-<n>`) in the action log, and
  answers `out_of_time` by Q124.7, before the `stale_state` check. The view carries the running
  clock (whose, turn or choice, deadline, end of free time) and every tribe's bank in ms; the
  view message carries the server's time (Q124.14); `PROTOCOL_VERSION` 10 (Q124.1). The game
  driver: `given.clock` and the tribe's `time_bank`, the step `wait` (advances the driver's
  clock and makes the due time-outs through the same server function the alarm will use, 3.1),
  `then.log` (Q124.9), the tribe's `time_bank` in `then` and in `then.view` (whole seconds,
  rounded down, TL1.7), `left` (Q124.10). Bots and the simulator keep working (give their
  actions a time: a fixed few seconds per step is enough until 3.2).
  Done (2026-12-22): `handleRoomMessage(room, raw, accountOf, receivedAt)`; `out_of_time` is
  checked after the duplicate check and before `stale_state`; `makeDueTimeOuts(room, now)`
  (`src/server/`) returns one outcome per due time-out (action id `time-out-<round>-<seat>`,
  views stamped with `now`), used by `Room.webSocketMessage` before each message (`Date.now()`
  only in `Room.ts`) and by the driver's `wait`. `createMatch`, `createMatchSetup` and
  `startRoomMatch` take `startedAt`; `MatchSetup.startedAt` is saved and the replay export
  carries `setup` (`e2e/readRoomState.ts` replays from it). View: `PlayerView.clock`
  (`ClockView`: `kind` turn or choice, `seat`, `deadline`, `freeTimeEndsAt`, from
  `clockViewOf`), `TribeView.timeBankMs` (bank at the clock's start), `ViewMessage.serverTime`;
  `liveTimeBankMsOf` in `shared/` counts a bank down; `PROTOCOL_VERSION` 10. Every turn
  scenario of `time.yaml` passes; the choice ones wait for `given.pending` (2), the away one
  for `given.away` (4). Differs: simulated messages are 1 second apart (no time-out happens in
  the check's games). No server alarm yet; a connect makes no due time-out (3.1).
  For later items: 2 adds `kind: "choice"` clocks to `clockViewOf` (the view shape is ready,
  no protocol raise) and names choice time-outs in `makeDueTimeOuts` (which today only knows
  `turnDeadlineOf`). 3.1 calls `makeDueTimeOuts` from `alarm()` and keeps each outcome as
  `Room.keep` does. 4 adds away to the view: Q124.1 allows it in this protocol version. 5.1
  needs `serverTime` in the client: `RemoteGameHost` drops it today (`GameHostEvent` carries only
  the view); `liveTimeBankMsOf` gives the live bank.
- [x] **2 Choices outside the actions** (large). TL2.1, TL2.2, TL3.2, TL3.3 for choices, and the
  choice scenarios of `time.yaml`. First the spec: TL2.2 gets Q124.3 and Q124.4 (`HARNESS:`
  commit, rulebook page regenerated if the check asks). Then the harness change of Q124.8 in its
  own `HARNESS:` commit: reach each choice through actions (copy the escape maps and tribes from
  `combat.yaml`, "The attacked unit escapes along the straight line its owner chooses" and its
  neighbours; the `lose_unit` setup from `turns.yaml` around line 325, Food short at Health 1),
  keep every expected value and `clock: 100`, and remove `given.pending` from `HARNESS.md` and
  `scenario-format.yaml`. Then the engine: a choice's clock (Q124.3), the turn's clock stopping
  (Q124.4), queued choices each with their own 30 s, the time-out making the choice at random
  (Q124.6) and going on as an answer would (an escape lets the attack finish; a `lose_unit` at
  the end of the turn lets the end of turn go on), `make_room` per Q124.5.
  Done (2026-12-22): TL2.2 carries Q124.3 and Q124.4 (rulebook page 1797969665-3f95); the six
  choice scenarios reach their choice by an attack (the escape map of `combat.yaml`) or an
  `end_turn` at Health 1, and `given.pending` left the format. Engine: `choiceClockStartedAt`
  and `randomChoiceSeed` in the state, `choiceDeadlineOf`, `hasOwnClock`, `stopTurnClock`
  (`endTurnClock` builds on it), `timeOutChoice`, and `withClocksSettled` (in place of
  `withClockHandedOn`) settling both clocks after every accepted action and time-out: it
  charges a finished choice's bank time, starts the next choice's clock, stops or resumes the
  turn's clock and keeps `timedOutSeats` to seats with no running clock. `clockViewOf` gives the
  choice's clock first; `makeDueTimeOuts` follows `clockViewOf`, so it times out choices too.
  Tests in `src/rules/choiceClock.test.ts` and `makeDueTimeOuts.test.ts`. Every time.yaml
  scenario but the away one passes.
  Differs: a stopped turn clock takes the bank used so far off the tribe (Q126.1), so
  `createStateFromGiven` no longer adds the given clock back to the bank and one test of it
  expects the bank as given; a seat whose own choice timed out goes on with its turn (Q126.4).
  For later items: 3.1 sets the alarm at `clockViewOf(state)?.deadline` (turn or choice); the
  deadline moves with every choice that starts or ends. 5.1 shows the choice's seconds from a
  `kind: "choice"` clock; its `freeTimeEndsAt` is the choice's start plus 5 s, and a turn
  clock's `freeTimeEndsAt` is never before its `runningSince` now.
- [x] **3.1 The room's alarm** (large). TL3.1 to TL3.3 on the live room, DO-04, DO-02, DO-03.
  `Room.alarm()` calls the server function of 1.2 with the alarm's time, saves each time-out as
  one write, broadcasts the views, and sets the next alarm only when the earliest deadline
  changed (Q124.12; `getAlarm` to compare); the message path sets or moves it as well; on load
  the room sets it if missing; the match's end deletes it. Worker tests (`Room.test.ts`,
  `worker.test.ts` patterns) for an alarm ending a turn, a late alarm (time-out at the deadline,
  not the run time) and a restart between the deadline and the alarm.
  Done (2026-12-22): `Room.moveAlarmToNextDeadline` compares `getAlarm()` with
  `clockViewOf(state)?.deadline` and sets or deletes the alarm only when they differ; it runs
  after `startMatch` (now async), after every message, after every `alarm()` run and on load
  (`blockConcurrencyWhile` in the constructor), so a finished match (no clock) deletes it.
  `alarm()` makes the due time-outs at `Date.now()` through `makeDueTimeOuts` (each kept and
  broadcast as before, one write each) and moves the alarm. Tests in
  `src/server/RoomAlarm.test.ts` (alarm set and moved, a time-out broadcast, a late alarm, a
  restart without an alarm, a finished match).
  Differs: a connect still makes no due time-out; a late alarm (milliseconds) is the only gap.
  For later items: every `setAlarm`/`deleteAlarm` happens in `moveAlarmToNextDeadline`, the
  place to count alarm writes for 3.2 if the simulator ever drives `Room`; the simulator's
  `MemoryRoomStorage` does not use `Room`, so 3.2 counts deadline changes on its own.
- [x] **3.2 Time in the simulator, the invariant and the budgets** (large). Invariant
  `time-bank-within-bounds`; budgets `alarm-writes-per-turn` (with the harness change of Q124.13
  in its own `HARNESS:` commit) and `awake-seconds-per-action` (the DO-08 estimate from the
  events that wake a room: player messages and alarm runs; see Q20 and the budget's text). The
  simulator (protected, `tools/simulator/`) gets a simulated clock: bots take a few seconds per
  step and now and then let a turn or a choice run out, so time-outs and random choices happen
  in simulated games; `MemoryRoomStorage` counts alarm calls; `MEASURED_INVARIANTS.ts` and the
  measurements list the new entries. Replays of games with time-outs must stay exact (MP-07).
  Done (2026-12-22): `nextStepTime` (1 to `longestThinkMs` a step, a 2% or 20% chance of
  leaving the turn or choice until it runs out), `moveSimulatedAlarm` (a write whenever
  `clockViewOf(state)?.deadline` changes), alarm runs at their deadline through
  `makeDueTimeOuts` before the next message, each time-out saved, delivered and checked like an
  action (replays exact); `wakeRoom` for the awake estimate; `TimeTally` per match (turns,
  turn and choice time-outs, alarm writes and runs, awake ms); `findTimeBankProblems`.
  Measured: alarm writes per turn about 1.02, awake seconds per action about 9.5 (Q127).
  Differs: the session for the budgets has its own slower pace (Q127.1);
  `room-requests-per-session` now counts alarm runs; a phase-end shortfall when no turn or no
  choice ran out.
  For later items: a simulated message's time is `run.now`, not the step number; the
  simulator still opens no connections, so away players (4) need no simulator change.
- [x] **4 Away players** (small). TL4.1 and its scenario. Q124.11: the room passes the seats
  with no open connection to `viewFor`; each tribe in the view says whether its player is away;
  `webSocketClose` and a new connection send every other player a new view (no write, no new
  state version); the game driver's `given.away`. If the view change lands after 1.2, the
  protocol needs no second raise (Q124.1).
  Done (2026-12-22): `TribeView.isAway` (protocol stays 10); `sharedViewOf(state, awaySeats)`;
  `RoomMatch.awaySeats` (not saved; `createRoomMatch` starts with none); `noticeAwaySeats(room,
  awaySeats, serverTime)` (`src/server/`) returns the new room and a view for every player when
  the away seats change; `Room` counts away seats from `getWebSockets` on load and start
  (silently), on connect (`sendViewsOnConnect`) and in `webSocketClose`/`webSocketError` (the
  closing socket left out). `acceptAction` and the resync reply build views with the room's away
  seats. The driver's `given.away`. Tests: `noticeAwaySeats.test.ts`, `RoomAway.test.ts`,
  `viewFor.test.ts`; two `Room.test.ts` tests read the extra away views. Q128.
  Differs: nothing.
  For later items: 5.1 shows "Away" from `tribe.isAway`; a view can change without a new
  `stateVersion` (a connect or close), so the client must take a view with the same version.
- [x] **5.1 The time and away marks on the game screen** (large). UI2.3, UI2.4, TL1.7, Q124.14,
  in the approved design (D12) and the room 08 left: the top bar's `.clock` slot
  (`--layout-clock-width`, `TurnBar`) beside "Menu", the tribes panel's status slot (Playing or
  Waiting, where Away goes) and the end of each tribe's line (`TribesList`, `TribeCard`,
  `tribeCardLine.ts`); the choice's seconds in `WaitingChoiceControls`. A small hook counts down
  once a second from the view and the server's time (no new store: FE-03, the view stays in
  `GameStore`); m:ss rounded down. Client tests with the fake host (`GameScreen*.test.tsx`
  patterns, `testing/tribeCardText`); the browser screenshots of the game screen change, so
  retake them as `MODULE.md` says; check 1280x720 for overflow (Q122).
  Done (2026-12-22): `GameHostEvent`'s view carries `serverTime` (`RemoteGameHost` keeps it for
  new subscribers); `GameStoreState.clockOffsetMs` (server time less browser time at each view,
  the browser clock injected into `GameStore`); `useServerNow` ticks once a second; `TurnClock`
  in the top bar's `.clock` slot, `TribeTimeBank` at the end of each tribe's line, "Away" in the
  status slot (`--colour-away`), `ChoiceTimeLeft` in `WaitingChoiceControls`; `clockText` (m:ss
  rounded down). Tests in `GameScreenTime.test.tsx` (fake timers), the game host contract and
  `GameStore.test.tsx`; `deliverView` takes a server time. The 1280x720 game screen fits; the
  `firstPath.spec.ts` screenshots are retaken. Q129.
  Differs: during a choice the top bar's turn time reads "Paused" (the view carries only the
  choice's clock).
  For later items: only `firstPath.spec.ts`'s screenshots were retaken; the other specs' game
  screenshots still show the old top bar and tribe lines (the finisher retakes them). 5.2's
  browser test can read the top bar's "Turn ends in" and each tribe line's "Time bank m:ss".
- [x] **5.2 The shortened clock and its browser test** (large). The exit criterion, Q124.15:
  the Worker reads `CLOCK_SCALE` (default 1), the room saves it with the match's setup at the
  start, and the engine scales every TL1 and TL2 duration by it. A browser test in `e2e/`
  (import `test` from `./test`, FE-14) starts its own `wrangler dev` on another port with
  `--var CLOCK_SCALE:<small>` (and its own inspector port), opens two windows in one room, leaves
  the first player's turn alone and sees it end by itself and the second player's turn start,
  and the first player's time bank shrink. Run it locally with `--workers=2` (FE-12) after
  CF-06's port check; the rest of the suite runs on GitHub.
  Done (2026-12-22): `GameState.clockScale` and `MatchSetup.clockScale` (saved; replay in
  `e2e/readRoomState.ts` reads it); `scaledMs` scales the time limit, free time, start bank and
  its cap, and the choice's times; `createMatch`/`createMatchSetup`/`startRoomMatch` take the
  scale (default `REAL_CLOCK_SCALE`, 1); `clockScaleOf(env)` in `Room.startMatch`. Tests in
  `clockScale.test.ts` and `clockScaleOf.test.ts`. Browser test `e2e/turnTimeOut.spec.ts` (19 s
  locally at 1280x720, `--workers=2`): the first turn ends by itself after 15 s, the second
  player sees "Your turn", the first player's bank reads 0:38 on both screens. Q130.
  Differs: the scaled server is a second `webServer` entry in `playwright.config.ts`
  (protected), not started by the test itself; the save stays version 8 (Q130.2).
  For later items: a local `.wrangler/state` with rooms saved earlier in this phase logs
  `Expected "clockScale"` errors on load; clear it once. The finisher's GitHub run is the first
  to start both servers there.

### Finish

Finisher (2026-12-22). Not green: two findings stay.

- `harness/required.yaml`: every entry the phase builds carries phase "10" (scenarios `time`, invariant `time-bank-within-bounds`, budgets `alarm-writes-per-turn`, `awake-seconds-per-action`).
- Local `npm run check`: passed (3.7 minutes). Local `npm run harness:phase-end`: failed on invariant `saved-state-loads` (F1).
- GitHub run 51175576980 on `PLAN: Phase 10 helper log row (builder 5.2)`: conclusion failure. `check` failed on F1 (the phase-end harness run); the three `browser-tests` jobs failed on F2 only. The other 18 browser tests pass at every size, including `turnTimeOut.spec.ts` on the second (scaled-clock, port 8789) server.
- Screenshots: retaken locally with `--workers=2` for `discoveryCards`, `eventSpots`, `firstPath`, `island`, `traditions`, `tribeBoards` and `unitActions` at all three sizes (the four tests that timed out at 2560x1440 under load passed on a rerun with one worker); `firstPage` and `rulesPage` show no game screen and were not retaken. `mapView.spec.ts` has no screenshots.
- `docs/enforcement.md`: DO-04 and DO-08 are now measured by the simulator; the DO-04 row is removed from "Rules not enforced by a tool yet".
- Local note: clearing `.wrangler/state` also removes the local D1 tables; run `npm run db:migrate:local` after it, or every browser test stays on the lobby until its 3 minute time-out.

**F1** `saved-state-loads` broken, seed 57, 3 players, start `everything_unlocked`, after step 167 (an attack that waits for an escape). Reproduce with `simulateMatch({ seed: 57, players: 3, start: "everything_unlocked", maxSteps: 200, maxRounds: Infinity, acceptedActions: Infinity, hostileShare: 0.2, longestThinkMs: 5000, shouldCheckInvariants: true })` (under 1 s). Cause: `game.attackAwaitingEscape.attack.receivedAt` is in the room's state but not in the saved row: `ATTACK_AWAITING_ESCAPE_SCHEMA` in `src/server/SAVED_ROOM_STATE_SCHEMA.ts` builds `attack` from `ATTACK_INTENT_ENTRIES` plus `by`, and `receivedAt` (added to every action in this phase) is missing, so a room restored while an attack waits for its escape loses it. Only the phase-end run (40 matches per player count) reaches this seed; the normal check plays 10.
Fixed (fixer A): the engine keeps only the attack's own fields (`AttackAction`, no `receivedAt`) while it waits for the escape (`src/rules/resolveAttack.ts`), so the state holds exactly what its type and the saved schema name; nothing reads the time from it. `simulateMatch.test.ts` plays seed 57 in the normal check.

**F2** `e2e/mapView.spec.ts:76` fails at all three sizes, locally and on GitHub: "the whole island again" (line 33, the canvas picture after "Show the whole island" is not equal to the first one). Every other step of the test passes. Likely cause: `steadyMapPicture` screenshots the whole `canvas` element, and the new top bar (turn time, free time, bank) or the tribe lines are drawn over it with text that changes every second, so a picture that is steady for 250 ms differs from one taken seconds earlier. A fixer should check this against the picture and mask or crop those parts in the helper, not loosen the assertion.
Fixed (fixer B): the pictures showed it: only the top bar's "Turn ends in" and "Free time" differed (2 pixels at the edge of a masked value, as a value's box is as wide as its text). `steadyMapPicture` now also masks the top bar's whole clock list and each tribe line's time bank (`e2e/liveTimeTexts.ts`); the assertion is unchanged (Q131.1). `mapView.spec.ts` and `island.spec.ts` pass locally at all three sizes (`--workers=2`).

#### Review findings (2026-12-23)

Verdict: ready after fixes. The engine matches TL1.1 to TL1.7, TL2.1, TL2.2, TL3.1 to TL3.3 and TL4.1; every Builds item is there; every protected change is listed. The reviewer checked four points the builders raised and found them sound: the `createStateFromGiven.test.ts` bank change (825,000 to 800,000) is a change of meaning from Q126.1, still exact; the choice scenarios' `then` values are unchanged from master and tell right from wrong; the session pace (1 to 47 s, mean 24 s) comes from the budget's 2 hours and 300 actions; save version 8 with `clockScale` is fine because version 8 was never deployed (AR-09).

**R1 (blocker)** A player can freeze a room by sending an accepted action whose id is the one the room will give a later time-out (`time-out-<round>-<seat>`, `choice-time-out-<deadline>-<seat>`). `action_log` has `PRIMARY KEY (seat, action_id)` and the insert has no conflict handling (`src/server/createRoomTables.ts:19`, `src/server/saveAcceptedAction.ts:13-19`); client ids accept any non-empty string (`src/shared/ACTION_ID_SCHEMA.ts`). The time-out insert then throws in `keep()` before memory is updated, and since `makeDueTimeOuts` (`src/server/makeDueTimeOuts.ts:12-16`) runs first in every message and every alarm, the room never moves again. Breaks MP-01, MP-03, MP-10. Fix: put server ids where no client id can reach them (refuse a reserved prefix in the client message schema as malformed, or log time-outs under a key clients cannot use); hostile-client tests in both orders; record as an amendment to Q125.2.
Fixed (fixer A): server ids start with `server:` (`src/shared/SERVER_ACTION_ID_PREFIX.ts`, `makeDueTimeOuts.ts`), and the client message schema refuses such ids as `malformed_message` (`CLIENT_ACTION_ID_SCHEMA.ts`); RM8.3 amended in a `HARNESS:` commit, Q125.2 amended, line under For the owner's approval. Tests: `RoomAlarm.test.ts` (the id sent before the time-out is rejected and the time-out is logged; sent after it, rejected, and the next player's turn goes on), `parseClientMessage.test.ts`.

**R2** `e2e/SCALED_CLOCK_SERVER.ts` holds the second browser-test server's command (scale, port, persist folder, migrate then `wrangler dev`) that the protected `playwright.config.ts` reads, but it is not in `kit.json` `protectedPaths` (WF-04, WF-20). Fix: add it to `protectedPaths` (a protected change, listed for the owner), or move the command into `playwright.config.ts`.
Fixed (fixer B): added to `kit.json` `protectedPaths`; `npm run protected` lists it as added; line under For the owner's approval (Q131.2).

**R3** The new TL2.2 behaviours have unit tests (`src/rules/choiceClock.test.ts`) but no scenarios (TE-01): a choice ending early because the bank runs out, each queued choice getting its own 30 s, the turn player's own choice stopping their turn clock, and Q126.4 (playing on after one's own choice timed out). Fix: add them to `harness/scenarios/time.yaml` in a `HARNESS:` commit with their `required.yaml` names (protected), on the record.
Fixed (fixer B): four scenarios in `time.yaml`, required in phase 10, all passing; each `then` fails under the other reading (Q131.3, line under For the owner's approval).

**R4 (for the owner, no fix now)** During a choice the top bar shows "Paused" (`src/client/TurnClock.tsx:19`) instead of the stopped turn's time left, which UI2.3 names. On the record as Q129.1; raised with the owner at approval.

**R5** The replay's `setup` is typed `unknown` (`src/server/MatchReplay.ts:6`). Fix: type it as `MatchSetup` and parse it with `MATCH_SETUP_SCHEMA` in `readMatchReplay` (TS-07).
Fixed (fixer A): `MatchReplay.setup` is `MatchSetup`, parsed with `MATCH_SETUP_SCHEMA`.

**R6 (report note, no fix)** `awake-seconds-per-action` 9.47 of 10 is a property of the estimate: about 9.1 s per wake times wakes per action, so a few more rejected bot steps or counting connects and closes would cross 10. The releaser says this in the report; phase 15's live check decides.

Fixer groups: A = F1, R1, R5 (saved state, action ids, replay); B = F2, R2, R3 (browser test, protected paths, scenarios).

#### Helper log

| Job | Minutes | Tokens | Tool calls | Result |
|---|---|---|---|---|
| Starter | 8 | 180,020 | 51 | done |
| Builder 1.1 | 14 | 164,327 | 53 | done |
| Builder 1.2 | 23 | 228,943 | 76 | done |
| Builder 2 | 15 | 183,005 | 83 | done |
| Builder 3.1 | 10 | 118,057 | 32 | done |
| Builder 3.2 | 13 | 162,486 | 44 | done |
| Builder 4 | 18 | 156,699 | 62 | done |
| Builder 5.1 | 18 | 169,247 | 65 | done |
| Builder 5.2 | 11 | 143,258 | 40 | done |
| Finisher | 32 | 118,957 | 62 | partial (F1, F2) |
| Phase reviewer | 6 | 177,412 | 43 | done (R1 to R6) |
| Fixer A (F1, R1, R5) | 16 | 133,549 | 68 | done |
| Fixer B (F2, R2, R3) | 16 | 144,240 | 71 | done |
| Releaser | 14 | 77,091 | 16 | done |
| Deployer | 3 | 69,410 | 9 | done |

## Report

**Built.** The clock in the engine, kept from the time each action carries (free time, the time bank in milliseconds, unused free time returned); choices outside the actions with their 30 seconds and the seeded random choice when time runs out; the room's one alarm with `time_out` entries in the action log and `out_of_time` for late actions; away players shown to everyone; the top bar's turn time, free time and bank, and each tribe's bank and away mark. Save version 8 and protocol 10.

**To try.** Leave a turn alone on the live site: the free time runs out, then the bank, and the turn ends by itself. Close one browser: the others see that player as away and their turns still end on time.

**Differs from the phase file.** Nothing in what is built. A second browser-test server on a scaled clock (port 8789) and the `server:` prefix for server-made action ids are new (Q125.2, Q131).

**Decisions.** Listed under For the owner's approval (Q124 to Q131). Hard to undo: Q124.1 (save version 7 to 8, protocol 9 to 10; unfinished matches saved before the deploy close on load).

**Checks.** Last full `npm run check` and `npm run harness:phase-end`: both passed locally on the final code.

**Review findings.** F1 fixed (saved attack waiting for an escape); F2 fixed (map picture masks the live clocks); R1 fixed (server action ids reserved with the `server:` prefix); R2 fixed (`SCALED_CLOCK_SERVER.ts` is a protected path); R3 fixed (four TL2.2 scenarios); R5 fixed (replay `setup` typed and parsed). R4 for the owner: the top bar shows "Paused" during a choice instead of the stopped turn's time left (Q129.1). R6 note: `awake-seconds-per-action` is 9.47 of 10, a property of the estimate (about 9.1 s per wake times wakes per action); phase 15's live check decides.
