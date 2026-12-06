# Durable Objects (module: cloudflare-durable-objects)

Rule ids are stable. A project changes a rule only in `rules/overrides.md`, by its id.

The authoritative state of each room lives in one SQLite-backed Durable Object.

### DO-01 WebSocket Hibernation API only
Use `ctx.acceptWebSocket()` and the `webSocketMessage` / `webSocketClose` handlers. Never the
non-hibernating `ws.accept()` with event listeners. No in-memory timers that keep an object awake.
**Why:** non-hibernating objects bill duration while players are just thinking.
**Enforced by:** ESLint `no-restricted-syntax` on `.accept()` and `setInterval` in `src/server/`.

### DO-02 Room state survives eviction
Assume the Durable Object can be evicted between any two messages. Everything needed to continue
lives in storage; in-memory fields are only a cache rebuilt from storage, and per-socket data
goes in `serializeAttachment`.
**Why:** hibernation and deploys discard memory.
**Enforced by:** e2e test that forces a restart mid-game.

### DO-03 One write per accepted action
Persist the room's state as one row (or one transaction) per accepted action. No writes for
reads, views, connects or animations.
**Why:** rows written is the binding free-tier limit (100,000 a day).
**Enforced by:** budget check counts writes per simulated game.

### DO-04 One alarm per room
A room holds at most one alarm, rescheduled only when the next deadline changes (turn change,
grace period, cleanup). Each `setAlarm`/`deleteAlarm` counts as a row written.
**Why:** per-action alarms halve capacity.
**Enforced by:** budget check.

### DO-05 No client heartbeats
Do not send application-level pings from the client. Rely on the platform's WebSocket handling
and on resync after reconnect.
**Why:** every incoming message counts toward the daily request limit.
**Enforced by:** review · budget check.

### DO-06 Clean up rooms
Finished and abandoned rooms delete their storage after the spec-defined retention, via the
room's alarm.
**Why:** total storage is capped at 5 GB on the Free plan.
**Enforced by:** scenario for room cleanup.

### DO-07 Deleting a Durable Object class takes two deploys
Deploy the `deleted_classes` migration with no Durable Object bindings at all, then add any new
class and its binding in the next deploy.
**Why:** Cloudflare rejects a delete while the same deploy has a binding (code 10061), and the
deploy workflow may already have run database migrations by then.
**Enforced by:** judgment.

### DO-08 Awake time is estimated, then measured once live
The simulator cannot measure Cloudflare's billing, so a room's awake time is estimated from the
events that wake it (player messages and its alarm), and the estimate is checked once against
Cloudflare's own figures for a real room on the live site.
**Why:** duration is a free-plan limit, and an estimate nobody checked is a guess.
**Enforced by:** the awake-time budget in `harness/budgets.yaml`.
