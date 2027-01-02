# Phase 21: Undo

Status: approved

## Goal

A player can take back the actions of their turn, one press at a time, unless an action showed them something new or
involved another player (`docs/feedback-notes/2027.01.03 - ready.txt`).

## Covers

The one point of the note, spec first (WF-03):

| The note | Rules |
|---|---|
| Takes back the last action, as far as the beginning of the turn | UN1.1 to UN1.4 |
| Gives back no time | UN1.5 |
| Blocked by a revealed tile, a drawn card, a random result | UN2.1, UN2.4 |
| Blocked by an action that affects another player or makes one choose | UN2.2, UN2.3 |
| Ending the turn is final | UN1.4 |
| Greyed out, and says why | UN2.5, UI2.7, UI2.12 |
| The other players see it | UN3.1, UI2.4 |
| Saved games and replays | UN3.3, UN3.4, SV1.6, RM6.1 |

## Builds

The note is the brief, and the gaps in it are settled in Q252.

1. **The engine takes an action back** (large). The new action `undo`; what each action changed is kept as it was before, for the
   actions of this turn that can be taken back; what stops it; clocks and orders go on.
2. **Saved, sent and played back** (large). The message, `PROTOCOL_VERSION` 18, the saved state and the log, the count of
   actions taken back in every view, and the reason in the player's own view. The scenario driver reads all of it.
3. **The simulator takes actions back** (large). Its players undo now and then. Two new invariants, and `scored-points-never-drop`
   leaves out an Undo.
4. **The Undo button** (large). In the bottom bar beside End turn, greyed out with its reason; what is selected afterwards.
5. **What the others see** (small). The count on the tribe's card, also for screen readers.

**What depends on what:** 1 before 2; 2 before 3, 4 and 5. 3, 4 and 5 do not depend on each other.

**Protocol (AR-10):** `PROTOCOL_VERSION` goes from 17 to 18 once, with item 2. **Save format (AR-09):** `SAVE_SCHEMA_VERSION` stays 10: the
new part of the state may be absent, and then nothing can be taken back (Q252.9).

**Budgets:** no new one. An Undo is one accepted action, so `rows-written-per-action` stays 2. Watch `state-row-size` (27 of
512 KB before this phase), `server-cpu-per-action` (3 of 10 ms) and `check-time` (4.09 of 5 minutes). No limit is raised.

**Not touched:** the rules of the board game, the rulebook page (Q252.16) and the bots of test rooms.

## Required scenarios

All with `phase: "21"` in `harness/required.yaml`:

- `undo.yaml` (27): taking back one action after the other, what comes back, the clocks and orders, what every player sees, and
  hostile messages (resent, stale, out of turn, out of time).
- `undo-refused.yaml` (17): what cannot be taken back and why, and what after it still can.
- `undo-on-the-site.yaml` (5): a player who leaves, the daily limit, the replay record, and a match closed and continued.
- Invariants: `undo-puts-everything-back` and `undo-takes-back-nothing-known`. `offered-actions-are-legal`, `replay-is-exact`,
  `saved-state-loads` and `views-hide-hidden-information` cover Undo without a change.

What only the screen does (the button, its sentences, the selection, the card) is tested in browser tests at 1280x720, 1920x1080 and
2560x1440 and in component tests.

## What the owner can try

Forage, move and press Undo twice. Scout, then look at the grey Undo button. Forage after the scouting and take that back. Watch the
other player's window while you undo. Close the match in the middle of a turn, continue it and press Undo.

## Known gaps

None for the note: after this phase it is live in full. Readiness (22) is the last phase.

## Exit criteria

Everything in `kit/process/plan.md` "What every phase must meet", and:

- Every line of the note is ticked off.
- The simulator has taken back every kind of action that can be taken back.
- A match saved by the version that is live now loads, goes on and can use Undo (a test with such a saved match).
- After the deploy the note is renamed to `2027.01.03 - deployed.txt`.

## For the owner's approval

The numbers in brackets point to `docs/plan/open-questions.md`. The first line is **hard to undo**; the others are easy to undo.

- **Hard to undo. The saved match keeps what each action of the turn changed**, so that it can be put back, also after the match was closed. Matches and saved games from before the deploy go on, and Undo works in them from
  the next action. Option: play the earlier actions again at each Undo, which fails when the site's rules change in between. Shows up nowhere. (Q252.9)
- **Scouting and taking or drawing a discovery card cannot be taken back**, taking a card not even when no new card turns up. Option: look each time. (Q252.1)
- **Attacking, stealing, a meeting that gives another tribe something, and recovering a hex with another tribe's counter cannot be taken back.** Trading, building, moving and exhausting can. Option: trading and exhausting cannot either. (Q252.2)
- **A scouting counts as one action, and must be finished before Undo works.** Option: none needed; its first hex already shows something new. (Q252.3)
- **Your own order of units and settlements is not changed by Undo.** Option: changing the order can be taken back too. (Q252.5)
- **When another player leaves the match during your turn, what you did before that stays.** Option: work out what could still be taken back. (Q252.7)
- **The other players see on your tribe's card how many actions you have taken back this turn**, not which. Option: name the action. (Q252.8)
- **An Undo counts toward the 2,000 actions of the day, and so does the action it took back**, because both are saved. Option: count neither. (Q252.13)
- **Victory points scored by an action go back with it.** Option: none. The check that points never drop leaves out an Undo. (Q252.15)
- **The rules of Undo are not on the rulebook page**, because it is a help of the site and not a rule of the board game. Option: a section there, published again with your go-ahead. (Q252.16)
- **The grey button has three sentences**: nothing to take back yet, something new was revealed, another player is involved. Option: one for all. (Q252.17)
- **After Undo the unit that had acted is selected again.** Option: the selection stays. (Q252.18)

**Protected files** (WF-04). The helper that changes one writes its line here.

- `kit.json`: the new spec file `harness/spec/undo.md` is listed, so that its rules are checked for scenarios.
- `harness/required.yaml`: the 49 scenarios of `undo.yaml`, `undo-refused.yaml` and `undo-on-the-site.yaml` and the invariants `undo-puts-everything-back` and `undo-takes-back-nothing-known` are added with phase 21. No name leaves the list and none moves.

## Waiting for the owner

Written by the starter.

## Progress

Written by the starter.

**For the deployer:** follow "Deploying" in `docs/plan/README.md`.

## Report

Written by the releaser.
