# Phase 13: Saved games and leaving

Status: done

## Goal

A match can stop and start again without being lost: closed by a vote or when everyone is away,
kept as a saved game, continued later by its players, and left for good by a player who no
longer wants to play.

## Covers

- `saving.md`: SV1.1–SV1.7, SV2.1–SV2.3, SV3.1–SV3.6, SV4.1–SV4.6. SV1.8 (closing by
  maintenance) comes with maintenance in 14.
- `time.md`: TL4.2–TL4.3.

## Builds

1. The close vote (SV1.1–SV1.5) and closing a match (SV1.6, SV1.7, TL4.2), with the room's one
   alarm covering the vote's minute and the 5 minutes away. Closing after 5 minutes away (SV1.7) comes
   first: until then a match everyone has left goes on, and about 9 of them use up the site's daily
   duration (review finding R5 of 12).
2. Saved games: the list in the lobby, the limit of 3 unfinished matches, and deleting a saved
   game not continued in 60 days with the room's storage (SV2, DO-06).
3. Continuing: reopening the room for its players only, the start question, the clock going on
   where it stopped (SV3, TL4.3).
4. Leaving a match, running or saved, and what counts as leaving, deleting an account included
   (SV4).
5. The screens, designed by Claude as they are built (D12) in the game's look of 08: the saved
   games in the lobby, the close vote and leaving in the game menu (UI2.10), the waiting room for
   continuing, the screen of a player who left, and the mark of a tribe that has left in the
   game screen's tribes panel (UI2.4).
6. Emptying a room that was closed because its save is outdated (AR-09), its replay records and their
   `replays` rows included once their 30 days are over (DO-06, RM6.2; review finding R7 of 12). Settled
   before this phase, or any later one, raises `SAVE_SCHEMA_VERSION`.

## Required scenarios

- `harness/scenarios/closing.yaml`: every scenario (SV1, TL4.2).
- `harness/scenarios/saved-games.yaml`: every scenario but two (SV2, SV3, TL4.3); those of the daily counts are in
  14 (Q149.1).
- `harness/scenarios/leaving.yaml`: every scenario but four (SV4); those that check a match record are in 14
  (Q149.1).
- `harness/scenarios/screens.yaml`: continuing a saved game, and the end-of-match screen after
  a player leaves (UI3.1).
- `harness/scenarios/accounts.yaml` and `players-online.yaml`: the four scenarios that need saved
  games or leaving a match, moved here from 11 (Q132.4).
- `harness/scenarios/chat.yaml`, `after-the-match.yaml`, `replays.yaml` and `rooms.yaml`: the five
  scenarios that need saved games or leaving a match, moved here from 12 (Q148.1).

**Measured from this phase:** no new invariant or budget; `alarm-writes-per-turn` and
`saved-state-loads` now include votes, closing and continuing, and `replay-is-exact` too (Q149.25).

## What the owner can try

On the live site: call a vote to close a match and answer it in the other browsers, see the
match among the saved games, continue it the next day with everyone back, and leave a match to
see the last player left win it.

## Known gaps

- A match that ends by leaving or at the end of the game still has no match record (14).
- Maintenance cannot be switched on yet (14).
- Continuing does not count toward the site's matches of the day yet (SV3.6, 14).
- The last player left in a saved game wins it, but sees that only in their match history (14).

- The simulator closes matches by vote only. A match that closes because everyone is away for 5 minutes, and its alarm
  changes, are covered by server tests, not by `alarm-writes-per-turn`; so are the alarms of a waiting room.
- `alarm-writes-per-turn` is an average: a vote that runs out or is refused costs 2 changes, one that closes the match, which
  then continues, 4. With a vote in every turn (SV1.3 allows one per player per round) the average would be about 3, past
  the limit of 2; the simulated matches call about one vote in 20 turns and measure 1.15 (1.14 in a phase-end run).

- A phase-end run fails when no attack happens in a match with every part unlocked, and its 39 such matches make only 1. A
  change that shifts the random play can fail it without a fault in the rules.
- A match that was left before a rollback and played on during it needs a fix at the next deploy, and the rollback command
  itself cannot be tried before the deploy ("Going back").

## Exit criteria

Everything in `kit/process/plan.md` "What every phase must meet", and:

- A browser test closes a match by vote, continues it in fresh windows and plays on from the same
  turn and clock.

## For the owner's approval

- approved (2026-12-25). The wording of seven sentences in `saving.md` (SV1.3, SV1.7, SV2.3, SV3.1, SV3.5, SV4.3, SV4.6) and of SV4.2, and both
  updates of the rulebook page: approved by the owner (2026-12-24 and 2026-12-25).
- approved (2026-12-25). Q149.11 and Q149.12: the vote, continuing and leaving are sent to the site with the room's code, not over the room's
  connection; guests of one match deleted by the same daily run leave it at the same moment, so nobody wins a match they
  all leave. Option: the room's connection; one after another. Shows up nowhere by itself.
- approved (2026-12-25). Q149.25: the simulated matches call a close vote about once in 20 turns, and `alarm-writes-per-turn` measures 1.15 of 2 with
  them. Players who call a vote in every turn would bring it to about 3. Option: a higher rate in the simulator. Shows up in the
  harness report.
- approved (2026-12-25). Protected (WF-04), the simulator in `tools/simulator/` (R2): matches are closed by vote, loaded from their save and
  continued, votes are refused or run out, players also leave closed matches, and the alarm changes of all of it count; a
  phase-end run fails when none of it happened. Needed for the budgets and invariants to cover saved games; no
  check is weaker and no match is added.
- approved (2026-12-25). Protected (WF-04), the harness's site driver in `tools/harness/` (R5): the real time a clock or time bank may differ by
  counts from the moment a continued match went on, not from the start of the scenario. Needed because the wider allowance
  could hide missing free time on a slow run; the check is stricter.
- approved (2026-12-25). Q149.24 (SV4.4, SV4.5): a player whose account was deleted during a match before this phase leaves that match as soon as its
  room is next used, so the last player with an account wins it. A saved game with one player left cannot be continued; it
  ends. Option: the deleted player stays in the match as away. Shows up in matches that were running at the deploy.
- approved (2026-12-25). Q149.23 (spec UI2.1): the close vote shows as a card at the top of the stats panel or in an open window; "Close match" calls
  it at once, "Leave match" asks first. A player who left sees no votes, and the chat opens for them. A failed vote ends without a
  message. Option: a question before the vote; a message after it. Shows up on the game screen.
- approved (2026-12-25). Q149.22: the lobby shows the saved games above the public rooms, and offers to leave one once creating or joining is
  refused for the limit of 3. After a match closed, a player who was not connected reads both possible causes. Option: the
  list below "Join a room"; the server sends the cause. Shows up in the lobby.
- approved (2026-12-25). Q149.3 (**hard to undo**): a change to the live database adds columns and an index for saved games (when a
  match was closed, its round, each player's victory points). It only adds; running matches go on. Option:
  ask every room for its saved game each time the lobby opens. Shows up nowhere by itself. **Going back to the previous
  version needs one more command** ("Going back" below); saved games are then hidden until the next deploy, not lost.
- approved (2026-12-25). Q149.4 (**hard to undo**): the saved form of a match gains fields for closing, continuing and leaving. A match
  saved before reads as one that was never closed or left, so no running match is lost. Option: raise the
  save version, which closes every running match at the deploy.
- approved (2026-12-25). Q149.1 (protected, WF-04; TE-04: moves requirements to a later phase): `harness/required.yaml` gives six
  scenarios phase 14, because they check match records or the daily counts, which are built there. Server
  tests cover their other parts now. Option: build match records and daily counts now. Shows up in the
  harness report.
- approved (2026-12-25). Q149.2 (WF-05): two scenarios contradicted the spec and change: a saved game with an impossible room code
  (AC1.3), and the wait after which a continued choice uses the time bank (TL4.3), 12 seconds instead of 7.
- approved (2026-12-25). Q149.5 (spec SV3.5): a continued player gets the free time again and keeps what was left of the first.
  Option: the new free time replaces the rest of the first. Shows up in the turn clock after continuing.
- approved (2026-12-25). Q149.6 (spec SV1.3): a player asked who goes away can still answer when back, one who leaves the match is no
  longer asked, and the vote ends when its caller leaves. Option: going away counts as yes.
- approved (2026-12-25). Q149.7 (spec SV2.3, SV3.1): the room of a saved game can also be joined with its code by its players, and a
  saved game is not deleted while a player waits in it. Option: from the list only.
- approved (2026-12-25). Q149.8 (spec SV4.3, SV4.6): the attack of a player who leaves is called off when the attacked unit still has
  to escape, and a player who left can go straight to another room. Option: the attack goes on.
- approved (2026-12-25). Q149.9 (spec RM10.1): test matches can be closed, continued and left; bots do not keep one open, and it ends
  when no person is left. Option: delete a test match instead of closing it.
- approved (2026-12-25). Q149.10: a room closed because its save is outdated keeps only its replay records, until their 30 days are
  over. Rooms closed that way before this phase keep their small remains. Option: search for them by hand.
- approved (2026-12-25). Q149.13: no index of unfinished matches by room, which would break the budget for a match start, and the 5 minutes
  away follow the match's clock scale (1 on the live site). Option: the index. Shows up nowhere by itself.
- approved (2026-12-25). Q149.14 (TL4.3, TL2.2): free time given again that a choice of another player interrupts goes on after it. Option:
  it is lost. Shows up in the turn clock after continuing.
- approved (2026-12-25). Q149.15 (SV1.3, SV1.4): an answer to a close vote is final, and a vote that closed the match still counts as its caller's
  vote of that round after continuing. Option: a yes can become a no; the vote is forgotten when the match closes.
- approved (2026-12-25). Q149.16 (SV3.1, RM5.1): players still in the match keep reading its chat while they are not back yet, and the room of a
  saved game has no owner and shows as private. Option: the chat starts when they rejoin. Shows up in the waiting room.
- approved (2026-12-25). Q149.17 (SV2.1): the saved games list starts with the match closed last, shows saved test matches too, and gives names
  and icons as they were when the players joined. Option: names as they are now. Shows up in the lobby (5.1).
- approved (2026-12-25). Q149.18 (SV2.3): one daily run deletes at most 100 expired saved games, the oldest first. Option: no limit. Shows up nowhere
  by itself.
- approved (2026-12-25). Q149.19 (SV4.2, SV4.3, TB4.3): with its pieces and cards, a tribe that leaves loses its Food, resources, Action,
  Influence, Strength and age, and no longer counts as a rival for the strongest tribe; its victory points stay. A unit the
  attacked tribe must lose is still lost when the attack is called off. Option: it keeps them. Shows up in the tribes
  panel (5.2). SV4.2 says it since 2026-12-25; the owner approved the sentence and the rulebook page.
- approved (2026-12-25). Q149.20 (SV1.3, SV3.3, RM10.1): a close vote passes when everyone still asked said yes, also when nobody asked is left;
  players waiting to continue are asked anew when someone leaves the match; a test match ends without a winner when its
  last person leaves. Option: an earlier yes stays; the last bot wins. Shows up in the vote and the waiting room.
- approved (2026-12-25). Q149.20 (WF-05): the scenario "A player who left their running match shows as online" also lists the two players still
  in the match, who have the site open. Option: none, AC3.1 asks for it.
- approved (2026-12-25). Q149.21 (SV4.5, AC1.14 to AC1.16): a guest is logged out and an account deleted only once every match took the leaving;
  otherwise the player is told to try again, and the daily run tries the next day. One daily run leaves at most 100
  matches. Others in a match keep seeing a deleted player's old name there. Option: delete at once and leave later.
  Shows up when logging out as a guest or deleting an account.
- approved (2026-12-25). Q149.21 (WF-05): two scenarios of `accounts.yaml` say in given that the match has 3 players, so that Ann has seat 1; what
  they expect is unchanged. Option: none, the seats were random.
- approved (2026-12-25). Protected (WF-04), the harness's site driver in `tools/harness/` (4.2): the step `leave_match`, and `card_row` in given for
  a match on the site. Needed for the scenarios of leaving; no check is weaker.
- approved (2026-12-25). Invariant (WF-05) `game-ends-with-the-age-6-deck` (4.1): a match also ends when fewer than 2 players are still in it
  (SV4.4). Option: none, SV4.4 asks for it.
- approved (2026-12-25). Protected (WF-04), the simulator in `tools/simulator/` (4.1): players leave at random in the random matches, the end of a
  match by leaving is checked, the turn must belong to a player who has not left, and a phase-end run fails when
  nobody left. Needed for the invariants to cover leaving; no check is weaker.
- approved (2026-12-25). Protected (WF-04), the harness's site driver in `tools/harness/` (4.1): `left` in given makes the player leave the given
  match through the engine, and `left` in then shows the real value, where it was always "no". Needed for "A player who
  left the match is not waited for when it is continued"; no check is weaker.
- approved (2026-12-25). Protected (WF-04), the harness's site driver in `tools/harness/` (2.2): it answers match records and match histories with
  "none", since phase 14 builds them, and fails as soon as the database has a table for them. Needed for the scenarios of
  SV2.3; until 14 their "no match record" proves nothing by itself. It also accepts the time of day in given when it is the
  usual noon, and a given saved game counts as closed at the moment the scenario begins; no check is weaker.
- approved (2026-12-25). Protected (WF-04), the harness's site driver in `tools/harness/` (2.1): the saved games of a logged-in player are checked
  in what the site sends that player instead of in the database, and given may hold an ended room beside 3 saved games,
  which the limit otherwise keeps the driver from making. Needed for the scenarios of SV2.1 and SV2.2; no check is weaker.
- approved (2026-12-25). Protected (WF-04), the harness's site driver in `tools/harness/` (3.2): the step `continue_game`, the chat of a given
  saved game, the free time given again in the turn's clock, and a time bank checked like the clock, allowing only the
  real time the scenario has run. Needed for the scenarios of continuing; the time bank's allowance was exact before,
  and no scenario on the site used it.
- approved (2026-12-25). Protected (WF-04), the harness's site driver in `tools/harness/` (1.2): it calls and answers close votes, takes the players
  away, the clock and a waiting choice of a given match, and checks the turn's clock, allowing only the real time
  the scenario has run. Needed for the scenarios of the vote; no check is weaker.
- approved (2026-12-25). Protected (WF-04), the harness's site driver in `tools/harness/` (1.1): `wait` also moves the clocks of a running
  match and connects its players again, a saved game in given is a real closed match, and `saved_games` and the
  players of a saved game are checked. Needed to run the scenarios of closing; no check is weaker.

### Going back

Only for when the new version must be taken off the live site after the deploy (D1-03). Tried on a local site
(2026-12-25, R3): this phase's version made the matches, the previous version ran on the same data with migration
`0010`, step 2 ran on its database, and this phase's version then ran again. Step 1 cannot be tried before the deploy.

1. `npx wrangler rollback`. It is not refused: this phase changes no Durable Object class.
2. At once after it, and only once:

   ```bash
   npx wrangler d1 execute dawn-of-man --remote --command "UPDATE rooms SET state = 'saved', players = '[]', accepted = '[]', asked_at = NULL WHERE closed_at IS NOT NULL; UPDATE rooms SET players = (SELECT json_group_array(json(place.value) ORDER BY place.key) FROM json_each(rooms.players) AS place WHERE place.value ->> 'account' LIKE 'bot-%' OR EXISTS (SELECT 1 FROM unfinished_matches WHERE account_id = place.value ->> 'account' AND room_id = rooms.id)) WHERE state = 'running' AND accepted = '[]'; UPDATE accounts SET room_id = NULL WHERE room_id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM rooms, json_each(rooms.players) AS place WHERE rooms.id = accounts.room_id AND place.value ->> 'account' = accounts.id);"
   ```

   It turns every match that is being continued back into a saved game, and takes the players who left a running
   match out of its room. Without it the previous version takes a match being continued for a new waiting room: a
   stranger with the code can join it, and it is deleted when its players leave. A player who left a running match
   would be stuck in it.

What happens while the previous version is live:

- **Saved games** are kept but not shown, and cannot be continued or left. They still count toward the limit of 3,
  so a player with 3 of them cannot create or join a room. Joining with the code of a saved game gives an error.
  None is deleted for its age.
- **Matches being continued** become saved games again; their players find themselves in the lobby.
- **Running matches** go on, without votes, leaving, or closing when everyone is away. In a match that a player
  left, the empty tribe gets turns again, which run out by time.
- **Waiting rooms and rooms of ended matches** go on as they are.

What the next deploy of the new version finds:

- Saved games are listed again and can be continued. A player who was waiting in one at the rollback can be refused
  the first time they press "Continue"; the second time works.
- Accounts deleted during the rollback are caught: a room checks for them once each time it wakes with a match, and
  they then leave it.
- A match that everyone was away from at the rollback closes as soon as its room wakes, even if it was played since. It
  is then a saved game with nothing lost, and can be continued.
- **Matches that a player left before the rollback and that were played on during it need a fix first.** The previous
  version drops the note that the tribe has left. The new version then waits for that tribe's turns, and the last
  real player does not win. That deploy must make every seat without a row in `unfinished_matches` leave again, as
  `DeletedPlayers.ts` does for deleted accounts (test matches need the migration below first).
- It needs a new migration that repeats the last statement of `0010`: test matches started by the previous version
  have no `unfinished_matches` rows.

## Waiting for the owner

- [x] **The go-ahead to publish the rulebook page again** (claude.ai, "Dawn of Man rules"). Given and done 2026-12-24:
  the sentences are in `saving.md` and the page is version 1798135591-8871. As it was asked: The page shows
  `saving.md`, and guests from outside can open it, so Claude does not publish it without the owner's word. The
  sentences below are decided (Q149) and not yet in `saving.md`: the check fails as soon as the spec and the published
  page differ. Needed before item 1.2 is built; 1.1, 6 and 3.1 can go on without it. Step for the owner: say
  "publish the rulebook page". Claude then adds the sentences, runs `npm run rulebook`, publishes `index.html` and
  records version and hash in `docs/rulebook/published.json`. Check: `npm run harness:check` passes with the
  sentences in `saving.md`. The live page was still the recorded version 1797969665-3f95 on 2026-12-24.
  - SV1.3, at the end: "A player who goes away after being asked can still answer when they are back. A player who
    leaves the match is no longer asked; if the player who called the vote leaves it, the vote ends."
  - SV1.7: "every player still in it" in place of "every player in it".
  - SV2.3, at the end: "While a player waits in its room to continue it, it is not deleted."
  - SV3.1: "a waiting room that only the players still in the match can join, from their list or with its code; RM2.1
    applies. Its size is the number of players still in the match."
  - SV3.5, at the end: "While that runs, the clock stands still; after it, the clock goes on with any free time the
    player had left when the match closed."
  - SV4.3, at the end: "An attack of theirs that still waits for an escape is called off, and the attacked unit stays
    where it is."
  - SV4.6: "which takes them out of the room, as joining another room does (RM2.2)."

Not needed to go on: the two settings of the owner's computer named in phase 12 (exceptions in Avast for local
connections, and the port range) are still worth making. The port range is unchanged (checked 2026-12-24). Without them local checks fail
at random now and then.

## Progress

Written by the starter (2026-12-24).

For every builder: read Q149 (`open-questions.md`) first; it settles this phase's open points. Its sentences for
`saving.md` wait for the owner (Waiting for the owner): do not start 1.2 or a later item in the order before they are in the spec. The rules are
`harness/spec/saving.md` and TL4 of `time.md`; the reason codes are in `harness/HARNESS.md`, and those missing in
`src/shared/REASON_CODES.ts` (`vote_open`, `vote_limit`, `not_a_player`) also need a text in
`src/client/REASON_TEXTS.ts`.
- **How it fits together.** Closing, continuing and leaving are engine actions with a `receivedAt`, applied by
  `apply` and written to the action log with `server:` ids, as time-outs are (`makeDueTimeOuts.ts`), so a replay
  stays exact (RM6.1). A browser can never send them as game messages. The room's Durable Object decides first and
  saves; D1 follows, and the alarm tries again when D1 was away, as `noteMatchEnd.ts` does (MP-03).
- **States.** `rooms.state` gets `saved`. While a saved game is being continued its row is `waiting` with
  `closed_at` set; everything that treats a `waiting` room as new must look at `closed_at`: the public list, the
  size, leaving, `findReplayRoom.ts` and the statements that delete an empty room (it goes back to `saved`).
  A row in `unfinished_matches` means "still in this match", running or saved.
- **Code to reuse:** `src/server/`: `LiveMatch.ts` (`start`, `keep`, alarms), `RoomRowFollower.ts` (286 of 300 lines:
  put new work beside it), `matchStageOf.ts`, `finishStart.ts`, `acceptStart.ts`, `leaveUnlessPlaying.ts`,
  `removeWithRejoinWait.ts`, `freeClosedRoom.ts`, `keepAbsences.ts`, `currentRematchQuestion.ts` (a question kept in
  the room), `handleSiteIntent.ts`; `src/rules/`: `stopTurnClock.ts`, `withClocksSettled.ts`, `clockViewOf.ts`,
  `timeOutChoice.ts`, `continueEndOfTurn.ts` (`passTurn`).
- **`PROTOCOL_VERSION`** rises to 13 once in this phase, with the first change of a message (AR-10).
  **`SAVE_SCHEMA_VERSION` stays 8** (Q149.4): new fields of the state get a default when an older save is read,
  with a test that loads a save without them. If it must rise after all, item 6 has to be done first.
- **One migration** (`0010`, item 1.1) until it is deployed; it only adds (D1-02).
- **Costs:** at most 2 rows per accepted action (DO-03), one alarm (DO-04), 10 D1 rows when a match continues, 100
  read for the lobby. The full check has about 1.5 of its 5 minutes left.
- **The site driver** (`tools/harness/`), `harness/required.yaml`, `playwright.config.ts` and `vitest.config.ts` are
  protected (WF-04): each change gets its line under For the owner's approval.
- Every new message is tested as a hostile client would send it (MP-10, AC-04).

Order: 1.1, 6, 3.1, 1.2, 3.2, 2.1, 2.2, 4.1, 4.2, 4.3, 5.1, 5.2, 5.3. 6 and 3.1 are small and may go to one
helper. 3.2 needs 3.1; 2.1 needs 3.2; 4.2 needs 4.1 and 3.2; 4.3 needs 4.2; 5.1 needs 2.1; 5.2 needs 1.2 and 4.2.

- [x] **1.1 Closing a match, first after 5 minutes away** (large). SV1.6, SV1.7, TL4.2, Q149.3, Q149.4. The engine
  action that closes: the clocks stop with the time used so far, of a turn and of a choice (the state keeps the
  choice's used time; today only `choiceClockStartedAt`), and nothing else changes. The room notes in its own
  storage, in a column ending in `_at`, when the last person still in the match went away (one write; bots do not
  count, `awaySeatsOf.ts`), also when it wakes and finds everyone away, and forgets it when one is back. The one
  alarm is the earlier of that plus 5 minutes and the next deadline. Time-outs due before the 5 minutes end are made
  first; the match closes as of that moment, also when the alarm comes late, unless a time-out ended it. Then D1:
  `saved`, `closed_at`, the round, each player's points, `match_players`, no player in the room and `room_id`
  empty; connections close with a code of their own, and the browser shows the lobby and why. The migration also
  gives running test rooms their `unfinished_matches` rows, and an index by room; test rooms do not count toward
  the 3 (Q149.9). `match_players` is written at the start from now on, since players can leave. The stage of a
  closed match is neither `running` nor `over`: check every use of `MatchStage`. Scenarios: the four of TL4.2 in
  `closing.yaml`. The driver: `wait` must move the clocks inside the saved state of a running match (then restart
  the room, as `giveMatch.ts` does); a given `saved` room needs a real closed match in its Durable Object
  (`seedSavedRoom.ts` writes only the row); `accounts.saved_games` in then counts closed matches only; the players
  of a `saved` room in then are those still in the match. Until 3.2 nobody can continue a saved game.
  - Done (2026-12-24). Differs: no index by room (Q149.13); `FORGET_UNFINISHED_MATCH` finds the rows through
    `match_players` instead, so it works for a saved room too. The close code is `MATCH_CLOSED_CODE` 4006.
    `PROTOCOL_VERSION` is still 12: no message changed; 1.2 raises it.
  - For later items: `makeClosing(room, at)` closes (`LiveMatch.close` is private, for 1.2 to open);
    `catchUp` makes time-outs and the closing that are due; `EveryoneAway` keeps the 5 minutes, and 3.2 must let it
    notice the players again when a match continues; `matchStageOf` is `closed` while the state's `closedAt` is set.
    `apply` throws for every action on a closed match, so 3.1 and 4.1 let theirs through first.
    `choiceClockUsedMs` is written at closing but not read: 3.1 must use it in `choiceDeadlineOf`, `clockViewOf`
    and the bank, and set it to 0 for a new choice. For a saved room the follower does not send the room or note
    chat players, so everyone stays "here" in the chat. In `StoredRoom` the state can be `saved`; `isOpenRoom`
    narrows it. A given saved room with fewer players than its size cannot start yet (4.1).
- [x] **6 Emptying outdated rooms** (small). AR-09, DO-06, RM6.2, Q149.10. `closeOutdatedRoom.ts` frees the players and
  the row as now, then deletes the match, its log and the chat, keeps `match_replays`, and sets the alarm to
  `nextReplayExpiryOf`; the alarm deletes expired records with their `replays` rows and empties the storage with
  the last one. Today `Room.followRow` does nothing in a closed room, so its alarm does nothing either.
  `freeClosedRoom.ts` finds the `unfinished_matches` rows through the players in the room, and a saved game has
  none there: remove them by room. Server tests with an older `schema_version`, for a running, an ended and a saved
  room, with and without records, and with D1 away once.
  - Done (2026-12-24). Differs: the `unfinished_matches` rows of a saved game were already found through `match_players`
    since 1.1, so nothing changed there. Once freed and without its match, the room is an ordinary room without a row
    and `RoomRowFollower` empties it. When D1 is away it tries again after a minute (`RETRY_PAUSE_MS.ts`). The test in
    `Room.test.ts` that expected the log of the outdated running match to stay now expects it gone (Q149.10).
  - For later items: a saved game has no alarm, so an outdated one is emptied only when something calls its room. 3.2
    and 2.2 call it, but the call then finds the row gone: answer `room_not_found`, and do not fail the daily run.
- [x] **3.1 The clock of a continued match** (small; engine only). SV3.5, TL4.3, Q149.5. The engine action that
  continues: the free time runs again first (75 seconds, 165 in round 1, 5 for a choice; scaled), then the clock
  goes on where it stopped with the free time that was left. During it neither the clock nor the bank moves, the
  deadline is that much later, and ending the turn adds only the first free time's rest to the bank. `ClockView`
  must stay right for the screen (`liveTimeBankMsOf.ts`). Closing again during that free time gives it in full
  again. Engine tests here; the five scenarios of TL4.3 run with 3.2.
  - Done (2026-12-24). The state gains `turnFreeAgainMs`, the free time given again that is left (0 when an older save is
    read). Differs: closing now takes a choice's time after its 5 free seconds from the time bank, as it does for a
    turn, so the screen's time bank is right after continuing; the test of 1.1 for closing in a choice expects that.
    The rest of the free time is kept while a choice interrupts the turn (Q149.14).
  - For later items: the action is `continue_match` with `by` (`state.turn`, as for closing) and `receivedAt`, for a closed
    match only; `apply` throws for a running one, so 3.2 checks `stage()` first. After continuing during a choice,
    `choiceClockStartedAt` lies 5 seconds ahead. For 4.1: `continue_match` passes the closed check in `apply`; leaving
    needs the same.
- [x] **1.2 The close vote** (large; needs the sentences in `saving.md`, Waiting for the owner). SV1.1 to SV1.5, Q149.6, Q149.11. `call_close_vote` and `answer_close_vote` as site
  intents with the room's `code`, handed to the room. One vote in the room's storage: who called it, the round, when,
  who was asked, who said yes; a caller's vote of this round stays noted after it ended. Nobody else connected:
  closes at once. Order of refusals: `not_a_player`, `vote_open`, `vote_limit`; for an answer `no_question_open`.
  The alarm also covers the vote's minute. `RoomView` gets the vote (caller, asked, yes, when it ends, whether the
  viewer still has to answer), sent to everyone in the room. Bots say yes at once. `RoomRowFollower.readRow` stops
  early for a running match, so see that the change reaches everyone. The other 14 scenarios of `closing.yaml`;
  the driver: both steps, and `match.away`, `clock`, `pending` and `players` in given.
  - Done (2026-12-24, Q149.15). `PROTOCOL_VERSION` is 13. Differs: the simulator calls no votes, so its
    `alarm-writes-per-turn` does not include them; a vote moves the alarm at most twice, and only when its minute ends
    before the next deadline.
  - For later items: `CloseVotes` keeps the vote in the room's table `close_vote` and `LiveMatch.close` ends it. The
    first vote of a match also creates the table (3 rows once, then 1 per call or answer). 3.2: its callers stay
    noted for the round when a match continues. 4.1 and 4.2: a player who leaves must be taken out of `asked` and
    `accepted`, which can complete the vote, and the caller leaving ends it (SV1.3); `takeCloseVote` and
    `connectedOthers` in `LiveMatch.ts` go by the seats of the match and must skip players who left. 5.2:
    `RoomView.closeVote` has `calledBy`, `askedCount`, `yesCount`, `endsAt`, `mustAnswer`; only the room's connection
    carries it (it is null in a `site_view`), and `RoomSteps.ts` still needs the two steps. In given, `pending` is
    only `lose_unit`.
- [x] **3.2 Continuing on the server** (large). SV3.1, SV3.3, SV3.4, SV3.5, RM2.1, Q149.7. `continue_game` with `code`:
  the first player makes the row `waiting`, others join it; `joinRoom.ts` does the same for a code of a saved game.
  Not a player still in the match: `room_not_found`. Then `already_busy` and `rejoin_wait`; the limit of 3 does not
  apply, as the game counts already. The size is the number still in the match and cannot be changed
  (`not_room_owner`). The start question, declining, the 10 seconds and the 2 minutes are those of a new room; an
  empty room goes back to `saved` with its `closed_at` unchanged, and its rejoin waits stay. The last yes makes the row
  `running`, and `finishStart` continues the match instead of making one; seats stay. The scenarios of SV3 in
  `saved-games.yaml` except the two moved to 14, "A player waiting to continue a saved game cannot join another room"
  (rooms), "The chat of a saved game is kept and goes on when it continues" (chat; `chat` of a given saved room) and
  "A player continuing a saved game sees the waiting room" (screens). "A player who left the match is not waited
  for" needs `left` in given: do it here if 4.1's field is simple to add, else leave it for 4.1. Budget
  `d1-rows-written-per-match-start` in a server test for continuing too.
  - Done (2026-12-24, Q149.16). All scenarios named above run and pass, the five of TL4.3 included, but "A player who left
    the match is not waited for", which waits for `left` in given (4.1). A server test covers it by removing the player's
    `unfinished_matches` row. Differs: `accepted` holds the bots from the moment a test match's room opens.
  - For later items: `isContinuing(room)` tells a saved game's waiting room from a new one; `isSavedGameOf` says whether a
    player may continue it. The size counts the `unfinished_matches` rows (and bots) each time a player enters
    (`enterSavedGame.ts`), so 4.2 must set it again when a player leaves while others wait. The room's storage table
    `away_players` exists only while the room waits: it tells `LiveMatch.start` that a closed match may go on, and the
    follower that the room only emptied. 4.1: the "not waited for" scenario needs the driver to remove the row of a
    player given as `left`; 4.2: `chatPlacesOf` must skip players who left the match and the room. 2.1: tell the players
    of `match_players` after `continueGame`, and when `leaveUnlessPlaying` turns a room back to `saved`. 5.1:
    `RoomView.matchPlayers` is filled for a continuing room and empty for a new one; `RoomSteps.ts` has no
    `continue_game` yet.
- [x] **2.1 The saved games list on the server** (large). SV2.1, SV2.2, SV3.2. `SiteView` gets the player's saved games:
  code, players with icons and who left, round, own points (SC1.4, end points included), when closed, who is waiting
  in its room. Read from D1 without waking a room, within `d1-rows-read-per-lobby-load`. When one changes (closed,
  someone waiting or gone, continued, left, deleted) the players concerned hear it on the connection of
  `PlayersOnline`, sent only to their own tabs (MP-02), as `refreshPlayersOnline.ts` does. Names in a room's row are
  those of when a player joined; the list shows them as the rooms do. The scenarios of SV2.1 and SV2.2, and "A guest
  user signs up during a match and keeps their saved games" (accounts).
  - Done (2026-12-24, Q149.17). `SiteView.savedGames` and the message `saved_games` on the connection of `PlayersOnline` have
    the same form (`SavedGameView`), read by `findSavedGames`. A lobby load with 3 saved games of 4 players and a full list
    of public rooms stays within the 100 rows, both readings counted. No rule text changed.
  - For later items: `refreshPlayersOnline(env, accounts)` also sends those players their saved games, so whoever changes
    a list only names the players. `SavedGameNews` in the room does it when the players waiting in it change; closing,
    continuing and `freeClosedRoom` (2.2) do it as well. 4.2: call it for all of `match_players` when a player leaves a
    saved game; `hasLeft` is right once their `unfinished_matches` row is gone. 5.1: `SiteStore` keeps
    `view.savedGames` current; no screen shows it yet.
- [x] **2.2 Deleting expired saved games** (small). SV2.3, RM6.2, DO-06. `runDailyCleanup.ts` finds rooms that are
  `saved` with `closed_at` 60 days back (index of 0010), at most a fixed number a run, and calls each; the room
  itself checks the time, frees row and `unfinished_matches`, and empties its storage, keeping records of earlier
  ended matches for their 30 days. A room that could not be reached stays for the next day. Both scenarios of SV2.3
  and "A saved game that expires is deleted with its replay record" (replays). The driver answers `records` and
  `history` with nothing while no code writes them; 14 must replace that.
  - Done (2026-12-24, Q149.18). Differs: the search is in `deleteExpiredSavedGames.ts`, called by the daily run in `worker.ts`
    right after `runDailyCleanup`, since it needs the rooms and not only the database. The room deletes its row only while
    it is still `saved` and 60 days old, in one database transaction, so a player continuing at that moment keeps the game.
    No rule text changed.
  - For later items: 4.3 shares the 1,000 calls of a daily run with up to 100 saved games and 200 waiting rooms; a game that
    loses its last player in 4.3 is gone before the search. 14: replace `noMatchRecordsYet.ts` and `historyForThen.ts` in
    `tools/harness/`; they fail once a table is named after records or history.
    The site driver takes `now` in given only at its default (noon); the scenarios of 14 just before midnight need more.
- [x] **4.1 Leaving in the engine** (large). SV4.1 to SV4.4, Q149.8, Q149.12. One action for one or more seats that leave
  together, on a running or closed match: waiting choices of theirs at random (`timeOutChoice.ts`), an attack of
  theirs waiting for an escape called off, pieces off the map, held then complete cards to the discards, the turn
  passed without the end-of-turn steps if it was theirs. `passTurn` skips them, a new round and its events included
  when the last seat left. One left: that seat wins; none: no winner, and the match is over. `winnersOf` leaves them
  out at the end of the game. Domestications stay (ST6.1), exhaustion counters stay. The tribe keeps its values from
  the moment before for 14's record (HI1.3), never in a view. `TribeView` gets `hasLeft`; away and "left" exclude
  each other. The game driver and site driver: `left`. The simulator's players also leave and its invariants hold
  (cards conserved); `npx vitest run --project engine --coverage` for the threshold.
  - Done (2026-12-24, Q149.19). The action is `leave_match` with `seats`; the state's tribe has `departure` (null while
    it is in the match, and when an older save is read). "A player who left the match is not waited for when it is
    continued" passes. Differs: a waiting unit loss of a leaver is dropped, since every unit goes; only an escape is
    drawn at random. The simulator leaves only running matches; closed ones are in `leaveMatch.test.ts`.
  - For later items: `makeLeaving(room, seats, at)` in `src/server/` makes the action, after `catchUp`; it throws for a
    seat that has already left (`hasTribeLeft`), so 4.2 checks that first. Its action id names only the seats, as a seat
    leaves once. 4.2: when a closed match ends by leaving, its `closedAt` is null and `matchStageOf` says `over`;
    `winners` is `[]` when nobody is left, which 4.2 and 5.2 (`winnersText.ts`) must handle. `awaySeatsOf`,
    `EveryoneAway` and `connectedOthers` still count those who left. "A player who leaves a running match loses their
    pieces and cards…" also needs `card_row` in the site driver's `MATCH_FIELDS` (`unhandledSiteGivenValues.ts`).
    5.2: `TribeView.hasLeft` is sent, never together with `isAway`; no screen shows it yet. 14: the values for the
    record are in `departure`, with `leftAt` for the order of places; `endPointsOf({ ...tribe, ...departure })` gives
    the points of SC1.2.
- [x] **4.2 Leaving a match on the server** (large). SV4.1, SV4.4, SV4.6, RM5.2, AC3.2. `leave_match` with `code` as a site
  intent: `room_not_found` for no match of the player's, `not_a_player` once left. Running: the room applies it, D1
  removes their `unfinished_matches` row, and they stay in the room with the chat. `leave_room` and joining another
  room then work for them while the match runs (`IS_FREE_TO_JOIN.ts`, `leaveUnlessPlaying.ts`), they show as online
  (`findOnlinePlayer.ts`), and they no longer count for being away or for a vote. Closing sends them to the lobby
  without a saved game. Saved: off the list, the size of its waiting room shrinks, which can open or end the start
  question; the last one left wins, and the room ends with those in it or is deleted when nobody is, its replay kept
  30 days. Test rooms end when no person is left. A repeated or half-done leaving settles itself. All scenarios of
  `leaving.yaml` that stay in 13 except those of 4.3; "A player who left the match and its room…" (chat), "The 24
  hours of the room start again when a rematch ends" (after the match), "A player who left their running match shows
  as online", "Players in the room of an ended match see the end-of-match screen" (screens). Server tests for the
  scenarios moved to 14.
  - `RoomRowFollower.ts` is exactly at its limit of 300 lines: new server work goes beside it.
  - Done (2026-12-24, Q149.20). Of `leaving.yaml` only the scenarios of 4.3 and 14 still fail; the two of 14 that 4.2 covers
    fail only on the match record, and server tests cover the rest of them. The engine tests alone pass the coverage
    thresholds of `src/rules/` (branches 90.84%), checked for 4.1. No rule text and no message but the new
    `leave_match` changed.
  - For later items: `Room.leaveMatch(accounts)` takes several accounts that leave together, for 4.3; it answers null once
    they are out, `not_saved` when the room has no match yet. The room keeps whom the database has not noted in its table
    `leavers_to_note` and tries again at its next alarm, so 4.3 must see that their `unfinished_matches` rows are gone
    before it deletes an account. A row in `unfinished_matches` decides whether a player in a running room is still
    playing (`hasUnfinishedMatch`, `IS_FREE_TO_JOIN`, `leaveUnlessPlaying`). A saved game that ends goes from `saved` or
    `waiting` to `ended`, and its room is deleted when no person is in it (`noteMatchEnd`). 5.1 and 5.2: the site message
    is `leave_match` with `code`. 5.2: `RoomView.matchPlayers` of a running match keeps all seats, `players` only those
    still in the room; a player who left still gets `state: "running"`, so their own tribe's `hasLeft` tells the screen;
    `winners` is `[]` after a test match its person left. Who left is sent to the lobby with close code 4002, not 4006.
- [x] **4.3 What else counts as leaving** (large). SV4.5, AC1.14 to AC1.16. Logging out as a guest, deleting an account and
  the daily cleanup of unused guests leave every match first, running and saved, then do what they do now
  (`logOut.ts`, `deleteAccounts.ts`, `runDailyCleanup.ts`). In the cleanup, all players of one match who go the same
  day leave it together, else the last of them would win it; a bounded number a run, within the calls the Free plan
  allows one run (look it up, CF-03). An account is deleted only when its matches took the leaving; a match must never
  wait for a deleted account. "A guest user who logs out leaves their match and cannot log back in" and "Deleting an
  account leaves its running match and the room it is waiting in" (accounts), "A match nobody is left in ends without
  a winner or a match record", "A registered user who logs out keeps their seat"; server tests for the two moved to 14.
  - Done (2026-12-24, Q149.21). `leaveEveryMatch(env, accounts)` asks each room once for all who leave it;
    `onlyWithoutMatch` keeps an account that still has an unfinished match from being deleted or logged out. The two
    scenarios moved to 14 are covered by `leaveEveryMatch.test.ts` but for the match record. No rule text and no message
    changed.
  - For later items: 5.1 and 5.2: `log_out` of a guest and `delete_account` can be refused with `not_saved`; the player is
    still logged in then. A tab of theirs in the waiting room of a saved game closes with 4002, all others with 4001.
    14: a scenario whose `then` names seats needs a `match` in given, else the seats are random ("When only one player is
    left the match ends and that player wins" has none).
- [x] **5.1 The lobby and the waiting room** (large). SV2.1, SV2.2, SV3, UI3.1, D12. The saved games below "Join a room", with
  who is waiting, "Continue" and "Leave match" with a question first; the offer to leave one when the player has 3;
  the waiting room of a saved game (who is still missing, no size, no public or private); the notice in the lobby
  after a match closed, and why. Everything by keyboard at every size.
  - Done (2026-12-24, Q149.22). Differs: the saved games stand above the public rooms, where there is room for them at
    1280x720. `e2e/savedGames.spec.ts` has the screens with the longest names, and a real match closed and continued by
    one player.
  - For later items: 5.2: `LeaveMatchQuestion.tsx` is the question before leaving for good (it needs a positioned layer, as in
    `SavedGameList.tsx`); `RoomSteps.ts` has `leaveMatch` and `continueGame`. The notice after closing comes from
    `MatchBeingClosed.ts`: it needs the votes to be sent through `SiteStore.runStep`, as `RoomSteps` does, so that a player
    who closes a match alone is told so. 5.3: `e2e/closeMatchAlone.ts` closes a match without the menu, and can go once the
    menu does it; `e2e/showSavedGames.ts` shows made-up saved games.
- [x] **5.2 The vote, leaving and who has left** (large). UI2.10, UI2.4, SV1.5, SV4.6, D12. In the game menu: "Close match"
  and "Leave match", the latter with a question that says it is for good. The vote on the game screen, also seen
  inside an open window: who called it, how many of those asked said yes, the seconds left, yes and no. The mark of a
  tribe that has left; the screen of a player who left, with the chat and "Back to lobby"; the end of the match after
  leaving. What the design lacks goes into `screens.md` (FE-01). `RoomSteps.ts`, `QuestionTimeLeft.tsx`,
  `EndOfMatch.tsx` (`playersWhoLeft.ts`) and `LeaveEndedRoom.tsx` are there to reuse. Look at one, two and three
  players left.
  - Done (2026-12-24, Q149.23). `e2e/closeVoteAndLeaving.spec.ts` has the screens: a real vote answered no, a refused second vote and a
    real leaving with 2 players, and made-up messages for 4 tribes, the player who left and no winner. No message changed.
  - For later items: 5.3: the vote is the region "Close the match?" with "Yes, close it" and "No, play on"; the player who left has the
    region "You left the match". `e2e/changeMatchOn.ts` changes the match and room a window is sent, `withFourTribes.ts` makes
    4 tribes. `closeMatchAlone.ts` can become a press on "Close match". The finisher takes the screenshots of this spec file.
- [x] **5.3 The browser tests** (large). The exit criterion: close a match by vote, continue it in fresh windows and play on
  from the same turn and clock. SV1.5 with 3 windows and SV3.2 with the other player's list, as
  `coverage-exceptions.yaml` promises; leaving a match until the last one wins; everyone gone, on the scaled-clock
  server if the 5 minutes are scaled there. Leak check of the new messages. `import { test } from "./test"` (FE-14).
  - Done (2026-12-24). `e2e/continueSavedGame.spec.ts`, with 3 players: a vote every player sees closes the match, fresh windows
    show who waits, and the match goes on in the same turn with its map, tribes and clock; and a player leaves in their own
    turn, the others play on, and the last one left wins. Both check for leaks. `e2e/everyoneAway.spec.ts`: 5 minutes away on
    the scaled clock (15 seconds). `closeMatchAlone.ts` is gone; `savedGames.spec.ts` closes the match from the menu.
  - Found and fixed: after a vote, only the player whose answer closed the match read that the players had voted; the others read
    "by a vote or because every player was away" (`MatchBeingClosed.ts`, with a test).
  - For later items: the new tests add about 45 seconds per screen size to GitHub's browser tests. "Fresh windows" are new
    browser contexts with the player's stored login (`freshWindow.ts`).

### Finish

Weekly usage at start: 65% shown (this week allows twice the usual usage; phase 12's end figure). At the end: 78%
shown, so the 13 points count as 26 in the statistics, doubled as in phases 09, 11 and 12.

Finisher results (2026-12-25):
- `harness/required.yaml`: the phase's entries carry phase 13; `npm run harness:check`: 697 scenarios, 25
  invariants and 17 budgets required now, 812 scenarios in all, 0 problems.
- `npm run check` passed locally in 4.28 minutes (limit 5; 1624 tests). `npm run harness:phase-end` passed.
- Branch check: GitHub run 51673532769 on 15d6a4f **failed**. The `check` job passed (`npm run check` 4.88
  minutes; engine coverage: statements 97.38%, branches 90.94% (threshold 90%), functions 99.36%, lines
  97.2%). The three browser jobs each passed 52 tests and failed 1 (F1). Not rerun: a wrong result, not a
  time-out.
- Screenshots retaken locally, two workers, all three sizes, with the specs of the screens this phase
  touches (the two new ones, first path, public rooms, waiting room, end of match, chat, tribe boards,
  account settings): 63 of 63 tests passed, none rerun.
- `docs/enforcement.md`: no new check, so unchanged.

Finding:

- F1: `e2e/clickTargets.spec.ts` "everything a player clicks is at least 24 by 24 pixels at 1280x720" fails at
  all three sizes: `e2e/closeGameWindow.ts` looks for a button named "Close" in the dialog, and the game
  menu now also has "Close match", which the name matches too (strict mode violation).
  - Fixed (2026-12-25): `closeGameWindow.ts` matches "Close" exactly. The other browser tests' names were checked: none also
    finds "Close match" or "Leave match". The click targets, test room, first path, discovery cards, tribe boards and unit
    actions tests pass locally at all three sizes (24 of 24).

#### Review findings (phase reviewer, 2026-12-25, on 199b2dc)

Verdict: ready after fixes. Answered: the D1 queries stay bounded; the new saved fields load in older saves; a replay of a closed, continued and left match is exact.

- [x] **R1 (blocker) Continuing a saved game with a deleted account in it locks the player out.** SV3.1, SV4.4, SV4.5. `src/server/enterSavedGame.ts:21` sets the room's size with `COUNT_STILL_PLAYING`. An account deleted during a match before this phase lost its `unfinished_matches` row by cascade while its seat stayed in the match. When such a 2-player match closes and the other player continues it, the size becomes 1; `ROOM_ROW_SCHEMA.ts:13` accepts only 2 to 4, so every later read of the row throws: the lobby, `leave_match` and `leave_room` fail for that player, the room's alarm retries without end, and the daily expiry never finds the row (it is `waiting`). Verified on a local database up to the throwing read; the rest from the code. Also reachable: a 3-player match with one deleted account once another player leaves; and without any deleted account, a Continue between the two batches `noteMatchLeavers` and `noteMatchEnd`, or a database failure after the first. Related: `leaveRoomMatch.ts:16` counts the deleted account as a person who stays, so it "wins" when the last real player leaves. Fix: (1) the "at least 2 still playing" condition of `SHRINK_WAITING_ROOM` (`noteMatchLeavers.ts`) also in `ENTER_SAVED_GAME`; (2) seats whose account no longer exists leave the match, for example when the room next settles or closes, so the last real player wins; (3) server tests: a 2-player and a 3-player match whose account row was deleted the old way, then closed and continued, and a Continue between the two batches.
  - Fixed (2026-12-25, Q149.24): `IS_STILL_PLAYABLE` (at least 2 still playing) guards both statements that write the count
    as the size; `DeletedPlayers` makes seats without an account leave before the room settles, closes or takes a leaving; a
    refused Continue refreshes the room, which ends a match that has one player. `ROOM_ROW_SCHEMA` reads a size of 1 as 2.
    Every other reader of the size was checked: they go through that schema or skip rooms with a `closed_at`. Tests:
    `deletedPlayers.test.ts`.
- [x] **R2 (should fix) Votes, closing and continuing are not measured, though this file says so.** "Measured from this phase", WF-02, DO-04. The simulator (`tools/simulator/simulateMatch.ts`) only gained leaving, so `alarm-writes-per-turn` and `saved-state-loads` cover none of them. The report shows 1.02 of 2; a vote moves the alarm at most twice, and with one vote per player per round the limit could be passed in theory. Preferred fix: the simulator closes and continues matches now and then and counts a vote's alarm changes, which also covers `replay-is-exact`. Minimum: correct the sentence, add it to Known gaps and For the owner's approval, and a server test that counts the alarm changes of one vote.
  - Fixed (2026-12-25, Q149.25), the preferred way: the simulator uses the room's own `CloseVotes`, `makeClosing`,
    `makeContinuing` and `nextAlarmOf`. Votes draw from their own random numbers, so the bots' play stays as varied as before.
    The session for the budgets has no votes. `npm run check` took 4.4 minutes (4.44 before).
  - For the finisher: a phase-end run needs an attack in a match with every part unlocked, and its 39 such matches make only 1
    (2 before this change). A change that shifts the random play can make `harness:phase-end` fail on that; it is not a
    fault of the rules.
- [x] **R3 (should fix, before the deploy) The way back to the previous version is not written.** Q149.3 promises it, D1-02, D1-03. After `wrangler rollback` the old code's row schema refuses a `saved` room, it does not know `closed_at` and would take a saved game being continued for a new waiting room, and it would load a closed match as a running one with no clock. Fix: a "Going back" section as in phase 12, tried on a local database with 0010 and the previous code; say what happens to saved games.
  - Fixed (2026-12-25): "Going back" above, tried with real matches on a local site in both versions, there and back.
- [x] **R4 (should fix) No test replays a match that was closed, continued and left.** MP-07, RM6.1. `leaveSavedGame.test.ts:78` only checks that the replay's text holds `leave_match`. Fix: a test that replays the exported log of a match closed, continued, closed again and left, and expects exactly the saved state; or R2 the preferred way.
  - Fixed (2026-12-25): a test in `leaveSavedGame.test.ts` replays the exported log of a match closed, continued, closed again
    and left, and expects the saved state; the simulator checks the same for its matches (R2).
- [x] **R5 (suggestion) The time bank allowance is as wide as the whole scenario.** TE-04. `tools/harness/timeBanksForThen.ts:13`; `realMs` counts from `startedAt`, before given is set up. "A continued choice gives 5 seconds of free time again" expects 598; without the free time it would be 593, which passes too when the run takes 5 real seconds. Fix: measure from the moment the match went on, or cap the allowance below 5 seconds.
  - Fixed (2026-12-25): `matchWentOnAt.ts` reads the moment of the latest continuing from the action log, and the allowance counts
    from there.
- [x] **R6 (suggestion) A player who left the match and its room still gets one full view by reconnecting.** MP-02, SV4.6. `Room.ts:129` with `LiveMatch.ts:129` sends the view before the room row is checked. Only open information. Fix: for a seat that has left, check the room row first, as for an ended match.
  - Fixed (2026-12-25): anyone who is not still playing gets the row checked first (`Room.fetch`). Test in `leaveMatch.test.ts`.
- [x] **R7 (suggestion) The server still sends `closeVote` to a player who left.** SV1.5, Q149.23. `roomViewOf.ts:39`, `closeVoteViewOf.ts`. Fix: null for viewers among `match.leavers()`.
  - Fixed (2026-12-25): `RoomRowFollower.sendRoom` sends a player who left no vote. Test in `leaveMatch.test.ts`.
- [x] **R8 (suggestion) A vote whose minute is over can still close the match when its alarm is late.** SV1.3. `CloseVotes.ts:128` (`removeLeavers`) and `isAcceptedByAll`, from `LiveMatch.ts:265`, look only at whether the vote is open. Fix: `endOverdueCloseVote(now)` at the start of `leave`.
  - Fixed (2026-12-25): `LiveMatch.leave` ends an overdue vote first. Test in `leaveMatch.test.ts`.

Groups: fixer A takes R1, R6, R7, R8; fixer B takes R2, R4, R5; fixer C takes R3 and F1.

#### Helper log

| Job | Minutes | Tokens | Tool calls | Result |
|---|---|---|---|---|
| Starter | 11 | 316,858 | 34 | done |
| Builder 1.1 | 27 | 312,941 | 48 | done |
| Builder 6, 3.1 | 12 | 204,329 | 26 | done |
| Builder 1.2 | 19 | 270,289 | 32 | done |
| Builder 3.2 | 20 | 317,074 | 37 | done |
| Builder 2.1 | 33 | 255,813 | 42 | done |
| Builder 2.2 | 13 | 184,751 | 28 | done |
| Builder 4.1 | 21 | 286,395 | 37 | done |
| Builder 4.2 | 18 | 304,466 | 44 | done |
| Builder 4.3 | 25 | 237,055 | 44 | done |
| Builder 5.1 | 18 | 256,341 | 47 | done |
| Builder 5.2 | 18 | 289,920 | 53 | done |
| Builder 5.3 | 19 | 195,145 | 33 | done |
| Finisher | 22 | 115,687 | 30 | done, F1 for a fixer |
| Phase reviewer | 5 | 245,926 | 34 | done, R1 to R8 |
| Fixer A (R1, R6, R7, R8) | 12 | 187,605 | 23 | done |
| Fixer B (R2, R4, R5) | 23 | 215,676 | 30 | done |
| Releaser | not noted | not noted | not noted | done; branch check green on its rerun |
| Deployer | 5 | 104,359 | 16 | done; matches not tried live |

## Report

Written by the releaser (2026-12-25).

**Built.** A match is closed by a vote or after 5 minutes with everyone away, kept as a saved game (at most 3 unfinished
matches per player, deleted after 60 days), listed in the lobby, continued by its players with a start question and the
clock going on where it stopped, and left for good, running or saved, also by deleting an account or logging out as a
guest; the last player left wins. The screens for it, the mark of a tribe that left, and the emptying of rooms whose save
is outdated. One migration, `0010`. No new dependency.

**To try.** On the live site: call a vote to close a match and answer it in the other browsers, see the match among the
saved games in the lobby, continue it with everyone back and check the turn and clock, leave a saved game, and leave a
running match to see the last player left win it. Close all windows of a match for more than 5 minutes and find it saved.

**Differences from the phase file.**
- Six scenarios moved to phase 14, since they check match records or the daily counts (Q149.1).
- The saved games stand above the public rooms in the lobby (Q149.22).
- The simulator also closes and continues matches, so the budgets include votes and closing (Q149.25).
- Known gaps: all listed above under Known gaps.
- Going back to the previous version needs a database command right after the rollback ("Going back").

**Decisions.** Q149.1 to Q149.25, listed under For the owner's approval with the protected files they change. Hard to
undo: the migration (Q149.3) and the new fields of a saved match (Q149.4).

**Checks.** `npm run check` (1639 tests) and `npm run harness:phase-end` passed locally on the final code (2026-12-25).
The finisher's branch check (run 51673532769, on 15d6a4f) was red on one browser test (F1, fixed since). The phase
deploys only on a green branch check of the final code.

**Review findings** (1 blocker).
- R1 fixed: deleted accounts leave their match, and a saved game with one player left ends (Q149.24).
- R2 fixed: votes, closing and continuing are simulated and measured (Q149.25).
- R3 fixed: the way back is written and was tried locally.
- R4 fixed: a test and the simulator replay a match closed, continued and left.
- R5 fixed: a continued match's clock allowance counts from when it went on.
- R6, R7 and R8 fixed: a player who left gets no late view and no vote, and an overdue vote cannot close a match.

**Deployed** (2026-12-25): merge e8e51fd, Deploy run 51766372663 green, migration `0010` applied. The live site serves
the new bundle and its lobby and rules open without errors. Playing on the live site was not tried: making a guest asks
for the human check, which automated browsers are not to get past. "To try" above is for a person.
