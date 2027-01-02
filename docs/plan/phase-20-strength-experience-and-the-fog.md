# Phase 20: Strength, experience and the fog

Status: approved

## Goal

The game screen says at a glance whose turn it is, when a turn is done and when Ideas or experience can be used.
Strength and experience are explained in windows of their own, and the fog fills the whole screen
(`docs/feedback-notes/2027.01.02 - ready.txt`).

## Covers

All 7 points of the note, all in `harness/spec/screens.md`, spec first (WF-03):

| Point | Rules |
|---|---|
| 1 End turn and Discoveries change colour | UI2.1 (the bright ochre button), UI2.7 |
| 2 The card of the tribe whose turn it is | UI2.1 (the golden line), UI2.4 |
| 3 Fog in place of the background | UI2.1, UI2.2 |
| 4 Experience | UI2.1 (board actions with a cost line), UI2.6 parts 4 and 7, UI2.9 (no longer a bone) |
| 5 Strength | UI2.6 part 4 |
| 6 No units and settlements on the own board | UI2.6 part 5 |
| 7 Learnings under "Your tile bonuses" | UI2.6, the order of its parts |

TB4, TB5, C1 and C2 stay as they are.

## Builds

The note is the brief: read each point in full. `design/sketches/1-7-game-screen/APPROVED.md` in the main folder
(gitignored: read it, never change or delete it) is the build brief, with the approved pictures beside it. Where the
note's text and a picture differ, the text wins. The gaps are settled in Q247.

1. **The spec** (small). The rules above, in a `HARNESS:` commit of its own, before any code.
2. **The buttons and the card** (small). Points 1 and 2. The two new button faces are painted by the generator of the
   ochre one, and the four card colours are design tokens.
3. **The fog fills the screen** (large). Point 3. The swirls stay a picture made once; the limits of dragging and zooming
   do not change. The cave wall's picture and everything used only for it go. The time per frame is measured before and after.
4. **The player's board and its two windows** (large). Points 4 to 7: the order of the board, the row of thirds, the
   Strength button and window, the new icon, and the Experience button and window.

**What depends on what:** 1 before all; 2, 3 and 4 do not depend on each other.

**Not touched:** the rules engine, messages (`PROTOCOL_VERSION`), the saved state and the rulebook page, which does not show `screens.md`.

## Required scenarios

None new (Q247.10): no entry of `harness/required.yaml` carries this phase, and every earlier one must still pass. Browser
tests at 1280x720, 1920x1080 and 2560x1440 and component tests cover each point: every state of the three buttons, the four card
colours, the fog at the widest zoom and in every corner, both windows by mouse and keyboard, and the order of both kinds of board.

## What the owner can try

Tap every unit and use the Idea: End turn turns terracotta. Gain an Idea: Discoveries turns lavender. See the card of the
player whose turn it is. Zoom out and drag the map to its edge. Click Strength and Experience, and spend experience in
its window.

## Known gaps

None for the note: after this phase all its 7 points are live. Readiness (21) is the last phase.

## Exit criteria

Everything in `kit/process/plan.md` "What every phase must meet", and:

- Every point of the note is ticked off and compared with its approved picture.
- The map stops and zooms exactly where it did before, and no part of the screen shows anything behind the fog.
- After the deploy the note is renamed to `2027.01.02 - deployed.txt`.

## For the owner's approval

The numbers in brackets point to `docs/plan/open-questions.md`. All are easy to undo.

- **A Human created this turn does not stop the End turn button from changing colour**, because it can neither be tapped nor act yet. Option: it counts as not tapped. (Q247.1)
- **Discoveries is lavender in other players' turns too**, and both buttons are as before once the match is over. Option: only in your own turn. (Q247.2)
- **Experience lights up only in your own turn**, when something can really be used. Option: in every turn, as soon as there is enough. (Q247.3)
- **On another tribe's board, Strength opens the window with that tribe's numbers, and Experience is a plain box.** Option: a window there too, without the boxes to spend on. (Q247.4)
- **After the match the Experience window still explains, with grey buttons.** Option: no window then. (Q247.5)
- **The tribes panel keeps one number for Strength**, as in the approved picture. Option: "3 (2)" there too. (Q247.6)
- **The fog outside the map moves and zooms with it.** Option: a still picture behind the map. (Q247.7)
- **Water at the end of the map fades into the fog**, no longer into the cave wall. (Q247.8)
- **The Strength window says "Learn or master a discovery that gives Strength"**, since most give it when mastered. Option: the approved words, "Learn a discovery that gives Strength". (Q247.9)
- **No new scenario**, because no rule of the game changes; browser tests check the screens. (Q247.10)

**Protected files** (WF-04), expected: `tools/harness/MATCH_PICTURES.ts`. The helper that changes one writes its line here.

## Waiting for the owner

Written by the starter.

## Progress

Written by the starter.

**For the deployer:** follow "Deploying" in `docs/plan/README.md`.

### Finish

## Report

Written by the releaser.
