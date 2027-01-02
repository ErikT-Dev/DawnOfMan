# Phase 21: Undo

Status: in progress

## Goal

A player can take back the actions of their turn, one press at a time, unless an action showed them something new or
involved another player (`docs/feedback-notes/2027.01.03 - ready.txt`).

## Covers

The one point of the note, spec first (WF-03):

| The note | Rules |
|---|---|
| Takes back the last action, as far as the beginning of the turn | UN1.1 to UN1.4 |
| Gives back no time | UN1.5 |
| Blocked by a revealed tile, a drawn card, a random result | UN2.1, UN2.4 |
| Blocked by an action that affects another player or makes one choose | UN2.2, UN2.3 |
| Ending the turn is final | UN1.4 |
| Greyed out, and says why | UN2.5, UI2.7, UI2.12 |
| The other players see it | UN3.1, UI2.4 |
| Saved games and replays | UN3.3, UN3.4, SV1.6, RM6.1 |

## Builds

The note is the brief, and the gaps in it are settled in Q252.

1. **The engine takes an action back** (large). The new action `undo`; what each action changed is kept as it was before, for the
   actions of this turn that can be taken back; what stops it; clocks and orders go on.
2. **Saved, sent and played back** (large). The message, `PROTOCOL_VERSION` 18, the saved state and the log, the count of
   actions taken back in every view, and the reason in the player's own view. The scenario driver reads all of it.
3. **The simulator takes actions back** (large). Its players undo now and then. Two new invariants, and `scored-points-never-drop`
   leaves out an Undo.
4. **The Undo button** (large). In the bottom bar beside End turn, greyed out with its reason; what is selected afterwards.
5. **What the others see** (small). The count on the tribe's card, also for screen readers.

**What depends on what:** 1 before 2; 2 before 3, 4 and 5. 3, 4 and 5 do not depend on each other.

**Protocol (AR-10):** `PROTOCOL_VERSION` goes from 17 to 18 once, with item 2. **Save format (AR-09):** `SAVE_SCHEMA_VERSION` stays 10: the
new part of the state may be absent, and then nothing can be taken back (Q252.9).

**Budgets:** no new one. An Undo is one accepted action, so `rows-written-per-action` stays 2. Watch `state-row-size` (27 of
512 KB before this phase), `server-cpu-per-action` (3 of 10 ms) and `check-time` (4.09 of 5 minutes). No limit is raised.

**Not touched:** the rules of the board game, the rulebook page (Q252.16) and the bots of test rooms.

## Required scenarios

All with `phase: "21"` in `harness/required.yaml`:

- `undo.yaml` (27): taking back one action after the other, what comes back, the clocks and orders, what every player sees, and
  hostile messages (resent, stale, out of turn, out of time).
- `undo-refused.yaml` (17): what cannot be taken back and why, and what after it still can.
- `undo-on-the-site.yaml` (5): a player who leaves, the daily limit, the replay record, and a match closed and continued.
- Invariants: `undo-puts-everything-back` and `undo-takes-back-nothing-known`. `offered-actions-are-legal`, `replay-is-exact`,
  `saved-state-loads` and `views-hide-hidden-information` cover Undo without a change.

What only the screen does (the button, its sentences, the selection, the card) is tested in browser tests at 1280x720, 1920x1080 and
2560x1440 and in component tests.

## What the owner can try

Forage, move and press Undo twice. Scout, then look at the grey Undo button. Forage after the scouting and take that back. Watch the
other player's window while you undo. Close the match in the middle of a turn, continue it and press Undo.

## Known gaps

None for the note: after this phase it is live in full. Readiness (22) is the last phase.

## Exit criteria

Everything in `kit/process/plan.md` "What every phase must meet", and:

- Every line of the note is ticked off.
- The simulator has taken back every kind of action that can be taken back.
- A match saved by the version that is live now loads, goes on and can use Undo (a test with such a saved match).
- After the deploy the note is renamed to `2027.01.03 - deployed.txt`.

## For the owner's approval

The numbers in brackets point to `docs/plan/open-questions.md`. The first line is **hard to undo**; the others are easy to undo.

- **Hard to undo. The saved match keeps what each action of the turn changed**, so that it can be put back, also after the match was closed. Matches and saved games from before the deploy go on, and Undo works in them from
  the next action. Option: play the earlier actions again at each Undo, which fails when the site's rules change in between. Shows up nowhere. For each action it keeps your whole tribe and the changed hexes as they were, which makes the saved match up to about 140 KB in place of 27 (limit 512). Option: only the changed values, with a list that must never miss one. (Q252.9, Q254.1)
- **Scouting and taking or drawing a discovery card cannot be taken back**, taking a card not even when no new card turns up. Option: look each time. (Q252.1)
- **Attacking, stealing, a meeting that gives another tribe something, and recovering a hex with another tribe's counter cannot be taken back.** Trading, building, moving and exhausting can. Option: trading and exhausting cannot either. (Q252.2)
- **A scouting counts as one action, and must be finished before Undo works.** Option: none needed; its first hex already shows something new. (Q252.3)
- **Your own order of units and settlements is not changed by Undo.** Option: changing the order can be taken back too. (Q252.5)
- **When another player leaves the match during your turn, what you did before that stays.** Option: work out what could still be taken back. (Q252.7)
- **If you have done nothing yet when another player leaves, Undo says there is nothing to take back.** Option: say that a player has left. (Q254.2)
- **The other players see on your tribe's card how many actions you have taken back this turn**, not which. Option: name the action. (Q252.8)
- **An Undo counts toward the 2,000 actions of the day, and so does the action it took back**, because both are saved. Option: count neither. (Q252.13)
- **Victory points scored by an action go back with it.** Option: none. The check that points never drop leaves out an Undo. (Q252.15)
- **The rules of Undo are not on the rulebook page**, because it is a help of the site and not a rule of the board game. Option: a section there, published again with your go-ahead. (Q252.16)
- **The grey button has three sentences**: nothing to take back yet, something new was revealed, another player is involved. Option: one for all. (Q252.17)
- **After Undo the unit that had acted is selected again.** Option: the selection stays. (Q252.18)
- **Undo is an ordinary brown button between Traditions and End turn**, without a question first and without a key of its own. Option: Ctrl+Z as well. (Q253.1)
- **The three sentences are** "You have done nothing this turn that can be taken back.", "Your last action revealed something new, so it stays." and "Your last action involved another player, or a player has left since, so it stays." Option: other words. (Q253.2)
- **The checking matches also try seldom played actions and take them back at once, and a few of them start with settlements**, so that every kind of action is taken back. Option: engine tests only for the seldom ones. (Q255)
- **After Undo the unit that is put back, untapped, given back a move or made untrained is selected; after trading, exhausting and the like the selection stays**, because those use up no unit. UI2.7 now says so. Option: the match remembers the unit of every action. (Q256.1)
- **On windows narrower than 1600 pixels Undo stands below Traditions**, so that "Your tribe" keeps its width. Option: all in one row, where a large tribe shows icons sooner. (Q256.2)
- **A press on Undo does nothing while the answer to the last action is on its way**, a fraction of a second. Option: send it as soon as the answer is there. (Q256.3)
- **The tribes panel scrolls to "Took back 2 actions" each time the number rises**, because on the smallest screen it shows little more than one tribe's card at a time. Option: no scrolling; the player scrolls to look. (Q257)

**Protected files** (WF-04). The helper that changes one writes its line here.

- `kit.json`: the new spec file `harness/spec/undo.md` is listed, so that its rules are checked for scenarios.
- `harness/required.yaml`: the 49 scenarios of `undo.yaml`, `undo-refused.yaml` and `undo-on-the-site.yaml` and the invariants `undo-puts-everything-back` and `undo-takes-back-nothing-known` are added with phase 21. No name leaves the list and none moves.
- `tools/harness/viewsForThen.ts` and `tools/harness/whyNotForThen.ts`: the scenarios can ask a view for `taken_back` and for why Undo cannot be used.
- `tools/simulator/findViewProblems.ts`: the check that every view shows the open information expects the count of actions taken back too.
- `tools/simulator/`: the simulated players take actions back, the two new invariants are checked after every Undo, `scored-points-never-drop` leaves out an Undo (its text in `harness/invariants.yaml` says so), `offered-actions-are-legal` tests Undo, and a phase-end run fails when a kind of action was never taken back.

## Waiting for the owner

Nothing is needed: no secret, key, account or dashboard setting, and the rulebook page on claude.ai does not change (Q252.16).

## Progress

Written by the starter (2027-01-02). Weekly usage at the start: 94 % shown, in a 2x week (phase 20 ended at 188 in the statistics, where each shown point counts double).

**Order:** 1, 2, 3, 4, 5. Two small jobs for one helper: none; 5 is the only small item, and may go to the helper of 4 if that one ends with room to spare.

**For every builder:**
- Read the note, `harness/spec/undo.md`, Q252 and Q253 first.
- The givens of all 49 scenarios were played without their `undo` steps on 2027-01-02, and every step before the Undo was accepted. A scenario that fails is therefore most likely right.
- Figures before this phase: `state-row-size` 27 of 512 KB, `saved-match-size` 0.26 of 1 MB, `server-cpu-per-action` 3 of 10 ms, `check-time` 4.09 of 5 minutes, `game-screen-code` 452 of 600 KB. Run nothing beside the full check. No limit is raised.
- `tools/harness/`, `tools/simulator/` and `harness/required.yaml` are protected (WF-04): one line each under For the owner's approval.

- [x] **1 The engine takes an action back** (large). UN1.1 to UN1.6, UN2.1 to UN2.5, Q252.1 to Q252.9.
  - `undo` is a message without fields: add it to `TYPE_ONLY_INTENT_TYPES.ts`, and a branch in `src/rules/apply.ts`. The three new codes go into `REASON_CODES.ts`; every record over the codes (`REASON_TEXTS.ts` in the client) then needs its sentence (Q253.2).
  - `GameState` gets one new part, absent or empty in a new turn: the steps that can be taken back, each with what the action changed **as it was before**, the reason why nothing before the first step can be taken back, and the count of actions taken back this turn. Nothing of it is ever in a view but the count and the reason.
  - Put `before` and `after` side by side in one place around `applyActionOrAnswer` and `shareUnlockedPartsOfMeetingTribes` in `apply`, not in each action. What stays done (UN2) follows from that comparison, with the action's type where the state does not show it: a hex newly face up, a deck or `randomChoiceSeed` or `eventShuffleSeed`
    changed, or `take_card`: `undo_revealed`. Another tribe changed (apart from `pieceOrder` and its clock), a choice of another seat, `attack`, `steal_card`, or `recover` of a hex whose `exhaustedBy` is another seat: `undo_other_player`. So a new rule later is blocked by itself when it reveals something.
  - A step that can be taken back changes only the player's own tribe, hexes and the shared fields beside the decks: keep just those, not the whole state.
  - Never put back: `timeBankMs`, `turnClock`, `turnFreeAgainMs`, `timedOutSeats`, `choiceClock...`, `closedAt`, and every `pieceOrder`. A piece that is gone leaves the order; `nextPieceId` goes back.
  - `make_room`, `uncover` and `finish_scouting` belong to the action before them (UN1.3); a choice answered in the morning belongs to none (UN1.4). `change_order`, `close_match` and `continue_match` leave the steps alone. `leave_match` of another seat empties them with `undo_other_player`, but only in the turn of a player who stays.
  - `isHexInSight`, `isOutOfTime` and the order of checks in `apply` stay as they are; Undo comes after them. During a scouting or a choice it is refused with `choice_waiting`, where other actions get `invalid_choice` today.
  - Engine tests for what the scenarios do not reach: a build, an upgrade, a domestication, an adopted tradition, a mastered card that raises the age, a pay and a choose_later, each taken back; coverage counts the engine project only (`docs/plan/proposed-rules.md`).
  - **Done (2027-01-02).** `GameState.undoRecord` (`steps`, `stopReason`, `takenBackCount`), written by `withUndoRecorded.ts` around every accepted action in `apply`; `undoLastAction.ts` takes the last step back. 42 of the 49 scenarios pass; the other 7 read the view (item 2).
  - Differs: a step holds the whole tribe and no shared fields (Q254.1). A card taken, drawn or stolen and another tribe's counter are found by the comparison alone; only `attack` is asked by its type. No action that can be taken back opens a choice today, so the rule for that (UN1.3) has an engine test with a made-up choice.
  - For later items, **2:** the types and `saved-state-loads` needed some of it already: `undo` is in `CLIENT_MESSAGE_TYPES.ts`, `CLIENT_MESSAGE_SCHEMA.ts`, `GAME_ACTION_SCHEMA.ts` and `pendingIntentText.ts`, and `undoRecord` in `SAVED_ROOM_STATE_SCHEMA.ts` with an empty default. Still to do: `PROTOCOL_VERSION` 18, the count and the check in the view
    (`findUndoRejection.ts` gives the reason), `whyNotForThen.ts`, `taken_back`, and the test with an old saved match, whose fixture must come from master (`git show` or a worktree). `undoRecord.steps` and `stopReason` must never be in a view.
  - For later items, **3:** `state-row-size` is 120 of 512 KB, `server-cpu-per-action` 3.03 of 10 ms, `check-time` 4.09 of 5 minutes. After an Undo the state equals the one before the action but for `undoRecord`, the clocks, every `timeBankMs` and every `pieceOrder`.
- [x] **2 Saved, sent and played back** (large). UN3.1 to UN3.4, Q252.8 to Q252.14. Needs 1.
  - `PROTOCOL_VERSION` 18. The view: the count of actions taken back in `sharedViewOf.ts` (every player sees it, so every version rises with it, MP-04), and `undo` among the checks of `actionChecksOf.ts`, `ACTION_CHECKS_SCHEMA.ts` and `NO_ACTION_CHECKS.ts`.
  - `GAME_ACTION_SCHEMA.ts` (the log) and `SAVED_ROOM_STATE_SCHEMA.ts`: the new part with `v.optional` and an empty default, as `turnFreeAgainMs` has. `SAVE_SCHEMA_VERSION` stays 10. A test loads a match saved by the version that is live now, in the middle of a turn, and uses Undo in it (beside `migratedMatch.test.ts`);
    make its fixture from master before changing the schema.
  - `tools/harness/`: `whyNotForThen.ts` (`undo`), and `taken_back` in `viewsForThen.ts`. `GAME_STEP_ACTIONS.ts` takes the new type by itself. Then all 49 scenarios pass.
  - The daily limit: `undo` is not in `ACCEPTED_AT_THE_LIMIT` of `handleActionMessage.ts`.
  - **Done (2027-01-02).** `PROTOCOL_VERSION` 18. `PlayerView.takenBackCount` (every player) and `own.actionChecks.undo` (the player's own reason). All 49 scenarios pass. Nothing differed from the phase file. Full check green: 4.13 of 5 minutes; `state-row-size` 69 of 512 KB and `server-cpu-per-action` 2.96 of 10 ms in the short run.
  - The test with an old saved match is in `migratedMatch.test.ts`; its fixture `RUNNING_MATCH_BEFORE_UNDO.json` was played with master's code (b7769afb, the rules and server of phase 20) in a worktree: round 3, one forage done in the turn. Undo there says `nothing_to_undo` until the first new action.
  - For later items, **3:** `views-show-open-information` already compares `takenBackCount`. `tribeActionsOffered.ts` does not offer `undo` yet, so `offered-actions-are-legal` does not test it. **4:** the button reads `own.actionChecks.undo`; `withActionsRefused` and `sampleActionChecks` have it (possible in the sample view). **5:** the card reads `view.takenBackCount`, for the tribe of `view.turn`; it is 0 again in a new turn.
- [x] **3 The simulator takes actions back** (large). Needs 2. `undo-puts-everything-back`, `undo-takes-back-nothing-known`, `scored-points-never-drop` (Q252.15), `offered-actions-are-legal` for Undo.
  - The Undo steps come from the simulator (`buildSimulatedStep.ts`, `SIMULATED_STEP_KINDS.ts`), never from `src/bots/`, which also plays in test rooms (Q252.19). Seldom enough that matches still end (`simulated-match-ends`, 281 of 400 rounds), and sometimes several in a row.
  - Keep the state before each action of the turn in the simulator and compare it after the Undo. A tally names every kind of action that was taken back, and a shortfall fails, as `tallyShortfalls.ts` does for other rare things. `playSimulation.ts` and the replay check then cover the log.
  - Look at `state-row-size`, `server-cpu-per-action` and `check-time` and write them here.
  - **Done (2027-01-02).** No violation was found, so the engine did not change. A phase-end simulation (135 random matches, 15 to the end) took back all 22 kinds of action that can be taken back, `create` least often (3 times); a kind missing there fails the phase-end run. Longest match to the end 318 of 400 rounds.
  - Differs: the steps come from `takingBackStep.ts`, not from `SIMULATED_STEP_KINDS.ts`, with a random source of their own; seldom played actions are tried and taken back at once, and a few matches have a new start `settled` (Q255). The simulator remembers the state before each action by itself (`turnMomentsAfter.ts`), without the engine's `undoRecord`.
  - Figures: `check-time` 4.26 of 5 minutes (4.13 before), `state-row-size` 84 of 512 KB in the short run and 90 at the phase's end (up to 137 while the shares were tried out), `server-cpu-per-action` 3.24 of 10 ms, `saved-match-size` 0.25 and 0.3 of 1 MB.
  - For later items: a new kind of player message is expected to be taken back at once by `TYPES_TO_TAKE_BACK.ts`, unless it is listed there as one that never is.
- [x] **4 The Undo button** (large). UI2.7, UI2.12, Q252.17, Q252.18, Q253. Needs 2.
  - `BottomBar.tsx`, beside `EndTurnButton.tsx`, with `ActionButton` and `whyNotText`. The bar must still fit at 1280 px with 2 lines of "Your tribe" (UI1.3). The pending text goes into `pendingIntentText`.
  - The selection (UI2.7, "A turn goes through the units by itself"): after an Undo the unit that gets back its move or is no longer tapped is selected. Find where the next unit is chosen after an action, and give the Undo its own case there; the pieces of `own.pieces` have lasting ids.
  - Browser tests: undo a move and a forage, the three grey sentences, by mouse and keyboard, at the three sizes; axe.
  - **Done (2027-01-02).** `UndoButton.tsx`; the selection in `selectionAfterUndo.ts`, called by `tileSelectionAfter.ts`. Room to spare in "Your tribe" with a unit selected, before it shows less (this computer): 48 px at 1280x720, 38 at 1920x1080 and 40 at 2560x1440 with 6 units and 3 settlements. Full check green: 4.25 of 5 minutes; `game-screen-code` 453 of 600 KB.
  - Differs: below 1600 px wide Undo stands below Traditions (Q256.2); which unit counts as having acted is sharper in UI2.7 (Q256.1).
  - For later items, **5:** `e2e/undo.spec.ts` has the helpers for one watched window (the player to act), a move and a forage by mouse, and `actAndWait`. `STAT_WORDS.ts` puts the Action icon before every "action" that is the stat; "last action" is left out, and "Took back 1 action" has to be left out too (UN1.1: Undo is no Action). **Finisher:** every picture of the game screen in `harness/screens/` now has the Undo button; only those of `undo`, `yourTribe`, `greyedOutButtons`, `turnFlow`, `traditions` and `upkeep` are retaken.
- [x] **5 What the others see** (small). UI2.4, UN3.1. Needs 2.
  - "Took back 1 action" or "Took back 2 actions" on the card of the tribe whose turn it is (`TribeCard.tsx`, `tribeCardLine.ts`), in words a screen reader announces when they change. It may not push the card's other lines out of place with 4 tribes at 1280x720.
  - A browser test with 2 windows: one player undoes, the other sees the match as before and the words, and after the turn they are gone.
  - **Done (2027-01-02).** `TakenBackCount.tsx`, at the end of the card's last line (on a line of its own at 1280x720, and at any size when the line is full), in a live region that is always on the card. Width to spare beside "Took back 12 actions" (this computer): 63 px at 1280x720, 153 at 1920x1080 and 205 at 2560x1440. The full check is green: 4.36 of 5 minutes, `game-screen-code` 453 of 600 KB.
  - Differs: the tribes panel scrolls to the words each time the number rises, because at 1280x720 with Find on the map open it shows little more than one card (Q257, UI2.4). The card with the words is one line higher, so the cards below it move down by that line; the card's own other lines stay.
  - For later items: `matchAt` now also gives `otherPage`, the other player's window; the four players with the longest names are in `e2e/FOUR_PLAYERS.ts`. **Finisher:** the new pictures are in `harness/screens/undo.spec.ts/`. `closeVoteAndLeaving.spec.ts` (four tribes, 1920x1080) failed once locally on a page that had not loaded, and passed when run again; no cause was found, so watch it in the branch check.

### Finish

**Finisher (2027-01-02), code at 5624eaf7.** All 49 scenarios and both invariants carry phase 21 in `harness/required.yaml`. Local `npm run check` green (4.4 of 5 minutes, `game-screen-code` 453 of 600 KB); `npm run harness:phase-end` green. Screenshots retaken (the browser tests named in item 4 had theirs). `docs/enforcement.md` needs no change. `closeVoteAndLeaving.spec.ts` passed in every run.

GitHub Check run 53330632348: `check`, `harness` and 8 of 9 browser jobs passed; `browser-tests (2560x1440, 2/3)` failed twice (the run and one rerun), so the branch check is not green.

- **F1. `e2e/matchHistories.spec.ts:31` fails: a history opened over a running match does not show in 5 seconds.** Line 42, right after the click on the other player's name in the tribes panel. On GitHub at 2560x1440 (both attempts) the game screen is still there and no "Match history" region; in the trace of the second attempt the `HistoryScreen` chunks loaded after the click, but no `open_history` request was sent. Locally with `--workers=2` it failed at all three sizes: at 1280x720 the screen stayed on "Opening." although the request had got status 200, with no body read in the trace. Locally with `--workers=1` it passed 19 of 19 (8 repeats at 1280x720 and 2560x1440 and one run each at 1920x1080 and 2560x1440 among them), and it passed on GitHub at 1280x720 and 1920x1080 and on phase 20's run at all sizes. No history code changed in this phase. A guess, not proven: the map keeps the page's one thread busy on a machine without a graphics card, and this run's runners were 30 to 40 % slower than phase 20's (also in tests without a map). The fixer has to find out whether the screen is too slow here or the test waits too short.

#### Helper log

| Job | Minutes | Tokens | Tool calls | Result |
|---|---|---|---|---|
| Planner and starter | 16.4 | 343 k | 53 | done |
| Builder, item 1 | 17.7 | 214 k | 31 | done |
| Builder, item 2 | 11.9 | 173 k | 23 | done |
| Builder, item 3 | 51.4 | 252 k | 54 | done |
| Builder, item 4 | 38.9 | 249 k | 51 | done |
| Builder, item 5 | 20.4 | 163 k | 30 | done |

**For the deployer:** follow "Deploying" in `docs/plan/README.md`.

## Report

Written by the releaser.
