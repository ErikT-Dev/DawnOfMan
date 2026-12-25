# Phase 14: Match history, daily limits and maintenance

Status: done

## Goal

Every ended match leaves a record in its players' histories, the site keeps to its daily limits,
and the people who run it can switch it into maintenance.

## Covers

- `history.md`: HI1.1–HI1.4, HI2.1–HI2.4.
- `rooms.md`: RM7.1–RM7.5, RM9.1–RM9.4.
- `saving.md`: SV1.8.

## Builds

1. Match records written when a match ends, by the end of the game or by leaving (HI1), and
   match histories open to anyone (HI2), showing current usernames and icons.
2. The daily limits per player and for the site, reset at 00:00 UTC (RM7), with their reason
   codes.
3. Maintenance (RM9): the switch and the count of running matches behind the site's secret,
   closing every running match and waiting room, and the maintenance message.
4. The screens, designed by Claude as they are built (D12) in the game's look of 08: the match
   record on the end-of-match screen, match histories and records, the daily-limit messages, and
   the maintenance message.
5. A small pause per connection between accepted mutes and between rematch questions, which have no limit,
   and each mute reads the whole chat again (CF-01, DO-03; review finding R6 of 12).

## Required scenarios

- `harness/scenarios/history.yaml`: every scenario.
- `harness/scenarios/daily-limits.yaml`: every scenario.
- `harness/scenarios/maintenance.yaml`: every scenario (RM9, SV1.8).
- `harness/scenarios/test-rooms.yaml`: that a test room counts toward no limit, moved here from 12
  (Q148.1).
- `harness/scenarios/leaving.yaml` and `saved-games.yaml`: four scenarios that check a match record after leaving,
  and two of the daily counts when continuing, moved here from 13 (Q149.1). The driver answers `records` and
  `history` with nothing until this phase writes them.
- `harness/scenarios/screens.yaml`: the match history and the maintenance message (UI3.1).

**Measured from this phase:** budgets `d1-rows-written-per-match-end`, and `emails-per-day`
again (its site-wide cap is built in 11, Q132.3).

## What the owner can try

On the live site: finish or leave a match and find it in each player's history, open another
player's history without logging in, and, with the site's secret, switch maintenance on and off
and see running matches close and come back as saved games.

## Known gaps

- The discovery cards still show the placeholder pictures (D2), until 15.
- The id of a match record is a plain `string` in the code, as a room's id is, where TS-08 asks for a branded type (review finding R7).

## Exit criteria

Everything in `kit/process/plan.md` "What every phase must meet", and:

- Every screen of UI3.1 and every part of UI2 is built and in the game's look; side by side
  with the approved design, the parts added since 08 (the time, the away marks, the chat, the
  close vote and leaving) differ only where `screens.md` lists the spec winning (FE-01).
- Every site rule in `accounts.md`, `rooms.md`, `saving.md` and `history.md` is covered by a
  required scenario that passes.

## For the owner's approval

- approved (2026-12-25). Q150.1 (**hard to undo**): a change to the live database adds tables for match records, match histories, the daily counts
  and the maintenance switch. It only adds; running matches and saved games go on. Option: keep the records in the
  rooms, which are deleted. Shows up nowhere by itself.
- approved (2026-12-25). Q150.2 (**hard to undo**): what a match record keeps for good is exactly what HI1.2 lists. Matches that ended before this
  phase have no record. Option: keep more. Shows up in match histories.
- approved (2026-12-25). Q150.3 and Q150.4: a match start is one row in the database that names its players, and a player's actions of the day are
  counted in the room of the match, to stay within the free limits. Option: a database write per player and per action.
  Shows up nowhere by itself.
- approved (2026-12-25). Q150.5 (spec RM7.2, RM7.3, RM7.4): a player at a daily limit can also not create a room, ask for a rematch or accept one.
  Option: they can create a room, and are removed when it fills. Shows up as a message in the lobby and after a match.
- approved (2026-12-25). Q150.6: a full room that the site's 50 matches hold back asks again only after its players or its size changed, also after
  midnight. Option: it asks by itself at 00:00 UTC. Shows up in the waiting room.
- approved (2026-12-25). Q150.7 (spec RM7.2): at the limit of 2,000 actions a player can still make room in a full pool. Option: it is refused, and
  the turn ends by time.
- approved (2026-12-25). Q150.8 (spec HI1.3, HI2.1): players who leave at the same moment share a place, and a history entry shows every winner of a
  tie. Option: an order by seat; the first winner only. Shows up in match records and histories.
- approved (2026-12-25). Q150.9: the site now sends the browser each player's account id, so a click on a name opens the right history. It proves
  nothing about who someone is. Option: look up the name, which can belong to someone else later.
- approved (2026-12-25). Q150.10: chat messages in a test room do not count toward the site's 2,000 a day. Option: they count.
- approved (2026-12-25). Q150.11 (spec RM8.7, new): 2 seconds between two mutes, and between two rematch questions, of the same connection. Option: a
  longer pause. Shows up as a short message.
- approved (2026-12-25). Q150.12 (spec RM9.2): an open page shows the maintenance message at once, and goes back with "Try again". Option: only a
  page that is opened anew shows it.
- approved (2026-12-25). Q150.13 and Q150.14: a page `/maintenance/` for the people who run the site takes the secret, switches maintenance, counts
  the running matches and lets that browser use the site meanwhile. Option: commands only.
- approved (2026-12-25). Q150.15 (harness: two new reason codes): a click on a player whose account is gone, in a room or a saved game that still shows
  their name, says "That player does not exist any more." Option: check every name each time a room is shown.
- approved (2026-12-25). Q150.16: a match history loads 20 matches at a time. Option: another number. Shows up in long match histories.
- approved (2026-12-25). Q150.17: the database also notes for each room which match record its ended match has. Shows up nowhere by itself.
- approved (2026-12-25). Q150.18, protected (WF-04), `e2e/STAND_IN_VARS.ts`: the browser tests' own servers may start 10,000 matches a day instead of 50, by a
  setting the live site does not have. The real limit is still tested by the harness scenarios and `matchStarts.test.ts`.
  Option: empty the table between tests. Shows up nowhere.
- approved (2026-12-25). Q150.19: when two rooms want the site's last match of the day, the one that answers second keeps its players and is told the limit;
  a rematch question ends. Option: count a match when the room fills. Shows up in the waiting room and after a match.
- approved (2026-12-25). Q150.20: a player who is at the 2,000 actions when a saved game is full again is removed from its room and told why; the game stays
  among their saved games. Option: let the match continue. Shows up in the lobby.
- approved (2026-12-25). Q150.26 (spec HI2.3, UI2.1): in the tribes panel a click on a player's name now opens their match history, and a new button "Board" on
  each card shows that tribe in the stats panel. Names inside a sentence, a heading or a button are no links. Option: the name keeps
  showing the tribe, and another button opens the history. Shows up on the game screen.
- approved (2026-12-25). Q150.27: the site tells a player's own browser their account id too, so their own name opens their history. Option: look it up in the list
  of players online. Shows up in the lobby and the account settings.
- approved (2026-12-25). Q150.28, protected (WF-04), `e2e/STAND_IN_VARS.ts`: the browser tests' own servers allow 1,000,000 actions a day instead of 2,000, by a
  setting the live site does not have, as Q150.18 does for matches: the test of the rematch plays two whole matches. The real limit is
  still tested by the harness scenarios and `dayActions.test.ts`. Option: a shorter second match. Shows up nowhere.
- approved (2026-12-25). Q150.29 (spec UI2.1): after a match a button "Match record" on the end-of-match card opens the record in a window. When the game refuses an
  action, for any reason, the stats panel now scrolls to the message, which was out of sight below the board. Option: scroll only at
  the limit of 2,000 actions. Shows up on the game screen, after a match and in a waiting room held back by the site's 50 matches.
- approved (2026-12-25). Q150.30 (spec RM9.3): the page `/maintenance/` is the one page without the maintenance message; the test room page shows it. Switching on stops
  when 3 steps close no more rooms, and says how many are still open. Option: go on until someone closes the page. Shows up on `/maintenance/`.
- approved (2026-12-25). Q150.31 (spec UI2.1): the list of differences from the design now names the three labels of the time ("Turn ends in", "Free time", "Time bank").
  The turn's time is now large and gold, as designed. Option: the design's two labels. Shows up in the top bar of the game screen.
- approved (2026-12-25). Q150.32: the picture of the selected hex shows its tile with the units, settlements and domestications on it, as in the approved design. The
  large board on it is a little smaller, so that it hides less of them. Option: the tile alone. Shows up in the selected hex panel.
- approved (2026-12-25). Q150.33 (spec UI2.1): the Traditions and Discoveries windows follow the approved design. Kept beside it: ticks to choose the 2 techs to discover, a
  picture for every tech, the Mastering buttons, the resource to give up, and an Adopt button per hex for the home terrain. As designed, complete cards are
  listed by number and age only, without their techs, and outside the player's turn the buttons are greyed out instead of missing.
  Card texts say "Human" and "Humans" instead of "[Human]". Option: the complete cards with their techs. Shows up in both windows and on the boards.
- approved (2026-12-25). Protected (WF-04), `tools/rulebook/` (`writeRulesPageToSite.ts`, a new file and its test): the rules page on the site asks once whether
  maintenance is on and then shows the message. The published rulebook page is unchanged.
- approved (2026-12-25). Protected (WF-04), `playwright.config.ts`, `e2e/SCALED_CLOCK_SERVER.ts`, two new files beside it and `kit.json`, which now protects those two: the
  browser test of maintenance has a local server of its own. No check is weaker. Option: the shared server, where it would close other tests' matches.
- approved (2026-12-25). Protected (WF-04), `harness/required.yaml`: 5 new scenarios of this phase for Q150.5 and Q150.11. Nothing leaves the list.
- approved (2026-12-25). Protected (WF-04), `tools/harness/createHarnessSetup.ts`: one line names the server test that measures
  `d1-rows-written-per-match-end`, so the harness report no longer lists it as unmeasured. No check is weaker.
- approved (2026-12-25). Protected (WF-04), the site driver in `tools/harness/`: `records` and `history` are read from the match records in the
  database instead of answered with nothing, and a refused message must leave them unchanged too. The checks are stricter.
  They are read through the site's own messages, and the driver now opens a match history and accepts `deck_in_play` and
  `decks` in a room's given match.
- approved (2026-12-25). Protected (WF-04), the site driver in `tools/harness/`: it accepts and checks `starts_today` and `matches_started`, and a refused
  step must leave the match starts unchanged too. The checks are stricter.
- approved (2026-12-25). Protected (WF-04), the site driver in `tools/harness/`: it accepts and checks `actions_today`, accepts another time of the day than
  noon in `now` (the daily counts of given then end at that day's midnight), moves the day kept in a room when time passes, and a
  refused step must leave the actions noted in the database unchanged too. The checks are stricter.
- approved (2026-12-25). Protected (WF-04), the site driver in `tools/harness/`: it accepts `chat_messages` as given of the day, and a refused step must leave
  the count of the day's chat messages unchanged too. The checks are stricter.
- approved (2026-12-25). Q150.21, protected (WF-04), `tools/check/` (4 new files and `checkTool.ts`), `vitest.config.ts` and `tools/harness/SITE_SERVER.ts`:
  while the check, the server tests or the harness run, they keep 19 ports taken that Node's `fetch` refuses, so no test server gets
  one and fails to start. No check is weaker. Option: set Windows' port range on this computer back to its default.
- approved (2026-12-25). Protected (WF-04), `tools/simulator/`: six files import the account id from its new place in `src/shared/`, and one test's
  chat message has the sender's account id. No check changes.
- approved (2026-12-25). Protected (WF-04), `tools/simulator/`: the check that a saved match loads into the same state also compares the players' actions of
  the day, in three files and one test. The check is stricter.
- approved (2026-12-25). Q150.22: the site's secret opens one address, `/site/maintenance`, that switches maintenance and tells how many matches are running,
  test matches apart, and how many rooms are still open. Each step closes at most 20 rooms. Option: another number. Shows up on the page `/maintenance/`.
- approved (2026-12-25). Protected (WF-04), the site driver in `tools/harness/`: it accepts `maintenance` in given and the step `switch_maintenance`, and a refused
  step must leave the switch unchanged too. The checks are stricter.
- approved (2026-12-25). Q150.23, protected (WF-04), `tools/harness/` (12 new files, `createHarnessSetup.ts`, its test and `runProjectHarness.test.ts`): the
  harness plays the site's scenarios on up to 3 servers at once, each with its own database, to keep the check under 5 minutes.
  Every scenario still runs, and the same runner judges it. No check is weaker. Option: one after another, 80 seconds longer.
- approved (2026-12-25). Q150.23, protected (WF-04), the `test` script in `package.json`: the coverage of the rules counts only the engine's own tests, no longer
  the server's. The limits are unchanged and harder to meet. The second half of the script runs every other test project, also one
  added later. Option: count all tests, about 25 seconds longer.
- approved (2026-12-25). Q150.24, harness (WF-05): the scenario "When only one player is left the match ends and that player wins" now gives who sits where, so
  it no longer fails by chance. What it expects is unchanged. Option: expect the winner by name only, which checks less.
- approved (2026-12-25). Q150.25: the pass to use the site during maintenance lasts 12 hours in that browser, also when maintenance is switched off and on
  again. Option: another time. Shows up on the page `/maintenance/`.
- approved (2026-12-25). Protected (WF-04), the site driver in `tools/harness/` (2 new files and 13 changed): it accepts `secret` on `create_room`, for which it asks
  the site for the pass and uses the site with it, and reads the maintenance message as a screen. No check is weaker. `HARNESS.md`
  lists `secret` for `create_room`.
- approved (2026-12-25). The test that closes 21 rooms (`src/server/maintenance.test.ts`) may take 20 seconds instead of the usual 5, because it ran out of time on a
  busy computer. What it checks is unchanged. Option: fewer rooms, which would no longer test the limit of 20 per request.
- approved (2026-12-25). Q150.34: the browser tests wait up to 15 seconds instead of 5 for three things that a busy computer shows late: the panel that asks to confirm
  the email address, the log-out button in a second tab and the username filled in for a guest. What they check is unchanged. Option: 5 seconds,
  and a rerun when the computer is busy. Shows up nowhere.
- approved (2026-12-25). Protected (WF-04), the files behind the lines above that they do not name. No other protected file changed.
  - `tools/harness/`, match records and histories: `accountIdNamed.ts`, `historyForThen.ts`, `noMatchRecordsYet.ts` (removed), `openRecord.ts`,
    `readSiteThen.ts`, `recordsForThen.ts`, `roomCodeOfRecord.ts`, `runSiteStep.ts`, `screensForThen.ts`, `SITE_DRIVER.ts`, `SITE_REPLY_SCHEMA.ts`,
    `SITE_STEP_SCHEMA.ts`, `siteTables.ts`, `unhandledSiteGivenValues.ts`.
  - `tools/harness/`, match starts, actions and chat messages of the day: `accountsForThen.ts`, `actionsTodayOf.ts`, `GIVEN_SITE_SCHEMA.ts`, `GivenDay.ts`,
    `giveDayActions.ts`, `giveMatch.ts`, `moveMatchClockBack.ts`, `seedChatOfDay.ts`, `seedDayActions.ts`, `seedMatchStarts.ts`, `seedSentEmails.ts`,
    `seedSiteGiven.ts`.
  - `tools/harness/`, maintenance and its pass: `accountNamed.ts`, `askForMaintenancePass.ts`, `connectAccount.ts`, `isSiteClosedTo.ts`,
    `openRoomConnection.ts`, `openSiteSocket.ts`, `postAs.ts`, `postRawIntent.ts`, `postSiteIntent.ts`, `sendChat.ts`, `SITE_TABS.ts`, `SiteAccount.ts`,
    `startSiteSession.ts`, `switchMaintenance.ts`.
  - `tools/harness/`, scenarios on 3 servers (Q150.23): `createHarnessSetup.test.ts`, `createPlayedSiteDriver.ts` and its test,
    `PLAYED_SITE_SCENARIO_SCHEMA.ts`, `PlayedSiteScenario.ts`, `playSiteScenario.ts`, `playSiteScenarios.ts`, `readSiteScenarios.ts`,
    `SITE_SCENARIO_SCHEMA.ts`, `SITE_SCENARIO_SERVERS.ts`, `SiteScenario.ts`, `siteScenarioProcess.ts`, `startSiteScenarioProcess.ts`.
  - `tools/check/` (Q150.21): `BLOCKED_PORTS.ts`, `holdBlockedPorts.ts` and its test, `holdPortsDuringTests.ts`.
  - `tools/simulator/`: `callOrAnswerCloseVote.ts`, `choiceHostileStep.test.ts`, `createMemoryRoomStorage.test.ts`, `findSaveProblems.ts`,
    `findStepSaveProblems.ts`, `invariantChecks.test.ts`, `SimulationRun.ts`, `startSimulationRun.ts`.
  - `tools/rulebook/`: `withMaintenanceMessage.ts` and its test. `e2e/`: `MAINTENANCE_SERVER.ts`, `separateServer.ts`.

## Waiting for the owner

Nothing. The site's secret is `SITE_SECRET`, which the owner set in phase 02 (`npx wrangler secret list` names it, checked
2026-12-25). The owner needs its value to try maintenance on the live site; if it is lost, `npx wrangler secret put
SITE_SECRET` sets a new one. The rules changed here are not on the rulebook page, so it is not published again.

## Going back

Only for when the new version must be taken off the live site after the deploy (D1-03). Each item that adds to migration
`0011` adds its part here. Tried in the phase review: the previous version's 521 server tests pass on a database with `0011`, and it loads
a match saved by the new version. A real `wrangler rollback` was not tried.

1. `npx wrangler rollback`. No database command is needed for the match records: `0011` only adds tables and the
   column `record_id` of `rooms`, which the previous version neither reads nor writes. The same goes for the match starts:
   the table `match_starts` and the column `held_back` of `rooms`, and for the tables `day_actions` and `chat_days`.
2. Just before the new version goes live again, so that no room names the record of an earlier match:
   `npx wrangler d1 execute dawn-of-man --remote --command "UPDATE rooms SET record_id = NULL WHERE record_id IS NOT NULL"`.
   The records stay in the match histories; only the button "Match record" in rooms whose match has already ended goes.

What happens while the previous version is live:

- **Match records** made so far are kept but not shown. A match that ends meanwhile gets none, also not later: only its
  replay is kept, for 30 days.
- **Rematches**: the previous version does not clear `record_id` of `rooms`, so after a rematch the room still names the first match's record.
  Without step 2 the new version, once back, opens that wrong match there, until the next rematch or until the room is deleted, 24 hours after its match.
- **Actions of the day**: a running match loses the actions counted so far that day at the first save by the previous version, and those taken
  meanwhile are not counted or limited. After the new version is back, that match counts from 0.
- **Chat messages** are not counted or limited per day. After the new version is back, those of the time between are missing from that day's count.
- **Maintenance** has no effect: the site is open, also when it was switched on (the table `maintenance`). After the new version is
  back, the switch is as it was before.
- **Match starts** are not limited and not counted. After the new version is back, those of the time between are missing from
  that day's count. A full room that was held back is asked to start.

## Progress

Weekly usage at the start: 0 % (reset by the owner, 2026-12-25).
At the end: 18 % shown. This week allows twice the usual usage, so the 18 points count as 36 in the statistics, doubled as in phases 09, 11, 12 and 13.

Written by the starter (2026-12-25).

For every builder: read Q150 (`open-questions.md`) first; it settles this phase's open points. The rules are
`harness/spec/history.md`, RM7, RM8.7 and RM9 of `rooms.md` and SV1.8; the reason codes are in `harness/HARNESS.md`. Those
missing in `src/shared/REASON_CODES.ts` (`maintenance`, `daily_limit_reached`, `match_start_limit`, `site_game_limit`,
`too_fast`) also need a text in `src/client/REASON_TEXTS.ts`, each with the item that first sends it.
- **`PROTOCOL_VERSION`** rises to 14 once in this phase, with the first change of a message (AR-10).
  **`SAVE_SCHEMA_VERSION` stays 8**: a new field of the saved match is optional, with a test that loads a save without it.
- **One migration** (`0011`, from item 1.1) until it is deployed, each item adding its own tables; it only adds (D1-02).
- **Days** (RM7.1): `endOfUtcDay.ts`, and rows that carry `day_ends_at` as `sent_emails` does (`reserveEmail.ts`). Always ask
  for `day_ends_at > now`, never for an exact day: the site driver moves stored times, not the clock. `runDailyCleanup.ts`
  deletes days that are over; the privacy notice already promises 2 days (AC4.1).
- **Costs, measured 2026-12-25 for a match of 4** (a start writes 6 rows of 10, a continue 2; an end 6 of 12, counted from 4
  for a match of 2). DO-03: no new row per action.
- **The full check took 4.92 of its 5 minutes** at the start (2026-12-25; 4.4 in phase 13). Keep new tests short, and say in the
  report when it goes over.
- **At or near the size limit** (TS-12): `RoomRowFollower.ts`, `LiveMatch.ts`, `Room.ts`. Put new work beside them.
- **Test matches** (RM10.1) count toward nothing: `rooms.is_test` in the database, `isBot` on the places in a room.
- **The site driver** (`tools/harness/`), `harness/required.yaml`, `playwright.config.ts` and `vitest.config.ts` are protected
  (WF-04): each change gets its line under For the owner's approval. Daily counts in given are written after the rooms
  are set up, or the driver's own rooms would be refused; the starts its rooms made are deleted first.
- Every new message is tested as a hostile client would send it (MP-10, AC-04).

Order: 1.1, 1.2, 2.1, 2.2, 2.3, 3.1, 3.2, 4.1, 4.2, 4.3, 4.4. 1.2 needs 1.1; 2.2 needs 2.1; 3.2 needs 3.1 and 2.3; 4.1 and 4.2
need 1.2; 4.2 also 2.1; 4.3 needs 3.2; 4.4 comes last. 2.3 and 4.4 are small.

- [x] **1.1 Writing match records** (large). HI1.1 to HI1.3, Q150.1, Q150.2, Q150.8. The record is made from the state by a
  pure function in `src/rules/` (AR-07): results, places, points as they happened (`victoryPoints`) and each line of SC1.2
  (`endPointsOf.ts` only gives the sum: split it, and keep one source), age, settlements by level, completed cards.
  Players who left: `TribeDeparture.ts`, whose `leftAt` orders them. Start: `MatchSetup.startedAt`; end: `keepReplay.ts`;
  time played: without the time between `close_match` and the continuing in the action log. Written in the batch of
  `noteMatchEnd.ts`, which can run again after a failure, so the record has a fixed id and is written once. Not for a
  match without a winner (SV4.4) or a test match. One history row per player whose account still exists, found by
  player, newest first, without scanning (D1-04). Budget `d1-rows-written-per-match-end` for a match of 4 in
  `endedRoom.test.ts`, named in `createHarnessSetup.ts`. Write "Going back" (as in the phase 13 file) for migration `0011`.
  - Done (2026-12-25). `tribeResultsOf.ts` makes the results, `endPointLinesOf.ts` the lines of SC1.2 (`endPointsOf.ts` adds
    them up), `matchRecordOf.ts` the record from the room's storage, `keepMatchRecord.ts` the statements in the batch of
    `noteMatchEnd.ts`. The end of a match counts as the moment of `keepReplay.ts`.
  - For later items: **1.2** The record is JSON in `match_records.record` (type `MatchRecord.ts`, no schema to read it with yet),
    with its players in the order of their places; the winners are those with the result `won`. Its id is a hash of the room's id and
    `startedAt`, so it can be shown in an address. `match_histories` is read backwards by its primary key
    (`account_id, ended_at, record_id`). The history rows of an account deleted later stay, so reading a history must check
    that the account still exists. **2.2** The end of a match of 4 writes **11** rows, measured in `endedRoom.test.ts` as an exact
    number; one row more is the whole budget of 12.
  - Differs: the driver already reads `records` and `history` from the database (`recordsForThen.ts`, `historyForThen.ts`), since it
    refused to run once the tables existed; `noMatchRecordsYet.ts` is gone. **1.2** can read them through the site's intents
    instead, and adds `open_history` and the screen. Six scenarios of `history.yaml` and the four of `leaving.yaml` pass now; the
    first two of `history.yaml` still need `deck_in_play` and `decks` in a room's given match.
- [x] **1.2 Reading records and histories** (large). HI1.4, HI2.1, HI2.3, HI2.4, Q150.9. Two site intents without login
  (`handleSiteIntent.ts`): a player's history, in pages of a fixed size since it can grow without bound, and one record.
  Current usernames and icons, "Deleted player" without an icon or id for an account that is gone. Account ids in the
  views that show a username (`RoomPlayerView`, `PublicRoomPlayerView`, `SavedGamePlayerView`, `OnlinePlayerView`), null for
  bots; the room's view says which record its ended match has. The driver: `records`, `history`, `open_history`, and the
  screen `match_history` (`noMatchRecordsYet.ts` goes). Scenarios: `history.yaml`, the four of `leaving.yaml`, the match
  history of `screens.yaml`.
  - Done (2026-12-25). The site intents `open_history` (`player`: an account id, `after`: a place or null) and `open_record`
    (`recordId`) are answered with `match_history` and `match_record` (`MatchHistoryView.ts`, `MatchRecordView.ts`), or refused with
    `player_not_found` and `record_not_found`. `PROTOCOL_VERSION` is 14. `AccountId`, `TribeResult` and `EndPoints` moved to
    `src/shared/`.
  - For later items: **every item** `PROTOCOL_VERSION` has risen for this phase; do not raise it again. A local database that already
    had `0011` needs the new column (`rooms.record_id`) by hand, or a fresh `.wrangler/state`. **4.1** A page holds 20 matches;
    `moreAfter` goes back as `after` for the next page, null when there is no more. A player who is `null` shows as "Deleted
    player", without a link. `account` is null for bots only; a deleted player in a room or a saved game still has an id, and
    opening it gives `player_not_found`. `SiteStore` ignores both replies (`isReplyWithoutLogin.ts`): the pages send their
    intents themselves. **4.2** `RoomView.recordId` is null while a match runs, after a test match and for matches that ended before this phase.
  - Differs: `ChatMessageView` has the sender's account id too, since a player who left the room can no longer be found by their chat id.
- [x] **2.1 Match starts and the site's matches of the day** (large). RM7.1, RM7.3, RM7.4, SV3.6, Q150.3, Q150.5, Q150.6. One
  row per start or continue, written with the last yes (`acceptStart.ts`) and in `claimRematch.ts`, in the same batch and
  only when the match really starts; the 50 are checked in the same statement, so two rooms cannot both take the last
  one. Checks in `findBusyRejection.ts`, `createRoom.ts`, `joinRoom.ts`, `continueGame.ts` (not the 10) and
  `takeRematchIntent.ts`. When a room fills (`stepWhileWaiting`), players at a limit are removed without a rejoin wait and
  their connection says why (a close code each, as `START_NOT_ACCEPTED_CODE`); a room held back by the 50 keeps its players
  and is not asked in a loop: its column is cleared by every change of players or size. `rooms.yaml` must stay green.
  Scenarios: those of RM7.3 and RM7.4 in `daily-limits.yaml`, the two of `saved-games.yaml`, the one of `test-rooms.yaml`
  together with 2.2.
  - Done (2026-12-25). `claimMatchStart.ts` writes the row in `match_starts` only when the last yes can start the match and fewer than
    50 are noted, and the room starts only when its row is there; `acceptStart.ts` and `claimRematch.ts` use it. `askToStart.ts` removes
    the players at a limit, or opens the question, or sets `rooms.held_back`.
  - For later items: **every item** `0011` has grown (`match_starts`, `rooms.held_back`): a local database that already had it needs
    both by hand, or a fresh `.wrangler/state` and `.wrangler/scaled-clock` (done by hand on this computer, for `0011` as it is now). **2.2** Put the actions in `findMatchLimit.ts` (create,
    join, rematch) and `removePlayersAtLimit.ts` (which now skips rooms that continue: the 10 do not count there, the actions do), with a reason
    in `RemovedPlayer.ts`, a close code beside `MATCH_START_LIMIT_CODE` (4007) and its text in `siteNoticeText.ts`; `continueGame.ts` has no
    limit check yet. The driver does not yet move the clock to another time than noon (`given now`). **4.2** `RoomView.isHeldBack` says that
    the site's 50 hold a full room back; the waiting room does not show it yet. A removed player already gets a message in the lobby.
  - Differs: a room is asked only by the room itself (`RoomRowFollower.ts`), no longer by the join or the new size, so the limits are always
    checked first. The browser tests' servers have a higher site limit (Q150.18).
- [x] **2.2 Actions of the day** (large). RM7.2, Q150.4, Q150.7. The room keeps each player's count with the day it belongs to in
  the saved state (`saveAcceptedAction.ts`), counting only messages from players, not `server:` entries or a message sent
  again. `finishStart.ts` reads the day's counts at a start and a continue and passes them on; `noteMatchEnd.ts`,
  `noteMatchClosed.ts` and `noteMatchLeavers.ts` write them back as the full count of the day, in the batch that frees the
  players, so writing twice changes nothing. The refusal comes in `handleActionMessage.ts` after `stale_state`, except for
  `end_turn` and the answer to a waiting choice. Matches running at the deploy start from 0. The budget of the match end is
  then full: measure it. The driver also moves the day kept in a room. Scenarios: the rest of `daily-limits.yaml` but the
  chat, and `test-rooms.yaml`.
  - Done (2026-12-25). `RoomMatch.dayActions` holds the day's end and the count of each player; `withActionCounted.ts` counts,
    `readDayActions.ts` reads the counts at a start and a continue, `noteDayActions.ts` writes them back into the new table `day_actions`:
    one row per room and day, merged with what the room noted before. A player's count of the day is the highest of today's rows
    (`countActionsTodayOf.ts`). The refusal is in `handleActionMessage.ts`; a removed player's connection closes with
    `DAILY_LIMIT_CODE` (4008).
  - For later items: **every item** `0011` has grown again (`day_actions`): a local database that already had it needs the table by hand,
    or a fresh `.wrangler/state` and `.wrangler/scaled-clock`. The end of a match of 4 now writes **12** rows, the whole
    budget: nothing more fits there. **2.3** The driver now takes any time in `now`; pass `dayEndsAt` in `seedSiteGiven.ts` to the seed
    of the chat messages of the day, as the other seeds get it. **3.1** A match closed by maintenance goes through `noteMatchClosed.ts`, which
    writes the counts back; nothing more is needed. **4.2** The texts for `daily_limit_reached` exist (a refused action, and a
    player removed from a room); the match screen does not know the limit before an action is refused.
  - The full check took 5.69 minutes once and failed on its time (harness 203 s, tests 129 s). In the same half hour it took 4.78 on the
    commit before this item (173 s, 107 s; one test file did not start: "bad port") and then 4.79, green, with this item (169 s, 110 s):
    load on the computer, not this item.
  - Differs: a player at the limit is also removed when a saved game fills (Q150.20).
- [x] **2.3 The chat cap and the pause** (small, two commits). RM7.5, RM8.7, Q150.10, Q150.11, item 5 of Builds. The chat: one
  row for the day, raised only below 2,000 in one statement, after every other refusal and before the message is saved
  (MP-03). `takeChatRequest.ts` then waits for the database: handle a room's chat requests one after another
  (`UpdateQueue.ts`), so 2 messages at once cannot pass the 2 seconds, and answer `not_saved` when the database is away.
  The refusal is `site_daily_cap`, as a `ChatRefusal`. The pause: times in the connection's attachment, as `rejectedAt`.
  Scenarios: the chat cap in `daily-limits.yaml`, the two of RM8.7. `emails-per-day` is measured already.
  - Done (2026-12-25). `claimChatMessage.ts` raises the day's row in the new table `chat_days` only below 2,000. `RoomRequests.ts`
    takes a room's chat and rematch requests one after another, holds the pause (`mutedAt` and `rematchAskedAt` in the
    connection's attachment) and answers `not_saved` when a request fails. A refused mute or question does not start a pause.
  - For later items: **every item** `0011` has grown again (`chat_days`): a local database that already had it needs the table by hand,
    or a fresh `.wrangler/state` and `.wrangler/scaled-clock` (done by hand on this computer). **3.1, 3.2** New rows of the day go
    into `runDailyCleanup.ts`, `databaseRows.ts` (tests) and `siteTables.ts` (driver), as `chat_days` does. **4.2** The texts
    for `site_daily_cap` and `too_fast` exist and show under the chat.
- [x] **The check's reliability** (asked by the coordinator after 2.2).
  - "Bad port", fixed (2026-12-25), Q150.21. Windows on this computer hands out free ports from 1024 to 15000, which include 19 that
    `fetch` refuses, so now and then a test server got one. `holdBlockedPorts.ts` keeps those 19 taken during the check, the
    server tests and the harness. Tried with 12,000 ports of the Workers runtime each way: 11 of the 19 were handed out without
    it, none with it.
  - The time: nothing safe was found that clearly helps, so the steps are unchanged. It took 4.71 minutes before and 5.0 after,
    on a busier computer; the fix itself takes no measurable time.
    - The tests beside the harness: 3.8 to 4.9 minutes, but 3 of 5 runs failed (a client test twice or a scenario of "just within the
      minute", which count real time). The old order took 5.4 and 5.8 in the same half hour.
    - Caches for the type check and the format check: 4.7 to 5.0 minutes against 5.0 without, too little to tell from chance.
    - No gain: a cache of Vitest's modules, a lighter setup of the server tests, making the given accounts of a scenario side by side.
    - What takes the time: 318 scenarios, one after another on one server (about 150 of the harness's 170 seconds). Playing them on two
      servers needs a change in the kit's harness runner.
  - The time, fixed (2026-12-25), Q150.23, without a change in the kit: 3.65, 3.62 and 3.54 minutes, from 5.12 and 5.21.
    - The 333 scenarios of the site took 160 s: 70 s to set up what is given, 13 s to empty the site between two of them, the rest in
      their steps and answers. It is many short requests one after another; nothing there waits for long without a reason, except 3 scenarios
      of 2 s each that wait to see that no email comes.
    - `playSiteScenarios.ts` now plays them on up to 3 servers, each in its own process with its own database, and the kit's runner gets
      their answers in its own order and judges them as before. Alone, the harness takes 82 s instead of 163.
    - Measuring the coverage of the rules slowed every server and client test (125 s together, 90 s without). `npm run test` now measures it
      over the engine's tests only, then runs the others. The limits are the same and harder to meet: branches 90.9 % of at least 90
      (95.9 % when the server's tests counted too).
    - `AccountSettings.test.tsx` failed once in these runs, as it had before: its first test loaded the account page
      within the 1 second it may wait. `openSiteAt.tsx` now loads the page beforehand.
  - For later items: **every item** new code in `src/rules/` needs its tests in the engine's tests, since server tests no longer count toward
    its coverage. The scenario "When only one player is left the match ends and that player wins" (`leaving.yaml`) failed
    about half of the time, since its room drew the seats at random; fixed (2026-12-25, Q150.24), 20 of 20.
- [x] **3.1 The maintenance switch** (large). RM9.1, RM9.2 first half, SV1.8, Q150.14. `POST /site/maintenance` (on or off) and
  a way to ask for the state and the number of running matches, test matches apart, both as `answerTestRoomRequest.ts`: 404
  without the secret. Switching on writes the switch first, then has a limited number of rooms close per request and says how
  many are left. A running match closes as in SV1.6 (`LiveMatch.close`); a waiting room is deleted, and one that waits to
  continue goes back to `saved`. A room that cannot be reached is left for the next step. The driver: `switch_maintenance`
  (it switches to the other state) and `maintenance` in given, set after the rooms.
  - Done (2026-12-25). The full check failed on its time alone, 5.12 and 5.21 of 5 minutes; fixed under "The check's reliability".
  - `answerMaintenanceRequest.ts` answers `GET` and `POST /site/maintenance` (`{ isUnderMaintenance }`) with
    `MaintenanceState.ts`: the switch, the running matches (`inProgress`), the running test matches and the open rooms (waiting or
    running). `switchMaintenance.ts` writes the one row of the new table `maintenance` (a row means on), then `closeOpenRooms.ts` has up to
    20 rooms close (`Room.closeForMaintenance`). `openRooms` says how many are left; send the same request again until it is 0.
  - For later items: **every item** `0011` has grown again (`maintenance`): a local database that already had it needs the table by
    hand, or a fresh `.wrangler/state` and `.wrangler/scaled-clock`. **3.2** Read the switch with `EXISTS (SELECT 1 FROM maintenance)`. Until
    3.2 nothing is refused, so a room can still open while maintenance is on. A closed match's connections get `MATCH_CLOSED_CODE`,
    those of a waiting room `LEFT_ROOM_CODE`. The driver has `maintenance` in given and `switch_maintenance`, so every scenario of
    `maintenance.yaml` runs now; those that need the refusals or the message still fail, and are not required until the phase ends.
    The step `create_room` does not accept `secret` yet.
    **4.3** The page repeats the request while `openRooms` is above 0; a room that keeps failing keeps it there, so show the number.
- [x] **3.2 The site during maintenance** (large). RM9.2, RM9.3, RM9.4, Q150.12, Q150.13. Every site intent and every
  connection is refused with `maintenance` before anything else, unless it carries the secret (`hasSiteSecret.ts`) or the
  pass; one database row read per request. The pass: a cookie `HttpOnly`, `Secure`, `SameSite=Strict`, signed with the secret
  and with an end time (never log it, AC-03). `PlayersOnline` tells every open tab, and connections get a close code of their
  own, after which the browser does not try to connect again. The room of an ended match keeps its connections: its chat and
  rematch check the switch in the database call they already make, and connections made with the pass are marked. A public
  address tells the pages outside the game whether maintenance is on. `/site/` addresses keep working with the secret.
  Scenarios: `maintenance.yaml`, the maintenance message of `screens.yaml`.
  - Done (2026-12-25). `serveSite.ts` refuses every site intent and every room connection first; `PlayersOnline` reads the switch itself when a
    page connects, so none slips in while maintenance is switched on, and `switchMaintenance.ts` has it close every open page. The pass:
    `answerMaintenancePassRequest.ts` and `hasMaintenancePass.ts`. A connection made with it (or the secret) carries
    `hasMaintenancePass`. `RoomRequests.ts` refuses chat, mutes and rematches in the rooms of ended matches. Every scenario of
    `maintenance.yaml` and the maintenance message of `screens.yaml` pass.
  - For later items: **4.1** Pages that send their own intents must pass their answer through `SiteStore.runStep`, or handle `maintenance`
    themselves. **4.3** `SiteStoreState.isUnderMaintenance` is true once an open page is closed (code 4009) or any answer is `maintenance`; the
    store then has no view, follows no lists and keeps the login. Nothing shows it yet: put the message there, with "Try again" as
    `store.refresh()`, which sets it back once the site answers. The other pages ask `GET /api/site-status` (`{ isUnderMaintenance }`, false with
    the pass). The page `/maintenance/` gets the pass with `POST /site/maintenance-pass` and the secret (204 and the cookie, `MAINTENANCE_PASS_PATH`);
    the cookie goes with `/api` only, for 12 hours. Pressing "on" again also closes the rooms made with the pass.
  - Differs: a room connection is refused with status 503 instead of a close code; the page's other connection gets the code, and the next intent the
    reason. A browser's own WebSocket was seen to get code 4009; the driver's does not notice it in time, so the driver asks
    `/api/site-status` before it opens a page.
  - The full check took 4.99 minutes, green; in the same hour the code before this item took 4.85 at the same steps, so the
    computer was busier than when it took 3.6. That earlier code also failed then: the test of 3.1 that closes 21 rooms (2.3 s alone) took more
    than the usual 5 s. It now may take 20 s; what it checks is unchanged.
- [x] **4.1 Match histories and records on the screens** (large). HI2.1, HI2.2, HI2.3, D12. Pages of the site by address
  (`#player=…`, `#record=…`), beside the account pages (`accountPageOf.ts`, `SiteScreens.tsx`), loaded lazily (FE-09); they
  open over a running match without leaving it, as the account pages do. Every username on the site is a link to its
  history: lobby, players online, public rooms, saved games, waiting room, chat, tribes panel, end of the match, records;
  not bots and "Deleted player". A long history loads more on request. The browser test of the exception for HI2.2 opens an
  entry and checks the full record; screenshots at the three sizes, axe, 24x24 px.
  - Done (2026-12-25). `HistoryScreen.tsx` (loaded when first opened) shows both pages; `HistoryStore.ts` reads them through
    `SiteStore.read`, which notices maintenance and an outdated page as every other answer does, but does not block the buttons or clear
    messages as `runStep` would. `PlayerNameLink.tsx` is the link on every name; the account settings and the lobby's "Playing as" have it
    too, for which `SiteView` got `account` (Q150.27). The browser tests are in `matchHistories.spec.ts`.
  - The full check is green in 3.64 minutes.
  - Differs: the addresses are `#/player/<id>` and `#/record/<id>`, not `#player=`: axe takes a link that starts with `#` and is scrolled out
    of view for a skip link without a target. The tribe card has a button "Board" (Q150.26) and reads "Ann (you) · blue".
  - For later items: **4.2** `MatchRecord.tsx` shows a record without its page, for the window; it is in the part loaded later (FE-09), so load it
    lazily there too. Its names are links that open over the match. **4.3** A history page during maintenance shows the reason and
    "Try again", which reads only the page again: the message in place of every page replaces it. **Finisher** `rematch.spec.ts`
    ("played to its end is played again") fails with `daily_limit_reached`: its random players take more than 2,000 actions in two matches in one
    room, the limit of 2.2. Not checked on the code before this item, which does not touch the limit; it needs a setting for the test servers as Q150.18 has, or a shorter match.
- [x] **4.2 The record after the match, and the limits** (large). UI3.1, RM7.2 to RM7.5. The match record from the card at the top
  of the stats panel (Q148.29), opened as a window so the card stays short. The messages of the limits: in the lobby for a
  player who was refused or removed, in the waiting room for a room held back ("Daily game limit reached, try again after
  00:00 UTC", the exact words of RM7.4), after a match, in the chat, and on the game screen at 2,000 actions, where the
  player can still end the turn. Say what is new against the design in `screens.md` UI2.1 (FE-01).
  - Built (2026-12-25); not ticked, because the full check is over its 5 minutes. Three runs took 5.21, 5.42 and 5.04; everything in
    them passed except the time. In the same hour the harness alone took 142 s on the code before this item and 138 s with it (82 s when it was
    made faster), so the computer is slower, not this item. The full check was not timed on the earlier code. Next: a green full check, then tick this item.
  - `EndedMatchRecord.tsx` (loaded when first opened, FE-09) shows the record in `MatchRecordWindow.tsx`. The
    waiting room shows `isHeldBack`, and `rejectionText.ts` has the text for the 2,000 actions during a match. The texts in the lobby, after
    a match and in the chat were there already; tests now cover those after a match and in the chat. New browser tests: `dailyLimits.spec.ts`, and one in
    `endOfMatch.spec.ts`; `matchHistories.spec.ts` opens the real record from the card.
  - Before it, the failing `rematch.spec.ts` (Q150.28): its two matches take about 2,150 actions a player, and the server counts them exactly
    right. The test servers now have `ACTIONS_PER_DAY`; the live site keeps 2,000.
  - Differs: the panel scrolls to the reason for every refused action, not only for the limit (Q150.29). A key pressed on a page that is open over
    the match no longer reaches the window below it (`useDialogFocus.ts`): Tab did not work there.
  - For later items: **4.3** A page over the match makes the game `inert`; the open window then ignores the keyboard. **Finisher** the
    screenshots of `dailyLimits.spec.ts`, `endOfMatch.spec.ts` and `matchHistories.spec.ts` are not committed.
  - Ticked by the coordinator (2026-12-25): the full check on this code is green in 3.61 minutes. Windows had been optimizing the drives
    during the three slow runs.
- [x] **4.3 Maintenance on the screens** (large). RM9.2, RM9.3, UI3.1. The maintenance message in place of every page, the rules
  page and the privacy notice included, with "Try again"; the rules page is made by `tools/rulebook/`, and its published
  copy must stay the same (`npm run harness:check`). The page `/maintenance/` as `test-room/` (`vite.config.ts`,
  `testRoomPage.tsx`): the secret, the state, the running matches, on and off with the steps of 3.1, and using the site in
  this browser. A browser test switches maintenance during a match, and continues it afterwards.
  - Done (2026-12-25). `MaintenanceMessage.tsx` stands in place of the whole site in `SiteScreens.tsx`, except when the page is outdated,
    which asks for a reload first. `PageOutsideMaintenance.tsx` puts it on the privacy notice and the test room page, and
    `tools/rulebook/withMaintenanceMessage.ts` on the site's rules page, where "Try again" loads the page again. The page
    `/maintenance/` is `maintenancePage.tsx` with `MaintenancePanel.tsx`; its steps are in `switchMaintenanceOn.ts`. The browser test is
    `maintenance.spec.ts`, on a server of its own (`MAINTENANCE_SERVER.ts`). The full check is green in 3.75 minutes.
  - Differs: a human check that is open when maintenance starts is given up (`HumanCheck.tsx`); otherwise "Try again" would have done nothing.
  - For later items: **4.4** The rules page, the privacy notice and the test room page each make one more request (`/api/site-status`), for
    `worker-requests-per-visit`. **Finisher** the screenshots of `maintenance.spec.ts` are not committed. A test lock
    keeps its sizes apart, with any number of workers (2026-12-25). Its server keeps its data in `.wrangler/maintenance`.
- [x] **4.4 The exit criteria of the screens** (small). Go through UI2 and UI3.1 and compare the game screen side by side with the
  approved design: each difference is in `screens.md` UI2.1 or fixed. Check `worker-requests-per-visit` after 3.2 and 4.1.
  - Compared (2026-12-25) with the design drawn at 1920x1080; not ticked, because of the three large differences below. Fixed: the status in the tribes
    panel (Playing, Waiting, Away, Left) had lost its size and colours in 4.1; the top bar's clock now looks as designed, with its labels in UI2.1 (Q150.31).
  - Large, not built and not in UI2.1; the coordinator decides whether to build them or to list them there:
    1. The selected hex panel shows a flat coloured hexagon, not a picture of the hex (UI2.5). Phase 09 was to replace it with the 3D tile (Q94.5) and did not.
    2. The Traditions window is a long list that scrolls: texts first, then a separate list of Adopt buttons, then the spirit guidances. The design fits
       it in two columns, with Adopt beside each tradition and each spirit guidance as a button with its price.
    3. The Discoveries window shows the held cards one below the other, with one shared list of techs to discover. The design has the card row on light
       paper with the price on each Take button, the held cards side by side with the free holding places, and a Discover button on each card. The
       card texts also show the rules' brackets ("[Human]").
  - `worker-requests-per-visit` is 8 of 10 for each player, measured by `firstPath.spec.ts` at 1920x1080. The one request more of 4.3 is on the rules page, the
    privacy notice and the test room page, which that visit does not open: a visit that also opens the rules page makes 9.
  - Site rules: all 817 scenarios are required and pass (`npm run harness:phase-end`). Every rule of the four files has one, except the 8 with an approved
    exception: AC1.8, AC4.1, RM1.5, RM1.13, RM5.7, SV1.5, SV3.2 and HI2.2. The server test that RM1.5's exception names did not exist; it is
    `roomCodes.test.ts` now.
  - The full check is green in 4.8 minutes, against 3.75 at 4.3; the reason was not looked for.

- [x] **4.5 The picture of the selected hex** (large). UI2.5, Q94.5, FE-01, difference 1 of 4.4. The selected hex panel shows a picture of the
  hex itself with its 3D tile, in place of the flat coloured hexagon. Within the bundle and model budgets, with nothing hidden from the player shown.
  - Done (2026-12-25), Q150.32. `SelectedHexDrawing.tsx` draws the hex in the map's own drawing area just before the map's next frame and copies it into the
    panel's canvas, with the models the map already has; `HEX_PICTURE.ts` holds its sizes. Until the models are there, the hex has its land colour.
    Compared with the design at 1280x720 and 1920x1080 on all ten land types, Sea included, and with every kind of piece. Selecting a hex took about as
    long as without the picture (drawn without a graphics card: 0.34 seconds at 1280x720 with and without, 0.55 against 0.52 at 1920x1080).
  - Differs: an undiscovered hex cannot be selected (`isSelectableHex.ts`), so there is no picture of one. Fixed on the way: at 1280x720 the panel of a hex with only
    a settlement could not be scrolled with the keyboard (FE-06); the panel can now be reached with Tab, as the stats panel can.
  - For later items: `island.spec.ts` checks the pictures and makes the new screenshots `selected-hex`. **Finisher** every screenshot with a selected hex changes.
- [x] **4.6 The Traditions and Discoveries windows as designed** (large). FE-01, differences 2 and 3 of 4.4. Both windows laid out as in the approved
  design, and card texts without the rules' brackets, on every screen that shows them. What the windows do stays as the spec says. Then tick 4.4.
  - Decided by the coordinator (2026-12-25): the three differences are built, not listed in UI2.1. The exit criteria ask for them, and the owner approved
    the design (D12); listing them would change what was approved.
  - Done (2026-12-25), Q150.33. Compared with the design at 1280x720 and 1920x1080, with the design's own cards and with 7 cards held, 5 Humans and 24
    complete cards. Traditions fits whole at 1280x720 (with 5 home terrain buttons it scrolls a little); Discoveries scrolls there. What stays beside the
    design is in UI2.1. Messages, a close vote and a rematch question stick to the bottom of both windows, so they show at any scroll position.
  - For later items: the window styles are in `GameDialog.module.css`, `TraditionsWindow.module.css` and `DiscoveriesWindow.module.css`. `cardText.ts` takes the
    brackets off a card text; the data and what is sent keep them. The prices of taking, stealing and discovering are now in `src/shared/`.
    **15** the card pictures are drawn 60 pixels wide (`CardPicture.tsx`). **Finisher** every screenshot with an open game window changes.

### Finish

Written by the finisher and the coordinator.

Finisher (2026-12-25), no findings:

- Every section the phase builds carries phase 14 in `harness/required.yaml`.
- Local: `npm run check` green in 3.83 minutes; `npm run harness:phase-end` green.
- GitHub run 51832540162 on `9dcf278`: green. `check`, 1280x720 and 1920x1080 passed at once; 2560x1440 passed on the one rerun.
  The first time "a match moves to another tab, is taken back and shows the lobby as soon as its login ends"
  (`accountSettings.spec.ts`) waited over 5 seconds for the log-out button: the trace shows it arriving under a second later.
- Screenshots made locally with two workers, at the three sizes. Two tests failed once there and passed when run again
  alone: `firstPath.spec.ts` at 1920x1080 (no "in a match" status within 5 seconds) and "a guest signs up during a match by
  keyboard" (`accountScreens.spec.ts`) at 2560x1440 (the confirm-email panel did not get the focus).
- `docs/enforcement.md`: no change; the new budget and tests run in checks that are listed.

#### Phase review (2026-12-25)

Verdict: ready after fixes; no blocker, and no place where the code departs from HI1, HI2, RM7, RM8.7, RM9 or SV1.8.

- [x] **R1 (should fix) "Going back" leaves out two effects.** D1-02, D1-03. The previous version works with `0011`: its 521 server tests pass on it, and it loads
  a saved match with `dayActions`. Missing: (a) its `claimRematch.ts` does not clear `rooms.record_id`, so after a rematch on the old version the room still names the
  first match's record, and the new version, once back, opens the wrong match there until the next rematch or the room's deletion after 24 hours; (b) it
  drops `dayActions` at its first save, so actions counted so far that day in a running match, and those taken under it, are lost; it also neither limits nor counts
  chat messages. Fix: add both to "What happens while the previous version is live"; add a step just before the new version goes live again, `UPDATE rooms SET record_id = NULL
  WHERE record_id IS NOT NULL` with `wrangler d1 execute --remote`; replace "Not tried yet" with what was tried (a real `wrangler rollback` was not).
  fixed: both effects and the lost counts are under "Going back", with the database command as step 2 and what was tried.
- [x] **R2 (should fix) A changed protected file is not named for approval.** WF-04, WF-19. `e2e/STAND_IN_VARS.ts:14` raises `SITE_MATCHES_PER_DAY` to 10,000 and
  `ACTIONS_PER_DAY` to 1,000,000 for the browser tests' servers. Fix: mark the lines of Q150.18 and Q150.28 "Protected (WF-04), `e2e/STAND_IN_VARS.ts`", and say that the real
  limits of 50 and 2,000 are still tested by the harness scenarios, `matchStarts.test.ts` and `dayActions.test.ts`.
  fixed: Q150.18 and Q150.28 name the file and the tests of the real limits. Every other protected file `npm run protected` lists is now named too.
- [x] **R3 (suggestion) Two browser tests failed because the computer was slow, not from a fault.** FE-12, TE-09. `accountScreens.spec.ts:103`: with a longer wait
  the focus reached the panel 18 of 18 times, after 1.8 to 11.6 seconds; the test allows 5. `accountSettings.spec.ts:213` passed 8 of 8. Fix: 15 seconds for the confirm-email
  focus, the log-out button in `openLogOutInAnotherTab` and `chooseUsername`; what they check is unchanged. List it for approval.
  fixed: 15 seconds for the three waits (Q150.34). The 13 tests of the four spec files they are in pass at 2560x1440 with two workers.
- [x] **R4 (suggestion) The 2560x1440 browser job nears its limit of 20 minutes.** `check.yml`. 8.9 minutes in phase 12, 12.7 in 13, 13.2 to 15.3 now. Fix: nothing now; a
  note for phase 15, such as splitting that size over two jobs.
  answered: nothing changes now; the note is in the phase 15 file, under Builds, item 5.
- [x] **R5 (suggestion) A test project added later would silently not run.** WF-20, TE-04. `package.json:21` names the projects one by one. Fix: `vitest run --project "!engine"`
  as the second half; update its approval line.
  fixed: the second half is `vitest run --project "!engine"`, which runs the same 128 server and client test files; the approval line says so.
- [x] **R6 (suggestion) The match end is exactly on its budget, and only one way of ending is tested.** D1-04. `endedRoom.test.ts:131`. Rows for a match of 4, limit 12: last
  turn 12 (tested), last leaver of a running match 11, last leaver of a saved game 12. Fix: test the saved game's case too.
  fixed: `leaveSavedGame.test.ts` measures the last leaver of a saved game of 4 with actions counted that day: 12 rows, on the limit.
- [x] **R7 (suggestion) A match record's id is a plain `string`.** TS-08. `MatchRecordView.ts`, `HistoryEntryView.ts`, `HistoryPlace.ts`, `OpenRecordIntent.ts` in `src/shared/`.
  Room ids on the server are plain too. Fix: a branded `MatchRecordId`, or leave it and say so.
  answered: it stays a plain `string`. A brand would change about 25 files, 4 of them protected in `tools/harness/`, and room ids are plain
  too. The server only looks a record up by the id, and any visitor may open any record (HI2), so a mix-up finds nothing. Listed under Known gaps.

One fixer takes them all. R4 becomes a note in the phase 15 file; the fixer decides R7.

#### Helper log

| Job | Minutes | Tokens | Tool calls | Result |
|---|---|---|---|---|
| Starter | 11 | 303,461 | 42 | done |
| Builder 1.1 | 20 | 224,992 | 29 | done |
| Builder 1.2 | 28 | 290,977 | 48 | done |
| Builder 2.1 | 20 | 248,113 | 37 | done |
| Builder 2.2 | 34 | 253,042 | 51 | done |
| Builder 2.3 and the check's reliability | 100 | 303,208 | 90 | done; no safe time saving found |
| Builder 3.1 | 18 | 235,832 | 35 | partial: built, the check is over its time |
| Fixer, the check's time | 52 | 202,389 | 45 | done: 5.2 to 3.6 minutes |
| Builder 3.2 and the scenario of the last player left | 41 | 325,011 | 59 | done |
| Builder 4.1 | 36 | 304,761 | 63 | done; one browser test fails, passed on to 4.2 |
| Builder 4.2 and the rematch browser test | 44 | 275,975 | 69 | partial: built, the check over its time while Windows optimized the drives |
| Builder 4.3 | 15 | 225,456 | 32 | done |
| Builder 4.4 and the browser test of maintenance | 23 | 271,361 | 70 | done; three large differences become 4.5 and 4.6 |
| Builder 4.5 | 18 | 204,731 | 29 | done |
| Builder 4.6 | 29 | 269,411 | 50 | done |
| Finisher | 41 | 139,836 | 42 | done; one browser job green on its rerun |
| Phase reviewer | 15 | 340,879 | 54 | done, R1 to R7 |
| Fixer (R1 to R7) | 10 | 153,183 | 26 | done |
| Releaser | 22 | 95,907 | 19 | done; branch check green |
| Deployer | 4 | 77,577 | 10 | done; no match or maintenance tried live |

## Report

Written by the releaser (2026-12-25).

**Built.** Every match that ends, by its end or by leaving, leaves a record with a history per player, open to anyone:
the record on the end-of-match card and the histories by a click on a name. The site keeps to its daily limits per player
and for the whole site, reset at 00:00 UTC, with a message for each, and pauses between mutes and between rematch
questions. Maintenance: the switch and the count of running matches behind the site's secret, running matches and waiting
rooms closed, the maintenance message in place of every page, and the page `/maintenance/` for the people who run the
site. One migration, `0011`. No new dependency.

Added during the phase, from the comparison with the approved design (4.4): the selected hex panel shows a picture of the
hex with its 3D tile and pieces (**4.5**), and the Traditions and Discoveries windows are laid out as designed, with card
texts without the rules' brackets (**4.6**).

**To try.** On the live site:
- Finish or leave a match and open it in each player's history; open another player's history without logging in.
- Open `/maintenance/`. It asks for the site's secret, the value of `SITE_SECRET`, which only the owner has; if it is lost,
  `npx wrangler secret put SITE_SECRET` sets a new one. Switch maintenance on while a match runs, see the message in the
  other browsers, switch it off, press "Try again" and continue the match from the saved games.
- On the game screen, select hexes to see their picture, and open the Traditions and Discoveries windows.
- The daily limits are too high to reach by hand; the harness scenarios and the server tests check them.

**Differences from the phase file.**
- Items 4.5 and 4.6 were added.
- A chat message carries its sender's account id, so a player who left the room can still be opened.
- A human check that is open when maintenance starts is given up.
- The server and the harness got work the phase file does not name, to keep the check reliable and under 5 minutes
  (Q150.21, Q150.23).
- Known gaps: all listed above under Known gaps.
- Going back to the previous version needs a database command before the new version goes live again ("Going back").

**Decisions.** Q150.1 to Q150.34, listed under For the owner's approval with the protected files they change. Hard to
undo: the migration (Q150.1) and what a match record keeps for good (Q150.2).

**Checks.** `npm run check` (green, 3.9 minutes) and `npm run harness:phase-end` (green) passed locally on the final code
(2026-12-25). The finisher's branch check (run 51832540162, on 9dcf278) was green, its 2560x1440 job on one rerun. The
phase deploys only on a green branch check of the final code.

**Not tried.** A real `wrangler rollback`, and anything on the live site: nothing of this phase is deployed.

**Review findings** (no blocker).
- R1 fixed: "Going back" names both missing effects and the database command; the previous version was tried on a
  database with `0011`.
- R2 fixed: the raised limits of the browser tests' servers are named for approval, as is every other protected file.
- R3 fixed: three browser tests' waits are 15 seconds (Q150.34).
- R4 answered: the 2560x1440 browser job nears its time limit; noted for phase 15.
- R5 fixed: a test project added later runs too.
- R6 fixed: the match end of the last leaver of a saved game is measured, 12 of 12 rows.
- R7 answered: a match record's id stays a plain `string`; listed under Known gaps.
