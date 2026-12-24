# Phase 13: Saved games and leaving

Status: approved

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
- `harness/scenarios/saved-games.yaml`: every scenario (SV2, SV3, TL4.3).
- `harness/scenarios/leaving.yaml`: every scenario (SV4).
- `harness/scenarios/screens.yaml`: continuing a saved game, and the end-of-match screen after
  a player leaves (UI3.1).
- `harness/scenarios/accounts.yaml` and `players-online.yaml`: the four scenarios that need saved
  games or leaving a match, moved here from 11 (Q132.4).
- `harness/scenarios/chat.yaml`, `after-the-match.yaml`, `replays.yaml` and `rooms.yaml`: the five
  scenarios that need saved games or leaving a match, moved here from 12 (Q148.1).

**Measured from this phase:** no new invariant or budget; `alarm-writes-per-turn` and
`saved-state-loads` now include votes, closing and continuing.

## What the owner can try

On the live site: call a vote to close a match and answer it in the other browsers, see the
match among the saved games, continue it the next day with everyone back, and leave a match to
see the last player left win it.

## Known gaps

- A match that ends by leaving or at the end of the game still has no match record (14).
- Maintenance cannot be switched on yet (14).

## Exit criteria

Everything in `kit/process/plan.md` "What every phase must meet", and:

- A browser test closes a match by vote, continues it in fresh windows and plays on from the same
  turn and clock.

## For the owner's approval

Written by the helpers.

## Waiting for the owner

Written by the starter.

## Progress

Written by the starter.

## Report

Written by the releaser.
