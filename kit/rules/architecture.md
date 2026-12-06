# Architecture (module: multiplayer)

Rule ids are stable. A project changes a rule only in `rules/overrides.md`, by its id.

## Layout

```
src/
├── rules/     pure engine: state, actions, validation, transitions, views
├── shared/    intent and view types, schemas, the GameHost interface
├── bots/      bot players for the simulator and tests: PlayerView in, intent out
├── hosts/     RemoteGameHost: the browser's GameHost, over WebSocket to the room
├── client/    the UI
└── server/    the server: router and rooms
```

### AR-01 Dependency direction
`rules/` imports nothing from the project except `shared/`. `bots/` and `hosts/` import only
`shared/` (never `rules/`). `server/` may import `rules/`, `bots/` and `shared/`. `client/`
imports `shared/` and `hosts/` only. `client/` and `server/` never import each other. No
circular imports.
**Why:** the engine must run identically on the server, in the simulator and in tests; the
browser, bots and the UI must not be able to reach the full state.
**Enforced by:** dependency-cruiser.

### AR-02 The rules engine is pure
Every transition is `apply(state, action, rng) => Result<State, Rejection>`. No I/O, no
`Date.now()`, no `Math.random()`, no globals, no mutation of the input. Time and randomness are
passed in.
**Why:** determinism makes games replayable, simulatable and testable, and lets the same engine
run on the server, in the simulator and in tests.
**Enforced by:** dependency-cruiser · ESLint `no-restricted-globals` / `no-restricted-properties`
in `src/rules/` · invariant simulator.

### AR-03 The engine is player-count and player-type agnostic
The engine knows seats, not humans or bots. Nothing in `rules/` branches on whether a seat is a
human, a bot, local or remote. Any rule about player count comes from the spec.
**Why:** live games and simulator games played by bots must all be the same game.
**Enforced by:** review · bot-vs-bot simulator games.

### AR-04 The UI talks to a `GameHost`, never to the engine
`GameHost` (in `shared/`) is the only interface the UI uses: send an intent, receive
`PlayerView` updates, request a resync, receive rejections and connection status.
`RemoteGameHost` implements it over a WebSocket to the room and must pass the host contract tests.
**Why:** the UI can be tested against a fake host, and the transport can change without
touching the UI.
**Enforced by:** dependency-cruiser (client cannot import `rules/`) · host contract tests.

### AR-05 One source of truth for state
The authoritative `GameState` lives only on the server, in the room. The UI and bots hold
`PlayerView`s, never a `GameState`, and never derive rules outcomes themselves.
**Why:** two places computing rules will eventually disagree.
**Enforced by:** dependency-cruiser · review.

### AR-06 One way out: `viewFor`
Every view sent over the network or to a bot is built by `viewFor(state, seatId)`. Nothing else
exposes game state outside the room.
**Why:** hidden-information leaks happen when a second path out appears.
**Enforced by:** `GameHost` types only carry `PlayerView` · leak test.

### AR-07 Thin server
The server does orchestration only: validate the intent, call the engine, save, publish views.
No game rules in `hosts/` or `server/`.
**Why:** rules outside the engine cannot be tested by the scenario runner or simulator.
**Enforced by:** review · coverage on `rules/`.

### AR-08 Validate at the boundary
Every intent is parsed with a schema (`valibot` or `zod`) in `shared/` before it reaches any
logic on the server.
**Why:** malformed or malicious input must fail in one predictable place.
**Enforced by:** typed host signatures accepting only parsed types · scenario tests for bad input.

### AR-09 One save format
A saved game is `{ schemaVersion, seed, setup, actionLog, state }`. Loading an older
`schemaVersion` goes through an explicit migration function. Until version 1 is public, the save
format may change without a migration; a room whose saved `schemaVersion` is not current closes
itself on load.
**Why:** saves, replays and debug exports share one format, and rooms saved by an older deploy
must load in new code.
**Enforced by:** tests that load fixtures of every previous save version.

### AR-10 Versioned protocol
Intents and views carry a protocol version. Any change to the shape of a message in either
direction, a view included (a field added, removed or changed in type), raises
`PROTOCOL_VERSION` in the same change.
**Why:** after a deploy, tabs still running the old client keep talking to the new server. With
the version raised, the server rejects them with `wrong_protocol_version` and the client asks
for a reload, instead of failing to read the new views.
**Enforced by:** schema tests · judgment · the phase review.
