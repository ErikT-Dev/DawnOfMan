# Phase 12: Rooms and chat

Status: done

## Goal

Rooms work as the spec says, from creating one to the rematch after the match, with the room
chat, one thing at a time per player, one tab per match, replays, the limit on rejected
messages, and test rooms with bots.

## Covers

- `rooms.md`: RM1.1–RM1.12 (finishing RM1.1, RM1.2, RM1.5, RM1.6 and RM1.9 from 02), RM2.1–RM2.2,
  RM3.1–RM3.2, RM4.1–RM4.3, RM5.1–RM5.7, RM6.1–RM6.2, RM8.6, RM10.1.
- `accounts.md`: AC1.7, AC1.13 and AC1.15, changed by the owner's two decisions (item 8).

## Builds

1. Rooms in full (RM1): public and private, sizes 2 to 4 and changing them, the owner passing on,
   the public list in the lobby, leaving a waiting room, the question to accept the start and its
   20 seconds, the 2-minute wait after declining, and removing a player whose connection has
   been closed for 10 seconds. The waiting room's connection to the room replaces phase 02's
   asking the site every 3 seconds (Q43.1), and the budget `waiting-room-requests-per-minute`
   is then tightened to what the connection costs, or retired, in a `HARNESS:` commit on the
   record; retiring it takes it off `harness/required.yaml` and waits for the owner's approval
   (WF-05, TE-04).
2. One thing at a time (RM2), one tab per match (RM3.1), and closing a connection after 30
   rejected messages in a minute (RM8.6).
3. After the match (RM4): staying in the room, deleting it, the rematch.
4. The room chat (RM5): messages saved before they are sent, cleaning, length and speed limits,
   muting.
5. Replays kept 30 days after the match (RM6.2) and the replay export (RM6.1).
6. Test rooms with bots, behind the site's secret (RM10).
7. The screens, designed by Claude as they are built (D12) in the game's look of 08: the lobby
   with public rooms and joining by code, the waiting room with its start question, the chat on
   the waiting room and on the game screen, where it opens from the screen itself (UI2.10), and the
   end-of-match screen with the rematch.
8. Two changes to the accounts of phase 11, decided by the owner on 2026-12-23 (review findings R8
   and R9 there). Each is written into the spec first, with its scenarios carrying phase 12:
   - Asking for a password reset gets the same answer for every address, so it does not tell
     whether the address belongs to an account or is confirmed (AC1.7; today it refuses with
     `email_not_confirmed`). The answer's time must not tell either.
   - A wrong password when deleting an account counts as a failed login on that account, so the
     human check of AC1.13 applies there too (AC1.13, AC1.15).

## Required scenarios

Six scenarios in these files need saved games, leaving a match or the daily counts and moved to 13
and 14 (Q148.1).

- `harness/scenarios/rooms.yaml`: every other scenario (RM1, RM2).
- `harness/scenarios/connections.yaml`: every scenario (RM3, RM8.6).
- `harness/scenarios/after-the-match.yaml`: every other scenario (RM4).
- `harness/scenarios/chat.yaml`: every other scenario (RM5).
- `harness/scenarios/replays.yaml`: every other scenario (RM6).
- `harness/scenarios/test-rooms.yaml`: every other scenario (RM10).
- `harness/scenarios/accounts.yaml`: the scenarios item 8 changes and adds (AC1.7, AC1.13, AC1.15).

**Measured from this phase:** budgets `d1-rows-read-per-lobby-load`,
`d1-rows-written-per-match-start`.

## What the owner can try

On the live site: create a public room of 3 and see it listed in another browser, change its
size, chat while waiting, accept the start, play, mute a player, and ask for a rematch after the
match. With the site's secret, create a test room and play against bots.

## Known gaps

- A match cannot be closed and continued, and nobody can leave a running match (13).
- The end-of-match screen has no match record yet (14).
- A match that everyone has left goes on until 13 closes it after 5 minutes. Each costs about 1,440 GB-s and
  3,500 database rows a day (estimates), so about 9 of them use up the site's daily duration (R5).
- Accepted mutes and rematch questions have no limit, and each mute reads the whole chat again (R6, 14).
- A room closed because its save is outdated is never emptied, its replay records included (R7, 13).
- When the players' seats cannot be written after a match was made, the players see the old screen while the
  clock runs, until one of them reloads or connects again (R8, Q148.15).
- A tab that was offline when its room moved to another tab takes the room back when it reconnects
  (R9, Q148.21). No data is at risk.

## Exit criteria

Everything in `kit/process/plan.md` "What every phase must meet", and:

- A browser test fills a room of 4 in four windows, plays to a few turns with chat, and opens the
  match in a second tab of one player (MP-11).

## For the owner's approval

- approved (2026-12-24). Q148.4 (**hard to undo**): a change to the live database adds columns and tables for rooms, the
  2-minute waits, unfinished matches and replays. Rooms that are still waiting for players when it
  runs are closed; running matches go on. Option: keep waiting rooms and clean them up daily. Shows
  up as a player in such a room finding themselves in the lobby. **Going back to the previous version
  needs two more commands** ("Going back" below): without them, players in the room of an ended match
  get an error on every visit. They close every waiting room and every room of an ended match, with
  its chat; running matches go on.
- approved (2026-12-24). Q148.1 (protected, WF-04; TE-04: moves requirements to later phases): `harness/required.yaml` gives
  five scenarios phase 13 and one phase 14, because they need saved games, leaving a match or the
  daily counts. Option: build those now. Shows up in the harness report.
- approved (2026-12-24). Q148.10: after a password-reset request the player always sees the same answer, also when the
  address already had its 3 emails today or the email could not be sent; only the site-wide limit of
  90 emails is still told. Option: tell the daily limit, which gives away that the address has an
  account. Shows up on the "Forgotten password" page.
- approved (2026-12-24). Q148.10 (protected, WF-04; TE-04: names leave the required list): in `harness/required.yaml` three
  account scenarios are renamed to what the owner's two decisions make happen: "A reset for an address
  no account has confirmed is refused", "A reset that would be the fourth email of the day for the
  account is refused" and "Deleting an account with a wrong password is refused and changes nothing".
  Five new ones join them; all eight carry phase 12. Shows up in the harness report.
- approved (2026-12-24). Q148.10 (protected, WF-04): the site driver in `tools/harness/` waits for the
  reset email that now comes after the answer, and can delete an account without the human check.
- approved (2026-12-24). Q148.5 (spec RM1.7): the lobby lists public rooms with a free place, at most the 40 that have waited
  longest. Option: every room, page by page.
- approved (2026-12-24). Q148.7 (spec RM3.1): a room is open in one browser tab at a time also before and after its match.
  Option: only during the match. Shows up when a player opens the site in a second tab.
- approved (2026-12-24). Q148.8 (spec RM5.6): muting a player hides all their messages, and undoing it shows them all again.
  Option: messages sent during the mute stay hidden for good.
- approved (2026-12-24). Q148.6 (spec RM1.11): a player who joins a room but never connects loses the place after 10 seconds.
  Option: keep the place for ever.
- approved (2026-12-24). Q148.2, Q148.3, Q148.12 and Q148.13: the limit of 3 unfinished matches is built now; which part of a
  room lives in the database and which in the room itself; how replay records are kept and exported;
  and leaving a running match is refused until phase 13. Options in Q148.
- approved (2026-12-24). Q148.14: setting a room to the size it already has changes nothing, and a player who accepted the
  start can still decline until the match starts. Option: an acceptance is final. Shows up in the
  waiting room.
- approved (2026-12-24). Q148.15: the database marks a room as running before the room makes its match, so nobody can leave in
  between. Option: the other way round, as before. Shows up nowhere unless a start fails halfway; then
  the next player to connect finishes it. Until someone connects or reloads, the players see the old
  screen while the first turn's clock already runs (R8).
- approved (2026-12-24). Item 1.1 (protected, WF-04): the site driver in `tools/harness/` leaves rooms, changes their size,
  puts saved games into the database and checks that a refused step leaves the three new tables alone;
  `createHarnessSetup.ts` names the server test that measures `d1-rows-written-per-match-start`.
- approved (2026-12-24). Q148.16: when a player's 10 seconds away and the start question's 20 seconds have both run out, the
  one that ended first counts; a player is away only when all their windows are closed; and a waiting
  room that missed a change is looked at once a day. Options in Q148. Shows up in who is removed from a
  waiting room.
- approved (2026-12-24). Q148.17 (WF-05) and item 1.2 (protected, WF-04): the site driver in `tools/harness/` connects the
  players of waiting rooms as browsers do, moves the room's own stored times on `wait` and then tells
  the room to act; `HARNESS.md` says who is connected. Shows up in the harness report.
- approved (2026-12-24). Q148.18 (WF-05): the budget `waiting-room-requests-per-minute` is tightened from 20 to 1, and
  `worker-requests-per-visit` (10) now counts everything until the match opens. Option: retire the
  first one. Shows up in the harness report.
- approved (2026-12-24). Q148.18: a player who is out of the waiting room sees the lobby with a short reason; and a player who
  makes the window narrower than 1280 px in a waiting room loses the place after 10 seconds. Option:
  keep the place behind the "larger screen" message.
- approved (2026-12-24). Q148.19: each public room tells the lobby's list of its changes, and the list is corrected once a day
  if a change was missed. Option: read the list again every few seconds. Shows up, rarely, as a listed
  room that can no longer be joined.
- approved (2026-12-24). Q148.19 (WF-05) and item 1.4 (protected, WF-04): two new scenarios check the list of public rooms;
  `harness/required.yaml` names them, the site driver in `tools/harness/` reads the list, and
  `createHarnessSetup.ts` names the server test that measures `d1-rows-read-per-lobby-load`. Shows up in
  the harness report.
- approved (2026-12-24). F2 (protected, WF-04): `package.json` runs the harness beside lint and types; `vitest.config.ts` runs
  the engine's and client's tests in threads; `tools/harness/` and `tools/simulator/` play the simulated
  matches while the scenarios run (`runSimulation.ts` is now `playSimulation.ts` and
  `measureSimulation.ts`). Nothing is checked less. Option: leave the check at its 5-minute limit. Shows
  up as a check of about 3.6 minutes instead of 5.
- approved (2026-12-24). Q148.21: the tab opened last gets the room, also from another browser. The old tab says so and offers
  "Take it back"; after 30 refused messages the page offers "Connect again" instead of reconnecting by
  itself. Options in Q148. Shows up when a player opens the site in a second tab.
- approved (2026-12-24). Item 2 (protected, WF-04): the site driver in `tools/harness/` writes a given running match into its
  room, plays game steps over a player's connection in tab 1 or 2, and reads the match back for `then`.
  Shows up in the harness report.
- approved (2026-12-24). Q148.22: after a match, the room still names the players who have left it; its 24 hours start when it
  notes the end in the database; and joining another room takes a player out of it only if the join
  succeeds. Options in Q148. Shows up on the end-of-match screen and in the lobby.
- approved (2026-12-24). Item 3.1 (protected, WF-04; WF-05): the site driver in `tools/harness/` makes rooms whose match has ended,
  with their chat, and reads the chat back for `then`; `HARNESS.md` says who is in such a room. Shows up in
  the harness report.
- approved (2026-12-24). Q148.23: a match's replay record is made when the match ends; a deleted room keeps only these records,
  and the export by room code gives the match that ended last with that code. A room closed because an
  update changed the saved format keeps everything, its replay records included, until a later phase
  settles it (R7). Options in Q148. Shows up only in the export for the people who run the site.
- approved (2026-12-24). Item 5 (protected, WF-04; WF-05): the site driver in `tools/harness/` exports replay records with the
  site's secret, reads their log for `then`, and lets time pass in deleted rooms that still hold one;
  `HARNESS.md` says what `log` means there. Shows up in the harness report.
- approved (2026-12-24). Q148.24 (WF-05): a player who accepted a rematch can still decline until it starts; one with 3 unfinished
  matches can neither ask for it nor accept it; the room's size becomes the number of players in the
  rematch; `HARNESS.md` says when a rematch is refused. Options in Q148. Shows up on the end-of-match
  screen.
- approved (2026-12-24). Item 3.2 (protected, WF-04): the site driver in `tools/harness/` asks for and answers a rematch over a
  player's connection. Shows up in the harness report.
- approved (2026-12-24). Q148.25 (WF-05): a player who leaves a waiting room and comes back reads only the chat since then; a
  message sent just before a connection broke is sent again; only a player who is in the room can be
  muted (new reason `cannot_mute` in `HARNESS.md`); the privacy notice says that mutes are stored
  (AC4.1). Options in Q148. Shows up in the chat and on the privacy notice.
- approved (2026-12-24). Item 4 (protected, WF-04; WF-05): the site driver in `tools/harness/` mutes players and, before it
  reads who received which messages, waits until everything sent has arrived; `HARNESS.md` says what
  `delivered` means; the leak check in `tools/simulator/` reads the chat messages. Shows up in the
  harness report.
- approved (2026-12-24). Q148.26: a test room is made on the page `/test-room/`, which nothing links to; it needs the site's
  secret and a login. Its bots take up to 3 actions a second, play on when nobody is connected and accept
  every rematch; the 3 unfinished matches do not count there. Options in Q148. Shows up only for the
  people who run the site.
- approved (2026-12-24). Item 6 (protected, WF-04): the site driver in `tools/harness/` creates test rooms with and without the
  site's secret. Shows up in the harness report.
- approved (2026-12-24). Q148.27: the look of the lobby and the waiting room. A new room is private unless the player chooses
  public; only the owner sees the size buttons; a player who is out of a waiting room, also after
  declining, reads why and when they can join again. Options in Q148. Shows up in the lobby and the
  waiting room.
- approved (2026-12-24). Q148.28 (WF-05), **a change to the approved game screen (D12)**: a "Chat" button with the unread count
  sits in the top right corner of the map. The open chat is a panel there, as high as the map, and the
  island is drawn smaller beside it, so no hex, panel or button is covered. Nothing else on the screen
  changes; `screens.md` lists it. Options: a button in the top bar, or a panel over the map. Shows up on
  the game screen.
- approved (2026-12-24). Q148.28: in the waiting room the chat is always open beside the room; after reopening the page the
  unread count starts after the player's own last message. Options in Q148. Shows up in the chat.
- approved (2026-12-24). Q148.29 (WF-05), **a change to the approved game screen (D12)**: after the match the card "The match is
  over" at the top of the stats panel also shows the winners' icons, who is still in the room, the
  rematch question with its seconds, and "Leave room". A question also shows inside an open window. The
  top bar says that the match is over, and the tribes panel marks the winners; `screens.md` lists it.
  Options: a screen of its own, or a window over the map. Shows up on the game screen after a match.
- approved (2026-12-24). Q148.29: "Leave room" after a match goes to the lobby without asking again; the card says that there is
  no way back. The notices of a tab that lost its room get the site's look. Options in Q148.
- approved (2026-12-24). Item 7.4 (protected, WF-04): `e2e/STAND_IN_VARS.ts` gives the browser tests' local servers a fixed
  site secret made for tests, so the tests never read the one in `.dev.vars` and it cannot end up in a
  failed test's trace. Shows up nowhere on the site.
- approved (2026-12-24). Q148.30 (protected, WF-04): `playwright.config.ts` runs the browser tests one at a time instead of two,
  because two at a time overloaded GitHub's computers and made tests fail at random. Options: two at a
  time with longer time limits (rejected, WF-06). Shows up only in GitHub's check, which takes as long as
  before.
- approved (2026-12-24). Q148.31 (WF-05): when the database cannot be reached, a player who asks for or answers a rematch is
  told "The server could not save that. Try again."; `HARNESS.md` names the new reason `not_saved`.
  Option: leave the buttons blocked until the page is reloaded. Shows up on the end-of-match screen.
- approved (2026-12-24). Q148.32 (spec RM5.4; WF-05; protected, WF-04): invisible characters that turn the direction of text
  around become spaces in a chat message; a new scenario checks it and `harness/required.yaml` names it.
  Option: let them through. Shows up in the chat.
- approved (2026-12-24). Q148.9 (WF-05): one chat scenario broke the limit of 1 message every 2 seconds and now waits.

### Going back

Only for when the new version must be taken off the live site after the deploy (D1-03). Step 2 was
tried on a local database with this phase's migration and the previous version's code (2026-12-24, R1);
step 1 cannot be tried before the deploy.

1. `npx wrangler rollback`. It is not refused: this phase changes no Durable Object class.
2. At once after it, since until then a player in the room of an ended match gets an error:

   ```bash
   npx wrangler d1 execute dawn-of-man --remote --command "UPDATE accounts SET room_id = NULL WHERE room_id IS NOT NULL AND room_id NOT IN (SELECT id FROM rooms WHERE state = 'running' AND accepted = '[]'); DELETE FROM rooms WHERE state <> 'running' OR accepted <> '[]';"
   ```

   It closes the waiting rooms, the rooms of ended matches and a room whose start stopped halfway. Their
   players find themselves in the lobby and can create and join rooms. Running matches go on, but bots in
   test rooms no longer play.

3. The new tables and columns stay; the previous version ignores them. The next deploy of the new version
   needs a new migration that repeats three steps of `0009`: close the waiting rooms, and empty
   `unfinished_matches` and fill it from the running rooms. The previous version does not keep that table
   up to date, and players would be refused for matches that have ended.

## Waiting for the owner

Two settings of the owner's computer. Neither stops the work; both make local checks fail at random (F1, F2).

- **Avast and local connections.** In Avast's settings, add exceptions for `http://localhost:*` and
  `http://127.0.0.1:*`. Whether an exception is enough is not known; if stalls go on, turn the Web
  Shield off for 10 minutes while Claude repeats the runs, to settle the cause. Check: 20 runs of
  `e2e/publicRooms.spec.ts` at each size all pass.
- **The port range.** In a command prompt opened as administrator:
  `netsh int ipv4 set dynamicport tcp start=49152 num=16384` (Windows' own default; it is now 1024 to
  15000). Check: `netsh int ipv4 show dynamicport tcp` shows 49152.

Nothing else. The site's secret for test rooms and the replay export is `SITE_SECRET`, which the owner set
on the live site in phase 02 (`npx wrangler secret list` names it, checked 2026-12-23). The owner
needs its value to try a test room; if it is lost, `npx wrangler secret put SITE_SECRET` sets a new
one (`!` prompt, paste the value when asked).

## Progress

Weekly usage at start: 48% shown (this week allows twice the usual usage; phase 11's end figure). At the end: 65%
shown, so the 17 points count as 34 in the statistics, doubled as in phases 09 and 11.

Written by the starter (2026-12-23).

For every builder: read Q148 (`open-questions.md`) first; it settles this phase's open points. The
rules are `harness/spec/rooms.md`; the reason codes are in `harness/HARNESS.md`, and those missing in
`src/shared/REASON_CODES.ts` also need a text in `src/client/REASON_TEXTS.ts`.
- **Code to reuse:** `src/server/`: `handleSiteIntent.ts` (one route, `POST /api/site`, intents by
  `type`), `joinRoom.ts`, `createRoom.ts`, `answerStart.ts`, `startMatchWhenAllAccepted.ts`,
  `leaveWaitingRoom.ts` (statements for a batch), `freeClosedRoom.ts`, `Room.ts` (313 lines, close to
  TS-12's limit: put new work into files of its own), `handleRoomMessage.ts`,
  `ConnectionAttachment.ts`, `PlayersOnline.ts`, `hasSiteSecret.ts`, `exportReplay.ts`;
  `src/hosts/RemoteGameHost.ts` and `ReconnectingSocket.ts`; `src/client/SiteStore.ts`,
  `SiteScreen.tsx`. Test helpers: `src/server/testing/`, `src/client/testing/`.
- **The site driver** is `tools/harness/` (how it works: Q39, Q132.10). It is protected (WF-04): each
  change gets its line under For the owner's approval, and so do `harness/required.yaml`,
  `playwright.config.ts` and `vitest.config.ts`.
- **Time:** name every time column `..._at`, in D1 and in the room's own tables, and never cache such
  a time in the room's memory: `wait` moves the stored times back. The room's alarm does not fire
  early for that, so the driver then asks the room to do what is due, by the method the alarm runs
  (item 1.2).
- **`PROTOCOL_VERSION`** rises to 12 once in this phase, with the first change of a message (AR-10,
  item 8). `SAVE_SCHEMA_VERSION` stays 8: a raise would close every running match, and new tables in
  the room do not need one.
- **One migration** (`0009`, item 1.1) until it is deployed: later items add to it. Migrations only add
  (D1-02), apart from closing the waiting rooms (Q148.4).
- **Room actions stay cheap:** at most 2 rows per accepted game action (DO-03), one alarm (DO-04).
- Every new message is tested as a hostile client would send it (MP-10, AC-04): someone not in the
  room, a forged token, malformed input; nothing changes.

Order and what builds on what: 8 stands alone and goes first. 1.1, then 1.2 (needs 1.1), 1.3 (needs
1.2) and 1.4 (needs 1.1). 2 and 4 need 1.2. 3.1 needs 1.2; 5 needs 3.1; 3.2 needs 5. 6 needs 1.1 and
3.1. 7.1 needs 1.3 and 1.4; 7.2 needs 1.3 and 4; 7.3 needs 1.3, 2 and 3.2; 7.4 is last.

- [x] **8 Password resets and deleting an account** (large). The owner's two decisions of 2026-12-23
  (Q148.10). First the spec and the scenarios, in a `HARNESS:` commit: AC1.7 (the same answer, which
  names no reason), AC1.4 (the notice), AC1.9 (a reset over an account's or address's limit sends
  nothing and says nothing), AC1.13 and AC1.15 (a wrong password counts as a failed login and the
  human check applies; "changes nothing" there no longer holds as written). In `accounts.yaml`: "A
  reset for an address no account has confirmed is refused" and "A reset that would be the fourth
  email of the day for the account is refused" are renamed to what now happens, "Deleting an account
  with a wrong password is refused and changes nothing" gets the count, and new ones cover an unknown
  address, the human check after 3 wrong passwords and a wrong password at login and deletion counted
  together. All of these carry phase 12; the old names leave `required.yaml` (TE-04, for the owner's
  approval). `HARNESS.md`: `email_not_confirmed` goes, `delete_account` takes `human_check`.
  Code: `requestReset.ts` keeps `email_invalid`, `human_check_failed` and `site_daily_cap` (checked for
  every address), answers `reset_requested`, and does the rest in `ctx.waitUntil`, so `worker.ts` hands
  `ctx` down. A failure there is logged without the address (AC-03). `deleteAccount.ts`: the
  `mayTry` of `logIn.ts` with the subject `account:<id>`, moved to a file both use; `DeleteAccountIntent`
  gets `humanCheck`, and in the client `AccountSteps.ts` does for deleting what it does for logging in.
  The driver must wait for an email sent after the answer, and must also notice one that should not
  come. Server tests: the replies for a confirmed, an unconfirmed and an unknown address are equal, and
  no database or email call is awaited before the reply.
  Done (2026-12-23). `PROTOCOL_VERSION` is 12. Before the answer the server reads only the site's email
  count, alike for every address (`requestReset.ts`); the account and the email come after it
  (`sendResetLink.ts`). A failed sending is logged without the address. `mayTryPassword.ts` is the
  human check of login and deletion.
  For later items: `handleSiteIntent` takes a `SiteCall` (the site's address and `background`, for
  `waitUntil`) as its third argument. The server tests' `sendSiteIntent` waits until such background
  work is done. In the driver, `request_reset` waits up to 2 seconds for an email, so a scenario where
  none comes takes those 2 seconds (`waitForResetEmail.ts`).
  The local database keeps the site's 90 emails a day (RM7.5) between browser test runs: after many
  runs in one day signups fail with "Daily limit reached". Run `wrangler dev` with `--persist-to` an
  empty folder, migrated first with the same option, before Playwright starts.
- [x] **1.1 Rooms on the server** (large). RM1.3, RM1.4, RM1.6, RM1.8 to RM1.10, RM1.12, RM2.1, Q148.2,
  Q148.3, Q148.4. The migration: `rooms.asked_at`, `ended_at` and `is_test`; `rejoin_waits` (room,
  account, time); `unfinished_matches` (account, room), filled from the running rooms; `replays` (room,
  code, `ended_at`); a partial index for the public waiting rooms; the waiting rooms closed and their
  players freed. Intents `leave_room` and `set_room_size`, both with `code` (`not_in_room` when it is not
  the player's room), and `answer_start` with `no`. The owner is the first in `players`. Order of
  checks: `set_room_size` checks `room_not_waiting` before `not_room_owner`, then `room_too_small`;
  joining and creating check `too_many_unfinished_matches` before `already_busy`. The question opens
  (`asked_at`) in the same statement that fills the room, by joining or by a smaller size, and closes
  with `accepted` emptied when a place is freed or the size grows; an answer after 20 seconds finds no
  question. Each change stays one batch of statements that check their own conditions, as
  `joinRoom.ts` does, since two requests can cross. `RoomView` gets who the owner is, when the question
  ends and the server's time. `unfinished_matches` is written at the start, not for test rooms. Budget
  `d1-rows-written-per-match-start` (10) in a server test, named in `createHarnessSetup.ts`. The driver:
  the steps `leave_room` and `set_room_size`, `given.accounts.saved_games` and `state: saved` as rows.
  Done (2026-12-23). `migrations/0009_rooms_and_matches.sql` is not applied anywhere yet, so later
  items may still change it; run `npm run db:migrate:local` before the next browser tests. The
  scenarios of RM1.3, RM1.4, RM1.6, RM1.8, RM1.9, RM1.10, RM1.12 and RM2.1 pass, except the two where
  the 20 seconds run out and the one of a closed connection (1.2), and the one that continues a saved
  game (13). No browser test was run. `RoomView` has `startQuestionEndsAt`
  (null when no question is open) in place of `isAskingToStart`, and `serverTime`; `isOwner` is on each
  player, true only while the room waits.
  For later items:
  - The index `waiting_rooms` (renamed in 1.2) is on (`public`, `asked_at`, `created_at`) for waiting
    rooms: the public list (1.4) uses it with `asked_at IS NULL`. The list must still compare the
    players with the size.
  - 1.2: between the migration and the new code, the old code can still fill a room without `asked_at`.
    Nothing asks its players until someone leaves, so the room should open the question when it reads a
    full waiting row with `asked_at` null. Until 1.2, a full room whose question ran out stays full.
    `removeWithRejoinWait.ts` has the statements for removing with a rejoin wait. An open question is
    `asked_at > now - START_QUESTION_LASTS_MS`, in SQL and in `startQuestionEndsAt.ts`.
  - A start is claimed in D1 first (Q148.15, `acceptStart.ts`, `finishStart.ts`): `running` with
    `accepted` not empty means that the room may not have its match yet. `connectToRoom` finishes it.
  - 3.1: `unfinished_matches` has no foreign key to `rooms` and no index by room, so remove its rows by
    account and room, as `freeClosedRoom.ts` does; rows whose room is gone do not count. `rejoin_waits`
    go with their room. The primary key of `replays` starts with `code`, `ended_at`, so the latest match
    of a code is found by it.
  - Phase 14: a start writes 6 rows for 4 players (budget 10), the last yes included. A daily count per
    player and one for the site would make 11.
  - Server tests: `testing/rowsWrittenBy.ts` counts a request's written D1 rows and
    `testing/migrationQuery.ts` gives one statement of a migration.
- [x] **1.2 The waiting room's connection** (large). RM1.9 to RM1.11, Q148.3, Q148.6, DO-04. The room
  accepts connections before it has a match; the message `room_view` carries the `RoomView` and goes to
  every player whenever the row changes, and on connect and `resync`. Everything that changes the row
  calls one method of the room, which reads it again, compares the players and moves the alarm to the
  nearest of: the question's end, the end of a player's 10 seconds, the match's own deadlines. When it
  fires, those who did not accept are removed with a rejoin wait, those away for 10 seconds without
  one, and a room left empty is deleted. A player's last closed connection is a time in the room's own
  storage, written only while the room waits (DO-02); joining starts it too. A removed player's
  connection is closed with a code of its own, so the browser shows the lobby and why. Logging out and
  deleting an account already leave a waiting room (`leaveWaitingRoom`) and must tell the room too.
  A room must not stay listed for ever because telling it failed. The driver: `connect` and
  `disconnect` in waiting rooms, the players of a given waiting room connected as browsers are, `wait`
  moving the room's times (`getDurableObjectStorage` of wrangler's test harness) and then calling the
  room; a call to the binding, like `connectedAccounts`, is not reachable from the internet.
  Done (2026-12-24); the full check took 4.46 minutes of its 5. `RoomRowFollower.ts` is the one method: it reads the row, removes who is due, sends
  `room_view`, moves the alarm and empties the room's storage when the row is gone. Everything that
  changes the row calls `refreshRoom`, which never fails the change itself.
  For later items:
  - **Until 1.3 the browser does not open the room's connection while waiting**, so the site removes
    every waiting player after 10 seconds. The browser tests cannot pass before 1.3; none was run here.
  - 1.3: `RemoteGameHost` ignores `room_view`. The close codes are `LEFT_ROOM_CODE` (4002, after
    `not_in_room` when the player was not in the room on connecting) and `START_NOT_ACCEPTED_CODE`
    (4003); the browser must not reconnect after either. When the match starts, the same connection
    gets the first `view` and then a `room_view` with `running`. While the room waits, `resync` is
    answered with `room_view` and every other message with `unknown_action`.
  - 1.3: the close frame arrives at once, but the local server ends the TCP connection only about 10
    seconds later, when the room hibernates. A client whose `close` event waits for that (Node's
    does) hears it late; check when the browser's comes, and never let a test or the driver wait for
    `connection.closed` after the room closed it (seven steps took 10 seconds each).
  - 1.4: a change of the public list can be sent from where `refreshRoom` is called, but the room also
    removes players itself (`RoomRowFollower.remove`).
  - 4: `handleWaitingRoomMessage.ts` answers messages before the match; the chat goes in there too.
- [x] **1.3 The browser follows its room** (large). AR-04, FE-03, Q43.1. The page opens the room's
  connection as soon as the player is in a room, waiting, running or ended, and keeps the same one from
  the waiting room into the game: `GameHost` gets room events, and the store takes `RoomView`s from it.
  `useWaitingRoomRefresh.ts` and `WAITING_ROOM_REFRESH_MS.ts` go. Refresh and restart keep the place.
  The host contract tests cover the new events (`GAME_HOST_CONTRACT.ts`). `RemoteGameHost` with its
  schemas must fit `initial-download` (200 KB). The budget `waiting-room-requests-per-minute`: measured
  in `e2e/firstPath.spec.ts`, then tightened or retired in a `HARNESS:` commit; retiring it is for the
  owner's approval (TE-04). `worker-requests-per-visit` now counts the room's connection once.
  Done (2026-12-24). `SiteScreens` holds the one connection (`useOpenGameStore.ts`) for as long as the
  player is in a room; `tellRoomWatch.ts` passes what it says to `SiteStore`. The budget is tightened to
  1 (Q148.18). The local browser tests of the waiting room and the match start pass at 1280x720,
  including the new `e2e/waitingRoom.spec.ts` (a refresh, a restart, and a start not accepted).
  For later items:
  - `GameHostEvent` has `room`; `GameStore` ignores it, since the room belongs to `SiteStore`
    (`followRoom`). While connected, the room of the connection wins over the site's answers.
  - A close code that ends the connection for good (2: another tab, refused messages) goes into
    `lastStatusOf.ts` and `ConnectionStatus`; `RoomLoss` is for those that end the player's place too.
  - 7.1: `SiteStoreState.roomLoss` holds why the player is out, `siteNoticeText.ts` its text. The next
    action clears it. When a player leaves or declines, the close can come before the site's answer; no
    notice is given then.
  - 4 and 3.2: the connection is the same before, during and after the match, so its history and
    questions can come through `GameHost` in every state of the room.
  - `e2e/readRoomState.ts` reads the room from `.wrangler/state`, so `firstPath` and `island` need a server without
    `--persist-to`.
  - 7.4: `e2e/waitingRoom.spec.ts` already covers a refresh in the waiting room;
    `e2e/restartRoomOf.ts` restarts a room.
- [x] **1.4 The public rooms** (large). RM1.7, Q148.5. `PlayersOnline` sends the list of public rooms on
  the same connection as the players online, to visitors too, read once per change and not per
  browser, and again after every change of a public waiting room (as `refreshPlayersOnline` is
  called, which never fails the change itself). A room in its start question is full and leaves the
  list. Seen by everyone, so it holds the code, size, usernames and icons only. Budget
  `d1-rows-read-per-lobby-load` (100) in a server test with more than 40 rooms, counting the site view
  and the list. A plain list with "Join" in the lobby is enough here; 7.1 gives it its look.
  Done (2026-12-24). The full check passed in 4.97 of its 5 minutes; a run just after the computer had
  started passed every step but took 5.41, over the budget. The harness run alone takes 145 s.
  The list is a message of its own, `public_rooms`, beside `players_online` on the
  same connection (`parseSiteListMessage.ts`). `RoomRowFollower.tellPublicList` is the one place that
  reports a change, for the site's actions and the room's own removals alike. The lobby with 50 public
  rooms reads 45 rows of its 100.
  **Open: local browser tests stall.** `e2e/publicRooms.spec.ts` passed at 1280x720 and 1920x1080 and
  failed at 2560x1440, where it has not passed yet; repeated, it also failed 7 of 20 runs at the two
  smaller sizes. A request gets no answer for 10 to 30 seconds; in the two traces read in full it ended
  as `human_check_failed`, from the call to the local stand-in. A test that joins with the code instead
  of the list failed in 4 of 14 runs on the commit before this item and in 6 of 14 after it, so the
  stall is older than this item; whether the item makes it more frequent, and the cause, are not known.
  For later items:
  - 7.1: `PublicRoomList.tsx` scrolls within 240 px. The lobby cannot create a public room yet
    (`SiteStore.createRoom` sends `isPublic: false`); `e2e/publicRooms.spec.ts` rewrites that request,
    and should use the new control instead. The text "A private room, joined with its code." goes too.
  - 6: a test room starts at once, so it is never in the list; keep it not public.
  - Every later item: the check has no time left in its budget; the next item that adds tests must make
    room first.
  - Finisher: GitHub's branch check decides on `publicRooms.spec.ts` and the local stalls; if they show
    there too, they are a finding.
  - `testing/databaseRowsUsedBy.ts` counts the D1 rows a server test reads and writes (it replaces
    `rowsWrittenBy.ts`).
- [x] **2 One tab, refused messages, and given matches** (large). RM3.1, RM3.2, RM8.6, Q148.7. A new
  connection of an account closes its older ones with a code; the old tab stops reconnecting, says the
  room was opened somewhere else and offers to take it back. RM3.1 replaces Q128.2: the test "sends no
  new view when a second window of a connected player opens or closes" (`RoomAway.test.ts`) changes to
  the spec's case, and closing the old tab does not make the player away. RM8.6: the times of a
  connection's latest refused messages live in its attachment (it survives hibernation and is no row);
  the 30th within a minute closes it with a code, and the browser must not resend the same messages
  in a loop. Refusals by the site route are no connection's and do not count. The driver: `tab` on
  `connect` and on game steps, `raw` on a room's connection, game steps in a site scenario (`move`),
  and `match` in a given running room (`hexes`, `tribes`, `seed`) with seats in the order of `players`
  (Q22): write the state of `createStateFromGiven` into the room's storage, then `Room.restart()`
  before anyone connects (a forced eviction took 10 seconds, Q39.5).
  Done (2026-12-24). All five scenarios of `connections.yaml` pass; the full check took 3.72 minutes. The close codes are 4004 (opened
  somewhere else) and 4005 (30 refused messages); both show `PausedRoom.tsx` with a button, on every
  state of the room (Q148.21). Two older tests expected two open connections of one player and now
  follow RM3.1: `logOut.test.ts` and the two tests of a login's end in `e2e/accountSettings.spec.ts`.
  For later items:
  - `SiteStoreState.roomPause` holds why the room is paused. While it is set, the page has no connection
    to the room. 7.3 gives `PausedRoom.tsx` its final texts and look.
  - A message the room refuses must be answered in `Room.ts` where `countRejection` sees it, or it does
    not count toward RM8.6: the chat (4) and the rematch (3.2) too.
  - Driver: a given match takes `seed`, `round`, `turn`, `hexes` and `tribes`; add a field to
    `unhandledSiteGivenValues.ts` once `GIVEN_MATCH_SCHEMA` reads it. `then.rooms.match` reads
    everything the game driver reads of a match (`matchValueForThen.ts`). A given match has no real
    history, so its replay does not lead to its state (5).
  - `wait` does not move the clock of a running match: its times are inside the saved state, not in
    `..._at` columns. A scenario in which a turn's time runs out on the site needs that first.
  - Driver: `connect` in a tab that is already connected does nothing, so the scenario of the 30 messages
    does not prove by itself that the connection closed; `roomRejections.test.ts` does.
  - Browser tests: a second tab of the same browser takes the room from the first (7.4).
- [x] **3.1 After the match** (large). RM4.1, RM4.2, RM2.2, UI3.1's `end_of_match` screen in the driver.
  `RoomState` gets `ended`. When a match has winners, the room writes `ended` and `ended_at` to D1, takes
  its players off `unfinished_matches`, writes the `replays` row and refreshes the players online; if
  that fails, the alarm tries again. A live room whose match ended before this phase does the same when
  it wakes. `leave_room` in an ended room; joining or creating another room takes the player out of the
  ended one, but only if the join succeeds (RM2.2; today's statements ask for `room_id IS NULL`). The
  last player leaving, or 24 hours after the end, deletes the `rooms` row, the chat and the mutes; the
  match stays for its replay (5). Logging out as a guest and deleting an account leave an ended room
  too. Note for the report: the version before this phase cannot read a room in the state `ended`, so
  going back needs those rooms closed first. The driver: `state: ended`, `chat` in given and then.
  Done (2026-12-24). The four scenarios of RM4.2 and RM2.2 pass; "After the match its players stay in
  the room and keep chatting" fails only on the chat (4). The full check took 3.1 minutes.
  `RoomRowFollower.stepAfterStart` notes the end (`noteMatchEnd.ts`) and closes the room after 24 hours;
  `Room.stage()` is `none`, `running` or `over`. A match end wrote 4 rows in D1 with 2 players, of the budget of 12 (one more for each further player).
  For later items:
  - **The migration 0009 changed** (`rooms.match_players`). A local database that already ran it needs
    `npx wrangler d1 execute dawn-of-man --local --command "ALTER TABLE rooms ADD COLUMN match_players
    TEXT"`, and the same with `--persist-to .wrangler/scaled-clock`; both were done on this computer.
  - 7.3 and 3.2: `RoomView.matchPlayers` names the match's players by seat, also those who left;
    `RoomView.players` are those in the room now. The game screen names tribes by the first. Until 7.3 an
    ended room shows the game screen with its notice, without a way to leave.
  - 5: when the `rooms` row is gone, the room keeps `saved_match` and `action_log` for ever and has no
    alarm; each time it wakes it sets one for now and finds no row. Item 5 gives it the 30 days: the
    alarm is set in `RoomRowFollower.readRow` (`settled.nextChangeAt`) and `Room.setAlarmOnWaking`. The
    `replays` row has the same `ended_at` as `rooms`. In a scenario, `ended_at` of a given ended room is
    set once more after its players connected, in `rooms` only.
  - 3.2: a rematch must empty `match_players` and `ended_at` and write `unfinished_matches`
    (`acceptStart.ts` has the statement); `Room.startMatch` returns the old seats while a match is in
    memory. A room is closed only by its own object, so a rematch started there cannot cross with it.
    A player who joins another room leaves through `leaveUnlessPlaying.ts`, which then calls
    `refreshRoom`: that ends the rematch question. Given ended rooms with fewer players than their size
    had stand-in players, `Left1` and so on, who left again.
  - 4: `CREATE_CHAT_TABLE.ts` is a first layout of the messages, used by the driver (`seedChat.ts`,
    `chatForThen.ts`); change it freely. `deleteChat.ts` drops it when an ended room is deleted, and
    must drop the mutes too; a waiting room's storage is emptied whole. `handleRoomMessage` also
    answers after the end. `Room.ts` has 298 of its 300 lines: put new work into files of its own.
  - 14: the budget `d1-rows-written-per-match-end` is asserted in `endedRoom.test.ts`; name that test
    in `createHarnessSetup.ts` when the match record joins it.
  - Releaser: the version before this phase cannot read a room in the state `ended`; going back needs
    those rooms closed first.
- [x] **5 Replays** (small). RM6.1, RM6.2, Q148.12, DO-06. Each ended match keeps its own record in the
  room for 30 days (so 3.2 can start another), removed by the alarm with its `replays` row; the room's
  storage is emptied when the last one goes. `GET /site/room-codes/<code>/replay` with the site's
  secret, for a running match too; 404 without the secret or a record. The driver: `export_replay` (404
  is `room_not_found`), `log`, `match.seed`.
  Done (2026-12-24). The three scenarios of this phase in `replays.yaml` pass. The full check passed in 3.0 minutes.
  For later items:
  - 3.2: the finished match already has its record (`keepReplay.ts`, table `match_replays` in the room)
    when the room is `ended`. To start another match, call `forgetMatch(sql)` (drops `saved_match` and
    `action_log`) and `this.match.forget()` (clears the room's memory), as `RoomRowFollower.emptyStorage`
    does; then `Room.startMatch` makes a new one with a new seed. The alarm of a room that is not playing
    is the earlier of its next change and `nextReplayExpiryOf`. `Room.ts` is at 299 of its 300 lines:
    take something out before adding.
  - 3.2: a record counts as the present match's when seed and setup (with its start time) are the same.
  - 13: a closed match (`saved`) needs the same alarm rule for older records in its room; an expired saved
    game deletes its records too (RM6.2). The scenario "A saved game that expires is deleted with its
    replay record" can use the driver's `export_replay` as it is.
  - Open gap: a room closed because its save is outdated (`closeOutdatedRoom.ts`) keeps its match for ever
    and has no `replays` row (DO-06). A phase that raises `SAVE_SCHEMA_VERSION` should settle it.
- [x] **3.2 The rematch** (large). RM4.3, SV2.2 for `too_many_unfinished_matches`. `ask_rematch` and
  `answer_rematch` over the room's connection; the question, its 20 seconds and who accepted live in
  the room's storage and show in `RoomView`. When all accept, the finished match becomes a replay
  record, the action log is emptied, a new match starts with a new seed and a new draw of seats among
  those in the room, and D1 goes back to `running` with the size of the new match. A browser must not
  take the new match's lower state version for an old view. A server test plays the 24 hours after a
  rematch (Q148.1).
  Done (2026-12-24). The eight scenarios of RM4.3 for this phase pass, and so does "A player with 3 saved
  games cannot start a rematch" (13). The full check passed in 3.1 minutes. No browser test was run.
  `RoomRowFollower.takeRematch` takes both messages, in turn with every other change of the row; the
  question is the table `rematch_question` in the room, valid only for the players it was asked of. The
  last yes claims the row (`claimRematch.ts`, as a start does), and `finishStart` makes the match.
  For later items:
  - `Room.ts` is at 216 of its 300 lines: the running match moved to `LiveMatch.ts`.
    `RoomRowFollower.ts` has 286, so put new work beside it.
  - 4: a message that is not a game action goes past `handleRoomMessage`, as `rematchMessageIn.ts` and
    `Room.answerRematch` do, which also count its refusals. `ask_rematch` and `answer_rematch` carry an
    `actionId` and are answered with `accepted` or `rejected`; the driver waits for that
    (`sendRematch.ts`). The chat stays when a rematch starts.
  - 6: a bot accepts through `takeRematchIntent.ts`; `NOTE_UNFINISHED_MATCH` already leaves test rooms out.
  - 7.3: `RoomView.rematchQuestionEndsAt` is set while a rematch is asked, and `hasAccepted` then says who
    accepted. Only the room's connection knows it; the site's answers have null. Send with
    `GameHost.sendRematchIntent`; `GameStore` has no method for it yet, and shows a refusal like any
    other. `GameStoreState.matchNumber` rises with each rematch, and the game screen starts afresh with it.
    The new match's first view comes a moment before the room's new order of players, so for that moment
    tribes can carry each other's names; settle it with the screen.
  - 13: "The 24 hours of the room start again when a rematch ends" needs only `leave_match`.
- [x] **4 The chat on the server** (large). RM5.1 to RM5.7, Q148.8. One row per message in the room's
  storage, saved before it is sent (RM5.7; the server test of its coverage exception, with storage
  replaced by a double). `send_chat` gets an id from the browser, so a message sent again after a
  reconnect is not doubled (MP-04), and it works in every state of the room (`handleRoomMessage`
  refuses it today). Cleaning, then `message_empty`, `message_too_long` (200 characters as seen, counted
  with `Intl.Segmenter`; the present `characterCount.ts` counts an emoji family as several; 800 bytes),
  `chat_limit_reached`, `chat_too_fast`; the last two say when the player can send again. On connect a
  player gets the messages since they joined as one history message, apart from single new messages,
  since `then.delivered` counts only the latter; `mute` and `unmute` answer with a new history. A player
  is named to others by an id made for the room, never by their account id, and a username alone is not
  enough (AC2.3: two players could show the same one). No text in any log (AC-03). The privacy notice
  and AC4.1 name the mutes. The simulator's leak test learns the new messages. The site-wide cap
  (RM7.5) is phase 14.
  Done (2026-12-24). The 17 chat scenarios of this phase pass, and so does "After the match its players
  stay in the room and keep chatting". The full check passed in 3.4 minutes; two runs before it failed: once on an account settings test that passed when rerun, once on a race in an older waiting room test, now settled. No browser test was run. `takeChatRequest.ts`
  takes `send_chat`, `mute` and `unmute` in every state of the room; the messages, the players' chat ids
  and the mutes are three tables in the room (`CREATE_CHAT_TABLES.ts`), and a message is one row.
  For later items:
  - 7.2: `RoomPlayerView.chatId` names a player in the chat; only the room's connection knows it, the
    site's answers have null. Send with `GameHost.sendChatIntent` (a mute names the player's `chatId`).
    What comes back: `chat_history` (on connecting, on a resync and after each mute or unmute; it
    replaces everything shown and has the viewer's mutes), `chat` (a message of another player),
    `chat_sent` (the player's own message as it was saved; it can already be in a history, so compare
    the `id`) and `chat_refused` (with `canSendAgainAfterMs` for `chat_too_fast`). `GameStore` ignores
    all four, and `RemoteGameHost` does not repeat the history to a listener that subscribes later. A
    refused mute comes as `rejected`.
  - 6: a bot is a player in the row, so it gets a chat id and can be muted; it never writes.
  - 13: a saved game keeps its chat by itself; a room row that lists only the players who are still in
    it stops the others from reading and writing.
  - 14: the site-wide cap goes into `sendChat.ts`, after the other refusals. Muting and unmuting without
    end writes a row each time and has no limit.
- [x] **6 Test rooms with bots** (large). RM10.1. `POST /site/test-rooms` with the site's secret as
  `hasSiteSecret.ts` reads it, a player's token and a size; without the secret it is an unknown address
  and changes nothing. The match starts at once; `is_test` marks the row, so no limit and no record
  counts it (14). The bots are seats like any other for the engine (AR-03): the room asks
  `src/bots/chooseBotIntent.ts` with the seat's `PlayerView` (AR-01, AR-06) after every change until it is
  a person's turn, choices outside the turn included, each action saved as usual. Bots count as
  connected and accept a rematch. Their moves must not loop without end or hold the room for seconds.
  A small page that nothing links to asks for the secret and the size, so the owner can use it in a
  browser; the secret is not kept there. The driver: `create_test_room`.
  Done (2026-12-24). Both scenarios of this phase in `test-rooms.yaml` pass. The full
  check passed in 3.3 minutes. The page was
  tried once in a local browser at 1280x720: signing up, a wrong secret, a match with 3 bots over two
  rounds. No browser test was added (7.4).
  For later items:
  - A bot is an account id that starts with `bot-` (`isBot.ts`) in the row's players; it has no row in
    `accounts`. `BotPlayers.ts` acts from the room's alarm (`LiveMatch.makeBotActions`). A bot's logged
    action ids start with `server:bot-`.
  - 7.1: `RoomSizeField.tsx` is the size choice of the lobby and of the test room page.
  - 7.2: a bot has a chat id and never writes; it can be muted.
  - 7.3: in a test room the bots have accepted a rematch the moment it is asked.
  - 7.4: a test room needs a login without a room: sign up first at `/#sign-up`. Give the server a
    secret of the test's own (`--var SITE_SECRET:...`), since a trace of a failed test holds what was
    typed. The first request after the match starts can already show the bots' moves. On the
    scaled-clock server the bots' pause is scaled too.
  - 13: until a match can be left, the person who made a test room is in it until its match ends.
  - 14: `rooms.is_test` marks the row for the daily counts and the match record; `createTestRoom.ts`
    checks no daily limit. The third scenario only lacks `starts_today`, `actions_today` and
    `matches_started` in the driver.
- [x] **7.1 The lobby and the waiting room** (large). UI3.1, RM1.3 to RM1.11, D12, Q104. In the game's
  look: public or private when creating, the public rooms with players, icons and free places, the
  owner's mark and size control, leaving, the start question with its seconds counting down from the
  server's time, accept and decline, who has accepted, and a notice for a player who was removed that
  says why and when they can join again. Everything by keyboard, at every size (FE-05, FE-06), with
  many rooms in the list.
  Done (2026-12-24). The full check passed in 3.2 minutes.
  Looked at in a browser at all three sizes: 40 public rooms and none, a waiting room of 2 and of 4 places,
  the start question before and after accepting, and the lobby after declining.
  For later items:
  - `RoomSteps.ts` sends accepting, declining, leaving and the size; `SiteStoreState.roomFarewell` (it was
    `roomLoss`) holds the code and the reason for the notice; `roomClockOffsetMs` turns a time of the
    `RoomView` into the browser's, for the rematch question too.
  - 7.2: `WaitingRoom.tsx` is one panel inside the row `.waitingRoom`; the chat goes beside it as a second
    child, as the players online stand beside the lobby. The row is as wide as `.site` (880 px) and needs
    a width of its own then (`.lobby` has one), at 1280 px with the panel narrower than now.
  - 7.3: `StartQuestionTimeLeft.tsx` counts any question's seconds down; `.question` in
    `WaitingRoom.module.css` is its frame.
  - 7.4: `e2e/createRoom.ts` takes `{ isPublic, size }`. `publicRooms.spec.ts` joins a public room from the
    list and `waitingRoom.spec.ts` changes the size, accepts, declines and leaves, so those need no new
    test.
  - 13: the space below "Join a room" in the lobby is free for the saved games.
  - Finisher: the screenshots of the lobby and the waiting room are not retaken here.
- [x] **7.2 The chat on the screens** (large). RM5.3, RM5.5, RM5.6, UI2.10, UI2.1. One chat component for
  the waiting room and the game screen, where it opens from a button with the unread count; it also
  shows after the match. Mute and unmute per player, no sound, the refusals with the time left. The
  list stays usable with hundreds of messages (FE-05) and says new ones to a screen reader. What the
  design lacks is listed in `screens.md` (FE-01).
  Done (2026-12-24). The full check passed in 3.3 minutes. Looked at in a browser at all three sizes, on
  both screens: no messages, 400 messages, a 200-character word, a muted player and each refusal (two of
  them, the 100 messages and a refused mute, with a made-up answer of the room). `e2e/chat.spec.ts` passes
  at all three sizes; the other browser tests of these screens were run at 1280x720.
  For later items:
  - 7.3: `RoomChat.tsx` is the whole chat and fills the height of what it stands in; it takes
    `GameStore.chat`, the room's `players` (with their chat ids) and an optional close button.
    `GameChat.tsx` is its button and panel on the game screen, and works there after the match too.
    `GameSession` holds whether it is open, so it stays open when a rematch starts.
  - 7.3: `ChatStore` takes the answers to its own messages; other refusals, a rematch's too, still go to
    `GameStore.rejection`.
  - 7.4: `e2e/chat.spec.ts` chats, mutes and is refused in two windows, with `e2e/sendChat.ts`;
    `e2e/changeRoomMessages.ts` changes what a page receives from its room.
  - Finisher: the screenshots, the new ones of `chat.spec.ts` too, are not committed here.
- [x] **7.3 The end of the match and the moved tab** (large). UI3.1, RM4, RM3.1, RM8.6. The end-of-match
  screen with the winners, the map still to be seen, the chat, the rematch question and leaving to the
  lobby; the match record comes in 14. The notices of a tab whose room was opened somewhere else and of
  a connection closed for refused messages, each with a button to go on.
  Done (2026-12-24). The full check passed in 3.3 minutes. Looked at in a browser at all three sizes, with the end of the match made up in the
  page: one winner, shared winners with the chat open, a player who left, 20-letter names, the question
  before and after accepting, inside an open window, a question that ended without a rematch, a refusal
  of the room, and both tab notices. No real match was played to its end or started again in a browser.
  `GameStore` holds the first view of a rematch back until the room's message with the new seats.
  For later items:
  - 7.4: `e2e/endOfMatch.spec.ts` covers the looks with `e2e/endMatchOn.ts`, which makes up the end in one
    page. A real rematch and "Leave room" after a real match are still to be tried in a browser: the
    names in the tribes panel must be right from the first moment.
  - 7.4: `e2e/accountSettings.spec.ts` already moves a match to a second tab and takes it back.
  - 14: the match record goes into `EndOfMatch.tsx`, whose card is as high as the panel at 1280x720 while
    a rematch is asked; a window opened from it has more room.
  - 13: leaving a match (SV4) can use `RoomSteps.leave`; `RoomFarewell` has `room_ended` for an ended room.
  - Open, older than this item: in the tribes panel a username of 20 wide letters without a space runs
    past its card, at 1280x720 over the map (`.tribeName` in `GameScreen.module.css` does not break
    words). For the finisher or a fixer.
  - Finisher: the screenshots, the new ones of `endOfMatch.spec.ts` too, are not committed here.
- [x] **7.4 The browser test of the exit criteria** (large). MP-11: four windows fill a room of 4, chat,
  mute, accept, play a few turns, and one player opens the match in a second tab. Also: a public room
  joined from the list, a declined start, a refresh in the waiting room, a test room, and a rematch (on
  the scaled-clock server or in a room that ends quickly). The leak check of Q43.5 reads the new
  messages. Import `test` from `./test` (FE-14), run with `--workers=2` (FE-12).
  Done (2026-12-24). The full check passed in 3.3 minutes. Three new files in `e2e/`:
  - `fullRoom.spec.ts` is the exit criterion: four windows fill a room of 4, chat (a muted player's message
    reaches only the others), play a round, and the first player goes on in a second tab. Every message
    all five pages received goes through the leak check.
  - `rematch.spec.ts` plays a real match of 2 to its end, twice. The turns before the last one are played
    over the players' own room connections by the simulator's bots (`playToLastTurn.ts`, about 2,000
    accepted actions a match), since a match left alone never ends: its cards run out only when players
    take them. The last turn, the rematch question, the new match's first turn and leaving are done on the
    screens. The winners shown are compared with the replay. With `GameStore`'s wait for the new seats taken
    out, 3 of 4 runs failed on a wrong name, so the test does see it (the fourth probably drew the same seats again).
  - `testRoom.spec.ts` makes a test room on its page, refused first with a wrong secret, and plays a round
    with the bot.
  A public room joined from the list, a declined start and a refresh in the waiting room already had tests.
  No fault of the product was found.
  For later items:
  - The browser tests' servers get `SITE_SECRET` of `tools/harness/` (`STAND_IN_VARS.ts`); `.dev.vars` is no
    longer read. The step "Give the local server a site secret" in `check.yml` is not needed any more;
    it was left alone.
  - A turn from round 2 on can end with a unit to lose: use `endTurnLosingAUnitIfAsked.ts` there.
  - 13, 14: `playToLastTurn.ts` brings any match of the browser tests to its last turn in 20 to 40 seconds.
  - Finisher: the screenshots of `testRoom.spec.ts` are not committed here.
  GitHub's check passed (run 51605378263): 46 browser tests at each size in 6.3 to 6.5 minutes.
  Two runs before it failed at 1920x1080 or 2560x1440: with two tests at a time, the full room or a map
  test beside another one made single clicks take 1 to 18 seconds. The browser tests now run one at a
  time (Q148.30), which takes no longer. In those runs the old `firstPath.spec.ts` and once the login test
  of `accountSettings.spec.ts` failed; in the login test a reconnection takes about 3 of the 5 seconds
  allowed even without load, so it is the next to fail on a slow computer.

### Finish

Finisher results (2026-12-24):
- `npm run check` passed locally in 3.24 minutes (1441 tests).
- `npm run harness:phase-end` passed: 696 of 696 required scenarios, 811 in all, no problems.
- Branch check: GitHub run 51605378263, green on 349b255 (check and browser tests at all three sizes).
  Every later commit changes only `docs/` and `harness/screens/`, which the check ignores.
- Screenshots retaken with the screen specs, one worker, at all three sizes: 114 of 114 tests passed,
  none rerun. New this phase: the lobby's public rooms, the waiting room and start question, chat,
  the end of the match, the test room (its secret is masked) and a room opened elsewhere.
- `docs/enforcement.md`: no new check, so unchanged.

Found while building, fixed before item 2:

- F1: local requests sometimes hang for 10 to 30 seconds, and browser tests time out. In the two
  traces read, they ended as `human_check_failed` from the call to the local stand-in. A test joining
  by code failed 4 of 14 runs before item 1.4 and 6 of 14 after it; `e2e/publicRooms.spec.ts` failed 7
  of 20 at the two smaller sizes and has not passed at 2560x1440. The cause is unknown.
- F2: `npm run check` took 4.97 of its 5 minutes after item 1.4 (5.41 in an earlier run), so the next
  tests do not fit.

F1 answered (2026-12-24): the owner's computer stalls, not the product or the tests; nothing in the
repository was changed for it.
- A connection between two plain Node programs on this computer, with no project code, hung for the
  same 10 seconds as the local server's and the stand-in's, in the same moments. It also happened, less
  often (1 page in 640), with a browser on a plain Node server and no `wrangler` running.
- In the two stalls looked at closely, the service of the computer's virus scanner (Avast) went from
  thousands of writes a second to none until the stall ended. Avast is the only outside program hooked
  into every network connection. That it is the cause is very likely, not proven: the proof is a run
  with its shield off, which only the owner may do.
- The lead from item 1.2 is not the cause: pages without any WebSocket stall too.
- Local runs, one worker, no retries, as 1280x720 / 1920x1080 / 2560x1440: joining by code passed 17,
  17 and 16 of 20; `publicRooms.spec.ts` passed 15, 15 and 14 of 15. Of the 11 failures, 8 came within
  about 3 seconds of a stall that the plain Node pair saw too; the other 3 were not matched.
- GitHub's browser tests passed 36 of 36 at each of the three sizes (run 51556894880, one run each).
  The live site does not run on this computer, so it is not affected.
- Until the owner has changed the setting (Waiting for the owner), a local browser test that fails
  after 5 to 30 seconds without an answer says little; GitHub's run decides.

F2 fixed (2026-12-24): the full check passed in 3.58 and 3.68 minutes; every test,
  scenario, match and budget still runs.
- Alone, the steps took: harness 145 to 155 s (scenarios 108 s, simulated matches 39 s), tests 93 s,
  lint 53 s, types 22 s, all others under 9 s each.
- The simulated matches are now played while the scenarios run (harness alone 110 to 113 s), the harness runs
  beside lint and types (together 133 s), and the engine's and client's tests run in threads (tests 77 to 83 s).
- The server time per action is still measured after the scenarios and matches: 1.8 to 1.9 of its 10 ms.
- A site scenario costs about 0.6 s, so about 40 more add some 25 s. Running the tests beside the
  harness was tried and dropped: 5 client tests failed under the load.
- One of the three full checks failed, with all tests passing: a test worker got a port that Node's
  `fetch` refuses ("bad port"), because this computer hands out ports from 1024 up. It can come back
  at random until the port range is changed (Waiting for the owner).

Open, for a fixer after the review:

- F3: a username of 20 wide letters runs past its card in the tribes panel (older than item 7.3, which
  found it).

Releaser (2026-12-24): local `npm run check` (3.38 minutes, 1444 tests) and `npm run harness:phase-end`
(697 of 697 required, 812 in all) passed. The branch check, GitHub run 51614980675 on 23eab50, is red after
one rerun of the failed job: check and browser tests at 1280x720 and 1920x1080 passed; 2560x1440 failed once
in each attempt, on a different test (45 of 46 passed both times). For a fixer:

- F4: `e2e/discoveryCards.spec.ts:28`, attempt 1: `useAnAbility` returned null. It starts up to 15 matches
  until the card row holds Wide Diet or Insect Eating; by estimate no match of 15 does in about 1 run in 100
  at each size. It passed on the rerun. The test is older than this phase.
  - fixed (2026-12-24): the test now starts one match and reads its full state, as the rematch test does. A bot
    plays out ways on from there, by the rules engine, until a player can take, discover and use one of the
    two cards; only that way is then played over the players' connections (`e2e/playUntil.ts`,
    `e2e/planUntil.ts`). The screen steps and checks are the same. In 1,200 simulated matches a way was found
    every time (at most 593 actions, 3 tries). The estimate was right: 15 matches without a card, 0.9% at each size.
- F5: `e2e/accountSettings.spec.ts:229`, attempt 2, line 247: the match tab had not connected again within
  the 5 seconds of `expect.poll` after the second tab opened the room (expected 2 connections, got 1). Those
  lines are new this phase. Cause not looked into.
  - fixed (2026-12-24): the test asked for more than the product promises (RM3.1 names no time). The tab did
    connect again, 5.7 s after the second tab's connection. About 3 s are fixed: Chromium reports a closed
    connection 2.0 s after the room closes it (it waits for the server to end the TCP connection, which the
    local server does not do), and the first retry comes 1 s later. The rest is the tab drawing the map for
    the first time at 2560x1440 on GitHub: the trace shows the page standing still for most of those seconds.
    With the page kept busy for 4.5 s the old test fails with the same error here and the new one passes.
    The two login tests and `fullRoom.spec.ts` now wait for the tab's own connection to close or open
    (`e2e/nextRoomSocket.ts`), and check the notice and the number of connections as before.
  - Not measured: whether Cloudflare's live servers end the TCP connection at once. If not, an old tab shows
    "opened somewhere else" about 2 s late there too; nothing in the spec forbids it.
- The same two weaknesses elsewhere, found in a search of `e2e/` and fixed:
  - `discoveryCards.spec.ts`, mastering a tech: four turns without a master card, about 0.7% at each size.
  - `eventSpots.spec.ts`: eight matches without a unit on an event hex, about 0.02% at each size.
  - `scoutAndMove.ts` (`firstPath`, `fullRoom`): it tried only the first unit, which can move nowhere in 0.13%
    of scouts; it now goes on to the next unit (no unit could move in 0 of 80,000).
  - `nextBotStep.ts` (`rematch`): the bot could run out of tries; it now ends the turn after 20 refusals.
  Named, not changed: `endTurnsUntilHealthIs0.ts` has a fixed number of rounds, set by the rules and not by
  luck; `unitActions.spec.ts` has a branch for every map.
  Local runs at 2560x1440, no stalled connection (F1) in any: the two login tests 20 of 20, and 10 of 10
  with all processor cores busy (the old ones passed that too); discovery cards 22 of 22; event spots 10 of
  10, after 1 of 5 failed on a wait missing in the new helper (added); full room 7 of 7; first path 2 of 2; rematch 1 of 1.

#### Review (a6028ba): ready after fixes, no blocker

To fix in this phase:

- R1: going back to the previous version locks players out, and the approval line of Q148.4 does not say
  so. (a) The old code cannot read a room in the state `ended` (D1-02). (b) When nobody accepts a start,
  `closeEmptyRooms` deletes the room and its `rejoin_waits` before `freePlayers` looks the players up
  through them (`removeWithRejoinWait.ts`), so `accounts.room_id` keeps pointing at a deleted room; the
  old code answers `already_busy` for ever. Fix: free the players first, with a server test where nobody
  accepts; say it in the Q148.4 line; write down the recipe for going back:
  `UPDATE accounts SET room_id = NULL WHERE room_id IS NOT NULL AND room_id NOT IN (SELECT id FROM rooms
  WHERE state = 'running'); DELETE FROM rooms WHERE state = 'ended';`
  Fixed: players are freed before the room is deleted; `waitingRooms.test.ts` "closes the room and leaves no
  player pointing at it" failed before. The recipe above was wrong in two cases, tried with the code of
  master on a database with `0009`: a waiting room stayed open with players who are no longer in it, so a
  stranger could join it and wait for ever, and a start that stopped halfway still locked its players out.
  The corrected recipe is under "Going back", and the line of Q148.4 names it.
- R2 (is F3): `.tribeName` in `GameScreen.module.css` lacks `overflow-wrap: anywhere` (FE-05).
  Fixed: looked at with 4 players whose names are 20 wide letters, at all three sizes; every name stays
  inside its card. `e2e/fullRoom.spec.ts` now checks it with one such name.
- R3: Known gaps names only two gaps. Add R5 to R9; put R5 and R7 into the phase 13 file and R6 into the
  phase 14 file, so they are not lost.
  Fixed: all five are under Known gaps; R5 is item 1 and R7 item 6 of the phase 13 file, R6 is item 5 of the
  phase 14 file; the lines of Q148.15 and Q148.23 say R8 and R7.
- R4: when D1 fails once inside `RoomRowFollower.takeRematch`, the browser gets no answer and its rematch
  buttons stay disabled (FE-04, MP-04). Answer in every case: `accepted` when the answer was saved,
  otherwise a reply that frees the button. `rematch.test.ts` "starts at the next alarm when the database
  was away for the last yes" does not notice the missing answer.
  Fixed: a saved answer gets `accepted`, one that was not saved gets `rejected` with `not_saved`
  (Q148.31). That test now waits for the answer and failed before; a second one covers `not_saved`.
- R12: characters that reverse the direction of text (U+202E and its like) pass through
  `cleanChatText.ts`; RM5.4's "other control characters" can be read either way. Settle it on the record;
  U+200D must stay, emoji families use it.
  Fixed: they become spaces (Q148.32), with a scenario and a unit test; U+200D and the marks that
  right-to-left languages use (U+200E, U+200F, U+061C) stay.

Known gaps (R3 lists them):

- R5: a match everyone has left goes on until phase 13, at about 1,440 GB-s and 3,500 rows a day each
  (estimates): about 9 of them use up the day's duration for the site (CF-01). Closing after 5 minutes
  away should be phase 13's first item.
- R6: accepted mutes and rematch questions have no limit, and each mute reads the whole chat again
  (CF-01, DO-03). For phase 14: a small pause per connection.
- R7: a room closed for an outdated save is never emptied, its replay records and their `replays` rows
  included (DO-06, RM6.2). Wider than Q148.23 says: extend it. The next phase that raises
  `SAVE_SCHEMA_VERSION` must settle it.
- R8: when the write of the seats fails after a match was made, players see the old screen while the clock
  runs, until one reloads. The line of Q148.15 should say so.
- R9: a tab that was offline when the room moved takes it back (Q148.21); no data is at risk.

No fix: R10, the scenario of the 30 refused messages does not prove the closing, but
`roomRejections.test.ts` does. R11, the step "Give the local server a site secret" in `check.yml` is not
needed; remove it when that file next changes.

#### Helper log

| Job | Minutes | Tokens | Tool calls | Result |
|---|---|---|---|---|
| Starter | 10 | 296,131 | 34 | done |
| Builder 8 | 25 | 220,551 | 38 | done |
| Builder 1.1 | 21 | 260,882 | 37 | done |
| Builder 1.2 | 23 | 196,183 | 40 | done |
| Builder 1.3 | 15 | 203,986 | 30 | done |
| Builder 1.4 | 21 | 159,445 | 32 | done |
| Fixer F1, F2 | 78 | 233,911 | 72 | partial: F2 fixed, F1 answered |
| Builder 2 | 25 | 271,208 | 43 | done |
| Builder 3.1 | 22 | 290,451 | 44 | done |
| Builder 5 | 14 | 206,157 | 25 | done |
| Builder 3.2 | 21 | 282,594 | 38 | done |
| Builder 4 | 27 | 287,251 | 48 | done |
| Builder 6 | 22 | 294,086 | 45 | done |
| Builder 7.1 | 16 | 261,697 | 46 | done |
| Builder 7.2 | 20 | 282,221 | 51 | done |
| Builder 7.3 | 19 | 285,961 | 50 | done |
| Builder 7.4 | 61 | 311,852 | 70 | done |
| Finisher | 23 | 110,368 | 35 | done |
| Phase reviewer | 5 | 258,536 | 27 | done: R1 to R12 |
| Fixer R1 to R4, R12 | 12 | 210,746 | 37 | done |
| Releaser | 31 | 128,192 | 37 | partial: F4, F5 |
| Fixer F4, F5 | 72 | 255,872 | 63 | done |
| Releaser, second run | 10 | 81,103 | 14 | done |
| Deployer | 5 | 93,134 | 15 | partial: deployed; rooms not tried live |

## Report

Written by the releaser (2026-12-24).

**Built.** Rooms as the spec says: public and private, 2 to 4 players and changing the size, the owner passing on, the public list in the lobby, leaving, the start question, the 2-minute wait after declining and removal after 10 seconds away; one thing at a time per player and one tab per match; the connection closed after 30 rejected messages in a minute; after the match staying, deleting and the rematch; the room chat with limits and muting; replays kept 30 days and their export; test rooms with bots at `/test-room/`; the screens for all of it; and the two account changes (the same answer to every password reset, a wrong password on account deletion counting as a failed login). One migration, `0009`.

**To try.** On the live site: create a public room of 3 and see it listed in another browser, join it from the list, change its size, chat while waiting, accept the start, play, mute a player and unmute them, open the match in a second tab and take it back, and after the match ask for a rematch and leave the room. With the site's secret, create a test room and play against bots. Ask for a password reset for an address with and without an account. Changes to the owner's computer are under Waiting for the owner.

**No browser check.** The rules of these are covered by scenarios or server tests; no browser test clicks through them: "Connect again" after 30 refused messages; the message "The server could not save that"; the refusal at 3 unfinished matches; a player removed from a waiting room after 10 seconds away; the room's owner passing on. The rematch question's decline and time-out are shown in the browser from made-up views only. The replay export has no screen. Not tried against the live site or Cloudflare: the migration on the live database and the first step of "Going back". Browser tests run on stand-ins for email and the human check.

**Differences from the phase file.**
- Five scenarios moved to phase 13 and one to phase 14, since they need saved games, leaving a match or the daily counts (Q148.1). Leaving a running match is refused until 13.
- The browser tests run one at a time instead of two (Q148.30), and the check plays its simulated matches beside the scenarios and lint (F2).
- Known gaps, all listed above under Known gaps: no close vote or leaving a running match (13); no match record on the end-of-match screen (14); **a match that everyone has left keeps costing free-plan time until phase 13**, about 1,440 GB-s and 3,500 database rows a day each (estimates), so about 9 of them use up the site's daily duration; accepted mutes and rematch questions have no limit (14); a room closed for an outdated save is never emptied (13); old screens while the clock runs if the seats cannot be written (R8); a tab that was offline takes its room back when it reconnects (R9).
- Going back to the previous version needs a database command right after the rollback ("Going back").
- Local checks can still fail at random on the owner's computer (F1, stalled connections; F2, "bad port"). GitHub's check decides.

**Decisions.** Listed under For the owner's approval (Q148), with the protected files they change. Hard to undo: the migration (Q148.4). No new dependency.

**Checks.** `npm run check` passed locally on the final code, after the fixes of F4 and F5. `npm run harness:phase-end` (697 of 697 required scenarios, 812 in all, no problems) passed locally on 23eab50; no product, spec or harness file has changed since, only browser tests in `e2e/` and this plan. The first branch check on GitHub (run 51614980675, on 23eab50) was red on two browser tests, F4 and F5 below. The phase deploys only on a green branch check of the final code. `npm run protected` was compared with the lines under For the owner's approval: every changed protected file is covered by one of them.

**Review findings** (no blocker).
- R1 fixed: players of a start that nobody accepted are freed before their room is deleted, and the way back to the previous version is written ("Going back", Q148.4).
- R2 fixed: long names stay inside their card in the tribes panel.
- R3 fixed: all known gaps are listed, and R5 to R7 are in the phase 13 and 14 files.
- R4 fixed: a rematch request is always answered (Q148.31).
- R5 to R9 are known gaps.
- R10 no fix: the closing after 30 refused messages is proven by a server test, not by the scenario.
- R11 no fix: an unneeded step in `check.yml`, to be removed when that file next changes.
- R12 fixed: characters that turn text around become spaces in the chat (Q148.32).

**Branch check findings** (both only in browser tests; the product is unchanged).
- F4 fixed: a test of discovery cards could end without the card it needs in any of its 15 matches (0.9% of runs at each size). It now plays one match to the card; the same weakness in other browser tests is fixed too.
- F5 fixed: a test allowed 5 seconds for a tab to connect again, a time the spec does not name; on GitHub it took 5.7. It now waits for the connection itself. Not measured: if Cloudflare's live servers close a connection as late as the local server does, an old tab shows "opened somewhere else" about 2 seconds late there too.
