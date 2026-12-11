# Phase 02: Thin slice

Status: approved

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
- No time limits (08), no signup or login (09), no public rooms, sizes other than 2, chat or
  accepting the start (10), no closing or saving a match (11).
- The game screen is a placeholder (13, 14).

## Exit criteria

Everything in `kit/process/plan.md` "What every phase must meet", and:

- A browser test plays the path above in two windows, including a refresh mid-match and a
  restart of the room between two actions (DO-02, MP-03, MP-05).
- The live site has been tried through the path above after the deploy.

## For the owner's approval

Written by the helpers.

## Waiting for the owner

Written by the starter.

## Progress

Written by the starter.

## Report

Written by the releaser.
