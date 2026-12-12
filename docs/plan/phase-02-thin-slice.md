# Phase 02: Thin slice

Status: done

## Goal

One complete path runs on the live site through every layer: a guest makes an account, creates a
room, a second guest joins with the code, the match starts, and each player in turn moves a
[Human] and ends their turn. It proves the engine, `viewFor`, the room, its storage, the
protocol and the client before the rules are filled in.

## Covers

In full: RM8.1–RM8.5 (messages), RM3.2 (an away player keeps their seat).

In part, finished by the phases named:

- AC1.1, AC1.2: a guest account with a username, kept by its session token (09).
- RM1.1, RM1.2, RM1.5, RM1.6, RM1.9: a private 2-player room, its code, joining with it, and the
  match starting when it is full, without the question to accept (10).
- S1.1, S2.5, S3.1: 2 players, a [Human] on each start hex, the starting Action (03, 04).
- T1.1, T3.1–T3.4, T5.10: turns in order; the morning refills Action; ending the turn (04).
- U4.1–U4.3: moving a [Human] to a neighbouring hex for -1 Action, once a turn (05).
- V1.2: every player sees the map and every unit (03).

## Builds

1. The engine's first shape (`src/rules/`): state, the seeded RNG, `apply(state, action, rng)`
   returning `Result`, the actions `move` and `end_turn`, `viewFor(state, seat)`, and a
   placeholder island: the 84 hexes of `data/hexes.yaml` in a fixed layout, all face up, with
   two fixed start hexes per player.
2. `src/shared/`: the intent and view types, their valibot schemas with `PROTOCOL_VERSION`, the
   reason codes, and the `GameHost` interface.
3. The room (one Durable Object): WebSocket Hibernation, the save format of AR-09 in one row per
   accepted action, protocol version, session token, action id and state version checks
   (RM8), resync on connect, and the replay export behind the site's secret (RM6.1 in part).
4. Guests and rooms on the Worker: a guest account in D1 (username and session token), creating a
   private room with its code, joining it, starting the match when it is full.
5. The client: a plain lobby (username, create room, join with code), a waiting room, and a
   placeholder game screen with the map drawn by React Three Fiber in flat colours per land type,
   the units as simple shapes, a move by clicking a unit and then a neighbouring hex, an End turn
   button, and rejections shown to the player (FE-04). `RemoteGameHost` and its contract tests.
6. The simulator with random bots, the leak test, and the first invariants and budgets.

## Required scenarios

- `harness/scenarios/messages.yaml`: every scenario (RM8, the hostile-client cases of MP-10).
- `harness/scenarios/first-path.yaml`: every scenario (the path above, as site scenarios).

**Measured from this phase:** invariants `one-unit-per-hex`, `units-on-face-up-hexes`,
`one-turn-at-a-time`, `rejected-steps-change-nothing`, `replay-is-exact`,
`views-hide-hidden-information`, `views-show-open-information`,
`state-version-moves-only-when-seen`, `saved-state-loads`; budgets `rows-written-per-action`,
`room-requests-per-session`, `server-cpu-per-action`, `state-row-size`, `saved-match-size`,
`worker-requests-per-visit`.

## What the owner can try

On the live site, in two browsers: make a guest in each, create a room in one, join it with the
code in the other, and take turns moving a [Human] and ending the turn. Refreshing the page, or
closing one browser and opening it again, brings the match back where it was.

## Known gaps

- The island is a fixed placeholder, all face up, with no fog (03).
- A tribe has only Action; nothing else of the tribe exists or is shown (04).
- A unit can only move; no other action exists (05 to 07).
- No time limits (08), no signup or login (09), no public rooms, no size other than 2 in the
  lobby, no chat, and no declining or time limit on the question to accept the start (10; Q33.1,
  Q33.2), no closing or saving a match (11).
- The game screen is a placeholder (13, 14).
- A guest is asked for a username with an empty field, not a prefilled random one (AC1.2; 09,
  Q41.4).
- Making a guest and creating a room ask for no human check (AC1.2, RM1.2, AC1.12; 09).
- The waiting room asks the site for its state every 3 seconds instead of holding a connection
  to the room (RM1.11; 10, Q41.1, Q43.1).
- A "no" to the question to accept the start is refused with `unknown_action` (RM1.9; 10,
  Q33.1).
- A `wait` step in a site scenario passes no time on the server (08, Q39.5).

## Exit criteria

Everything in `kit/process/plan.md` "What every phase must meet", and:

- A browser test plays the path above in two windows, including a refresh mid-match and a
  restart of the room between two actions (DO-02, MP-03, MP-05).
- The live site has been tried through the path above after the deploy.

## For the owner's approval

Written by the helpers.

- Q33.7: **hard to undo.** The first D1 tables, `accounts` (username unique with capital letters
  ignored; the SHA-256 of the session token, never the token) and `rooms`, made by a migration
  on the live database; later changes only add (D1-02). Options: the token itself, a
  case-sensitive username (phase 09 would change the column). Shows up in item 6.1.
- Q33.1: the match asks every player to accept the start (RM1.9) and starts when all say yes, as
  the required scenario does; the phase file said it would start at once. Declining and the
  20 seconds come in phase 10. Shows up in items 6.1 and 7.2.
- Q33.2: rooms and the engine take 2 to 4 players, with 4 fixed start hex pairs on the
  placeholder island, because a required scenario gives a room of 3; the lobby offers only 2.
  Options: size 2 only. Shows up in items 3, 6.1 and 7.2.
- Q33.3: every room message from an account not in the room is refused with `not_in_room`, chat
  included; a member's chat is refused with `unknown_action` until phase 10. Shows up in item 4.
- Q33.4: until phase 09, players online are read from the rooms' open connections. Shows up in
  item 6.2.
- Q33.5: harness change, scenario steps name their action in `action` instead of `do`, so the
  kit's runner can tell which driver handles which action. Options: a kit change later. Shows
  up in item 1.
- Q33.6: game scenarios run through the room's message handling in memory, so the message checks
  of `messages.yaml` run without the Worker; `HARNESS.md` says so. Options: the site driver.
  Shows up in items 1 and 4.
- Q33.8: the site's secret is the Worker secret `SITE_SECRET`; without it the replay export
  answers as an unknown address. Shows up in item 5.
- Q34.1: new dependency `valibot` 1.5.0 (2026-09-09, newest release at least 14 days old) for
  the message schemas (AR-08); about 2.7 KB gzipped in the client once it reads server messages
  (item 7.1), 0 KB now. Options: `zod` (larger), hand-written checks. Shows up in item 2.
- Q34.2: the message format: flat JSON named by `type`, with `protocolVersion`, `token`,
  `actionId`, `stateVersion`; a wrong protocol version is answered before the type is read, an
  unknown type before missing fields. Options: protocol version first even when missing (two
  required scenarios could not pass). Shows up in item 2 (`src/shared/parseClientMessage.ts`).
- Q34.3: the server sends `view`, `accepted` and `rejected`; the `PlayerView` holds seat, state
  version, round, turn, hexes (position, number, land) and tribes (seat, Action, units). Shows
  up in item 2.
- Q34.4: the `GameHost` interface is written with item 7.1, its first user, since `knip` fails
  on an unused file. Options: a `knip.json` ignore entry (protected, only to get green). Shows
  up in items 2 and 7.1.
- Q34.5, protected change (WF-04): `package.json` `typecheck` runs `tsc -p
  tsconfig.engine.json` first. Reason: the engine folders now have files, so their own type
  check (no DOM, no Node types) can run (Q25.2). Shows up in item 2.
- Q34.5, protected change (WF-04): `eslint.config.js` lists `./tsconfig.engine.json` first in
  `tsconfigProjects`, so ESLint reads `src/shared/`, `src/rules/` and `src/bots/` with the
  engine's settings (Q25.2). Shows up in item 2.
- Q35.1: `apply(state, action)` takes no random numbers until an action draws at random, as an
  unused parameter fails the lint (AR-02's `rng` comes then); the seeded RNG is ready for the
  turn order. Options: a suppression (WF-06). Shows up in item 3 (`src/rules/apply.ts`).
- Q35.2: `viewFor(state, seat, stateVersion)`: the room passes the player's state version in.
  Options: the room completing a partial view. Shows up in items 3 and 4.
- Q35.3: the placeholder island: hexes 1 to 84 in order on rings around the centre, 4 fixed
  start hex pairs with S2.4's distances but not the same start for every player. Shows up in
  item 3 (`src/rules/PLACEHOLDER_ISLAND.ts`, `PLACEHOLDER_START_HEXES.ts`).
- Q35.4: a move's checks in a fixed order, a place off the island is `cannot_enter`, and M4.3
  waits for phase 05. Shows up in item 3 (`src/rules/moveUnit.ts`).
- Q35.5, Q35.6: moves used are cleared in the player's morning; face-down hexes are left out of
  the view until phase 03. Shows up in item 3.

- Q36.1 to Q36.4: the room's message handling `handleRoomMessage(room, raw, accountOf)`: the
  checks in the order token, `not_in_room`, action id, state version, engine; state versions
  from 1, moved by the player's own accepted actions and by changes to their view; rejected
  results kept in memory only, so a rejected action resent after the room was reloaded is
  checked again; RM8.3 in `harness/spec/rooms.md` now says so (review finding F2). Options:
  saving rejections (a row per rejected message, against DO-03). Shows up in item 4
  (`src/server/handleRoomMessage.ts`).
- Q36.5, protected change (WF-04): `tools/harness/GAME_DRIVER.ts` now plays game scenarios
  (`given` `players`, `round`, `turn`, `hexes`, `tribes`; steps `move`, `end_turn`, `resync`;
  `then` `rejected`, `round`, `turn`, `tribes`, `view`) through the room's message handling, with
  the new files `GIVEN_MATCH_SCHEMA.ts`, `GAME_STEP_SCHEMA.ts`, `GameStep.ts`, `readGameStep.ts`,
  `MessageSender.ts`, `clientMessageForStep.ts`, `startGameSession.ts`, `tribesForThen.ts`,
  `viewsForThen.ts` and `unhandledGameGivenValues.ts` in `tools/harness/`. Reason: item 4's
  driver (Q33.6). Shows up in item 4.
- Q36.5, protected change (WF-04): `tools/harness/createHarnessSetup.test.ts` names its sample
  step by `action` (Q33.5), and its sample is now a `scout`, which no driver handles yet, since
  the game driver runs moves. Reason: the test's `move` sample now runs. Shows up in item 4.
- Q37.1: **hard to undo.** The room's saved format: one match row replaced and one action-log
  row added per accepted action (2 rows written), read back as AR-09's `{ schemaVersion, seed,
  setup, actionLog, state }`. A room saved in another version (pre-version 1 only) closes all
  its connections with 4000 `room_closed` and refuses later ones and every message, keeps its
  storage so its replay still exports (now `{ schemaVersion, seed, actionLog }` as stored), and
  frees itself in D1: its `rooms` row is deleted and its players' `room_id` cleared, so they are
  back in the lobby; the match is lost, not saved. Options: state and log in one growing value;
  deleting the storage; a `closed` state kept in D1. Shows up in item 5 and review finding F1
  (`src/server/saveAcceptedAction.ts`, `Room.ts`, `freeClosedRoom.ts`, `readMatchReplay.ts`).
- Q37.2 to Q37.6: the room reads only its match row when it wakes and looks up a resent action
  id by key; a connection is opened by the Worker with the account and token it checked, and a
  message must carry that token; `startMatch(accounts)` draws the seed and the seat order; the
  replay export at `/site/rooms/<room>/replay` behind `SITE_SECRET` (404 otherwise);
  `connectedAccounts()` for players online. Options: a D1 read per message. Shows up in item 5.
- Q37, protected change (WF-04): `tsconfig.server.json` adds the type
  `@cloudflare/vitest-plugin/types`. Reason: the server tests use `cloudflare:test`
  (`evictDurableObject`, `runInDurableObject`) to evict the room between two messages (DO-02).
  Shows up in item 5.
- Q37, protected change (WF-04): `vitest.config.ts` gives the server tests a `SITE_SECRET`
  binding. Reason: the replay export's tests need the secret, and GitHub's check has no
  `.dev.vars`. Shows up in item 5.
- Q37, protected change (WF-04): `eslint.config.js` turns off `no-restricted-syntax` for
  `src/server/**/*.test.ts`. Reason: that rule's only entry forbids `.accept()` on a WebSocket
  (DO-01), but a test's own end of the room's connection must call `accept()` to receive
  messages; the room's code still uses `ctx.acceptWebSocket()` and keeps the rule. Options: the
  tests without a real connection (the hibernation path untested). Shows up in item 5
  (`src/server/Room.test.ts`).
- Q38.1: **hard to undo.** Migration `0002_guests_and_rooms.sql` (Q33.7's tables): `accounts`
  with the account's current room, `rooms` with players and accepted accounts as JSON, every
  query by key or unique index. Options: a table of room places, players read through
  `accounts`. Shows up in item 6.1.
- Q38.2 to Q38.9: the site intents on `POST /api/site` (`make_guest`, `open_site`,
  `create_room`, `join_room`, `answer_start`), read like room messages and answered with
  `guest_made`, `site_view` or `rejected`; a 256-bit token stored as its SHA-256, not expiring
  until phase 09; usernames checked on the server; one room at a time (`already_busy`, RM2.1)
  with the new codes `already_busy`, `room_not_waiting`, `no_question_open`; the start asked
  while a room is full, the match started by the room when all say yes; room codes drawn
  without bias; the room connection at `/api/rooms/<code>/connect` with the token in
  `Sec-WebSocket-Protocol`; protocol version 1 kept, as nothing with it is deployed yet.
  Options: a REST route per intent, no `already_busy`, the token in the address. Shows up in
  item 6.1 (`src/server/serveSite.ts` and its files).
- Q38.10, protected change (WF-04): `vitest.config.ts` gives the server tests the D1 migrations
  (`readD1Migrations`, a `TEST_MIGRATIONS` binding and the setup file
  `src/server/testing/applyMigrations.ts`). Reason: the site's tests run against the real D1
  tables. Shows up in item 6.1.
- Q39.1 to Q39.5: the site driver runs site scenarios against the real Worker on wrangler's
  local test server, makes `given` through the site's own routes, compares a running room's
  players as a group (seat order is drawn at random), and treats `wait` as passing no time
  until phase 08 gives the server a clock to move. Options: the Workers test pool, a fixed draw
  seed, forced hibernation during a wait. Shows up in item 6.2 (`tools/harness/SITE_DRIVER.ts`).
- Q39.6, protected change (WF-04): the site driver's files in `tools/harness/` (new, and
  `driverHandlingNothingYet.ts` deleted), and `tools/harness/runProjectHarness.test.ts` closes
  the local server after the run. Reason: item 6.2 builds the site driver. Shows up in item 6.2.
- Q41.3: **hard to undo.** The guest's session token is kept in the browser's `localStorage`
  under `dawn-of-man.session-token`; renaming the key later loses every guest's way back in.
  Options: `sessionStorage`, a cookie. Shows up in item 7.2
  (`src/client/browserSessionTokenStore.ts`).
- Q41.1, Q41.2, Q41.4 to Q41.8: the waiting room sends `open_site` every 3 seconds while the
  page is visible (20 requests a minute per waiting player; the lobby and the game never poll);
  one `SiteStore` for the site's state; the guest made on the first create or join, without a
  prefilled name until phase 09; words for every reason code; `ReloadRequest` on an outdated
  reply; "The match has started." until item 7.3. Options: polling every 1 or 10 seconds, a
  room connection before the match. Shows up in item 7.2 (`src/client/`).
- Q42.1: dependencies `three` 0.187.0 and `@react-three/fiber` 9.8.2 (`@types/three`
  0.187.0 for types), pinned and over 14 days old, for the 3D map; loaded only when a match
  opens (243 KB gzipped), the first screen stays at 79.6 KB of 200. Options: plain `three`, an
  SVG map. Shows up in item 7.3 (`package.json`, `src/client/map/`).
- Q42.2, protected change (WF-04): `eslint.config.js` lets `react/no-unknown-property` accept
  React Three Fiber's props (`args`, `intensity`, `position`, `rotation`, `scale`) in
  `src/client/map/` only. Reason: there the JSX elements are three.js objects, not HTML. Shows
  up in item 7.3.
- Q42.3 to Q42.6: a move by mouse (click the unit, then a hex) or by keyboard (the unit's
  button, then one of its neighbouring hexes, none left out); colours blue, red, purple,
  yellow by seat as design tokens; pending actions as status lines with no change to the map
  before the room answers, rejections in words until dismissed. Options: list only enterable
  hexes (the client deciding legality). Shows up in item 7.3 (`src/client/`).
- Q43.1: harness change, the waiting room's asking (20 a minute) does not fit
  `worker-requests-per-visit` (10) for a realistic wait, so that budget counts a visit (4
  requests measured) without the refreshes, and a new budget `waiting-room-requests-per-minute`
  (20; 19 measured) counts them, in `required.yaml` for phase 02. A waiting room left open all
  day costs 28,800 requests; phase 10's room connection (RM1.11) must replace the asking.
  Options: asking every 10 seconds, stopping after a few minutes, the room connection now. Shows
  up in item 7.4 (`harness/budgets.yaml`, `e2e/firstPath.spec.ts`).
- Q43.1, review finding F4: the approved phase 10's Builds item 1 now says that its room
  connection replaces the waiting room's asking and that `waiting-room-requests-per-minute` is
  then tightened, or retired with the owner's approval, on the record. Options: leaving it to
  phase 10's builder. Shows up in `docs/plan/phase-10-rooms-and-chat.md`.
- Q43.2: `POST /site/room-codes/<code>/restart` behind the site's secret resets a room's Durable
  Object, for the browser test's restart between two actions; 404 without the secret. Options:
  restarting `wrangler dev`, a local-only route. Shows up in item 7.4
  (`src/server/restartRoom.ts`).
- Q43.3, protected change (WF-04): `.github/workflows/check.yml` writes a random `SITE_SECRET`
  into `.dev.vars` before the browser tests. Reason: the restart route needs the secret, and
  GitHub's check has no `.dev.vars`. Shows up in item 7.4.
- Q43.4, protected change (WF-04): `tools/harness/createHarnessSetup.ts` names the browser tests
  as the check of `worker-requests-per-visit` and `waiting-room-requests-per-minute`, and
  `tools/harness/readBudgetLimits.test.ts` expects 18 budgets instead of 17. Reason: they are
  measured in a browser, and the budget is new. Shows up in item 7.4.
- Q44.2: the room's save functions take `RoomSql` (the part of `SqlStorage` they use), so the
  simulator saves every accepted action through them into Node's built-in SQLite and counts
  rows written there (2 per action). Options: the simulator inside workerd (minutes per run), a
  counting fake that proves nothing about loading. Shows up in item 8 (`src/server/RoomSql.ts`).
- Q44.3: the simulator plays 10 matches each of 2, 3 and 4 players of 200 steps (40 at phase
  end), a fifth of them hostile, and a 300-action 4-player session for the session budgets; a
  violation reports its seed and steps. Options: more matches (a longer check). Shows up in
  item 8 (`tools/simulator/SIMULATION_COUNTS.ts`).
- Q44.6: the budgets as measured: 2 rows per action, 20 room requests per session (one connect
  per player and messages at 1 per 20; reconnects not simulated), 0.2 ms per action in Node,
  5.53 KB state row, 0.02 MB saved match. Shows up in item 8 (the harness report).
- Q44.7, protected change (WF-04): `tools/harness/runProjectChecks.ts` reports the simulator's
  invariants, budgets and report section. Reason: the kit's runner takes them only from it.
  Shows up in item 8.


All items above approved (2026-12-12).
## Waiting for the owner

Written by the starter. Needed only by the deploy at the end of the phase (the live replay
export); every item goes on without it, with a local value in `.dev.vars`.

1. [x] (done 2026-12-12; `npx wrangler secret list` names it) **The site's secret as the Worker secret `SITE_SECRET`** (RM6.1 now, RM9 and RM10 later;
   Q33.8). The people who run the site give it to export a match's replay, so the owner chooses
   it and keeps it; Claude never sees it. Steps, in a terminal of your own (not Claude Code's `!`
   prompt, since the command asks for the value), in the folder `D:\03. Code\DawnOfMan`:
   1. Make a long random value and save it in your password manager, for example from
      `node -e "console.log(require('crypto').randomBytes(32).toString('base64url'))"`.
   2. Run `npx wrangler secret put SITE_SECRET`, paste the value when it asks, and press Enter.
      It says the secret was uploaded to the Worker `dawn-of-man`.

   Claude checks: `npx wrangler secret list` names `SITE_SECRET` (it never shows the value).

## Progress

Written by the starter. For every builder: Q33 (`open-questions.md`) settles this phase's open
points; read it first. Each new dependency gets a line in `open-questions.md` (WF-09: pinned, at
least 14 days old, purpose, client bundle size) and under For the owner's approval; each changed
protected file too (WF-04). `tools/harness/`, `vitest.harness.config.ts`, the check configs and
the `package.json` scripts `check` runs are protected: the drivers and project checks the items
below add to `tools/harness/` are protected changes, one line each. The kit's runner
(`kit/tools/harness-runner/`) is never changed. Rule ids below are spec rules in `harness/spec/`.

- [x] **1 Steps name their action in `action`** (small, harness only). A `HARNESS:` commit
  renames the step field `do` to `action` in every file of `harness/scenarios/` (1,191 steps, in
  both the `{ do: x }` and `- do: x` forms; no step has an `action` field yet; `action:` in
  `tribes` is the Action count and stays), in `harness/scenario-format.yaml` (lines near 490 and
  710) and in `harness/HARNESS.md` ("`when`" table and "Actions"). `HARNESS.md` "The scenario
  format" also says that game scenarios run against the engine through the room's message
  handling (Q33.6). Q33.5, Q33.6. Check: `npm run harness:check`, `npx prettier --check` on the
  changed files, and the full `npm run check` (the harness runner reads the scenarios).
  Done (2026-12-11): 1,191 steps in 41 files; `npm run check` green. For later items: the test
  `tools/harness/createHarnessSetup.test.ts` still writes its sample step as `{ do: "move" }`;
  item 4 changes it to `action` when it rewrites the drivers (a protected file).
- [x] **2 Shared types and schemas** (small). `src/shared/`: the intents (`move`, `end_turn`,
  `resync`, `send_chat` per Q33.3, the site intents of item 6.1 may come there), the
  `PlayerView`, `PROTOCOL_VERSION`, the reason codes as a literal union taken from `HARNESS.md`
  "Reason codes" (only those this phase uses: `wrong_protocol_version`, `invalid_token`,
  `stale_state`, `malformed_message`, `unknown_action`, `not_your_turn`, `not_in_room`,
  `room_not_found`, `hex_occupied`, `cannot_pay`, `not_neighbouring` and whatever the move
  rules need), valibot schemas (new dependency `valibot`, AR-08), `Result`, and the `GameHost`
  interface (AR-04). Phase 01's note: the first file in `src/shared/`, `src/rules/` or `src/bots/`
  comes with `tsc -p tsconfig.engine.json` in `typecheck` and `./tsconfig.engine.json` first in
  ESLint `tsconfigProjects` (both protected). Covers RM8.1, RM8.5 in part (the schemas).
  Messages carry protocol version, session token, action id and state version (RM8.1 to RM8.4).
  Done (2026-12-11), Q34. Differs: `GameHost` moves to item 7.1 (Q34.4); the site intents stay
  with item 6.1. For later items: `parseClientMessage(raw)` returns `Result` with
  `malformed_message`, `wrong_protocol_version` or `unknown_action` and does the first checks of
  item 4 in their order (Q34.2); token, `not_in_room`, action id and state version are item 4's.
  `parseServerMessage(raw)` is for item 7.1. Hexes are `HexKey` (`"q,r"`); seats are `Seat`
  (1 to 4); the `PlayerView`'s fields are in `src/shared/PlayerView.ts` (item 3's `viewFor`
  builds it). Item 7.1 writes `GameHost` (AR-04): `sendIntent(intent: GameIntent): ActionId`,
  `requestResync()`, `subscribe(listener)` returning an unsubscribe, with events `view`,
  `accepted`, `rejected` (action id or `null`, reason) and `connection` (status). A new reason
  code goes into `REASON_CODES.ts`.
- [x] **3 The engine's first shape** (large). `src/rules/`: state, a seeded RNG, `apply(state,
  action, rng)` returning `Result` (AR-02), `move` and `end_turn`, `viewFor(state, seat)` (AR-06,
  V1.2: every hex face up, every unit open), and the placeholder island: the 84 hexes of
  `harness/spec/data/hexes.yaml` in a fixed layout, all face up, with fixed start hex pairs for
  up to 4 players (Q33.2) on hexes a unit may enter (not Sea or Mountain Belt, M4). Setup for 2
  to 4 seats: a [Human] on each start hex (S2.5), Action 2 (S3.1), turn order fixed at the start
  (S1.2; drawn at random by the room, RM1.13). Turns: T1.1, T3.1 to T3.4 (the morning refills
  Action), T5.10 (next turn; round after the last). Moves: U4.1 (-1 Action, `cannot_pay`), U4.2
  (a [Human] once a turn), U4.3 (face up, enterable, no unit: `hex_occupied`), neighbours by the
  coordinates of `HARNESS.md`. The state must also be buildable from a scenario's `given` (a
  partial map of `hexes` and `tribes`), for item 4. Per-player state versions (RM8.4, MP-04)
  belong to the state the room keeps, not to the rules. Unit tests on the public API; coverage
  thresholds on `src/rules/` (95/90) apply.
  Done (2026-12-11), Q35. Differs: `apply(state, action)` has no `rng` yet (Q35.1);
  `viewFor(state, seat, stateVersion)` (Q35.2). For later items: build a match with
  `createMatch(players)` or from a scenario with `createStateFromGiven(given)` (`GivenMatch`:
  `players`, `round`, `turn`, `hexes` with `at`, `hex`, `faceDown`, `tribes` keyed by seat with
  `units` (`kind` default Human, `at`, `movesUsed`) and `action`; scenario field names in
  camelCase); engine actions are `GameAction` (a `GameIntent` with `by: Seat`); `apply` returns
  `Result<GameState, ReasonCode>` and never changes its input. `createSeededRng(seed)` is for
  the turn order draw (RM1.13). `GameState` holds no seed or state versions; the room keeps
  them.
- [x] **4 The room's message handling and the game driver** (large). In `src/server/`, a pure
  part of the room the Durable Object will call: read a raw message with the item 2 schemas
  (`malformed_message`, `unknown_action`), check the protocol version (`wrong_protocol_version`),
  the session token (`invalid_token`), that the sender is in the room before anything else
  (`not_in_room`, Q33.3), the action id (a repeat gets the original result, RM8.3), the
  player's state version (`stale_state`, RM8.4: it moves only with their own accepted actions
  and changes they can see), then call the engine; resync returns the current view (MP-05).
  The game driver in `tools/harness/GAME_DRIVER.ts` plays game scenarios through it in memory
  (Q33.6): `given.hexes`, `given.tribes`, the steps `move`, `end_turn`, `resync` with their
  message fields, and `then` `rejected`, `tribes`, `round`, `turn`, `view`. Makes every
  `messages.yaml` scenario that is a game scenario and the game scenarios of `first-path.yaml`
  pass. "A room code is not proof of identity" is a site scenario (item 6.2). Reuse item 3's
  state-from-`given` builder.
  Done (2026-12-11), Q36. Every game scenario of `messages.yaml` and `first-path.yaml` passes;
  "A room code is not proof of identity" waits for the site driver (item 6.2). For later items:
  `handleRoomMessage(room, raw, accountOf)` (`src/server/`) returns `{ room, reply, views,
  accepted }`: `reply` goes to the sending connection, `views` to every connection of each seat
  named, `accepted` is the `LoggedAction` (action id and `GameAction`) to save; build the room
  with `createRoomMatch(state, seats)` (seat and `AccountId` per player; state versions from 1).
  The room's `rejectedActions` is a memory cache and is not saved (Q36.4). Item 8 can drive
  seeded games through the same function as `tools/harness/startGameSession.ts` does.
- [x] **5 The room Durable Object** (large). `src/server/Room.ts`: WebSocket Hibernation only
  (DO-01), per-socket data in `serializeAttachment` (DO-02), the save format of AR-09
  (`{ schemaVersion, seed, setup, actionLog, state }`) written with at most 2 rows per accepted
  action (DO-03, budget `rows-written-per-action` 2: for example the state row replaced and one
  action-log row added), persist before acknowledging (MP-03), resync on connect (MP-05), a
  room whose saved `schemaVersion` is not current closes itself on load (AR-09), away players
  keep their seats (RM3.2: nothing is decided by a closed socket, MP-06), and the replay export
  (seed and action log, RM6.1 in part) behind `SITE_SECRET` (Q33.8; a missing or wrong secret
  answers 404). Server tests with `@cloudflare/vitest-plugin` (`exports` from
  `cloudflare:workers`, CF-07 creates `dist/client`). No `Response` built at module top level
  (CF-05). Local secret in `.dev.vars` (gitignored, CF-04).
  Done (2026-12-11), Q37. Differs: nothing. For later items: item 6.1 starts a match with
  `env.ROOMS.getByName(name).startMatch(accounts)` (returns the seats drawn) and opens a
  player's connection with `stub.fetch(roomConnectionRequest(account, token))` after checking
  the token, answering the browser with the returned 101 response; the room trusts those
  headers, so only the Worker may build that request. Item 6.2 reads players online from
  `connectedAccounts()`. Item 8: `saveAcceptedAction` returns the rows written (a test checks
  at most 2), and `loadSavedMatch(sql)` reads the AR-09 save back for `saved-state-loads`. The
  replay export is `GET /site/rooms/<room>/replay` with `Authorization: Bearer <SITE_SECRET>`.
- [x] **6.1 Guests and rooms on the Worker** (large). Migration `0002` (Q33.7, **hard to undo**,
  D1-01, D1-02): `accounts` and `rooms`. Routes, each validated with a schema (AR-08): make a
  guest (AC1.1, AC1.2 in part: username by AC2.1, `username_taken` by AC2.2, a session token of
  128+ bits from `crypto.getRandomValues`, AC-01; no human check until phase 09), create a
  private room of size 2 to 4 (RM1.2 in part, Q33.2) with a 6-character code (RM1.5, unique
  among existing rooms), join with the code (RM1.6, `room_not_found`), and the question to
  accept the start when the room is full (RM1.9, Q33.1: yes only; the match starts when all
  have said yes, the room draws the turn order and colours, RM1.13). Account routes are
  tested with missing, forged, expired and other players' tokens and malformed input (AC-04);
  no tokens or usernames in logs (AC-03). Budgets: D1 queries by index (D1-04).
  Done (2026-12-11), Q38. Differs: adds `already_busy` (RM2.1) so an account is in one room at
  a time. For later items: every site intent is `POST /api/site` with JSON `{ type,
  protocolVersion, token, ... }` (`make_guest` has `username` and no token) and answers
  `guest_made` (`token`, `view`), `site_view` (`view`: `username`, `isRegistered`, `room`:
  `code`, `size`, `isPublic`, `state`, `players`, `isAskingToStart`, `accepted`) or `rejected`
  (status 400); the screen is `lobby` for no room, `waiting_room` for `waiting`, `game` for
  `running`. The room connection is `GET /api/rooms/<code>/connect` as a WebSocket with the
  protocols `["dawn-of-man", token]`. The waiting room hears of joins and answers only by
  sending `open_site` again: nothing pushes them (item 7.2 decides how often, against
  `worker-requests-per-visit`). Tables: `accounts` (`id`, `username`, `token_hash` = SHA-256
  hex of the token, `registered`, `room_id`, `created_at`) and `rooms` (`id` = the Durable
  Object's name, `code`, `size`, `public`, `state`, `players` JSON `[{ account, username }]`,
  `accepted` JSON `[account]`, `created_at`); a site driver seeding a running room writes
  `state = 'running'` with players in seat order after `startMatch`, and each account's
  `room_id`. Server tests get the migrations through `src/server/testing/applyMigrations.ts`;
  `src/server/testing/` has `sendSiteIntent`, `sendAs`, `makeGuestToken`.
- [x] **6.2 The site driver** (large). `tools/harness/SITE_DRIVER.ts` runs site scenarios against
  the Worker with its test clock and storage (Q28.2): `given.accounts`, `given.rooms` (with a
  `match` in a given turn), the steps `open_site`, `make_guest`, `create_room`, `join_room`,
  `answer_start`, `send_chat` (Q33.3), `connect`, `disconnect`, `wait`, and `then` `accounts`,
  `screen` (from what the server tells the account: `lobby`, `waiting_room`, `game`), `rooms`,
  `rejected`, `delivered`, `online` (Q33.4: from the rooms' open connections). Makes the site
  scenarios of `first-path.yaml` and "A room code is not proof of identity" pass.
  Done (2026-12-11), Q39. Every scenario of `first-path.yaml` and "A room code is not proof of
  identity" passes. Differs: `wait` passes no time on the server yet (Q39.5); a running room's
  players are compared as a group (Q39.3). For later items: the driver runs the real Worker on
  wrangler's `createTestHarness` (`tools/harness/SITE_SERVER.ts`), one server per harness run,
  tables emptied per scenario; a running room in `given` is reached through the site's routes
  with its players connected. Closing a room connection from Node takes about 10 seconds to
  report `close`, so `disconnect` waits for the room's `connectedAccounts()` instead. Forcing a
  Durable Object to hibernate (`evictDurableObject`) took 10 seconds each and hangs while a
  stub to it is held: avoid it in scenarios. The harness run is about 20 seconds longer.
- [x] **7.1 `RemoteGameHost` and the client store** (large). `src/hosts/RemoteGameHost.ts` over
  the room's WebSocket (AR-04), resync on connect, reconnect and any version gap (MP-05), no
  heartbeats (DO-05), and the host contract tests. One store for the view, connection status
  and pending actions (FE-03); pending actions marked and rolled back on rejection with the
  reason shown (FE-04). A `wrong_protocol_version` makes the page ask to be reloaded (RM8.1).
  Done (2026-12-11), Q40. Differs: `GameHost` has `close()`; the browser sends no `resync` on
  connect, as the room sends the view on every connection (Q40.2). For later items: open the
  host with `openRemoteGameHost(roomCode, token)` (`src/hosts/`) and wrap it in
  `new GameStore(host)`; components read `useGameStoreState(store)` (`view`, `connection`,
  `pending`, `rejection`) and call `store.sendIntent(intent)` and `store.dismissRejection()`;
  call `host.close()` when the game screen closes. Show `ReloadRequest` when `connection` is
  `outdated`, and also when a site intent (`POST /api/site`) is rejected with
  `wrong_protocol_version` (item 7.2). Rejection reasons reach the store as codes: the screen
  turns them into words (item 7.3). Test doubles: `src/hosts/testing/` (`FakeRoomConnections`,
  `sampleView`, `GAME_HOST_CONTRACT`).
- [x] **7.2 Lobby and waiting room** (large). A plain lobby: username field, create a private
  room of 2 (Q33.2), join with a code; a waiting room showing the code, the players, and, when
  full, the question to accept with who has accepted (RM1.9, Q33.1). Designed by Claude while
  built (D12). FE-05 to FE-08, FE-10; the guest's token kept in the browser (AC-01).
  Done (2026-12-11), Q41. Tried against `npm run dev` in two browsers: guest, create, a wrong
  code rejected, join, both accept, the match starts, a reload keeps it. Differs: nothing. For
  later items: `main.tsx` builds `SiteStore` (`src/client/SiteStore.ts`); `SiteScreen` shows
  `MatchStarted` for a running room, which item 7.3 replaces with the game screen, opening the
  host with `openRemoteGameHost(view.room.code, state.token)`. Rejections in words:
  `REASON_TEXTS`. Test doubles: `src/client/testing/FakeSite.ts`, `siteViewOf.ts`. Accessible
  names for 7.4: textboxes "Username" and "Room code", buttons "Create room", "Join room",
  "Accept", headings "Lobby", "Waiting room", "Players (n of 2)", "The match has started.";
  the room code is the page's only `definition` role; a rejection is the `alert`. Each waiting
  player costs one request every 3 seconds, so the budget test should fill the room quickly.
- [x] **7.3 Placeholder game screen** (large). React Three Fiber map (new dependencies `three`,
  `@react-three/fiber`, lazy-loaded so the first screen stays within `initial-download`, FE-09),
  flat colours per land type, units as simple shapes in the player colours (RM1.13), select a
  unit then click a neighbouring hex to move, an End turn button, whose turn it is, Action, and
  rejections shown (FE-04). Accessible controls for the same (FE-06): a move must also work by
  keyboard. The client never decides legality (FE-02).
  Done (2026-12-11), Q42. Tried against `npm run dev` in two browsers: create, join, accept,
  the map drawn, a move by keyboard, End turn passing the turn. Differs: nothing. For later
  items: `App` takes `gameParts` (`openGameHost`, `GameMap`; `main.tsx` passes
  `openRemoteGameHost` and the lazy `src/client/map/GameMap.tsx`); tests use
  `src/client/testing/FakeGameRooms.ts` (a real `RemoteGameHost` on `FakeRoomConnections`, with
  `StubGameMap`, whose hexes are buttons "Map hex q,r"). Accessible names for 7.4: heading
  "Round n", text "Your turn" or "<username>'s turn", list "Tribes" ("Ann (you), blue" and
  "Action 2"), list "Your units" with buttons "Human on Hex 38, Highlands" (`aria-pressed` when
  selected), list "Move to" with buttons "Hex 12, Meadows" (", red Human" when a unit stands
  there), button "End turn", the `status` region (pending actions, a lost connection), the
  rejection as `alert` with button "Dismiss", the map as `img` "Map of the island" (mouse only;
  a hex is not a DOM element). The match screen leaves the site's 880-pixel column and fills
  the window.
- [x] **7.4 Browser tests** (large). Two windows play the path of "What the owner can try",
  with a refresh mid-match and a restart of the room between two actions (DO-02, MP-03, MP-05,
  exit criteria), a rejected action shown (FE-04), the leak check on every server message
  (MP-09), screenshots at the three sizes, and the budget `worker-requests-per-visit`. Import
  `test` from `e2e/test.ts` (FE-14); locally `--workers=2` (FE-12), nothing on port 8787 first
  (CF-06).
  Done (2026-12-11), Q43. `e2e/firstPath.spec.ts` plays the path at the three sizes; alone it
  takes about 35 seconds, with two workers locally about 115 (four windows drawing WebGL), so
  its time limit is 180 seconds. Differs: `worker-requests-per-visit` no longer counts the
  waiting room's refreshes, which the new budget `waiting-room-requests-per-minute` counts
  (Q43.1); the restart is a site route (Q43.2). For later items: the browser test restarts a
  room with `POST /site/room-codes/<code>/restart` and the `SITE_SECRET` of `.dev.vars`;
  `e2e/WorkerTraffic.ts` records a window's Worker requests and received messages (reuse it for
  later leak checks and request budgets). The finisher copies the CI screenshots of
  `harness/screens/firstPath.spec.ts/` (they show random usernames, so they change every run).
- [x] **8 Simulator, leak test, invariants and budgets** (large). Random bots in `src/bots/`
  (`PlayerView` in, intent out, AR-01), seeded games through the room's message handling (item
  4) with every invariant this phase measures checked after every action (MP-08):
  `one-unit-per-hex`, `units-on-face-up-hexes`, `one-turn-at-a-time`,
  `rejected-steps-change-nothing`, `replay-is-exact` (MP-07), `views-hide-hidden-information`,
  `views-show-open-information`, `state-version-moves-only-when-seen`, `saved-state-loads`
  (definitions in `harness/invariants.yaml`), a violation printing a minimal seed (TE-03); the
  leak test (MP-09); the budgets `rows-written-per-action`, `room-requests-per-session`,
  `server-cpu-per-action` (steady, TE-09), `state-row-size`, `saved-match-size` (definitions in
  `harness/budgets.yaml`) reported through `tools/harness/runProjectChecks.ts`. Game counts in
  one constant file.
  Done (2026-12-12), Q44. Every measured invariant holds and every budget is met, also in
  `npm run harness:phase-end`; the simulator adds about 4 seconds to the harness (10 at phase
  end). Differs: the room's save functions take `RoomSql` instead of `SqlStorage` (Q44.2); the
  simulator lives in `tools/simulator/`, only its entry in `runProjectChecks.ts` is protected
  (Q44.1). For later items: a new invariant gets a check in `tools/simulator/` (called from
  `simulateMatch.ts`) and its id in `MEASURED_INVARIANTS.ts`; a new hostile step goes into
  `SIMULATED_STEP_KINDS.ts` and `buildSimulatedStep.ts`; a new action needs the bot
  (`src/bots/chooseRandomIntent.ts`) to choose it. Alarms (`alarm-writes-per-turn`), awake
  time and `simulated-match-ends` are not measured yet.

### Finish

Written by the finisher, the coordinator and the fixers.

#### Helper log

| Job | Minutes | Tokens | Tool calls | Result |
|---|---|---|---|---|
| Starter + item 1 | 5 | 132,806 | 43 | done |
| Builder item 2 | 6 | 120,845 | 34 | done |
| Builder item 3 | 8 | 139,269 | 50 | done |
| Builder item 4 | 8 | 155,243 | 37 | done |
| Builder item 5 | 9 | 154,830 | 41 | done |
| Builder item 6.1 | 11 | 168,927 | 59 | done |
| Builder item 6.2 | 25 | 197,972 | 63 | done |
| Builder item 7.1 | 9 | 139,626 | 45 | done |
| Builder item 7.2 | 10 | 161,176 | 63 | done |
| Builder item 7.3 | 14 | 168,927 | 55 | done |
| Builder item 7.4 | 19 | 177,927 | 65 | done |
| Builder item 8 | 15 | 174,934 | 53 | done |
| Finisher | 11 | 85,362 | 20 | done |
| Phase reviewer | 4 | 173,582 | 38 | done, F1-F7 |
| Fixer F1, F5, F7 | 9 | 131,126 | 48 | done |
| Fixer F2, F3, F4, F6 | 6 | 109,926 | 45 | done |
| Releaser | 7 | 69,267 | 10 | done |
| Deployer | 3 | 72,321 | 13 | done |

#### Finisher results (2026-12-12)

- Every entry this phase builds carries phase "02" in `harness/required.yaml` (the two scenario
  files, the nine invariants, the six budgets and `waiting-room-requests-per-minute`).
- Local `npm run check`: green (exit 0). Local `npm run harness:phase-end`: green.
- Branch check on GitHub, run 48956306212: `check` and `browser-tests` both success.
- The run's screenshot upload left no artifact (CF-09), so the screenshots were made locally:
  `npx playwright test e2e/firstPath.spec.ts --workers=2` passed at 1920x1080 and 2560x1440 and
  failed at 1280x720 locally ("Round 1" heading not found after 5 s; a local `workerd` under
  load, FE-12; GitHub passed all three). The 1920x1080 and 2560x1440 game screenshots and all
  three waiting-room screenshots were refreshed; the 1280x720 game and lobby pictures are those
  of the earlier run.
- `docs/enforcement.md`: the simulator, engine type check and schemas, and hostile client and
  host contract tests moved from "not enforced yet" into the tool table.
- No findings.

#### Review findings (2026-12-12)

The phase reviewer's verdict: ready after fixes. Fixer A takes F1, F5 and F7 (the room);
fixer B takes F2, F3, F4 and F6 (spec, plan files and shared types).

- **F1 (should fix):** an outdated save deletes the room's storage and leaves its players stuck.
  `src/server/Room.ts` `closeOutdatedRoom()` calls `ctx.storage.deleteAll()` (test
  `src/server/Room.test.ts` near line 219), which loses the replay of a broken room (MP-07,
  RM6.1), while AR-09 only asks the room to close itself. D1 is never updated: the `rooms` row
  stays `running` and its players' `accounts.room_id` still points at it, so they get
  `already_busy` on create or join, `open_site` keeps showing the game screen, and the room
  sends no view on connect. It will happen at the first deploy that changes `GameState`.
  The Q37.1 approval line names none of this (WF-19). Suggested fix: on an outdated load, close
  the connections and refuse messages but keep the storage so the replay export works; free the
  room in D1 (row closed, players' `room_id` cleared), tested; rewrite the approval line.
  fixed (2026-12-12): the outdated room keeps its storage, closes its connections and every later
  one with 4000 `room_closed`, refuses messages with `not_in_room`, and frees itself in D1 (row
  deleted, players' `room_id` cleared; `freeClosedRoom.ts`); the replay export reads the stored
  seed and log with the save's `schemaVersion` (`readMatchReplay.ts`). Tested in
  `src/server/Room.test.ts`; Q37.1 and its approval line rewritten. No new spec rule: AR-09 asks
  the room to close, and RM2.1 already frees players who are in no waiting room or running match.
- **F2 (should fix):** RM8.3 deviation not written into the spec. `RoomMatch.rejectedActions`
  is memory only (Q36.4), so after a restart a resent rejected action is checked again and can
  be accepted, while RM8.3 says it "gets the original result again" (WF-03). Suggested fix: amend
  RM8.3 in a `HARNESS:` commit (or save rejections within DO-03) and point the Q36.4 approval
  line at it.
  fixed (2026-12-12): RM8.3 amended in its own `HARNESS:` commit (only accepted actions are
  saved; a rejected action resent after the room was reloaded is checked again like a new one),
  as saving rejections would write a row per rejected message (DO-03); Q36.4 and its approval
  line point to it; `src/server/Room.test.ts` shows a rejected `end_turn` accepted when resent
  after an eviction on the player's turn.
- **F3 (should fix):** Known gaps incomplete. Missing: no prefilled random username (AC1.2,
  Q41.4); no human check on making a guest or creating a room (AC1.2, RM1.2, AC1.12); the
  waiting room asks every 3 seconds instead of a connection (Q41.1, Q43.1); a "no" to the start
  question is refused with `unknown_action` (Q33.1); a resent rejected action is checked again
  after a restart (F2); `wait` passes no time in site scenarios (Q39.5). One line each, with the
  phase that closes it.
  fixed (2026-12-12): five Known gaps lines, one per gap with the phase that closes it (09, 09,
  10, 10, 08). The resent rejected action is not a gap: RM8.3 now says it is checked again after
  a reload (F2).
- **F4 (suggestion):** `docs/plan/phase-10-rooms-and-chat.md` Builds item 1 does not say that
  the room connection replaces the waiting room's 3-second asking (Q43.1), nor that
  `waiting-room-requests-per-minute` is then tightened or retired on the record (WF-05, TE-04).
  fixed (2026-12-12): phase 10's Builds item 1 says both, recorded under Q43.1 and as a line
  under For the owner's approval.
- **F5 (suggestion):** `src/server/worker.test.ts` lines 23-31, the replay export test checks
  only that `actionLog` is `[]` and `seed` is a number. Accept one action, then expect exact
  `actionLog` and the stored `seed` (TE-02, MP-07).
  fixed (2026-12-12): the test moved to `src/server/Room.test.ts` (it needs the room connection
  helper there); it accepts an `end_turn` and expects the exact export: the save format version,
  the stored seed and the one logged action.
- **F6 (suggestion):** the union `"malformed_message" | "unknown_action" |
  "wrong_protocol_version"` is written out in `src/shared/parseTypedMessage.ts`,
  `parseClientMessage.ts`, `parseSiteIntent.ts` and `parseSiteReply.ts` (WF-08). Export it once
  as `MessageRejection` in its own file (TS-11).
  fixed (2026-12-12): `src/shared/MessageRejection.ts` exports the union once; the four parsers
  return it.
- **F7 (suggestion):** `src/server/Room.ts` `connectedAccounts()` returns every open connection's
  account, so a non-member connected to a running room shows as `in_a_match` (Q33.4). Return
  only the match's players.
  fixed (2026-12-12): `connectedAccounts()` returns only the match's players with a connection
  open (none while the room has no match or is closed); tested with a non-member connected.
- Not verified by the reviewer: the local time of `npm run check` ("under 5 minutes").

## Report

**Built.** The engine's first shape (state, seeded RNG, `move` and `end_turn`, `viewFor`, the 84-hex placeholder island); the shared messages, views, reason codes and valibot schemas with `PROTOCOL_VERSION`; the room Durable Object (hibernating WebSockets, one saved row per accepted action, token, action id and state version checks, resync, replay export behind the site's secret); guest accounts and private rooms in D1 with codes, joining and the start question; the client (lobby, waiting room, placeholder game screen over React Three Fiber, `RemoteGameHost`); the simulator with a random bot, the leak test, nine invariants and six budgets; browser tests of the first path.

**To try.** On the live site, two browsers: make a guest in each, create a room, join with the code, accept the start, move a Human and end the turn; refresh or reopen a browser and the match is where it was.

**Differs from the phase file.** The match asks every player to accept the start (Q33.1); rooms take 2 to 4 players (Q33.2); other differences are listed under For the owner's approval.

**Decisions.** Listed with their Q numbers under For the owner's approval and in `docs/plan/open-questions.md`; Q33.7 (first D1 tables) is hard to undo.

**Review.** The reviewer found F1 to F7. All fixed: F1 outdated save keeps its replay and frees its players; F2 RM8.3 amended; F3 Known gaps completed; F4 phase 10 Builds item 1 amended; F5 exact replay export test; F6 one `MessageRejection` type; F7 online count only for the match's players.

**Checks.** Local `npm run check` and `npm run harness:phase-end` green after the fixes. The GitHub branch check run id is recorded in the releaser's report.
