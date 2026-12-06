# Multiplayer (module: multiplayer)

Rule ids are stable. A project changes a rule only in `rules/overrides.md`, by its id.

### MP-01 Never trust the client
Every inbound action is checked against authoritative state: right room, right player, player's
turn, legal in the current phase, pieces actually held. Client-side checks exist only for UX.
**Why:** the browser is under the player's control.
**Enforced by:** hostile client scenarios.

### MP-02 Hidden information never leaves the server
Hands, deck order, unseen parts of the map, the RNG seed and other players' private data are
never sent to a client that is not entitled to them, not even "temporarily" or in debug fields.
Other players' hidden holdings are sent as counts.
**Why:** anything sent is visible in the browser dev tools.
**Enforced by:** `viewFor` as the only serialiser · leak test.

### MP-03 Persist before acknowledging
Apply the action, write the new state to storage, then acknowledge and broadcast. A crash after
the ack must never lose an acknowledged move.
**Why:** players must never see a move succeed and then vanish.
**Enforced by:** review · restart test in e2e.

### MP-04 Idempotent, ordered actions
Each client action carries a client-generated action id and the state version it was based on.
Duplicate action ids return the original result; stale versions are rejected with
`stale_state`, and the client resyncs. The state version is per player: it changes only with
that player's own accepted actions and with changes they are allowed to see, never with another
player's hidden actions.
**Why:** reconnects and retries will resend messages.
**Enforced by:** hostile client scenarios.

### MP-05 Full resync is always available
A client can request its complete current `PlayerView` at any time, and does so on connect,
reconnect and any version gap.
**Why:** incremental updates eventually miss one; resync makes that harmless.
**Enforced by:** e2e reconnect tests.

### MP-06 Disconnects are normal
A disconnected player keeps their seat; time-outs, leaving, pausing and abandonment follow the
spec; nothing is decided by "the socket closed".
**Why:** connections drop all the time.
**Enforced by:** e2e disconnect tests · scenarios.

### MP-07 Replays
Every room keeps its seed and ordered action log, so any game can be replayed exactly through
the engine. Expose a debug export for a finished or broken room.
**Why:** production bugs get debugged from replays, not from the owner's description.
**Enforced by:** replay determinism test in the simulator.

### MP-08 Invariants under simulation
The simulator plays seeded random games with bots and checks every invariant in
`harness/invariants.yaml` after every action, in `npm run check` and in `npm run harness`. The
game counts live in one constant file. A violation produces a minimal reproducing seed.
**Why:** random play finds the rare states that hand-written cases miss.
**Enforced by:** `npm run harness`.

### MP-09 Leak test
Every server-to-client message in the simulator and the browser tests is checked: no message to
player A may contain any id that is hidden from A.
**Why:** a hidden-information leak breaks the game and is invisible in normal play.
**Enforced by:** `npm run harness` · `npm run e2e`.

### MP-10 Hostile client tests
The protocol is tested with out-of-turn actions, pieces not held, replayed and duplicated
messages, stale state versions, malformed payloads and forged player tokens. Each must be
rejected with a typed reason and leave state unchanged.
**Why:** anything the browser can send, a cheater can send.
**Enforced by:** scenario tests.

### MP-11 Multiplayer browser tests
Playwright runs 2-4 browser windows in one room: a full game, refresh mid-game, disconnect and
rejoin, a second tab for the same player.
**Why:** the realtime path is where unit tests stop proving anything.
**Enforced by:** `npm run e2e`.
