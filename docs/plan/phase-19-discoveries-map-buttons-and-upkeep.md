# Phase 19: Discoveries, map buttons and upkeep

Status: done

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
   files and the budget ids stay (Q213.4). The rulebook page changes with item 1 (Q214.10).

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

- approved (2027-01-02). **Hard to undo. Matches and saved games from before the deploy go on**, with the new rules and the starting order (units
  first, then settlements). They can no longer be played back from the beginning to look into a fault. Option: close them all for good. After the deploy the older version
  of the site could not open them any more. Shows up in the list of saved games. (Q213.1)
- approved (2027-01-02). **The export of a match for the people who run the site says whether it can be replayed**, which is "no" for matches begun before the deploy. Option: only the version number, which would be misleading. Players see nothing of it. (Q223.3)
- approved (2027-01-02). **Only matches saved by the version that is live now go on.** A room saved by an even older version closes, as before. Option: bring those over too, with more code to test. Shows up in the list of saved games, if such a match is still there. (Q223.4)

**The rules and the word**

- approved (2027-01-02). **A discovery is "learned"**, and the action and its button stay "Discover". Option: "discover a discovery". Shows up in all texts. (Q213.2)
- approved (2027-01-02). **Gathering stays as it is**: it copies another player's bonus, and that is the effect of a learned discovery, not a free one. Option: drop it. Shows up on that card. (Q213.3)
- approved (2027-01-02). **Names inside the code, picture files and two budget names keep "tech"**, because no player sees them. Option: rename about 200 files more. Shows up nowhere in the game. (Q213.4)
- approved (2027-01-02). **3 scenarios leave** because they say the opposite of point 1, and many others get new names because of point 2. Option: none; they would fail. Shows up in the harness report. (Q213.5)
- approved (2027-01-02). **Two scenario files and two budgets lose "tech" from their names.** Option: keep them. Shows up in the harness report. (Q214.9)
- approved (2027-01-02). **Renamed scenarios say "learned" where they said "discovered"** about a discovery. Option: "A discovered discovery is in effect at once". Shows up in the harness report. (Q220)

**Greyed out buttons**

- approved (2027-01-02). **When there are several reasons, a grey button says the first**: not your turn, something to finish first, tapped, locked, a limit, no tile or target, the
  price. Option: all of them. (Q213.6)
- approved (2027-01-02). **A unit shows the actions its kind can ever take**, locked ones in grey. A Warrior has no Forage button and a Human no Attack button. Option: every action on every unit. Shows up in the tile's panel. (Q213.7)
- approved (2027-01-02). **Buttons that are no action of the game stay as they are**: menu, chat, Find, zoom, Close, Cancel. The site's 2,000 actions a day still answer with a message. Option: none. (Q213.8)
- approved (2027-01-02). **Rare variants show only when they mean something**: "take" and "destroy" only beside an enemy settlement, "Rebuild" once in grey when nothing is lost. Option: all of them in grey, up to 5 buttons more. (Q214.6)
- approved (2027-01-02). **"Give up" on the board shows only when the resources are full**, as today, because it is a choice and not an action. Option: always there, in grey. (Q215.2)

- approved (2027-01-02). **Of several tiles, the one that comes nearest to being possible gives the reason**: with a free tile beside the unit but no Action, "Needs 1 Action", not "No tile to move to". Option: the first tile. (Q216.2)
- approved (2027-01-02). **"Needs 4 Influence" names what the player must have**, not how much more. Option: "Needs 1 more". Shows up in the short sentence at a grey button. (Q216.3)
- approved (2027-01-02). **While another player chooses an escape in your turn**, your buttons say that this choice comes first, not that it is not your turn. Option: the other. (Q216.4)
- approved (2027-01-02). **Beside an enemy that cannot be attacked, Attack says what is in the way:** the enemy is too strong, its tile cannot be entered, or it is in a settlement, which has its own buttons. Option: one sentence for all, such as "There is no target". Shows up in the short sentence at the grey Attack buttons. (Q221.1, Q245.1)
- approved (2027-01-02). **"Use all boxes again" says that there is nothing to use it on** while no box is used, and a box that is too expensive says how much experience it needs. Option: the engine's sentence about a used box. Shows up on "Your board". (Q222.1, Q222.2)
- approved (2027-01-02). **An ability that taps a unit says "tapped" when all units of that kind are tapped.** Option: "no target". Shows up in the short sentence at the grey button. (Q222.3)
- approved (2027-01-02). **Upgrade and Rebuild say "locked" until a settlement level they could give is unlocked**, and only then that there is nothing to upgrade or rebuild. Option: always the second. (Q221.2, Q221.3)
- approved (2027-01-02). **While the game asks you for a choice, it stands in the bottom bar in place of your units and Scout**, as before; the tile's buttons and End turn stay, in grey. Option: Scout in grey beside it. (Q227.1)
- approved (2027-01-02). **End turn works after you press Scout and before you uncover the first tile**, because nothing has been paid yet. Option: grey until you cancel. (Q227.2)
- approved (2027-01-02). **"Domesticate" is one grey button while no tile is in reach**, and one button for animals and one for grains when there is. Option: always both. (Q227.3)
- approved (2027-01-02). **Trade stands with every unit**, like Exhaust and Recover, although only a Human near another tribe's Human makes a trade possible. Option: only with a Human. Shows up in the tile's panel. (Q227.4)
- approved (2027-01-02). **A trade is grey also when the resources you tick cost more Influence than you have** ("Needs 2 Influence"). Option: a message after the click. (Q228.1, in place of Q227.5)
- approved (2027-01-02). **The board's buttons, "Use all again" and all abilities always stand there on your own board**, in grey while they cannot be used, also in another player's turn; until now they were hidden then. Option: hide those that are used up. (Q228.2)
- approved (2027-01-02). **"Master" is one grey button while there is nothing to master**, and one button for each thing there is. Option: no button. (Q228.3)
- approved (2027-01-02). **"Discover" is grey until you choose a discovery on its card**, and says so. Option: a message after the click. (Q228.4)
- approved (2027-01-02). **After the match the buttons in Discoveries and Traditions stay, in grey**, while those on the board and in the tile's panel go. Option: hide them all. (Q228.5)

**The map's buttons**

- approved (2027-01-02). **Only the Scout button scouts, not a click elsewhere on its tile**, because a scouting costs Food, Action and Influence. Option: the whole tile, as with Move. (Q213.9)
- approved (2027-01-02). **The second click of a double click, or a held key, does nothing on Forage, Hunt and Scout**, as with Move today. Option: it counts. (Q213.9)
- approved (2027-01-02). **The new buttons hide while another choice is made on the map**, and far out, where the Move labels show no word. On some islands the match already opens that far out, because the opening view shows all the land you have discovered: the wider it spreads, the further out. Then
  Forage, Hunt and Scout are not on the map until you zoom in, but Forage and Hunt are in the tile's panel and Scout in the bar at the bottom. Option: always there. (Q213.9)
- approved (2027-01-02). **Forage on the map opens a small window when there is something to choose** (a Plenty tile, or resources that do not fit), with "Forage" and "Cancel". Option: forage with what the tile's panel says. (Q214.5)

**The turn and "Your tribe"**

- approved (2027-01-02). **The order is kept with the match on the server**, so it is there on every computer. Each change counts as one of the day's 2,000 actions. Option: only in the browser. (Q213.10)
- approved (2027-01-02). **A unit "can do something" when an action of its own is possible now**, such as moving, foraging or exhausting a tile beside it. Learning, traditions and
  other actions of the tribe do not count. Option: count only moving, foraging, hunting and scouting. (Q213.11)
- approved (2027-01-02). **When the game selects a unit while you have the chat open, the chat stays open** and you can go on typing. Option: the tile's panel takes its place. (Q213.12)
- approved (2027-01-02). **The list of units on "Your board" has no numbers** and keeps its own order. Option: the same order there. (Q213.13)
- approved (2027-01-02). **A turn begins with the first untapped unit that can do something**, also when you open the page again during your turn. Option: always the first untapped one, and nothing after opening the page again. (Q214.2, Q214.3)
- approved (2027-01-02). **What is selected stays selected after every action**, also after learning or taking a card, and ending the turn clears it. Option: only after the unit's own actions. (Q214.4)
- approved (2027-01-02). **You can change the order also after your own time has run out**, because it uses no time and decides nothing. Option: only again from your next turn. Shows up in "Your tribe". (Q224.1)
- approved (2027-01-02). **The number of a tapped unit is a little brighter than in the approved picture**, because it was too faint to read well. Option: as faint as in the picture. (Q234.1)
- approved (2027-01-02). **With very many settlements, the entries of "Your tribe" show icons, and a village and a city have the icon of a settlement**; pointing at one says which it is. Option: two new icons. (Q234.2)
- approved (2027-01-02). **A new unit keeps the word "new" in "Your tribe"**, and pointing at an entry shows its full text only when the entry shows less than that. Option: no "new"; always the full text. (Q234.3, Q234.4)
- approved (2027-01-02). **A conquered settlement goes to the end of "Your tribe"**, like a new one. Option: at the place of your choice, or first. (Q215.3)
- approved (2027-01-02). **With the keyboard, Shift and the left or right arrow key move an entry of "Your tribe"** one place at a time; the new order is saved when Shift is let go. The entry says so when the keyboard reaches it. Option: other keys, or picking the entry up and putting it down with Space. (Q235.1)
- approved (2027-01-02). **A changed order that still waits for the server has a dashed line around the moved entry.** Option: no mark, only the message "Changing the order." as for every action. (Q235.2)
- approved (2027-01-02). **A change of order made while the server still has to answer something else waits for that answer** and is then sent by itself. Option: no change is possible while an answer is awaited. Shows up in "Your tribe" as the dashed line, for a moment. (Q235.3, Q245.3)
- approved (2027-01-02). **While you drag an entry, the others slide aside** in 0.14 seconds; for players whose computer asks for less motion they jump to their places. Option: no sliding for anyone. (Q235.5)
- approved (2027-01-02). **Escape during a drag puts the entry back.** Option: a drag can only be let go. (Q235.4)
- approved (2027-01-02). **When the selected unit is lost and no other can act, nothing is selected.** A unit that is only tapped stays selected then. Option: the tile stays selected. (Q236.1)
- approved (2027-01-02). **On a tile with a unit and a settlement of the player, the selection follows the unit,** also when the settlement was clicked. Option: tell the two apart. (Q236.2)
- approved (2027-01-02). **The second click of a double click, and a key held down, take no action for the next unit,** and a double click on the map no longer takes the selection away. Option: only for the buttons on the map. (Q236.3)
- approved (2027-01-02). **Choices made in the tile's panel go back to their start after each action**, such as what to give up or which resources to take in a trade. After a refused action they stay. Option: they stay until you change them. (Q236.4)
- approved (2027-01-02). **When your turn begins, the first unit's panel takes the place of "Find on the map",** so the first player of a match does not see Find until they press its button. An open chat stays. Option: an open Find stays too. (Q237.1)
- approved (2027-01-02). **A choice the game asks for in the morning comes first,** and the first unit is selected after it. A tile you looked at during another player's turn gives way to that unit. Option: the tile stays. (Q237.2, Q237.3)
- approved (2027-01-02). **The keyboard focus stays on the button it is on when the game selects a unit.** Option: it goes to the first glowing tile, as when you select a unit yourself. (Q237.4)
- approved (2027-01-02). **"Forage" on the map asks what to give up only where foraging could give more resources than fit,** and on a Plenty tile that needs a choice. Option: always when the pool is full. (Q238.1)
- approved (2027-01-02). **What missing Food costs stands on a small dark tag above "Forage" on the map.** Option: icons with numbers on the button. (Q238.2)
- approved (2027-01-02). **When the map is small, the words "Forage" and "Hunt" get smaller, down to 10 px,** so that they cover no "Move" label. This is so in the opening view at 1280x720. Option: hide them there. (Q238.3)
- approved (2027-01-02). **Forage and Hunt on the map are gone while an action waits for its answer,** and the window they open has "Cancel" where others have "Close". (Q238.4, Q238.5)
- approved (2027-01-02). **When a scouting unit can enter no uncovered tile, the sentence at the top says "so let it stay where it is",** in place of "so click “Stay here”". Option: "so click “Stay”". (Q238.6)
- approved (2027-01-02). **When Food is missing, every "Scout" on the map has its own price tag.** Option: only one for all of them. (Q239.1)
- approved (2027-01-02). **Screen readers hear where each "Scout" is seen from the unit**, such as "Scout, north-east of Human in Meadows". Option: none. (Q239.2)
- approved (2027-01-02). **After a click on "Scout", the "Move" labels are gone too until the server has answered.** Option: they stay. (Q239.3)

**Events on the map**

- approved (2027-01-02). **Only an event colours the Move label.** A move that a discovery makes free stays yellow, and so does the last step of a scouting, which costs nothing anyway. Option: say "free" there too. (Q213.14)
- approved (2027-01-02). **"+1" shows whenever Plenty adds something**, also when your Food is already at its limit, as the numbers on the boards do. Option: hide it then. (Q213.15)
- approved (2027-01-02). **After the match the red mark is gone**, because nobody ends a turn any more. Option: keep it on the finished map. (Q226)
- approved (2027-01-02). **The red mark shows at every zoom and is never smaller than 24 px**, so far out it covers more of its tile. Option: hide it far out, as the words on labels are. (Q240.1)
- approved (2027-01-02). **Its explanation opens to the right or left, wherever there is room**, and a click on the mark only shows it. Option: always at the right; the click selects the unit too. (Q240.2, Q240.3)
- approved (2027-01-02). **In the last step of a scouting from an Inhospitable tile, "Stay" lies over the edge of the mark when the map is small.** Option: move the mark. (Q240.4)
- approved (2027-01-02). **"Hunt +1" stands under "Forage +1" when the map is small, and then lies over the unit and its board,** although your note's point 3 says that the buttons cover neither. You see it on a Plenty tile in the opening view at 1280x720, and at every zoom when the tile at the left has a
  red mark. Side by side the two would cover the labels of the next tiles. Option: both side by side with words smaller than 10 px, which are hard to read. (Q241.1, Q241.2)
- approved (2027-01-02). **"Forage +1" stands a little closer to the unit than in the sketch,** or it would cover "Move (free)" on the tile at the left. Option: as in the sketch whenever that tile has no label. (Q241.3)
- approved (2027-01-02). **The explanation of a label or button opens above or below it,** and says "Foraging here gives 1 Food more" or, where you choose, "also gives 1 Food, Health, Opportunity or Culture, as you choose". Option: beside it; other words. (Q241.4, Q241.5)
- approved (2027-01-02). **Far zoomed out, a free move has a mark in the colour of Easy going** in place of gold. Option: gold. (Q241.6)

**Upkeep**

- approved (2027-01-02). **In another player's turn, the stripes count from what the tribe has now, as if its turn ended now.** What a tribe earned by moves and hunts of a turn that is over
  is not counted again. Option: no stripes then. (Q213.16)
- approved (2027-01-02). **Food from a city pays first**, so the Food bar shows as lost only what is gone of the Food the tribe has now: with 2 Food, 4 from the city and 5 to pay, 1. Option: all 5, although the city gives most of it. (Q216.1)
- approved (2027-01-02). **When Health would reach 0, all of it is striped**, with "You will lose a unit", or without those words for a last unit. Health becomes 6 after that. Option: show the 6. (Q213.17)
- approved (2027-01-02). **Stripes show only what is lost.** Food that Easy going gives after upkeep is not taken off. Option: take it off. (Q213.17)
- approved (2027-01-02). **After the match, and for a tribe that has left, there are no stripes.** Option: keep them. (Q213.16)
- approved (2027-01-02). **Health that comes in before upkeep pays first**, as Food from a city does: with 1 Health from a discovery and 5 to lose, 4 are striped. Option: all 5. (Q225.1)
- approved (2027-01-02). **While you choose the unit you lose at the end of your turn, the stripes show what the steps still to come would take.** Option: no stripes until the unit is chosen. (Q225.2)
- approved (2027-01-02). **At 1280x720 the longest total on the upkeep button stands on 3 lines**, because the board is too narrow for 2 in the approved letter sizes. This happens only from upkeep level 14 on. Option: smaller letters. (Q242.1)
- approved (2027-01-02). **On another tribe's board the warning says "Will lose a unit"**, in place of "You will lose a unit". Option: with the player's name, which does not fit at 1280x720. (Q242.2)
- approved (2027-01-02). **Screen readers hear "4 would be lost if the turn ended now"** in place of "−4". Option: only the number. (Q242.3)
- approved (2027-01-02). **When the upkeep level has reached its limit, the Upkeep window says what everything adds up to**: "Everything below adds up to 21, but the level stays between -5 and 16." Option: say nothing, and the tables do not match the level. (Q243.1)
- approved (2027-01-02). **Every stat in the Upkeep window has its icon**, the title too, where the approved picture has them only in the sum and the trail, because UI2.9 asks for it everywhere. Option: icons only where the picture has them. (Q243.2)
- approved (2027-01-02). **About another tribe the window says "It pays now:", "Bob's tribe" and, above the column, "Tribe".** Option: the player's name everywhere, which can be too long. (Q243.3)
- approved (2027-01-02). **At 1280x720 the parts of the window stand a little closer together**, so that nothing has to be scrolled. Option: the approved distances. (Q243.4)

**The map's edge**

- approved (2027-01-02). **The limit also holds when a match opens and when the window changes size.** Option: only for what the note names. (Q213.18)
- approved (2027-01-02). **Towards the 6 corners of the map up to about 15 % of the outside can show**, because with 10 % the outermost tile stays partly under a panel. Option: a strict 10 %. (Q214.8)
- approved (2027-01-02). **What counts as outside is measured from 6 straight sides**, not from the jagged edge of the tiles, so the map slides smoothly along its edge. Counted tile by tile, 9 to 11 % shows at the sides and up to 15 % at the left and right corners. Option: count every tile's own edge. (Q229.1)
- approved (2027-01-02). **When more than 10 % of the outside shows by itself, the map leaves the middle only as far as needed to see the outermost tiles whole.** Option: always in the middle, with some tiles under a panel. Shows up when zoomed far out. (Q229.2)
- approved (2027-01-02). **When a drag goes beyond the edge and comes back, the map moves again once the pointer is back at the place it holds.** Option: at once. (Q229.3)
- approved (2027-01-02). **When the game brings a tile at the edge into view, the limit goes first.** The card with the scouting steps can then cover a tile at the top edge, about half of it at the opening zoom; the player can move the map sideways or zoom in. Option: let the map go further down while that card is there. (Q230.1)
- approved (2027-01-02). **A drag straight against a slanting part of the edge stops there; only a drag at an angle moves the map along the edge**, as far as the drag goes that way. Option: the map slides along the edge with every drag, up to about 100 px. (Q231)

**The Discoveries window**

- approved (2027-01-02). **A round mark beside each discovery, one choice over all your cards**, and the button of that card says "Discover". Option: a Learn button beside every discovery. (Q218)
- approved (2027-01-02). **A discovery on a card is marked "Learned" or "Not learned"**, for screen readers and on the boards, in place of "Discovered". Option: keep "Discovered". (Q219)
- approved (2027-01-02). **The tile's panel says what its event does in the same words as the Events window**, which are longer than before. Option: keep the short texts there, as a second source. Shows up in the panel of a tile with an event. (Q233.1)
- approved (2027-01-02). **Every stat in the Events window has its icon**, also Birth, Production and Action, where the approved picture has none, because UI2.9 asks for it everywhere. Option: icons only where the picture has them. (Q233.2)

**The simulator**

- approved (2027-01-02). **The bots that play the test matches play better**, so that a match still ends well within 400 rounds; no limit is raised. Option: leave them as they were, and a match between 2 bots takes up to 531 rounds. Shows up nowhere in the game. (Q217.1)

**How it is built**

- approved (2027-01-02). **The game works out what a tribe's cards do once, ahead of time,** and not again at every step, so the server needs about half the time for an action. The 34 test matches give exactly the same results. Option: as it was, and the checks take longer than their 5 minutes. Shows up nowhere in the game. (Q232.1)
- approved (2027-01-02). **Choices inside the code and the tests, which you do not see in the game.** Option for each: the other way named in `open-questions.md`.
  - Messages and stored data: the message for Discover keeps its list, which must now hold exactly 1 discovery, so that older matches still load (Q214.1); the server tells a player in which round they last called a close vote (Q214.7, Q222.4); each unit and settlement has a number for the whole match,
    which only its own player receives (Q223.1, Q223.2, Q224.2); an order equal to the present one is accepted (Q224.3); every wrong order is refused with the same code (Q216.5).
  - Grey buttons: they are a rule of their own in the spec, UI2.12 (Q215.1); attacking a settlement has a reason of its own, one for conquering and destroying together (Q221.4); Domesticate gives the reason of the kind, animals or grains, that comes nearest (Q221.5); an older field that said the same as the
    reasons is gone, and 2 scenarios check the reasons in its place (Q228.6); the answers to a close vote and leaving the match are switched off only while the server answers (Q228.7).
  - Tests and the rules page: the page was published once for the new rule and the new word together (Q214.10); a test player's last unit works for Production before Food (Q217.2); in the random test matches players change their order now and then, a quarter of the times wrongly (Q224.4).

**Protected files** (WF-04), expected: `harness/required.yaml`, `tools/harness/`, `tools/simulator/`, `tools/rulebook/` and
`docs/rulebook/published.json`. The helper that changes one writes its line here.

- approved (2027-01-02). `tools/rulebook/` (`readCards.ts`, `renderGameDataSections.ts`, `page/cards.js`): the rules page reads the cards' new key `discoveries:` and says "discovery" in its own texts. (item 1.1)
- approved (2027-01-02). `harness/required.yaml`: 8 new scenarios of `discovery.yaml`, the 4 new scenario files and 3 new invariants, all with phase 19. (item 1.2)
- approved (2027-01-02). `harness/required.yaml`: the 3 scenarios that contradict point 1 leave, and "Discovering costs 1 Idea and 1 Action and discovers 2 techs" now ends in "1 tech". (item 2.1)
- approved (2027-01-02). `tools/simulator/simulateMatch.test.ts` and `createMemoryRoomStorage.test.ts`: two other seeds, because the matches play out differently, and a test that the log of an older match still loads. (item 2.1, Q217.3)
- approved (2027-01-02). `tools/check/textsNamingTechs.ts` and its test (new): the check fails when a text of the site says "tech". (item 3.1)
- approved (2027-01-02). `harness/required.yaml`: the scenarios named "tech" are renamed and 2 groups follow their files' new names. All 1,046 entries are still there, each with its phase. (item 3.2)
- approved (2027-01-02). `tools/harness/` and `tools/simulator/`: they read the scenarios' new fields `discoveries` and `discovery`, and the code `discovery_not_held`. (item 3.2)
- approved (2027-01-02). `tools/harness/` (`viewsForThen.ts`, `whyNotForThen.ts` new) and `tools/simulator/findViewProblems.ts`: they read what the view now says about a unit's actions. (item 4.1)
- approved (2027-01-02). `harness/required.yaml`: 1 new scenario of `unavailable-actions.yaml`, about missing experience, with phase 19. (item 4.2)
- approved (2027-01-02). `tools/harness/` (`whyNotForThen.ts`, `SITE_DRIVER.ts`, `readSiteThen.ts`, `deliveredForThen.ts`; new `whyNoCloseVoteForThen.ts`, `receiveEverythingSent.ts`): they read the reasons for the tribe's actions and the close vote. (item 4.2)
- approved (2027-01-02). `tools/simulator/` (`findOfferedActionProblems.ts` and the 4 files it uses, new; `findOutcomeProblems.ts`, `MEASURED_INVARIANTS.ts`, `findViewProblems.ts`): the new invariant that what is offered is accepted and what is greyed out is refused, checked after every step that changes the match, for every player. (item 4.2, finding R2, Q245.2)
- approved (2027-01-02). `harness/required.yaml`: 6 new scenarios of `unavailable-actions.yaml`, about what keeps an enemy from being attacked, with phase 19; and `tools/harness/whyNotForThen.ts` reads the reason of the buttons for attacking a settlement. (finding R1, Q245.1)
- approved (2027-01-02). `tools/simulator/invariantChecks.test.ts` and `settlementInvariantChecks.test.ts`: the units and settlements they make up have a number. (item 5.1)
- approved (2027-01-02). `harness/required.yaml`: 1 new scenario of `tribe-order.yaml`, about a player whose time ran out, with phase 19. (item 5.2)
- approved (2027-01-02). `tools/harness/` (`GAME_STEP_SCHEMA.ts`, `MessageSender.ts`, `clientMessageForStep.ts`, `tribesForThen.ts`, the 4 files that call them, `pieceForThen.ts` new): they send and read the order of a tribe. (item 5.2)
- approved (2027-01-02). `tools/simulator/`: players change their order now and then, also wrongly (`reorderStep.ts`, `playMessageStep.ts` and `stepContextOf.ts` new, split from `simulateMatch.ts`); the new invariant `order-holds-every-piece`, and no view shows another player's order (`findOrderProblems.ts`, `findOrderLeaks.ts`, `findShownOrderProblems.ts`). (item 5.2)
- approved (2027-01-02). `tools/harness/` (`tribesForThen.ts`; new `upkeepForThen.ts`, `countsAboveZero.ts`): they read the parts of the upkeep level and the total. (item 6.1)
- approved (2027-01-02). `tools/harness/` (`tribesForThen.ts`, `startGameSession.ts`, `giveMatch.ts` and 3 more; new `endOfTurnLossForThen.ts`, `withPlayersGone.ts`, `GIVEN_LEFT_SCHEMA.ts`): they read what a tribe would lose, and a rules scenario can now begin with a player who has left. (item 6.2)
- approved (2027-01-02). `tools/simulator/` (`findForecastProblems.ts` and its test, new; `findOutcomeProblems.ts`, `MEASURED_INVARIANTS.ts`, `findViewProblems.ts`): the new invariant that the end of a turn takes what the view said. (item 6.2)
- approved (2027-01-02). `harness/required.yaml`: 1 new scenario of `event-hints.yaml`, about the finished match, with phase 19. (item 7)
- approved (2027-01-02). `tools/harness/viewsForThen.ts` and `tools/simulator/findViewProblems.ts`: they read what the view now says about the events on a unit's tile. (item 7)
- approved (2027-01-02). `tools/check/headingAndButtonTexts.ts`: the check that the painted font has every letter of the buttons also reads the buttons that can be greyed out, which are a part of their own now (`ActionButton`). (item 8.1)
- approved (2027-01-02). `harness/required.yaml`: 1 new scenario of `unavailable-actions.yaml`, about a trade that takes too many resources, with phase 19. (item 8.2)
- approved (2027-01-02). `tools/harness/` (`viewsForThen.ts`, `whyNotForThen.ts`) and `tools/simulator/` (`findViewProblems.ts`, `tribeActionsOffered.ts`): the field `board_actions` goes, because `why_not` says the same and more, and a trade is checked with every number of resources. (item 8.2)
- approved (2027-01-02). `package.json`: ESLint runs as two steps side by side, `lint:source` and `lint:others`, both named in `check`; together they look at the same files with the same rules. (Q232.3)
- approved (2027-01-02). `tools/harness/SITE_SCENARIO_SERVERS.ts`: 4 local servers for the site scenarios instead of 5. (Q232.4)
- approved (2027-01-02). `tools/simulator/` (`isSameData.ts` new, the 5 files that compare with it, `findStepProblems.ts`, `findShorelineLeaks.ts`, `simulateInParallel.ts`): the same checks after every step with less computing, and the longest matches first. (Q232.2, Q232.4)
- approved (2027-01-02). `harness/required.yaml`: 2 new scenarios of `event-hints.yaml`, about resources that do not all fit, with phase 19. (item 12.1)
- approved (2027-01-02). `tools/harness/viewsForThen.ts` and `tools/simulator/findViewProblems.ts`: they read where foraging gives more than fits. (item 12.1)
- approved (2027-01-02). `tools/simulator/` (`findForecastProblems.ts`, `findTribeProblems.ts`): only the place they read the limits of the upkeep level from, which the window now uses too. (item 15.2)
- approved (2027-01-02). **Labels on the map ask for exact letter widths** (`text-rendering: geometricPrecision`), because Chrome on Linux drew "Forage" 3 px wider and it touched the next label. Nothing changes on Windows. Option: smaller words or other places for the buttons. (findings F1 and F2, Q244.1)
- approved (2027-01-02). `.github/workflows/check.yml`: the browser tests of every size run in 3 jobs in place of 2, because one job ran past its 20 minutes 3 times. The same tests and the same limit. (finding F5, Q244.2)
- approved (2027-01-02). `.github/workflows/check.yml` and `deploy.yml`: the phase-end harness run has a job of its own, because it ran past its 9 minutes beside the other checks. The same counts and the same limit; a deploy waits for both jobs. Option: one job, with less room. (finding F7, Q246.3)
- approved (2027-01-02). `tools/simulator/findOfferedActionProblems.ts`, `findViewProblems.ts`: the same checks after the same steps, with less work. (finding F7, Q246.1)
- approved (2027-01-02). `tools/harness/runProjectHarness.test.ts`, `withTimeLogged.ts` (new): the log says how long the site scenarios and the simulation took. (finding F7, Q246.4)
- approved (2027-01-02). **The rules engine reads more of the cards ahead**, so that it is faster; every answer stays the same. Option: the engine as it was. Shows up nowhere in the game. (finding F7, Q246.1)

## Waiting for the owner

- [x] (2026-12-30, the owner said yes, up to 3 times in this phase) **Publishing the rulebook page again** (claude.ai, "Dawn of Man rules"), for this whole phase: with the new rule and words after item 1,
  and after 17 if it changed again. Until each time it is published, `npm run check` fails at `harness:check`.
  - Steps: the owner says yes. It can be said at any time.
  - Check: the owner says so.
- [x] (2026-12-30, not needed: 281 of 400 rounds at the phase-end counts, with better bots) **Only if it comes to that: the limit of 400 rounds for a simulated match** (`simulated-match-ends`, item 2). Point 1 makes matches longer. If the bots cannot
  finish within 400 rounds even when they play better, the choice is the owner's: a higher limit, or something else in the rules. Claude does not raise it.
  - Steps: none now. Item 2 measures it and writes the figure here.
  - Check: the harness report shows the figure under its limit, or the owner has chosen.

- [x] (2027-01-01, free again: no reserved range holds it and the port test passes) **Port 2049 on this computer is reserved by Windows** (found 2027-01-01, item 13.2). `npm run check` fails at `npm run test`, in `tools/check/holdBlockedPorts.test.ts` only, because Windows has set aside the ports 1969 to 2068 and refuses
  2049 to every program. The project's code is not the cause and the test is not changed for it. Items can still be built; the check cannot be green here until the port is free.
  - Steps: restart the computer. If the port is still reserved, open a terminal as administrator and run `net stop winnat`, then `net start winnat`; this briefly interrupts the network of virtual machines and containers.
  - Check: `netsh int ipv4 show excludedportrange protocol=tcp` shows no range with 2049 in it, and `npx vitest run --project engine tools/check/holdBlockedPorts` passes.

No secret, key, account or dashboard setting is needed.

## Progress

Written by the starter (2026-12-30).

**Order:** 1.1, 1.2, 2.1, 2.2, 3.1, 3.2, 4.1, 4.2, 5.1, 5.2, 6.1, 6.2, 7, 8.1, 8.2, 9.1, 9.2, 16, 14.1, 14.2, 10.1, 10.2, 11.1, 11.2, 12.1, 12.2, 13.1, 13.2, 15.1, 15.2, 17.
Two small jobs for one helper: 16 and 14.1. When an item is stuck: 9, 14 and 16 depend on nothing after 3.

**For every builder:**
- Read the point of the note, Q213 and Q214 first, and the `APPROVED.md` of your item. The sketches are gitignored: read them, never change them. Their notes "a changed view raises `PROTOCOL_VERSION`" are met by item 2.1.
- **The check while the page is not published:** `npm run check` fails at `harness:check` from item 1.1 until the rulebook page is published. Only that one failure is expected; run the later steps by themselves then.
- **Scenarios** of this phase carry `phase: "19"`: an ordinary run reports them and does not fail on them. Read the harness report for yours. A new scenario field needs `harness/scenario-format.yaml`, `HARNESS.md` and
  `tools/harness/` (`GAME_STEP_SCHEMA.ts`, `clientMessageForStep.ts`, `viewsForThen.ts`).
- **Words:** what a player reads says "discovery" and "learned". Names inside the code keep "tech" (Q213.4).
- **What the player can do is already in the view for tiles:** `own.tileChoices` (`tileChoicesOf.ts`, `unitTileChoicesOf.ts`) tries the real transitions, and `own.foodPrices`, `own.boardActions` and `own.stealPrices` are there too. Extend these; do not add a second way.
- **Budgets to watch:** `server-cpu-per-action` (10 ms; `acceptAction.ts` builds every view twice), `awake-seconds-per-action` (9.48 of 10 in phase 17), `check-time` (4.11 of 5 minutes), `game-screen-code` (432 of 600 KB), `initial-download` (161 of 200 KB).
  Write the figure into your note when you change it. No limit is raised.
- `tools/harness/`, `tools/simulator/`, `tools/rulebook/` and `harness/required.yaml` are protected (WF-04): one line each under For the owner's approval.
- Browser tests locally: only your screen's spec files, `--workers=2`, nothing listening on 8787 first (CF-06). The finisher commits the screenshots.
- **The full check takes about 4.0 to 4.1 of 5 minutes (Q232) and fills the processor:** run nothing beside it, and make code cheaper rather than more parallel.
- `src/client/EndOfMatch.test.tsx` ("opens the match record in a window...") failed now and then in full checks: fixed (2026-12-31). The record and the history are parts loaded on demand, and the test's 1-second waits
  included reading and compiling them, which a busy check can delay past a second. With 1.5 seconds added to that loading it failed every time. The test file now imports both parts at its start, as `openSiteAt.ts` does; what it asserts is unchanged.
  A component test that opens a part loaded on demand (`Lazy...`) imports that part itself.

### The rules and the word

- [x] **1.1 The spec, and the rulebook page** (large). All points; the table under Covers, Q213 and Q214. Every spec file, `data/cards.yaml` (key `techs:`, read by `tools/rulebook/readCards.ts`), `glossary.md`.
  - Retire no id that still has a rule. Write UI2.1's lists anew where they contradict the note: two rows, "Move here", ticked techs on two cards, the board's boxes for upkeep. UI2.2 and UI2.6 part 7 lose what hides or fades a button. New: V2.4 (the order).
  - The rulebook page's own texts in `tools/rulebook/` too (Q214.10). Make it with `npm run rulebook`. **Publish only when the coordinator says that the owner agreed**: compare the live page's version and hashes (`list_files`) with `docs/rulebook/published.json`
    first, and stop when they differ. Phase 18, item 17.2 and Q211 say how it was done.
  - **Done (2026-12-30).** No spec file says "tech" any more. New rules: V2.4 (the order is seen only by its player) and UI2.12 (greyed out buttons and the order of their reasons, Q215.1). The order and the turn's flow are in UI2.7, the Events window in UI2.3, upkeep in UI2.6 part 2, the map's limit, the map's
    buttons and the event hints in UI2.2. `data/cards.yaml` has the key `discoveries:`; its two readers follow it.
  - **The page on claude.ai was updated once** (1 of 3), as version `1798654630-97c9`: only `index.html` changed. Before that its version and all 475 hashes were as recorded; afterwards the server lists the same 475 files with the hashes in `published.json`. `read` stays `owner`. The live page itself was not looked at.
  - **Checks:** `npm run check` fails only at `harness:check`, only for 2 gaps, V2.4 and UI2.12, which have no scenario yet; every other step passes. Browser test `rulesPage` passes at all three sizes (local). The engine, screens and scenarios still follow the old rules (2 discoveries at once).
  - **For 1.2:** `tribe-order.yaml` covers V2.4 and `unavailable-actions.yaml` covers UI2.12; then `harness:check` is green again. **A change to a rule file that the page shows** (all but overview, screens, accounts, rooms and history) makes the published page differ, and 2 updates are left.
- [x] **1.2 The scenarios** (large). "Required scenarios" above, with `scenario-format.yaml`, `HARNESS.md`, the 3 new invariants in `invariants.yaml` and `required.yaml`. V2.4 needs a scenario, or `harness:check` reports a gap.
  - **The present scenarios that learn 2 at once belong to done phases, so they must pass in every run.** Leave their steps as they are here; item 2.1 changes them in the commit that changes the engine. The 3 that leave go in 2.1 too.
  - New fields to define: per action the reason it is not possible; the order; whether a unit can act; the forecast; free moves and what Plenty adds. Write them so that a scenario reads as a sentence, and note them here for 4 to 7.
  - **Done (2026-12-30).** 8 scenarios added to `discovery.yaml`; new: `unavailable-actions.yaml`, `tribe-order.yaml`, `end-of-turn-forecast.yaml`, `event-hints.yaml`; 3 invariants. `harness:check` has no problems. Where the engine of today can already play a
    scenario's steps, its numbers were compared with it. Nothing in `tools/harness/` changed: each item adds the fields it needs to the driver.
  - **The fields** are explained in `HARNESS.md` ("What a view says about the player's buttons and turn"). They name what a scenario checks, not how the view must be shaped.
  - **For 2.1:** the 8 new scenarios of `discovery.yaml` name one discovery, still in the field `techs`. The 3 that leave are still there and required, since the engine follows the old rule.
  - **For 3.2:** the new scenarios also use the fields `techs` and `tech`.
  - **For 4.1, 4.2:** `why_not` (with `reason` and `needs`), `can_act`, `can_scout`; on the site `why_no_close_vote`. `no_target`, `none` and `not_offered` are no rejection codes. The engine's own order of checks differs from UI2.12: building names "locked" before "tapped",
    scouting names the tile before the used move. A tapped unit can be trained (U7.3), so "tapped" is no reason there.
  - **For 5.1, 5.2:** the step `change_order` with `order`, and `order` of a tribe (`hidden` in another player's view), as "Human at 0,0". Every refused order gives `invalid_choice`. One scenario is a site scenario, for the saved game.
  - **For 6.1, 6.2:** `upkeep` and `would_lose` of a tribe in a view. The scenario of a tribe that has left needs `left` in `given`, which the game driver does not take yet.
  - **For 7:** `free_moves`, `plenty_adds`, `on_inhospitable`.
- [x] **2.1 One Idea, one discovery: engine, bots, simulator** (large). D5.2, A1.4; `discovery.yaml`. `discoverTechs.ts` (exactly 1, Q214.1), `TECHS_PER_DISCOVERY.ts`, `src/bots/discoverIntents.ts` and `withDiscoverChoices.ts`, `PROTOCOL_VERSION` to 17.
  - Then measure `simulated-match-ends`, `saved-match-size` and `check-time`, also with the phase-end counts of `SIMULATION_COUNTS.ts`, and write the figures here and under Waiting for the owner. Too long: better bots first (which card, which discovery, when to gain an Idea).
  - A test that a stored log with a Discover of 2 still loads.
  - **Done (2026-12-30).** The engine takes exactly 1 discovery (`TECHS_PER_DISCOVERY` is 1) and answers every other number with `invalid_choice`, after `tech_not_held` for one that is not held. `PROTOCOL_VERSION` is 17. All scenarios of `discovery.yaml` pass.
  - **Measured.** With the bots only adapted to the new rule, matches took up to 531 rounds at seeds 1 to 5 (2 players), over the limit. With better bots (Q217): **`simulated-match-ends` 276 of 400, and 281 at the phase-end counts**; `saved-match-size` 0.24 of 1 MB
    (0.26); `check-time` 3.75 of 5 minutes; `awake-seconds-per-action` 9.41 of 10; `server-cpu-per-action` 3.13 of 10 ms.
  - **How safe the figure is:** the summer Ideas alone need about 300 rounds with 2 players, so it cannot fall much further. Of 40 other matches with 2 players, 39 ended within 385 rounds and one took 437. A later item that changes how the bots or the simulator play gives other
    matches, and now and then one can pass 400. Then improve the bots again: the slow matches are those where a tribe has 1 unit left and too little Production.
  - `harness:phase-end` fails only for the scenarios and invariants of items 4 to 7.
  - **For 2.2:** the window still lets 2 be ticked, and the server refuses that now; its note reads "1 techs". `e2e/discoverTechs.ts`, `takeAMasterCard.ts` and `useAnAbility.ts` still learn 2 at once, so their browser tests fail until 2.2. A browser test that needs 2 discoveries needs a
    second summer round.
- [x] **2.2 The Discoveries window** (small). UI2.1, UI2.8. One choice in place of ticks: `useTechPicks.ts`, `TechPicks.ts`, `TechChoice.tsx`, `DiscoverButton.tsx`, `OwnCards.tsx`; `e2e/discoverTechs.ts`, `discoveryCards.spec.ts`.
  - **Done (2026-12-30).** Radio buttons over all cards held (Q218); a Discover button works only for the choice on its own card. `discoveryCards.spec.ts` passes locally at all three sizes. The help text of `invalid_choice` says the new rule.
  - **For 3.1:** the texts written here already say "discovery" (the note above the cards, "Learning the discovery."); every other "tech" in the window is still there, such as the list name "Card 4 techs".
  - **For 8.2:** the Discover button is `disabled` when nothing on its card is chosen or it is not the player's turn. A missing Idea or Action does not grey it yet.
- [x] **3.1 "Discovery" on every screen** (large). Point 2. `REASON_TEXTS.ts`, the windows, `boardActions`, tooltips ("you have a tech for its food type"), "Card 4 techs", names for screen readers, `e2e/`. The test: no text of `src/client/` that can be shown
  holds the word, over the string literals and JSX texts, and one browser test over the open windows.
  - **Done (2026-12-30).** Every text and every name for screen readers says "discovery"; what a card in the Discoveries window or on a board marked "discovered" is now "learned" (Q219). `tools/check/textsNamingTechs.test.ts` reads the texts of `src/client/` and
    `src/shared/`. In the browser tests `checkScreen` looks for the word on every screen it checks, and `tileNames.spec.ts` and `rulesPage.spec.ts` look in the open windows and on the rules page.
  - **For 3.2:** `REASON_TEXTS.ts` has the new text, still under the key `tech_not_held`. The test lets names through that only code reads: file names, keys with `_` or a capital inside, kinds and message literals.
- [x] **3.2 "Discovery" in the harness** (large). 52 lines of `required.yaml`, 8 scenario files, the fields and `discovery_not_held` (`REASON_CODES.ts`), the driver, `coverage-exceptions.yaml`, the names of 2 budgets, the 2 file names (Q214.9). Each renamed entry keeps its
  phase. A script does the bulk; read the result, since "discover 1 discovery" reads badly (Q213.2). Every earlier scenario passes.
  - **Done (2026-12-30).** Names, files, fields and the reason code say "discovery"; the word "tech" is left in `harness/` only in the ids `tech-picture-small` and `tech-picture-large` (Q213.4). `required.yaml` has 1,046 entries before and after, with the
    same number in each phase. `npm run check` is green.
  - **For 4.1, 4.2:** the entries of `why_not` name their discovery in the field `discovery`, while the view's own actions call it `tech`; `foodPricesForThen.ts` shows how the driver translates it.

### What the view says

- [x] **4.1 Why not: a unit's actions** (large). Points 3, 4 and 6; `unavailable-actions.yaml`. Move, scout, forage, hunt, attack, create, train, build, upgrade, rebuild, domesticate, exhaust, recover, for each own unit: possible, or the first reason by Q213.6.
  - The reason comes from the transitions' own refusals (`findActingUnit.ts`, `findSpendingRejection.ts`, `find*Rejection.ts`). For an action with a target, try every target and choose the reason by the order of Q213.6. "cannot_pay" must also say what is missing, for "Needs 1 Action".
  - No reason may come from an undiscovered tile (MP-02): "No tile to move to", never why. `isHexInSight.ts`.
  - It also says whether each unit can still do something (Q213.11). Where a unit can scout is in `tileChoices.units[].scout` already.
  - **Done (2026-12-30).** `own.actionChecks` in the view: `units[]` with `unit`, `canAct` and `actions[]` (only what the unit's kind can ever take), and `exhaust` and `recover` for the tribe. Each check is `possible`, `refused` with a reason, or `unpaid` with what is needed.
    Each transition's price is now a function of its own (`createCostOf`, `exhaustCostOf`, `attackCostOf`, …), used for paying and for `needs`. `server-cpu-per-action` went from 3.13 to 4.55 of 10 ms (4.21 when the harness runs alone); `check-time` 3.84 of 5 minutes.
  - **Scenarios:** every scenario of a unit's action, `can_act` (but the one that reorders) and `can_scout` pass. In `unavailable-actions.yaml` those that also name an action of 4.2 stop in the driver there; their entries for units were checked with those actions left out.
  - **For 4.2:** reuse `checkOfAttempt` (one try), `checkOfAttempts` (several tiles or targets, the nearest wins), `firstRefusalOf` (reasons in the order of UI2.12) and `findTurnRejection`; `whyNotForThen.ts` throws for actions it does not know. The simulator's invariant is not built yet;
    a one-off run compared `actionChecks` with `tileChoices` in every match the simulator plays and found no difference.
  - **For 5.2:** `actionChecks.units` is in the order of the tribe's units; it must become the player's order.
  - **For 8.1:** `attack_settlement` is there only beside another tribe's settlement and holds for both "take" and "destroy". `rebuild` has a `level`, or `null` when nothing is lost. After the match, and for a player who left, `units` is empty.
- [x] **4.2 Why not: everything else** (large). End turn, cards (take, steal, discover, master), traditions, spirit guidance, experience, craft, trade, abilities, purchases, choose later, and the close vote in the room's view (Q214.7; `CloseVotes.ts` knows it). `payableBoardActionsOf.ts`
  joins the same way. The invariant `offered-actions-are-legal`: what is offered is accepted, what what is refused in the view is refused by the engine. Measure `server-cpu-per-action`.
  - **Done (2026-12-30).** `own.actionChecks` also holds `endTurn`, `takeCards`, `stealCards`, `discover`, `master`, `traditions`, `spiritGuidances`, `influenceToCraft`, `experienceBoxes`, `clearMarks`, `trades` (one for each other tribe) and `abilities` (one for each entry of the
    tribe's `abilities`, with purchases and choices made later). `needs` can name `Experience`. Every scenario of `unavailable-actions.yaml` passes, with one added about experience (Q222).
  - **The invariant** `offered-actions-are-legal` is in `tools/simulator/findOfferedActionProblems.ts`: it tries every action on the engine. It holds in the matches of the ordinary run and in the 120 of the
    phase-end counts, and in 120 others checked after every step. `server-cpu-per-action` 4.7 of 10 ms (4.55 before), `check-time` 4.1 of 5 minutes (3.84 before).
  - **For 8.1, 8.2:** `own.boardActions` (`payableBoardActionsOf.ts`) is still there, because the board uses it; it ignores whose turn it is. When the board's buttons use `actionChecks`, it can go, together with the driver's `board_actions`. `discover` and `master` are one check for the
    tribe, since all discoveries and masterings cost the same: a card with nothing left to learn needs its own look at the card. The close vote's reason is `closeVoteRefusalOf(room, view.round)`.
  - **For 5.2, 6.2:** the simulator checks the offers after every 4th step (`STEPS_PER_OFFER_CHECK`).
- [x] **5.1 The order in the saved state** (large). Point 6; `tribe-order.yaml`, V2.4. Units have no id today: they are known by their tile, and a settlement can share its tile with a unit. A number on each `Unit` and `Settlement` in the state would survive moving, training and escaping by
  itself, because the transitions copy the piece; a list of tiles would have to follow every one of them. `tribeViewOf.ts` must then leave it out for everyone: `UnitView` and `Settlement` are shared types.
  - `SAVE_SCHEMA_VERSION` 10 and the migration from 9: today `isSaveOutdated.ts` closes every other version (`Room.ts`, lines 45 and 231). Versions before 9 still close. The migration writes the new state and `schema_version` together, once, for running
    matches and saved games. A fixture of version 9 with an old log of 2 discoveries is loaded, played on and closed (AR-09). `exportedReplayOf.ts` must not call such a match replayable.
  - **Done (2026-12-30).** Each unit and settlement in the state has an `id`, each tribe `pieceOrder` and `nextPieceId` (Q223). `SAVE_SCHEMA_VERSION` is 10; `Room.ts` migrates a save of version 9 when the room wakes. The engine's part of `tribe-order.yaml` is tested in
    `pieceOrder.test.ts`; the scenarios themselves wait for `change_order` and `order` in 5.2.
  - **Tested with real saves of version 9**, made by the code on master: a running match and a saved game are test files (`migratedMatch.test.ts`), loaded, played on and closed or continued, with a log that names 2 discoveries. A match of 1,375 actions passed the same tests once.
    Once also with two local servers on the same storage: rooms begun on master's server went on, and a saved game was continued, on this branch's server.
  - **For 5.2:** `own` needs the order with each piece's `id`, kind or level and tile; the ids are unique only within a tribe. `withNewUnit`, `withNewSettlement` and `withoutPiece` keep `pieceOrder` right; the new action only replaces it. `actionChecks.units` still follows the tribe's units.
- [x] **5.2 The order in the messages** (large). The new intent, `own` in the view, hostile tests (MP-10), `order-holds-every-piece`, `views-hide-hidden-information`, and the simulator reorders now and then.
  - Allowed at any time in a running match: also in another player's turn, while a choice waits and during a scouting. `apply.ts` line 200 refuses everyone else. It changes no clock and only that player's state version (`acceptAction.ts` does this by itself when only `own` changes).
  - The client needs to know which unit is which after a move (item 11): give the entries something that stays the same.
  - **Done (2026-12-30).** The intent `change_order` with `order`, the pieces' numbers. `own.pieces` lists the player's own units and settlements in their order, each with its `id`, which stays the same for the whole match. `actionChecks.units` follows that order. The engine takes the
    change before every check of turn, choice, scouting and time (`apply.ts`), also after the player's own time has run out (Q224.1, a new scenario). Every scenario of `tribe-order.yaml` passes, and the 2 invariants hold. In the simulator's random matches players change
    their order, a quarter of the times wrongly; the matches that measure budgets do not. `simulated-match-ends` 276 of 400 and `server-cpu-per-action` 4.51 of 10 ms, `check-time` 4.11 of 5 minutes.
  - **For 10.2:** send `order` as all `id`s of `own.pieces`, each once. A present order sent again is accepted and counts as an action, so do not send it after a drag that changes nothing. A change made while another player acts can be refused as `stale_state`, like any other action.
  - **For 11.1, 11.2:** follow a unit by the `id` in `own.pieces`; `actionChecks.units[]` names it by its tile, in the player's order.
- [x] **6.1 The parts of the upkeep level and the total** (small). Point 8. `upkeepLevelOf.ts` adds the parts up already; the view gives each with its amount, the sum before and after the bounds of TB7.2, and units' Food plus the level's cost. For every tribe, from open information only.
  - **Done (2026-12-31).** Every tribe in every view has `upkeep`: `parts` (one for each line of TB7.1, in its order, with `has` and `adds`), `partsAddUpTo` (before the bounds of TB7.2), `foodForUnits` and `total`. The level after the bounds and its cost stay in `upkeepLevel` and `upkeepCost`.
    `upkeepLevelOf.ts` adds up the same parts (`upkeepPartsOf.ts`), so the window and the rules cannot differ. The 5 scenarios of `end-of-turn-forecast.yaml` about `upkeep` pass.
  - **For 6.2:** a new field of `TribeView` that is not saved must be left out in `Tribe.ts` and in `src/server/TRIBE_SCHEMA.ts`, and `viewFor.test.ts` lists every field. `would_lose` is read in `tools/harness/tribesForThen.ts`, as `upkeepForThen.ts` does for `upkeep`.
  - **For 15.2:** the names of the parts are in `UPKEEP_PART_NAMES.ts`; the window writes its own texts for them. How much each one counts for (such as "+2 for every unit beyond the first 2") is not in the view, only what it adds now.
- [x] **6.2 The forecast** (large). `end-of-turn-forecast.yaml`; Q213.16 and 17. `continueEndOfTurn.ts` runs the steps; use the same functions on a copy, without `passTurn`, and go on when a unit would be lost. In another player's turn the past-tense effects are left out, the city is not.
  The invariant `forecast-matches-the-end-of-turn`.
  - **Done (2026-12-31).** Every tribe in every view has `endOfTurnLoss`: `food`, `health` and `willLoseUnit`, or `null` after the match and for a tribe that has left. `endOfTurnLossOf.ts` runs the steps of T5 with the functions the real end of the turn uses (`runEndOfTurnStep.ts`), without the gains after
    upkeep. Every scenario of `end-of-turn-forecast.yaml` passes. The invariant holds in the ordinary run and at the phase-end counts; it compares each ended turn with what was forecast, and goes on to the end of the steps when a unit has to be chosen. Two gaps in UI2.6 are settled in Q225.
  - **Measured:** `server-cpu-per-action` 4.98 of 10 ms (4.51 before), `simulated-match-ends` 276 of 400 (281 at the phase-end counts), `awake-seconds-per-action` 9.41 of 10, `check-time` 4.28 of 5 minutes (4.25 before). `harness:phase-end` now fails only for `event-hints.yaml` (item 7).
  - **For 7:** `tribeViewOf` now also takes the state. A rules scenario can say `left: true` of a tribe in `given`.
  - **For 15.1:** the stripes are `endOfTurnLoss.food` and `.health`, already at most what the tribe has; "You will lose a unit" is `willLoseUnit`. `null` means no stripes.
- [x] **7 What an event changes for a unit** (small). Point 7; `event-hints.yaml`. `isEasyGoingMove` in `moveUnit.ts`, `plentyGainOf.ts`, `isEventSpotHex.ts`. Q213.14 and 15.
  - **Done (2026-12-31).** `own.eventHints` in the view: `freeMoves` (`from`, `to`), `plentyExtras` (one for each own unit on a Plenty tile, `at` with what `forage` and `hunt` give more, 0 for none) and `onInhospitable` (tiles). The engine's own functions decide it
    (`isEasyGoingMove.ts`, `plentyGainOf.ts`, `plentyHuntingFoodOf.ts`, `canKindHunt.ts`). Every scenario of `event-hints.yaml` passes, with one added about the finished match (Q226).
  - **Measured:** `npm run harness:phase-end` passes completely for the first time in this phase, 997 of 997 scenarios. `server-cpu-per-action` 4.82 of 10 ms at the phase-end counts, `simulated-match-ends` 281 of 400, `awake-seconds-per-action` 9.41 of 10, `check-time` 4.29 of 5 minutes.
  - **For 13.1:** the red mark is every tile of `onInhospitable`; it is there in other players' turns too, and empty after the match.
  - **For 13.2:** "Move (free)" is for the moves of `freeMoves`, which are always also in `tileChoices`; the list is empty outside the own turn and during a scouting. `plentyExtras` does not look at whose turn it is, whether the unit is tapped, or whether it can pay: `actionChecks` greys the button.

### The screen

- [x] **8.1 The grey button, and a unit's buttons** (large). Point 4; UI2.2, UI2.5, UI2.7. One part with `aria-disabled` (not `disabled`, which cannot be reached), the reason in a tooltip and as its description. The look for "cannot be used" exists (phase 18, item 9). Used for `UnitActions.tsx`,
  `unitTileActionsOf.ts` (which leaves buttons out today), `TradeChoices.tsx`, Scout and End turn (`BottomBar.tsx`, `UnitControls.tsx`), by Q214.6. `useDialogFocus.ts` steps over `disabled` only, so it needs no change.
  - **Done (2026-12-31).** `ActionButton.tsx` is the one button: `whyNot` is the sentence, or `null` when the action can be taken. The sentence stands above the button (below it near the top edge) while it is pointed at or has the focus. Forage, Hunt, Train, the tile actions, trades, Scout and End turn
    take their state from `own.actionChecks`. While the player has a choice to make, the tile's panel now shows its buttons in grey. A new browser test, `greyedOutButtons.spec.ts`, and those of the screens touched pass locally at all three sizes. `textsOnPanel.ts` now counts the shade
    of a grey button when it measures contrast; without it every grey text seemed too faint (3.0 in place of at least 4.5). `game-screen-code` 434 of 600 KB, `initial-download` 163 of 200 KB, `check-time` 4.3 of 5 minutes.
  - **For 8.2:** use `ActionButton` with `whyNotText(check, texts)`; `SHORT_REASON_TEXTS.ts` has the general sentences, `ownTexts` those of one action (as `TRADE_REASONS`). A sentence missing there falls back to the long text of `REASON_TEXTS.ts`, so give `card_not_available`, `holding_places_full`,
    `box_marked`, `nothing_to_master` and `vote_limit` a short one. In tests, `sampleView` and `withTileChoices` fill the checks of units, trades and End turn; `withActionsRefused` and `whyNotOf` help. The other checks of `sampleView` still say `game_over`.
  - **For 10.1:** `UnitControls.tsx` hides the two lists during a scouting, as before, and keeps Scout there in grey.
  - **For 11.1, 12.1:** End turn can be pressed while a scouting is only being chosen (Q227.2).
- [x] **8.2 Every other button in a match** (large). `BoardActionButton.tsx`, `RowCard.tsx`, `StealButton.tsx`, `DiscoverButton.tsx`, `MasterControls.tsx`, `TraditionItem.tsx`, `SpiritGuidanceList.tsx`, `AbilityControl.tsx`, `CloseVoteQuestion.tsx`, `MatchMenuItems.tsx`; `isFreeToAct.ts` hides some today.
  A button that waits for the server's answer may stay `disabled`.
  - **Done (2026-12-31).** Take, Steal, Discover, Master, Adopt, the spirit guidances, the board's buttons, abilities and Close match use `ActionButton` and `own.actionChecks` (Q228); `own.boardActions` is gone. A trade's reason counts the resources ticked: `trades[].checksByResourcesTaken`, by how many are
    taken. The answers to a close vote stay as they were. A reason that stayed on the screen when the mouse left a button while the panel still scrolled is fixed (`useBesideWhilePointed.ts`). `game-screen-code` 435 of 600 KB, `initial-download` 164 of 200 KB,
    `server-cpu-per-action` 5.06 of 10 ms, `check-time` 4.56 of 5 minutes (also 4.56 on the commit before, in the same hour; three earlier runs of the day failed only on time: two time-outs in tests this item does not touch, and 5.34 minutes).
  - **For later items, browser tests:** the reasons of grey buttons are in the page also while they are hidden, so `getByText("Your turn")` also finds "It is not your turn."; give `exact: true`. A made-up view whose server refuses must say `possible` in `actionChecks` (`viewWithTraditions.ts`).
  - **For later items, component tests:** `sampleView` now offers every action; `withPossibleActions` fills the checks again after a change of the view, and `withActionsRefused` refuses them all.
- [x] **9.1 The limit of the map** (large). Point 9; UI2.2, Q213.18, Q214.8. One pure function from camera and room to the allowed camera, used for dragging, arrow keys and zooming (`useMapCamera.ts`, `zoomCamera.ts`). The camera's room is the part between the panels (`useMapRoom.ts`), the map is
  `FOG_HEXES`, seen under `CAMERA_TILT`. The places where at most a given share is outside form a convex shape, so the nearest allowed place is always one place and the map slides along its edge. Drag from the start's camera, so that nothing is saved up beyond the edge.
  Tests: every tile of `FOG_HEXES` can be brought whole into the room, at every zoom and in rooms from 1280x720 to 2560x1440.
  - **Done (2026-12-31).** `limit/keepMapInView.ts` takes a camera and the room and gives the nearest allowed camera; `useMapCamera` now takes the room and uses it for dragging, the arrow keys, the wheel and the buttons. Every tile can be seen whole at every zoom tested, in rooms from 560x480 to 1700x1150
    (`keepMapInView.test.tsx`, which counts the outside tile by tile; Q229). In the browser the map stops at its edge at all three sizes, and `mapView`, `chooseOnMap`, `scoutOnMap`, `actOnMap`, `island`, `eventSpots` and `undiscoveredMap` pass there; `tileNames` passes at 1280x720 after two changes:
    it moves a unit out of view at the closest zoom, since the map no longer goes away, and it clicks only buttons that are not grey, which it had failed on since item 8.1. `game-screen-code` 436 of 600 KB, `check-time` 4.48 of 5 minutes.
  - **For 9.2:** `openingCamera` and `bringIntoView` do not use the limit yet, and neither does a change of the room: a camera outside it jumps back at the next key or drag. Limiting the camera the hook returns (`keepMapInView(movedCamera ?? openingCamera, room)`) covers all three; a drag must
    then start from that camera. `bringIntoView` can then end short of the tile at a low zoom, because the nearest allowed place need not show it. When it does, take the move from the middle instead: a pan of 0 and only the step the tile needs is always allowed, and shows it whole. Its reach across must be
    half a tile's width (0.87 radii), not 1 or 1.1. The browser test at the edge is still to be written.
- [x] **9.2 The limit everywhere else** (small). `openingCameraOf.ts`, a change of the window's size, `bringIntoView`, `useTilesInView.ts`. Browser tests in `mapView.spec.ts` at the 3 sizes; `scoutOnMap.spec.ts` and `chooseOnMap.spec.ts` still pass.
  - **Done (2026-12-31).** `useMapCamera` limits the camera it returns, which covers the opening view and a change of the window's size. `cameraShowing.ts` brings a tile into view: the nearest allowed place, or, when that does not show the tile, the step it needs from the middle. Every tile is shown whole
    from every start tested (`cameraShowing.test.tsx`). `useTilesInView.ts` leaves out neighbours that are not on the map, and tiles are measured by their real size (`TILE_HALF_SIZE.ts`), so a tile brought into view can stand right at a panel. The new browser test at the edge passes at all three sizes. `game-screen-code` 436 of 600 KB, `check-time` 4.47 of 5 minutes.
  - **Seen, not changed (from 9.1):** a drag straight against a slanting part of the edge also moves the map a little along it, towards the middle of that side (at most about 100 px a drag at 1920x1080), because it goes to the nearest allowed place.
    **Settled (2026-12-31, Q231):** the spec stands. `limit/panToTheEdge.ts` moves the map only the way the drag or the arrow key goes, so it stops there; a drag at an angle still follows the edge.
    An arrow key can therefore do nothing where the map already stands at a slanting part of its edge, which it can after one key press from the opening view. The browser test of the arrow keys in `mapView.spec.ts` relied on the sliding; it now starts from the middle of the map.
  - **For 12.2:** the card with the steps can cover a tile at the top edge (Q230.1); look at it again when Scout is on the map.
  - **For later items, browser tests:** the map's paintings can load after `steadyMapPicture` finds it still. Wait for `networkidle` before a picture that is compared with a later one.
- [x] **16 The player's colour beside "Your board"** (small). Point 10; UI2.6. `TribeBoard.tsx`, the `swatch` of `TribeCardHeader.tsx`, at 17 px.
  - **Done (2026-12-31).** `BoardHeading.tsx` and `PlayerSwatch.tsx`, which the Tribes panel uses too, for the player's own and every other board, as in the approved picture. The heading's text for screen readers names the colour ("Your board, blue"); the region is still called "Your board".
    `tribeBoards.spec.ts` passes locally at all three sizes. `game-screen-code` 437 of 600 KB, `check-time` 4.52 of 5 minutes.
- [x] **14.1 Larger event pictures** (small). Point 5. `art/event-icons/event_icons.mjs` makes the present 264 px ones; 190 px on the screen needs about 760 px at 2560x1440 on a sharp screen. Loaded only when the window opens, and not counted in `match-pictures` (`tools/harness/MATCH_PICTURES.ts`).
  - **Built (2026-12-31).** `public/event-icons/large/` has the 3 pictures at 760 px, 52 to 57 KB each. They are painted anew at that size, not enlarged, by the same script, which still makes the small ones byte for byte as they were. Nothing loads them yet, and `match-pictures` does not count them.
  - **Not ticked: the full check is not green, only for `check-time`.** Every step passes, but it took 5.29, 5.51 and 5.42 of 5 minutes with this item. The commit before it (item 16) took 4.52 minutes at first and 5.42 when it was run again among these, so this item, which adds only pictures
    and their script, is not the cause. All test steps were 15 to 25 % slower. A browser tab that used about one core was running for part of the time, but the last run was as slow after it had gone quiet, so the cause is not known. Next: one full check when the computer is quiet; when it is green, tick this item.
  - **Ticked (2026-12-31):** the check is green within its time, 4.00 and 4.13 of 5 minutes (5.13 before), after the engine, the simulator and ESLint were made faster (Q232). `server-cpu-per-action` 3.01 of 10 ms (6.16 before).
  - **For 14.2:** `/event-icons/large/` holds `inhospitable.webp`, `easy-going.webp` and `plenty.webp`; name them in a constant beside `EVENT_PICTURES.ts` and use it only inside the window, so that they load when it opens.
- [x] **14.2 The Events window** (large). Point 5; UI2.3. `EventSpotCard.tsx`, `GameWindow.ts`, `OpenGameWindow.tsx`, `GameDialog.tsx` (wide). `EVENT_SPOT_TEXTS.ts` becomes the one source of the texts, with a test against E1.4 to E1.7. `eventSpots.spec.ts`; 0, 1 and 3 empty cards.
  - **Done (2026-12-31).** `EventsWindow.tsx` and `EventColumn.tsx`; the 3 events in the top bar are buttons with the look they had. The window is named by its event in `GameWindow.ts`. `EVENT_SPOT_TEXTS.ts` is the one source for the window and the tile's panel, and its test holds the whole of E1.4 to E1.6,
    so any change to those rules fails it until the texts are looked at again. `EVENT_NOTES.ts` is checked against E1.3 and E1.7. Differs from the picture: every stat has its icon, as UI2.9 says (Q233).
    The browser tests of `eventSpots`, `statsPanel`, `clickTargets` and `unitActions` pass at all three sizes, with 0, 1 and 3 empty cards and no scrolling. `check-time` 4.03 of 5 minutes, `game-screen-code` 438 of 600 KB, `initial-download` 165 of 200 KB.
  - **For later items:** a test that looks for the top bar's events finds buttons inside the list "Event spots".
- [x] **10.1 "Your tribe", the list** (large). Point 6; UI1.3, UI2.7. `UnitControls.tsx`, `PieceRow.tsx` and `PieceButton.tsx` (`TribePieces.tsx` uses `PieceList.tsx` too and gets no numbers, Q213.13). Numbers, the tapped look, the 4 steps, measured, never more than 2 lines; the full text on pointing.
  18 test files name "Your units" or "Your settlements". Screenshots with 2, 4 and 6 units and with many settlements, with and without Scout.
  - **Done (2026-12-31).** `TribeList.tsx` and `TribeEntryButton.tsx` show `own.pieces` in its order. `useShownInEntries.ts` measures before anything is drawn and takes the first of the 4 steps with at most 2 lines, again when the room, the texts or the fonts change; the list scrolls by itself after the last step.
    The accessible name is always whole ("3, Human in Meadows, tapped"). The new `yourTribe.spec.ts` passes at all three sizes with 2, 4 and 6 units and with 24 settlements, without and with Scout.
    `statsPanel`, `island`, `greyedOutButtons` and `clickTargets` pass there too; the 11 other spec files that use the list pass at 1280x720 and 1920x1080. `check-time` 4.30 of 5 minutes, `game-screen-code` 439 of 600 KB, `initial-download` 166 of 200 KB.
    The first full check failed on `EndOfMatch.test.tsx` ("opens the match record in a window..."), the test noted under "For every builder"; it passed 3 times alone and in the next full check, on the same code.
  - **For 10.2:**
    - Send the `id` of the entries (`TribeEntry.ts`) in the new order. To show an order that still waits for the server, give `tribeEntriesOf.ts` the pieces in that order; the numbers come from the place in the list, and the `li` keeps the `id` as its key.
    - The measuring counts the different tops of the `li`s. Tilt, lift or move the button, not the `li`, or measure without it.
    - From the third step on there are no grip dots, so the whole entry must be what is dragged. The list cuts off what stands outside it (`overflow-y`), so a lifted entry needs `position: fixed` or a place outside the list. With very many settlements the list scrolls.
    - The full text shows while an entry is pointed at or has the focus: hide it during a drag. `cursor: grab` is not there yet.
  - **For 11.1:** a unit and a settlement on the same tile both look selected, as before, because the selection is a tile.
  - **For later items, tests:** in the browser use `ownUnits.ts`, `ownSettlements.ts`, `ownUnitNames.ts` and `tribeList.ts`; an entry's visible text can be shorter than its name. In component tests `pressInList("Your tribe", "Human in Forest")` needs no number, and `deliverView` fills `own.pieces` from the tribe when a view has none.
- [x] **10.2 Dragging and the keyboard** (large). Point 6. No library (FE-09). The order shows at once, marked as waiting, and goes back when it is refused (FE-04). A drag never selects, a click never drags; reordering by keyboard is announced; nothing moves with `prefers-reduced-motion`.
  - **Done (2026-12-31).** The whole entry can be dragged. It is lifted out of the list, a dashed place shows where it lands, and the others move aside with their new numbers. `useTribeReordering.ts` puts it together: `useHeldEntry.ts` (the mouse), `useMovedEntry.ts` (the order until it is sent) and `useMovedAside.ts` (the sliding, off with `prefers-reduced-motion`).
    One change is sent for each drag, or when Shift is let go, and none when nothing changed. The new `tribeOrder.spec.ts` drags and uses the keyboard in a real match, opens the page again, and takes pictures with 4 units and with 24 settlements. `check-time` 3.95 of 5 minutes, `game-screen-code` 441 of 600 KB, `initial-download` 169 of 200 KB.
  - **For 11.1:** changing the order goes straight to the store (`tribeOrderOf.ts`) and not through `send` of `useGameChoices.ts`, which clears the selection. Keep it so. While a change waits, `own.pieces` still has the old order: the next unit in line comes from the view.
  - **For later items:** `stubLayout.ts` now gives component tests `matchMedia` (nothing matches) and `Element.animate` (does nothing).
- [x] **11.1 The selection stays and goes on** (large). Point 6; Q213.11 and Q214.4. `useSelectedHex.ts` keeps a tile and `useGameChoices.ts` clears it in `send`: it must follow the unit instead, by what item 5.2 gives it, also over moves, a scouting's last step and an attack. Then the next in line.
  A refused action leaves the selection where it was.
  - **Done (2026-12-31).** The selection follows the unit by its `id` and goes on to the next in line (`GameScreenSelection.test.tsx`, Q236). The new `turnFlow.spec.ts` moves with a double click, forages and ends the turn in a real match; it passes at all three sizes, and 5 more times at 1280x720.
    `unitActions`, `firstPath`, `scoutOnMap`, `eventSpots`, `tileNames`, `sharedPlace`, `clickTargets` and `yourTribe` pass at all three sizes, with no change to the code. `actOnMap` and `chooseOnMap` were run at 1280x720 only.
    `check-time` 4.09 of 5 minutes, `game-screen-code` 442 of 600 KB, `initial-download` 169 of 200 KB.
  - **How it works:** `tileSelectionAfter.ts` decides the selection from each new view. A unit's selection holds its `id`, whether it could act, and the line as last seen, so a lost unit still has a next one. It waits during a scouting or a choice, and is on the scouting unit also after the page was opened again. `send` clears nothing any more.
  - **For 11.2:**
    - The start of a turn belongs in `tileSelectionAfter.ts`; `useSelectedHex.ts` also calls it for the first view. `nextUnitInLine.ts` finds the first unit that can act.
    - Not built yet: a unit the game selects, also the next in line, is not brought into view (`show` of `useListedTile.ts`), and does not take the place of a Find that was opened over a tile. An open chat stays, because the game's selection does not go through `openTile`.
    - `TileChoiceButtons.tsx` moves the focus to the first glowing tile when the choice changes and a button has the keyboard focus, also out of an open window. That must not happen for a selection by the game.
    - A click on the entry that is already selected takes the selection away. Browser tests select with `selectInList.ts`, which leaves a selected entry alone; `moveIfPossible.ts` and tests that click the first unit need it once a turn begins with a unit selected.
- [x] **11.2 The turn begins with a unit** (large). Q213.12, Q214.2 and 3. The map moves as from the list (`useListedTile.ts`, `show`). An open chat stays (`usePlaceUnderTribes.ts`), the focus stays in a text field or window. A choice of the morning comes first (TB1.2). Browser test: a whole turn with the
  keyboard alone (exit criterion).
  - **Done (2026-12-31).** A turn begins with the first untapped unit that can act, also after opening the page again (`GameScreenTurnStart.test.tsx`, Q237). It and the next in line are brought into view. A second test in `turnFlow.spec.ts` plays a whole turn with the keyboard alone and types on in the chat while the turn begins.
    At all three sizes pass: `turnFlow`, `actOnMap`, `chooseOnMap`, `greyedOutButtons`, `scoutOnMap`, `sharedPlace`, `statsPanel`, `unitActions`, `island`, `mapView`, `eventSpots`, `clickTargets`, `tribeOrder`, `yourTribe`, `undiscoveredMap`. At 1280x720 only: `chat`, `closeVoteAndLeaving`, `continueSavedGame`, `discoveryCards`, `endOfMatch`, `everyoneAway`, `privacyNotice`, `rematch`, `savedGames`, `techPictures`, `testRoom`, `traditions`, `tribeBoards`, `turnTimeOut`. The others were not run.
    `firstPath` and `tileNames` each failed once at 1280x720 and then passed: `tileNames` compared pictures before the tiles' pictures had loaded, and now waits for them; `firstPath` is explained below. `check-time` 3.96 of 5 minutes, `game-screen-code` 442 of 600 KB, `initial-download` 170 of 200 KB.
  - **How it works:** `tileSelectionAfter.ts` decides it from the views. A unit the game picked holds `pickedInVersion`; a new one brings its tile into view (`useListedTile.ts`) and closes a Find over a tile. `shouldFocusTiles.ts` decides whether the keyboard goes to the first glowing tile.
  - **For later items, tests:** on the player's own turn a unit is already selected when the page opens. In the browser select with `selectInList.ts` or `selectByKeyboard.ts`, and start from nothing with `clearSelection.ts`; `tabTo.ts` presses Tab until a part has the focus. In component tests use `selectInTribe.ts` and `selectOnMap.ts`, or a view with `turn: 2`.
  - **For 12.2, and for the finisher:** `firstPath.spec.ts` can fail by chance: it zooms out to the whole fog and scouts, and when the unit stands at the top of the map, the card with the scouting steps covers the tiles to click (Q230.1; the map cannot move at that zoom). Not fixed here; scouting straight from the map changes these clicks.
- [x] **12.1 "Move", "Stay", Forage and Hunt on the map** (large). Point 3; UI2.2, UI2.5, UI2.11, Q213.9, Q214.5. `moveChoiceOf.ts`, `scoutingChoiceOf.ts`; new labels beside `TileChoiceButtons.tsx`, with its `SMALLEST_RADIUS_WITH_TEXT`, `ignoreHeldKey`, `useRepeatedClick.ts` and
  `unlessDragged`, and the places of `APPROVED.md`. Health for missing Food on the button (`withMissingFoodPrice.ts`). They must not cover a Move label at any zoom.
  - **Done (2026-12-31).** "Forage" and "Hunt" stand beside the selected unit and act with one click (`GameScreenMapActions.test.tsx`, Q238); a small window asks first where there is something to choose. "Move" and "Stay" are the labels. The new `mapActions.spec.ts` measures at every zoom that the two buttons
    cover no label and stay 24 px high; it passes at all three sizes. `chooseOnMap`, `scoutOnMap`, `unitActions` and `clickTargets` pass at all three sizes, `turnFlow`, `actOnMap`, `greyedOutButtons` and `sharedPlace` at 1280x720 and 2560x1440, and `eventSpots`, `tileNames`, `yourTribe`,
    `firstPath`, `mapView`, `island`, `undiscoveredMap` and `tribeOrder` at 1280x720 only. `check-time` 3.94 of 5 minutes, `game-screen-code` 443 of 600 KB, `initial-download` 170 of 200 KB.
  - **Also fixed:** `turnFlow.spec.ts` failed when the player's Health reached 0 at the end of the turn and a unit had to be chosen; the test now chooses one.
  - **New in the view:** `own.overflowingForages`, the tiles where foraging could give more resources than fit (`forage_overflows` in scenarios).
  - **For 12.2:** add "scout" to `UnitMapButton.ts` and `unitMapButtonsOf.ts`; `useUnitMapActions.ts` already hides the buttons during other choices and ignores double clicks, and `UnitMapButtons.tsx` leaves them out at small zooms. `unitButtonStyle.ts` places by action, so Scout needs the middle of its own tile.
    A button's `price` stands on a dark tag above it. Add `start_scouting` to `UNIT_INTENTS` if the buttons should be gone while it waits.
  - **For 13.2:** at 1280x720 the opening view has hexes of about 42 px radius, where Forage and the Move label at its left are less than 2 px apart. "Forage +1" is wider and has no room there at the present size. `mapActions.spec.ts` measures it at every zoom.
- [x] **12.2 Scout on the map** (small). One click sends `start_scouting` with the unit and the tile, which pays and uncovers in one step already. Names that tell the buttons apart by direction ("Scout, north-east of Human in Meadows"), never by number (`expectNoTileNumbers.ts`). `scoutOnMap.spec.ts`.
  - **Done (2026-12-31).** "Scout" stands in the middle of every undiscovered tile the selected unit can scout; one click pays and uncovers that tile (`GameScreenMapActions.test.tsx`, Q239). A second test in `mapActions.spec.ts` measures at every zoom, with 3 and 6 undiscovered tiles and with missing Food, that
    no label covers another; it passes at all three sizes. `turnFlow.spec.ts` now begins its scouting by keyboard with the button on the map, in a real match. `turnFlow`, `scoutOnMap` and `firstPath` pass at all three sizes; `actOnMap`, `chooseOnMap`, `clickTargets`, `continueSavedGame`, `fullRoom`, `greyedOutButtons`,
    `mapView`, `tileNames`, `undiscoveredMap`, `unitActions` and `yourTribe` at 1280x720 only. `check-time` 4.03 of 5 minutes, `game-screen-code` 444 of 600 KB, `initial-download` 171 of 200 KB.
  - **`firstPath.spec.ts` is reliable now.** Zoomed out to the whole fog, the card with the steps lay over a tile to click for 27 of 60 units on 30 random maps. The test now zooms in again before it scouts, and scouts with the unit and the tiles lowest on the map (`scoutAndMove.ts`): on 60 random maps no tile was covered. It then passed twice at each size.
    For players nothing changed: far zoomed out, the card can still cover a tile (Q230.1).
  - **For tests:** the bottom bar's Scout button is `/^Scout(?!,)/u`; the ones on the map have a comma after "Scout" (`unitButtonsOnMap.ts`).
- [x] **13.1 The red mark** (small). Point 7. On every Inhospitable tile with own units, reachable by keyboard, with its explanation; at any zoom where the board can be read.
  - **Done (2026-12-31).** Every tile of `own.eventHints.onInhospitable` has the red mark, in other players' turns and with nothing selected too, and says what happens there when it is pointed at or reached by keyboard (`GameScreenEventHints.test.tsx`, Q240). The new `eventHints.spec.ts` measures at every zoom that the mark covers
    no Move label and is at least 24 px; it passes at all three sizes. `mapActions`, `eventSpots`, `tileNames` and `clickTargets` pass at 1280x720.
    `check-time` 3.94 of 5 minutes, `game-screen-code` 444 of 600 KB, `initial-download` 171 of 200 KB.
  - **For 13.2:** `EventExplanation.tsx` is the explanation box, with its heading in the colour of the event it is given; `explanationSideOf.ts` decides where it opens. Its parent needs a `z-index` while it is shown, or the labels lie over it (`InhospitableMark.module.css`). `coveredLabels.ts` finds labels that cover each other, for `eventHints.spec.ts`.
- [x] **13.2 "Move (free)", "Forage +1", "Hunt +1"** (large). Point 7. A painted label for each event colour (`art/`, beside `label-action.webp`), the explanation box, the longer labels at every zoom. `eventSpots.spec.ts`.
  - **Ticked (2027-01-01):** the `npm run check` job is green on GitHub (run 53052360428). See F1 and F2 under Finish for the browser tests.
  - **Built and committed (2027-01-01), not ticked off: the full check is red** on one test that is not about this item (port 2049, under Waiting for the owner). When that test passes, run `npm run check` and tick this off.
    In that check every step before the tests passed, and 858 of 859 engine tests. Run by themselves after it: all 1358 other tests and `npm run size` pass. The coverage threshold was not reached by a run; `src/rules/` is unchanged.
  - **What it does:** free moves say "Move (free)", and the unit's buttons on a Plenty tile "Forage +1" and "Hunt +1", each in the event's colour and with its explanation (`GameScreenEventHints.test.tsx`, Q241). A second test in `eventHints.spec.ts` measures at every zoom that they cover neither each other nor a red mark.
    `eventHints`, `mapActions`, `chooseOnMap`, `scoutOnMap` and `clickTargets` pass at all three sizes; `eventSpots`, `tileNames`, `actOnMap`, `unitActions`, `turnFlow`, `greyedOutButtons` and `firstPath` at 1280x720 only. `game-screen-code` 446 of 600 KB, `initial-download` 171 of 200 KB. The failed check stopped after 2.6 minutes, so there is no new `check-time`.
  - **Tests changed:** `chooseOnMap.spec.ts` expected "Move" on a tile that its own Easy going card makes free, and now expects "Move (free)". `clickTargets.spec.ts` failed on some random maps since 13.1, when a red mark was there too; it now looks for the event spot only.
  - **For later items:** `MapLabel.tsx` is the one part for labels on the map, with an optional explanation (`EventHint.ts`); `useExplanation.ts` shows and hides an explanation. In tests a red mark's name begins "Inhospitable:", the event spot's "Inhospitable" without the colon.
- [x] **15.1 The upkeep button and the stripes** (large). Point 8; UI2.6. `TrackMeters.tsx`, `trackMetersOf.ts`, `trackBoxesOf.ts` (loses 2 boxes), own and other boards, longest total on the button at the 3 sizes. The stripes also need words for a screen reader. No stripes: Q213.16.
  - **Ticked (2027-01-01):** the `npm run check` job is green on GitHub (run 53052360428). See F1 and F2 under Finish for the browser tests.
  - **Built and committed (2027-01-01), not ticked off: built; full check waits for port 2049** (under Waiting for the owner), the only test that fails. When it passes, run `npm run check` and tick this off.
    In that check every step before the tests passed, and 858 of 859 engine tests. Run by themselves after it: all 1366 other tests and `npm run size` pass. The coverage threshold was not reached by a run; `src/rules/` is unchanged.
  - **What it does:** "Upkeep (level X)" with the total stands under the Health bar in place of the 2 boxes, on every tribe's board, and the bars have the stripes, the loss and the warning (`GameScreenUpkeep.test.tsx`, Q242). The new `upkeep.spec.ts` measures bars and button with the longest total;
    it passes at all three sizes, as do `statsPanel` and `tribeBoards`. `clickTargets`, `endOfMatch`, `closeVoteAndLeaving`, `fullRoom`, `discoveryCards`, `tileNames`, `unitActions` and `greyedOutButtons` pass at 1280x720 only. `game-screen-code` 446 of 600 KB, `initial-download` 172 of 200 KB. The failed check stopped after 2.85 minutes, so there is no new `check-time`.
  - **Test changed:** `tribeBoards.spec.ts` lists every button on another tribe's board, which now begins with the upkeep button.
  - **For 15.2:** the button already opens `UpkeepWindow.tsx` (the game window "upkeep"), which knows the tribe shown and so far has only the first two sentences, for the own and for another tribe. The sum, the trail, the small line and the tables are still to come; `upkeepTotalText.ts` writes a total.
- [x] **15.2 The Upkeep window** (large). Point 8. The trail's costs come from `UPKEEP_COSTS.ts`, which is in `src/rules/`: the client cannot import it, so it moves to `src/shared/` like `FOOD_PER_UNIT.ts`. Below 0 and above 16; another tribe's texts.
  - **Ticked (2027-01-01):** the `npm run check` job is green on GitHub (run 53052360428). See F1 and F2 under Finish for the browser tests.
  - **Built and committed (2027-01-01), not ticked off: built; full check waits for port 2049** (under Waiting for the owner), the only test that fails. When it passes, run `npm run check` and tick this off, with 13.2 and 15.1.
    In that check every step before the tests passed, and 858 of 859 engine tests. Run by themselves after it: all 1377 other tests and `npm run size` pass, and the coverage threshold is met (93.38% branches, without the tests in `tools/check`).
  - **What it does:** `UpkeepWindow.tsx` with the sum (`UpkeepSumLine.tsx`), the trail (`UpkeepTrail.tsx`), the small line and the 2 tables (`UpkeepTable.tsx`), for the own tribe and for another. How much each part counts for is now one list, `src/shared/UPKEEP_PER_PART.ts`, which the rules and the window both use;
    `UPKEEP_COSTS.ts` and `UPKEEP_LEVEL_BOUNDS.ts` moved to `src/shared/` too. A test compares every line of the tables and the trail with TB7.1 and TB7.4 in the spec, so a change to those rules fails it until the texts are looked at again. Differs from the picture: Q243.
  - **Measured:** `upkeep.spec.ts` passes at all three sizes, at the start, at level 15, at -2, at 16 with 21 added up, and for another tribe, with no scrolling and the sum on one line. `eventSpots`, `traditions` and `statsPanel` pass at 1280x720 only. `game-screen-code` 449 of 600 KB, `initial-download` 174 of 200 KB.
  - **For later items:** `GameDialog` puts the icon before a stat in a window's title. The trail's "Opportunity" is a few px wider than its column, which is why the test does not look for wide parts there.
- [x] **17 The rulebook page once more** (small). Compare it with the spec; publish again only if it changed, with the owner's go-ahead for the phase.
  - **Done (2027-01-01).** Unchanged since version `1798654630-97c9`: `npm run rulebook` says the published page matches (`index.html` 21738d7e...), and `harness:check` has 0 problems. Nothing was published.

**For the deployer:** follow "Deploying" in `docs/plan/README.md`.

### Finish

Weekly usage at the start: 53 % (shown in a 2x week). At the end: 89 % shown. This week allows twice the usual usage, so the 36 points count as 72 in the statistics (106 → 178).

For the finisher, besides `phase-helpers.md`: tick off the 10 points of the note here, put every sketched part beside its approved picture, and play one match saved by the live version (9) on the branch's code.

**Stopped (2027-01-01), at the owner's word, in the finisher's run.**

Done so far:
- Item 17: nothing to publish.
- Locally: every step of `npm run check` before the tests, 858 engine tests (all but the port test) with the coverage threshold met (93.38% branches), 1377 other tests, `npm run size` (initial download 174 of 200 KB, game screen code 449 of 600 KB) and `npm run harness:phase-end` pass.
- GitHub run 53052360428 (on the commit of item 17): `check` green, both 2560x1440 browser jobs green, the other 4 browser jobs red (F1, F2).
- Screenshots: all of 1280x720 made again (98 browser tests pass) and committed. 1920x1080 only in part and 2560x1440 not at all; those are not committed.
- Sketches beside the screenshots at 1280x720: points 5, 6, 7, 8 and 10 match their approved pictures, apart from what Q233.2, Q241, Q242 and Q243 record. At that size "Hunt +1" stands under "Forage +1", over the unit (Q241.1).
- No spec file or scenario says "tech". The only movement added in the client's styles and scripts (the list's entries sliding aside) is off with `prefers-reduced-motion`.

Next:
- ~~A fixer for F1 and F2.~~ Done, see the findings.
- ~~The 1920x1080 and 2560x1440 screenshots, and point 3's picture beside `3-map-buttons/approved.png` at 1920x1080.~~ Done (2027-01-01), see below.
- ~~One match saved by the live version (9) played on this branch.~~ Done, see below.
- ~~Tick off the note's 10 points, and `docs/enforcement.md`.~~ Done, see below.
- ~~The full local `npm run check` and its time.~~ Done by the fixer (2027-01-01): green 3 times, in 4.09, 4.21 and 4.18 minutes (`check-time`, limit 5 minutes).

**Finished (2027-01-01).** No new findings.

- Screenshots: every browser test ran on this computer at all three sizes (98 at each, all passing), and the screenshots are committed. `unitActions.spec.ts/forage-refused-1280x720.webp` is the one file of the stopped run that was not made again: its test takes it only on an island where no unit can forage.
- Sketches beside the 1920x1080 screenshots: points 3, 5, 6, 7, 8 and 10 match their approved pictures, apart from what Q233.2, Q241, Q242 and Q243 record. Point 3: "Forage" and "Hunt" stand 46 px left and right of the tile's middle above the unit, and "Scout" in the middle of each undiscovered tile.
- A match saved by version 9 (made on `origin/master`), then played on this branch: it loaded for both players, with the list "Your tribe" numbered. Played from round 3 to past round 24: reordering the list, moving, the Upkeep window, a scouting with the button on the map including the second tile and "Stay", foraging with the button on the map, and ending turns. No intent was rejected and neither page reported an error. "Hunt" was never possible in that match, so it was not clicked there.

The note's 10 points (`docs/feedback-notes/2026.12.30 - ready.txt`):

- [x] 1. Discover costs 1 Idea and 1 Action and learns 1 discovery (D5.2 and its scenarios; the Discoveries window says so).
- [x] 2. "Discovery" in place of "tech": no spec file or scenario says it, every screen the browser tests check is searched for the word, and the published rulebook matches the repository.
- [x] 3. "Forage", "Hunt" and "Scout" on the map, "Move" and "Stay".
- [x] 4. Buttons that cannot be used are greyed out and say why.
- [x] 5. The 3 events open the Events window.
- [x] 6. One ordered list "Your tribe", which the turn goes through.
- [x] 7. The red mark, "Move (free)", and Plenty's "+1" on "Forage" and "Hunt".
- [x] 8. "Upkeep (level X)", the stripes on Food and Health, and the Upkeep window.
- [x] 9. The map stops at its edge.
- [x] 10. "Your board" and another tribe's board show the player's colour.

**Findings**

- **F1** (GitHub only, 1280x720 and 1920x1080): `e2e/mapActions.spec.ts`, both tests (lines 69 and 127): "Forage: Human in Wetlands covers Move: Wetlands with tubers" at some zoom (line 62). Passes on this computer at 1280x720, and both 2560x1440 jobs pass.
  - **fixed:** Chrome on Linux rounds the width of every letter to whole pixels, so "Forage" was 49 px wide there and 46 px on Windows, where only 1.5 px were free; it lay 0.1 to 0.2 px over the next label. The map's labels now ask for exact letter widths (`text-rendering: geometricPrecision` in `TileButtons.module.css`, Q244.1). The tests are unchanged.
- **F2** (GitHub only, 1280x720 and 1920x1080): `e2e/eventHints.spec.ts` line 129, "nor the red mark of the tile at the left": "Forage +1: Human in Forest covers Inhospitable: Leader in Tundra" (line 122). Passes on this computer at 1280x720.
  - **fixed:** the same cause and the same fix as F1.
- **F3** (run 53114959132, 1280x720 and 2560x1440): `e2e/discoveryCards.spec.ts` line 30 waited 3 minutes for "Use: ". The test took the first label on the map for the ability's tile, but since item 11 that can be a "Move" label of the selected unit; the ability needed no tile.
  - **fixed:** the test looks only for the ability's own label, "Use this" (`e2e/useAnAbility.ts`).
- **F4** (run 53114959132, 1280x720): `e2e/turnFlow.spec.ts`, "a unit scouts by keyboard", found no "Scout" on the map. On some islands the match opens so far out that labels have no words, and there Scout is hidden on purpose (Q213.9).
  - **fixed:** the test zooms in with the keyboard until "Scout" shows; tried from a view 4 steps further out.
- **F5** (runs 53114959132 and 53118401759, also when run again): the job `1920x1080, 2/2` was cut off at its 20 minutes, with every test that ran passing.
  - **fixed:** every size runs in 3 jobs in place of 2 (Q244.2, a protected file). The slowest job now takes 15.2 minutes.

**GitHub's check on the fixes:** run 53123304687 (commit b049742a) is green: `check` and all 9 browser jobs.

The drafts for the match saved by version 9 (`v9-specs`) and the failure traces of run 53052360428 (`gh-art`) are kept in `node_modules/.cache/phase-19-drafts/`, only on this computer.

- **F6** (run 53139463084 on the report's commit, 2560x1440, job 3/3; the other 9 jobs are green): `e2e/turnFlow.spec.ts` line 170, "ending the turn clears the selection": the other player never saw "Your turn" (`e2e/endTurn.ts` line 8). The page in the trace folder shows "Bob-gvi866's Health reached 0: Bob-gvi866 is choosing a unit to lose." The game did what the rules say; the test assumes the turn always passes at once, which depends on the random island. Item 12.1 made the other test of this file choose a unit; `endTurn.ts` and this test do not. Not run again, since it is not a time-out.
  - **fixed:** `e2e/endTurn.ts` now chooses a unit to lose when the game asks for one, and still expects the next player's "Your turn"; `endTurnLosingAUnitIfAsked.ts` did the same and is gone. Shown on real matches where the test's own moves take Health to 0 (about 7 in 100 islands): the old helper failed 4 of 4, the new one passed 7 of 7.
  - **Looked for the same kind of assumption** in the other browser tests of this phase that play on a random island. On 5000 islands in the engine: no other test's turns take Health to 0, every new tribe has a unit that can move and one to scout with, the last of the tribe is never the one selected first, and foraging and "no move left" go as the tests expect. On 120 islands in a browser (40 at each size): no tile that the tests click is covered, no click target is too small, and "Scout" shows after at most one zoom step. Nothing else needed a fix.
  - `npm run check` is green in 4.53 minutes. An earlier run passed every step but took 5.47 of 5 minutes; the commit before the fix also went over, 5.3 minutes, in the same half hour, while a browser on this computer used about one processor core.
- **F7** (run 53148031292 on commit bb171073, job `check`, failed, and failed again when run again): `tools/harness/runProjectHarness.test.ts` passed its limit of 540 seconds (`vitest.harness.config.ts`), and `npm run check` took 9.29 and 9.36 minutes. GitHub runs it with the phase-end counts (`KIT_HARNESS_RUN` in `check.yml`). The same test took 334 seconds in run 53123304687 and 404 in run 53139463084 (`check` 7.07 and 8.17 minutes, job cut off at 20). Since run 53139463084 only browser tests and documents changed. Whether GitHub's computers were slower or the run is now at its limit is not known: the log prints no time per part. All 9 browser jobs passed on this commit, one of them on the second run: `e2e/mapView.spec.ts` line 186, "the map stops at its edge, also after the window has changed its size", at 2560x1440 failed once ("an arrow key in the smaller window leaves the map", 2341 pixels differ, under 20 expected) and passed when run again.
  - Stopped (2027-01-01): done so far: only reading (this file, Q232, `findStepProblems.ts`, `simulateInParallel.ts`); nothing measured, run or changed, and no cause found. That the check of R2 is the first rise stays a suspicion.
    Next: time each part of the harness run with the phase-end counts, nothing beside it, with and without the offer check of every step (00f1ef7a); then make the costly checks cheaper, and print the time of each part in the log if that is a small change. Seen in reading, not measured: `simulateInParallel.ts` starts one worker for every 2 threads, so a computer with few threads plays few matches at once. Uncommitted changes: no.
  - **fixed, confirmed by the branch check** (run 53172739380 on commit 44915984, green on the first attempt): in the job `harness` the simulation took 415 seconds and the `runProjectHarness` test 419 of 540; the job `harness` took 8.4 minutes, `check` 6.6 and the slowest browser job (2560x1440, 2/3) 13.6 of 20.
  - **fixed:** measured alone with the phase-end counts, the simulator took 337 of 381 seconds; its time is spread over the checks after each step, with no single cause. The same checks now cost less: the simulator alone 278 seconds, the harness run 317 (381 before), with exactly the same results of all matches, and `npm run check` 4.1 minutes (4.38). That is 17 % less, not enough room by itself, so on GitHub the phase-end run also gets a job of its own, away from the steps it shared a computer with. No count, check or limit changed (Q246).
    For the releaser: what this gives on GitHub is not measured, since nothing was pushed. Read "The simulation took … seconds." in the log of the new job `harness`, and the job's time against the limit of 540 seconds. If the room is still small, Q246.2 names the next step.
- **F8** (run 53148031292, 2560x1440, job 2/3, once, green when run again): `e2e/mapView.spec.ts` line 186, described under F7: 2341 pixels differed where under 20 are expected. Either the test looks too early or the map can really move past its edge after the window changes its size (note point 9, UI2.2); not known which.
  - Stopped (2027-01-01): not begun; nothing reproduced, and still not known whether the game or the test is wrong. Next: repeat the test at 2560x1440 with a slowed processor before changing anything. Uncommitted changes: no.
  - **fixed:** the test was wrong; the map does not pass its edge. The two pictures in the failed run's trace differ only in the focus ring around a "Scout" button in the middle of the window: the drag began on it, and the arrow key made the ring show. Reproduced on this computer (2698 pixels; 0 once the focus is dropped). The test now drops the focus after its drags; it passed 3 times at each size. The map's limit itself also held in 800 random cases worked out for the two smaller sizes (Q246.5).

**Phase review (2027-01-01): ready after small fixes, no blocker.**

- **R1** (should fix): the grey "Attack" button says "There is no enemy unit next to this one." beside some enemies. `checkOfAttempts.ts` turns every refusal except `strength_too_low` and `cannot_pay` into `no_target` (`attackChecksOf.ts`, `UNIT_ACTION_REASON_TEXTS.ts:16`). Confirmed with the engine: a Warrior beside an enemy in its own settlement (`findConquestRejection` gives `invalid_choice`; the two settlement buttons show beside it, so the panel contradicts itself), and beside an enemy on an Inhospitable tile (it cannot be entered, C2.1). From reading, the same for a tile this unit cannot enter, such as Waterbody or Mountain straight from another one. Breaks the note's point 4, UI2.12 and Q221.1. Fix: a separate true reason for each case, or at least a text that is always true; a scenario for each. `GameScreenUnavailableActions.test.tsx:97` feeds in a made-up check, and the only "no target" scenario for Attack has no enemy nearby.
  - **fixed:** Attack now gives a reason of its own for an enemy that is too strong, one on a tile the unit cannot enter, and one in a settlement; the settlement's buttons also say when its tile cannot be entered. UI2.12 says so, with 6 scenarios (phase 19) and a test of the sentences. The message keeps its shape, so `PROTOCOL_VERSION` stays (Q245.1). UI2.12 is not on the rulebook page, so nothing is to be published.
- **R2** (should fix): the invariant `offered-actions-are-legal` is checked on every 4th step only (`tools/simulator/findOutcomeProblems.ts:17`, `STEPS_PER_OFFER_CHECK`), and only for the player whose turn it is. Q222.5 records the sampling, but neither the approval list nor the invariant's text says it, and the constant is not in `SIMULATION_COUNTS.ts` (MP-08, WF-04, WF-19). Fix: check every step if `check-time` allows; otherwise an approval line, the invariant's text, and the constant moved.
  - **fixed:** the check runs after every step that changes the match, for every player whose time has not run out, and the constant is gone; the invariant's text says so. No problem was found, also at the phase-end counts. The simulator alone takes 71 seconds (56 before) and `check-time` is 4.38 of 5 minutes (4.09 to 4.21 before) (Q245.2).
- **R3** (should fix): recorded decisions missing under For the owner's approval (WF-19). Visible to a player or in stored matches: Q215.3, Q223.4, Q227.4, Q235.3, Q235.5, Q236.4, one line each. Technical: Q214.1, Q214.7, Q214.10, Q215.1, Q216.5, Q217.2, Q221.4, Q221.5, Q222.4, Q223.1, Q223.2, Q224.2, Q224.3, Q224.4, Q228.6, Q228.7, in one combined line, and Q232.1 (the engine reads card effects ahead) in its own.
  - **fixed:** every decision named here has its line, the technical ones together under "How it is built". Compared once more from Q213 to Q245: nothing else was missing.
- **R4** (suggestion): two approval lines leave out what the owner would notice most. Q241.1: "Hunt +1" under "Forage +1" then lies over the unit and its board, while the note's point 3 says the buttons cover neither; it shows in the opening view at 1280x720. Q213.9: some islands already open so far out that Forage, Hunt and Scout are hidden until the player zooms in (F4), and the opening view widens as the discovered land spreads (`openingCameraOf.ts`).
  - **fixed:** both lines now say what the owner sees, and where.
- **R5** (suggestion): a change of order waits only for an earlier change of order (Q235.3), not for a Forage or Move still on its way, so the server can refuse it as based on an old version and the entry jumps back with "The game had moved on." (`useMovedEntry.ts` `canSend`, `handleActionMessage.ts`; UI2.7 "at any time"). From reading, not reproduced. Fix: hold the order while any action is pending.
  - **fixed:** reproduced in `TribeListOrder.test.tsx`: an order changed while another action waited was sent at once, with the old version. It now waits for the view that answers any action, also when that action is refused as stale (Q245.3).

Not reviewed: the bots, most of `tools/harness/`, the tally and hostile-step parts of `tools/simulator/`, most unit tests, the CSS except the meters, the event pictures, the approved pictures side by side, most scenario files, the map's limit in a browser.

#### Helper log

| Job | Minutes | Tokens | Tool calls | Result |
|---|---|---|---|---|
| Planner | 5.2 | 265 k | 38 | done |
| Starter | 4.8 | 265 k | 35 | done |
| Builder 1.1 | 9.4 | 211 k | 38 | done |
| Builder 1.2 | 11.5 | 287 k | 41 | done |
| Builder 2.1 | 62.5 | 292 k | 71 | done |
| Builder 2.2 | 8.9 | 148 k | 19 | done |
| Builder 3.1 | 16.8 | 153 k | 29 | done |
| Builder 3.2 | 6.4 | 136 k | 20 | done |
| Builder 4.1 | 22.2 | 267 k | 39 | done |
| Builder 4.2 | 42.5 | 339 k | 64 | done |
| Builder 5.1 | 27.8 | 285 k | 55 | done |
| Builder 5.2 | 19.9 | 288 k | 37 | done |
| Builder 6.1 | 13.1 | 153 k | 27 | done |
| Builder 6.2 | 20.5 | 236 k | 36 | done |
| Builder 7 | 16.8 | 177 k | 25 | done |
| Builder 8.1 | 27.0 | 308 k | 52 | done |
| Builder 8.2 | 59.7 | 222 k | 63 | done |
| Builder 9.1 | 25.8 | 188 k | 27 | done |
| Builder 9.2 | 25.8 | 170 k | 33 | done |
| Builder 16 and 14.1 | 50.4 | 219 k | 59 | partial: 14.1 waits for a check within its time |
| Fixer, check time and 14.1 | 115.8 | 366 k | 96 | done |
| Builder 14.2 | 14.5 | 181 k | 33 | done |
| Builder 10.1 | 37.0 | 246 k | 55 | done |
| Builder 10.2 | 27.3 | 254 k | 45 | done |
| Builder 11.1 | 12.2 | 258 k | 33 | stopped by the owner: built, browser tests and full check still to run |
| Builder 11.1, the rest | 18.2 | 96 k | 16 | done |
| Builder 11.2 | 55.2 | 285 k | 73 | done |
| Builder 12.1 | 54.8 | 339 k | 76 | done |
| Builder 12.2 and 13.1 | 50.1 | 260 k | 56 | done |
| Builder 13.2 | 22.0 | 170 k | 39 | blocked: built; the full check waits for port 2049 |
| Builder 15.1 | 24.0 | 195 k | 39 | built; the full check waits for port 2049 |
| Builder 15.2 | 25.6 | 220 k | 43 | built; the full check waits for port 2049 |
| Builder 17 and finisher | 38.2 | 212 k | 88 | stopped by the owner: 17 done; findings F1 and F2; the rest under Finish |
| Fixer, F1 to F5 | 108.7 | 213 k | 79 | done |
| Finisher, the rest | 84.5 | 228 k | 119 | done: no new findings |
| Phase reviewer | 4.5 | 335 k | 48 | done: R1 to R5, no blocker |
| Fixer, R1 to R5 | 37.1 | 242 k | 53 | done; the phase-end run is left to the releaser |
| Releaser | 30.0 | 131 k | 33 | partial: report written; the branch check found F6 |
| Fixer, F6 | 54.6 | 257 k | 78 | done |
| Releaser, second run | 33.2 | 98 k | 28 | partial: the branch check found F7 and F8 |
| Fixer, F7 and F8 | 0.5 | 96 k | 8 | stopped by the owner before measuring; both findings open |
| Fixer, F7 and F8, again | 108.4 | 306 k | 91 | done; the time on GitHub is for the branch check to show |
| Releaser, third run | 15.0 | 84 k | 18 | done: the branch check is green, all 11 jobs at the first try |
| Deployer | 5.9 | 106 k | 18 | done: live; no match played on the live site |

## Report

2027-01-02. Status: **done**: approved, merged (5cdf1200) and deployed (Deploy run 53206936198, all jobs that had to run succeeded, the site reopened). On the live site the new texts are in the bundle and the site is open. No match was played there: creating a room asks for a human check, which the deployer does not answer, so playing a turn with the new map buttons is left to you. The text below was written before the deploy.

### What was built

All 10 points of the note:

1. Discovering costs 1 Idea and 1 Action and teaches 1 discovery.
2. Every text a player reads says "discovery" instead of "tech".
3. "Forage", "Hunt" and "Scout" are buttons on the map, and moving says "Move" and "Stay".
4. A button that cannot be used is grey and says why.
5. The 3 events at the top open a window that explains them, with larger pictures.
6. "Your tribe" is one numbered list that you can reorder, and your turn goes through your units in that order.
7. Units on an Inhospitable tile have a red mark, free moves say "Move (free)", and Plenty adds "+1" to "Forage" and "Hunt".
8. "Upkeep (level X)" stands under Health, the Food and Health bars show what the end of the turn will take, and a window explains the level.
9. The map stops at its edge.
10. Your board, and every other tribe's board, shows the player's colour.

### What to try

A turn: the first unit is selected, forage and scout with one click on the map, and the next unit follows. Drag a unit to another place in "Your tribe". Point at a grey button. Click an event at the top, and "Upkeep (level X)" under Health. Stand on an Inhospitable tile, and beside an Easy going one. Drag the map to its edge. Learn one discovery with one Idea.

### Differences from the note, the pictures and the plan

Each has its line under **For the owner's approval**.

- When both "Forage +1" and "Hunt +1" show, "Hunt +1" stands under "Forage +1", over the unit. The note says the buttons cover neither the unit nor its board. You see this in the opening view at 1280x720.
- When the map is zoomed far out, as some islands already are when a match opens, "Forage", "Hunt" and "Scout" are not on the map until you zoom in. They are still in the tile's panel and the bottom bar.
- The card with the scouting steps can cover a tile at the top edge of the map.
- Small differences from the approved pictures in the Events window and the Upkeep window.
- The browser tests on GitHub run in 3 groups per screen size instead of 2, because one group ran out of time. This is a change to a protected file.
- On GitHub, the long run of all checks at the end of a phase has a job of its own, because beside the other checks it ran out of time (F7). The same checks run, with the same limits, and a deploy waits for both jobs. This is a change to a protected file.
- The rules engine and the simulator that plays test matches now do less work for the same results, so that the checks are faster. Nothing changes in the game.
- The rulebook page was published again once, with your go-ahead, and already shows the new rules and words although the live game does not have them yet.

Matches and saved games from the live version go on after the deploy. This is the one decision that is **hard to undo**: they can no longer be replayed from the beginning to look into a fault, and the older version of the site could not open them again. A match saved by the live version was played on the new code for more than 20 rounds without a rejected action or an error ("Hunt" was never possible in it, so it was not tried there).

### Checks

- `npm run check` on the finished code, after the fixes of F7 and F8: green, in 4.1 of 5 minutes (`check-time`). Earlier in the phase, 2 runs on this computer took 5.3 and 5.47 minutes while another program used about one processor core.
- The phase-end run of all checks (`npm run harness:phase-end`) on the finished code: green, in 317 seconds (381 before F7). All 1006 scenarios passed in the last run that counted them. A simulated match takes at most 281 of 400 rounds, and the server uses 3.23 of 10 ms for an action.
- The first screen loads 174 of 200 KB, the game screen 449 of 600 KB.
- GitHub's check on this report's commit is the one the deploy relies on. The first one failed on F6, the second on F7 and F8.

### How it went

You stopped the first finisher, the helper that runs the final checks. By then it had compared the rulebook page, run the checks on this computer and on GitHub, made the screenshots at 1280x720 and found F1 and F2. A later finisher did the rest and found nothing new.

Findings of the final checks, all fixed:

| Finding | What was wrong | What happened |
|---|---|---|
| F1, F2 | On GitHub's computers 2 labels on the map overlapped by a fraction of a pixel | The labels now measure their letters exactly |
| F3 | A browser test clicked the wrong label | The test looks for the right one |
| F4 | A browser test found no "Scout" on islands that open zoomed far out | The test zooms in first |
| F5 | One group of browser tests ran out of time on GitHub | 3 groups per screen size instead of 2 |
| F6 | A browser test stopped when a random island made a tribe lose a unit at the end of a turn, which the rules allow | The test now chooses the unit to lose. The other browser tests were checked for the same and need no fix |
| F7 | On GitHub the long run of all checks passed its limit of 9 minutes | The checks now cost less work, and this run has a job of its own |
| F8 | A browser test at 2560x1440 once took a ring around a button for a map that had moved past its edge | The test was wrong, the map stops at its edge; the test is corrected |

Findings of the review (ready after small fixes, nothing that blocks), all fixed:

| Finding | What was wrong | What happened |
|---|---|---|
| R1 | The grey "Attack" button could say there was no enemy beside you when there was one | It now gives the true reason in each case |
| R2 | A check that offered actions really work ran only now and then | It runs after every step, for every player; it found no fault |
| R3 | Some decisions had no line for your approval | The lines are added |
| R4 | 2 approval lines left out what you would notice most | Both now say what you see |
| R5 | Reordering your tribe while another action was still being sent could jump back | The new order now waits for the answer |

### What the review did not look at

The bots; most of the test tools in `tools/harness/`; the counting and hostile-move parts of the simulator; most unit tests; the style files except the meters; the event pictures; the approved pictures side by side; most scenario files; and the map's edge in a browser. The finishers did compare the screenshots with the approved pictures. The browser tests of the screens changed by the R fixes were run on this computer at 1280x720 only; GitHub's check runs all 3 sizes.
