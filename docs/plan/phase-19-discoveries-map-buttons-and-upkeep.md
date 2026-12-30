# Phase 19: Discoveries, map buttons and upkeep

Status: approved

## Goal

One Idea teaches one discovery, and "tech" is called "discovery" everywhere. A turn goes through the
player's units by itself, with Forage, Hunt and Scout on the map, buttons that say why they cannot be
used, and windows that explain the events and upkeep (`docs/feedback-notes/2026.12.30 - ready.txt`).

## Covers

All 10 points of the note. Rules whose wording changes, spec first (WF-03):

| Point | Rules |
|---|---|
| 1 One Idea, one discovery | `discovery.md` D5.1, D5.2, D5.3; `actions.md` A1.4 (Discover); `screens.md` UI2.1 (the Discoveries window) |
| 2 "Discovery" for "tech" | every spec file with the word, `data/cards.yaml`, `glossary.md` (Tech goes, Discovery comes, Discover and Discovery card change) |
| 3 Buttons on the map | UI2.1 (label names), UI2.2 (choosing a tile, scouting), UI2.5, UI2.7, UI2.11. U6.2 stays: it already pays with the first uncovered tile |
| 4 Greyed out buttons | UI2.1, UI2.2 ("shows its button only while a tile can be chosen"), UI2.5, UI2.6 part 7, UI2.7, UI2.8, UI2.10 |
| 5 Events window | UI2.3 |
| 6 "Your tribe" and the turn's flow | UI1.3, UI2.1 (the two rows, "Your units"), UI2.2 (names of tiles, selecting), UI2.7, UI2.10; `visibility.md` gains a rule in V2: a player's order is seen only by that player |
| 7 Events on the map | UI2.2. E1.4 to E1.6 stay |
| 8 Upkeep | UI2.1, UI2.6 parts 2 and 4. TB7 and T5 stay |
| 9 The map's edge | UI2.2 |
| 10 The player's colour | UI2.6 |

## Builds

The note is the brief: read each point in full. The approved sketches are in `design/sketches/` of the main
folder (gitignored, so they exist only there); the `APPROVED.md` named in an item is the build brief for
that point. Never change or delete them, and rebuild what they show by the project's rules. Where the note's
text and a picture differ, the text wins. The gaps in the note are settled in Q213.

### The rules and the word

1. **The new wording** (small). Points 1 to 10. The spec, the scenarios that contradict it, and new scenarios
   for every case the note names, each harness change in its own `HARNESS:` commit (WF-05), before any code.
   The spec says "discovery" from here on. The rulebook page is made again and published, since the rules in it change.
2. **One Idea, one discovery** (large). Point 1. The Discover action names one discovery, in the engine, the
   messages, the bots, the simulator and the Discoveries window, where the player chooses one. The rule about
   "the only one left" goes. **Measure at once** what longer matches do to `simulated-match-ends` (263 rounds of
   400 before this phase), `saved-match-size` and `check-time` (4.11 of 5 minutes). The bots may play better;
   no limit is raised.
3. **"Discovery" in every text** (large). Point 2. Screens, buttons, messages, names for screen readers, the
   rules page's own texts, and the scenarios with their words (`techs`, `tech` and `tech_not_held` become
   `discoveries`, `discovery` and `discovery_not_held`) together with the harness driver, so that every
   earlier scenario keeps passing. A test finds "tech" in any text a player can see. Names inside the code, the picture
   files and the budget ids stay (Q213.4). The rulebook page is published again.

### What the view says

4. **What can be done now, and why not** (large). Points 3, 4 and 6. For every action of the player, and for each of their units, the view
   says whether it is legal now and, if not, the first reason (Q213.6). One place in the engine decides it,
   the same checks that refuse the action. It also says which units can still do something this turn, and
   where each can scout. No reason tells anything about an undiscovered tile (MP-02). The simulator checks
   that what is offered is accepted and what is greyed out is refused.
5. **The order of the tribe** (large). Point 6. The order of units and settlements is part of the tribe's
   saved state. A new unit comes after the last unit, a new settlement at the end; a lost one leaves; a unit
   keeps its place when it moves, is trained or escapes, a settlement when it is upgraded, and a conquered one is new for its new
   tribe. A new intent changes the order at any time in a running match, also in another player's turn,
   at no cost. Only the player's own view holds it. Saved matches of version 9 are given an order by an explicit
   migration (Q213.1). Hostile client tests (MP-10): someone else's pieces, one missing, one twice.
6. **What the end of the turn will take** (large). Point 8. The engine works out by the steps of T5, without
   changing anything, what each tribe would pay and lose if its turn ended now, whether it would lose a unit, and
   each part of its upkeep level. The simulator compares it with the real end of the turn.
7. **What an event changes for a unit** (small). Point 7. The view says which moves Easy going makes free, what
   Plenty adds to foraging and hunting on a unit's tile, and which of the player's units stand on an Inhospitable tile.

### The screen

8. **Greyed out buttons** (large). Point 4. One button part, used for every action in a match: it stays in
   its place, can be reached with the keyboard, does nothing when clicked, and says why in one short sentence.
9. **The map stays in view** (large). Point 9. One limit for dragging, arrow keys, zooming, the opening view, resizing the window
   and every move the game makes itself. It comes only from the fog's outer shape. Tested at the edges and corners at every zoom.
10. **"Your tribe"** (large). Point 6, `6-your-tribe/APPROVED.md`. One list on at most 2 lines, with numbers, the tapped look, the steps in
    which entries show less, dragging, and reordering by keyboard.
11. **A turn goes through the units** (large). Point 6. The first unit is selected when the turn begins, a unit
    stays selected after its action, and the next one follows when it is tapped or can do nothing more.
12. **Forage, Hunt and Scout on the map** (large). Point 3, `3-map-buttons/APPROVED.md`. "Move" and "Stay" in
    place of "Move here" and "Stay here".
13. **Events that matter to a unit** (large). Point 7, `7-event-warnings/APPROVED.md`: the red mark, "Move (free)",
    "Forage +1" and "Hunt +1", each with its explanation.
14. **The Events window** (large). Point 5, `5-events-window/APPROVED.md`, with larger pictures loaded only when it opens.
15. **Upkeep** (large). Point 8, `8-upkeep/APPROVED.md`: the button, the stripes in the Food and Health bars and the window, for the
    player's own and every other tribe's board.
16. **The player's colour beside "Your board"** (small). Point 10, `10-board-colour/APPROVED.md`.
17. **The rulebook page** (small) is compared with the spec once more, and made and published again if anything in it changed.

**What depends on what:** 1 before all; 2 before 3; 4 before 8, 11 and 12; 5 before 10; 6 before 15; 7 before
13; 9 and 10 before 11; 12 before 13. 14 and 16 depend only on 1 and 3.

**Protocol (AR-10):** `PROTOCOL_VERSION` goes from 16 to 17 once, with item 2, the first that changes a message; later items leave
it, since nothing deploys between them. **Save format (AR-09):** `SAVE_SCHEMA_VERSION` goes from 9 to 10 with item 5, with a migration from 9
(Q213.1). Items 2 and 3 change no saved state; the log of an older match, whose Discover actions name 2 discoveries, must still load.

**Budgets:** a change of the order is one accepted action, so one row (DO-03), and counts toward the 2,000 actions of
the day. The new larger event pictures are not part of `match-pictures`, which counts what loads when a match opens.
Views grow with items 4, 6 and 7: watch `server-cpu-per-action`.

## Required scenarios

Item 1 writes them on the phase's branch before any code, as item 1 of phase 17 did, all with `phase: "19"` in
`harness/required.yaml`. Until then no entry carries this phase. They are not on master before the phase
starts, because the rulebook page is compared with the spec in every check and shows the rules of the live game.

- `discovery.yaml` (changed and new): one Idea and one Action learn one discovery; two discoveries take the
  action twice and a second Idea; two discoveries at once are refused; the last one left is learned like any other;
  a discovery on any held card. Three present scenarios contradict point 1 and leave: "Discovering costs 1 Idea and 1 Action and
  discovers 2 techs in any order", "The two techs discovered can be on different cards" and "The only tech left
  to discover can be discovered alone". The others that name 2 techs, in `discovery.yaml`, `techs.yaml`, `ages.yaml` and `actions.yaml`, keep what they test with one.
- `unavailable-actions.yaml` (new): for each action, the reasons it can have: not the player's turn, a tapped unit, a
  used move, something locked, no Action, no Influence, no resource, no target, a limit reached, a scouting under way. None speaks of an undiscovered tile.
- `tribe-order.yaml` (new): the first order; reordering in the own and in another player's turn; what a new,
  lost, moved, trained, upgraded and conquered piece does; that no other player sees it; refused orders; which units can still act.
- `end-of-turn-forecast.yaml` (new): enough Food; too little; Culture and Opportunity missing; units on Inhospitable
  tiles; a city's Food first; Health reaching 0 with 1 unit and with more; Health reaching 0 between two steps; the level's parts and bounds.
- `event-hints.yaml` (new): free moves onto, off and between Easy going tiles, and after the free move; what Plenty adds; where a unit can scout.

Invariants: `offered-actions-are-legal` (item 4), `order-holds-every-piece` (item 5), `forecast-matches-the-end-of-turn`
(item 6); `views-hide-hidden-information` covers the order too. What only a screen does (points 5, 9 and 10,
the turn's flow, dragging, the labels) is tested in browser tests at 1280x720, 1920x1080 and 2560x1440.

## What the owner can try

A turn: the first unit is selected, forage and scout with one click on the map, and the next unit follows. Drag a unit to another place in "Your
tribe". Point at a grey button. Click an event at the top, and "Upkeep (level X)" under Health. Stand on an Inhospitable tile, and beside an Easy going
one. Drag the map to its edge. Learn one discovery with one Idea.

## Known gaps

None for the note: after this phase all its 10 points are live. Readiness (20) is the last phase.

## Exit criteria

Everything in `kit/process/plan.md` "What every phase must meet", and:

- Every point of the note is ticked off, and every sketched part compared with its approved picture.
- No text a player can see, no spec file and no scenario says "tech".
- A whole turn can be played with the keyboard alone, and nothing moves with `prefers-reduced-motion`.
- After the deploy the note is renamed to `2026.12.30 - deployed.txt`.

## For the owner's approval

The numbers in brackets point to `docs/plan/open-questions.md`. The first line is **hard to undo**; the others are easy to undo.

- **Hard to undo. Matches and saved games from before the deploy go on**, with the new rules and the starting order (units
  first, then settlements). They can no longer be played back from the beginning to look into a fault. Option: close them all for good. After the deploy the older version
  of the site could not open them any more. Shows up in the list of saved games. (Q213.1)

**The rules and the word**

- **A discovery is "learned"**, and the action and its button stay "Discover". Option: "discover a discovery". Shows up in all texts. (Q213.2)
- **Gathering stays as it is**: it copies another player's bonus, and that is the effect of a learned discovery, not a free one. Option: drop it. Shows up on that card. (Q213.3)
- **Names inside the code, picture files and two budget names keep "tech"**, because no player sees them. Option: rename about 200 files more. Shows up nowhere in the game. (Q213.4)
- **3 scenarios leave** because they say the opposite of point 1, and many others get new names because of point 2. Option: none; they would fail. Shows up in the harness report. (Q213.5)

**Greyed out buttons**

- **When there are several reasons, a grey button says the first**: not your turn, something to finish first, tapped, locked, a limit, no tile or target, the
  price. Option: all of them. (Q213.6)
- **A unit shows the actions its kind can ever take**, locked ones in grey. A Warrior has no Forage button and a Human no Attack button. Option: every action on every unit. Shows up in the tile's panel. (Q213.7)
- **Buttons that are no action of the game stay as they are**: menu, chat, Find, zoom, Close, Cancel. The site's 2,000 actions a day still answer with a message. Option: none. (Q213.8)

**The map's buttons**

- **Only the Scout button scouts, not a click elsewhere on its tile**, because a scouting costs Food, Action and Influence. Option: the whole tile, as with Move. (Q213.9)
- **The second click of a double click, or a held key, does nothing on Forage, Hunt and Scout**, as with Move today. Option: it counts. (Q213.9)
- **The new buttons hide while another choice is made on the map**, and far out, where the Move labels show no word. Option: always there. (Q213.9)

**The turn and "Your tribe"**

- **The order is kept with the match on the server**, so it is there on every computer. Each change counts as one of the day's 2,000 actions. Option: only in the browser. (Q213.10)
- **A unit "can do something" when an action of its own is possible now**, such as moving, foraging or exhausting a tile beside it. Learning, traditions and
  other actions of the tribe do not count. Option: count only moving, foraging, hunting and scouting. (Q213.11)
- **When the game selects a unit while you have the chat open, the chat stays open** and you can go on typing. Option: the tile's panel takes its place. (Q213.12)
- **The list of units on "Your board" has no numbers** and keeps its own order. Option: the same order there. (Q213.13)

**Events on the map**

- **Only an event colours the Move label.** A move that a discovery makes free stays yellow, and so does the last step of a scouting, which costs nothing anyway. Option: say "free" there too. (Q213.14)
- **"+1" shows whenever Plenty adds something**, also when your Food is already at its limit, as the numbers on the boards do. Option: hide it then. (Q213.15)

**Upkeep**

- **In another player's turn, the stripes count from what the tribe has now, as if its turn ended now.** What a tribe earned by moves and hunts of a turn that is over
  is not counted again. Option: no stripes then. (Q213.16)
- **When Health would reach 0, all of it is striped**, with "You will lose a unit", or without those words for a last unit. Health becomes 6 after that. Option: show the 6. (Q213.17)
- **Stripes show only what is lost.** Food that Easy going gives after upkeep is not taken off. Option: take it off. (Q213.17)
- **After the match, and for a tribe that has left, there are no stripes.** Option: keep them. (Q213.16)

**The map's edge**

- **The limit also holds when a match opens and when the window changes size.** Option: only for what the note names. (Q213.18)

**Protected files** (WF-04), expected: `harness/required.yaml`, `tools/harness/`, `tools/simulator/`, `tools/rulebook/` and
`docs/rulebook/published.json`. The helper that changes one writes its line here.

## Waiting for the owner

- [ ] **Publishing the rulebook page again** (claude.ai, "Dawn of Man rules"), for this whole phase: with the new rule and words after items 1 and 3,
  and after 17 if it changed again. Until each time it is published, `npm run check` fails at `harness:check`.
  - Steps: the owner says yes. It can be said at any time.
  - Check: the owner says so.
- [ ] **Only if it comes to that: the limit of 400 rounds for a simulated match** (`simulated-match-ends`, item 2). Point 1 makes matches longer. If the bots cannot
  finish within 400 rounds even when they play better, the choice is the owner's: a higher limit, or something else in the rules. Claude does not raise it.
  - Steps: none now. Item 2 measures it and writes the figure here.
  - Check: the harness report shows the figure under its limit, or the owner has chosen.

No secret, key, account or dashboard setting is needed.

## Progress

Written by the starter.

**For the deployer:** follow "Deploying" in `docs/plan/README.md`.

### Finish

Weekly usage at the start: 53 % (shown in a 2x week)

## Report

Written by the releaser.
