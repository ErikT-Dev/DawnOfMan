# Phase 12: Rooms and chat

Status: approved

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
   the waiting room and on the game screen, opened from the game menu (UI2.10), and the
   end-of-match screen with the rematch.
8. Two changes to the accounts of phase 11, decided by the owner on 2026-12-23 (review findings R8
   and R9 there). Each is written into the spec first, with its scenarios carrying phase 12:
   - Asking for a password reset gets the same answer for every address, so it does not tell
     whether the address belongs to an account or is confirmed (AC1.7; today it refuses with
     `email_not_confirmed`). The answer's time must not tell either.
   - A wrong password when deleting an account counts as a failed login on that account, so the
     human check of AC1.13 applies there too (AC1.13, AC1.15).

## Required scenarios

- `harness/scenarios/rooms.yaml`: every scenario (RM1, RM2).
- `harness/scenarios/connections.yaml`: every scenario (RM3, RM8.6).
- `harness/scenarios/after-the-match.yaml`: every scenario (RM4).
- `harness/scenarios/chat.yaml`: every scenario (RM5).
- `harness/scenarios/replays.yaml`: every scenario (RM6).
- `harness/scenarios/test-rooms.yaml`: every scenario (RM10).

**Measured from this phase:** budgets `d1-rows-read-per-lobby-load`,
`d1-rows-written-per-match-start`.

## What the owner can try

On the live site: create a public room of 3 and see it listed in another browser, change its
size, chat while waiting, accept the start, play, mute a player, and ask for a rematch after the
match. With the site's secret, create a test room and play against bots.

## Known gaps

- A match cannot be closed and continued, and nobody can leave a running match (13).
- The end-of-match screen has no match record yet (14).

## Exit criteria

Everything in `kit/process/plan.md` "What every phase must meet", and:

- A browser test fills a room of 4 in four windows, plays to a few turns with chat, and opens the
  match in a second tab of one player (MP-11).

## For the owner's approval

Written by the helpers.

## Waiting for the owner

Written by the starter.

## Progress

Written by the starter.

## Report

Written by the releaser.
