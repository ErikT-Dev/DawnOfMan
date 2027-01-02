# Screens

What the screens show and do. How they look is in the designs; where a design and this file
disagree, this file wins.

## 1. Screen sizes

- **UI1.1** The site is for desktop browsers with mouse and keyboard. It is fully usable from
  1280×720 up to 2560×1440 pixels, without horizontal scrolling.
- **UI1.2** In a browser window under 1280 pixels wide, every page shows only a message asking
  for a larger screen.
- **UI1.3** The game screen is laid out for 1920×1080. On a larger screen the whole screen scales up
  evenly, and the map gets the extra room. On a smaller screen the side panels get narrower, the map
  gets less room, and panel contents that no longer fit scroll inside their panel; the top and
  bottom bars always show whole. The bottom bar keeps its height: the list "Your tribe" in it takes
  at most 2 lines (UI2.7). With 4 tribes or on a small screen the tribes panel scrolls, so that the
  place below it (UI2.10) keeps enough height.
- **UI1.4** Everything a player clicks is at least 24×24 pixels.

## 2. The game screen

- **UI2.1** The approved design of the game screen is the "Dawn of Man game screen" design
  (decisions D11, D12). It gives the layout and the parts. The look of every screen comes from the
  owner's approved pictures of 2026-12-28 (decision D17). **Differences from the design.** Where
  this file wins over the design:
  - The rules open from the game menu (UI2.10); the top bar has no Rules link of its own
    (Q103.4).
  - Each Learning says where it came from on a line below it, not in a tooltip (UI2.6, Q102.3).
  - A hex board's numbers are what foraging gives the player now, the Leader's and settlements'
    Food bonus included, green where better than printed (UI2.2, Q109.2).
  - A selected settlement has no action buttons: the rules give a settlement no action of its own
    (Q109.1).
  - The stats panel shows the tribe chosen in the tribes panel (UI2.6, Q102.1).
  - The bottom bar's units and settlements are one list of smaller buttons, "Your tribe" (UI2.7).

  Deviations from the design, kept on purpose:
  - Every action taken from the selected hex, Attack, Create and Trade included, is a button in the
    selected hex panel; the bottom bar holds the selected piece, the player's units and settlements
    to select ("Your tribe") and Scout (Q101.1, Q109.1). Forage, Hunt and Scout are also on the map
    (UI2.2). An action that needs another tile then has it chosen on the map (UI2.2, Q151.8).
  - Action buttons name the action without a cost line below it (Q111.1), apart from the board
    actions and spending experience (UI2.6), stealing a card (UI2.8) and Health that pays for
    missing Food (UI2.11).
  - The bottom bar's "Selected" summary is one line: the piece, its hex, and whether it is tapped
    or new (Q111.1). With nothing selected it is not there.
  - The Traditions button carries no count (Q111.1).
  - The top bar's menu button reads "Menu" (Q103.4, Q111.1).
  - The top bar shows the time as three labelled times, "Turn ends in", "Free time" and "Time
    bank" (Q129.1, Q150.31).
  - The map zooms in up to 4 times the view of the whole map's area (Q100.1). It has two
    buttons, + and −, one above the other in its bottom right corner (UI2.2).
  - The design has no room chat (UI2.10). It opens in the place under the tribes panel.
  - The design has no end of the match (UI3.1). The game screen stays, with the map, the boards and
    the chat. A card at the top of the stats panel shows the winners, the players in the room and
    those who left it, the rematch (RM4.3) and "Leave room". At its top is a painted city with a
    Leader and Warriors in the winner's colour, also when the winner has no city in the match.
    Winners who share the win have a city each, side by side. When nobody is left, there is no such
    picture. A rematch question also shows inside
    an open window (Discoveries, Traditions, the menu). The top bar says that the match is over,
    and the tribes panel marks the winners (Q148.29). A button "Match record" on the card opens the
    record of the match (HI1) in a window over the game screen, when the match has one (Q150.29).
  - The design has no daily limits (RM7). An action refused at the 2,000 of the day shows a message
    in the stats panel that says what the player can still do: end the turn and answer the choices
    of the game. The panel scrolls to the reason for every refused action (Q150.29).
  - The design has no close vote and no leaving (UI2.10). "Close match" and "Leave match" are in the
    game menu; leaving asks first. An open vote is a card at the top of the stats panel, or inside an
    open window: who called it, how many of the players asked said yes, the seconds left, and yes
    and no for a player who still has to answer (SV1.5). A player who left sees a card there that
    says so, with "Back to lobby", and the chat opens beside it (SV4.6). A tribe that has left has a
    dimmed card with a broken, worn line, marked "Left" in the tribes panel (UI2.4). The end-of-match
    card says when the winner is the last player left, or when nobody is left (Q149.23).
  - In the tribes panel a click on a player's name opens their match history (HI2.3). A small button
    "Board" on each tribe's card shows that tribe in the stats panel (UI2.6, Q150.26).
  - In the Traditions window, Choose home terrain closes the window and has the player choose the
    tile on the map (UI2.2). The window names the home terrain once it is chosen (Q150.33).
  - In the Discoveries window the player chooses 1 discovery, on any card they hold (D5.2), and the
    Discover button of that card learns it. Every discovery on a card has its picture, and says when
    it is mastered and which option was chosen. The buttons for mastering (A2) stand between the
    cards held and the complete cards, and the resource to give up for a card's bonus is chosen
    above the card row (Q94.7, Q150.33).
  - The numbers on the map's hex boards are in the system's sans-serif font (Q99.1).
  - The stats panel has the order of UI2.6, and no word in it is cut at any screen size. Strength
    and experience are buttons there that open a window each.
  - In a match every panel and window is a slab of dark slate with a chipped edge, not
    see-through. The boxes in it are dark, sooty patches with worn edges, and the tribe whose turn
    it is has a rough golden line around it and its tribe's colour as its background (UI2.4). The
    map's undiscovered part, its event tiles and the icons are those of UI2.2 and UI2.9.
  - On the whole site, buttons are pieces of dark tanned hide with uneven edges, and the most
    important button of a place, such as "End turn", is bright ochre. Discoveries and End
    turn change colour to say that there is something to use, or that the turn is done (UI2.7). Text
    fields have worn edges. A button looks different under the mouse, pressed, with the keyboard
    focus and when it cannot be used.
  - On the whole site, the title, headings and the words on buttons are in the hand-painted font of
    the original board game (D16). All other text keeps the plain font: labels, descriptions, costs
    and amounts, chat and usernames, and buttons that name a unit, a settlement or a tile, or that
    offer a resource or an effect to choose. So do the gold, pale and dark labels on the map's
    tiles, such as "Move", "Move (free)" and "Stay" (Q194.2), and the buttons "All ages" and "Age 0"
    to "Age 6" on the rules page (Q210.9). A number that is part of a heading is painted with it
    ("Round 14"). A character the painted font does not have still shows, in another font.
- **UI2.2** **The map** fills the screen behind the panels. The player zooms in and out with the
  + and − buttons and the mouse wheel, and moves it by dragging or with the arrow keys, except
  while typing, choosing from a list or in an open window. A match opens zoomed in on the player's
  own units and settlements and the discovered tiles around them, near enough to read the boards.
  Zoomed out, the whole map's area fits: a fixed hexagon around the island, which has the same shape
  and size in every match.
  - **The map stays in view.** It stops at its edge, so that at most about 10% of the screen shows
    the fog outside the map's area; only towards the 6 corners it is as much more as the outermost
    tile needs to be seen whole. The part of the screen counted here is the part between the panels.
    The limit comes only from the map's area, which is the same in every match, so it tells nothing
    about the island. Dragging further does nothing. Dragged at an angle to the edge, the map still
    moves along it, but never another way than the drag goes. The limit holds for dragging, the
    arrow keys, zooming, the opening view, a change of the window's size and every time the game
    moves the map. Zoomed out so far that more of the outside shows by itself, the map stays as near
    the middle as it needs to,
    and fully zoomed out it is in the middle.
  - **What is undiscovered** is dark, swirling fog with faint tile lines, over land and sea alike
    (M3.3). The fog is a still picture that fills the whole screen behind the panels, also outside
    the map's area, and moves and zooms with the map. Outside the map's area it is the same in every
    match, and a click on it opens nothing. The fog covers small, uneven parts of the edges of the
    discovered tiles, so the border of the discovered land is not a straight line. Shore and one
    ring of water tiles show only next to discovered tiles. Water at the end of the map's area fades
    into the fog.
  - **The map is painted.** Tiles, shore, water, units, settlements and domestications are still
    paintings in the style of cave art. Every land has its own colours, so that it is told from the
    others also when zoomed out. Tiles of one land differ a little, and two neighbours of the same
    land never show the same picture. Trees and rocks stay inside their own tile.
  - **Choosing a tile.** Every choice of a tile is made on the map: where to move, scout, attack,
    escape, create, build with a helper, domesticate, exhaust or recover, the home terrain, the unit
    to lose, and the unit or settlement an ability is used with. The tiles that can be chosen glow
    gold with a short label, and one sentence at the top of the screen says what to do. **Moving
    takes one click:** a click on a tile with "Move" or "Stay", or Enter on it with the keyboard,
    takes it at once, also when zoomed far out. Dragging the map never moves a unit, also when the
    drag starts or ends on a glowing tile. The second click of a double click never moves a unit, so
    a double click on the last tile to uncover only uncovers it. Enter or Space still held down from
    before does nothing on a glowing tile; a new press acts at once. For every other choice,
    clicking a tile puts a button on it named after the action ("Attack", "Create", "Adopt"); only
    that button takes the action. Clicking another glowing tile moves the button, and clicking
    elsewhere or Escape takes it away. The tiles can be stepped through and chosen with the keyboard
    too. Selecting one of their own units shows the player where it can move. The button of an
    action that needs another tile makes the tiles glow and closes the tile's panel; "Cancel",
    Escape or another tile ends the choice, and nothing is paid until the action is taken. The map
    moves when the tiles to choose are out of view. Zoomed far out, a tile has a small gold mark in
    place of its label.
  - **Forage, Hunt and Scout on the map.** While one of the player's units is selected, "Forage" and
    "Hunt" stand just above its tile, Forage at the left and Hunt at the right, clear of the unit
    and the board, and "Scout" stands on every undiscovered tile next to it that it can scout. Each
    shows only while the unit can take that action now. One click takes the action at once: "Forage"
    forages the tile, "Hunt" hunts there, and "Scout" pays for the scouting and uncovers the tile
    the button is on, after which the scouting goes on as below. When foraging leaves something to
    choose (E1.6) or gives resources that do not all fit (TB1.2), "Forage" first opens a small
    window with the choice, "Forage" and "Cancel". Only the button itself takes the action, never a
    click elsewhere on the tile, the second click of a double click or a key still held down. The
    buttons leave the tiles the unit can move to free to click. They are hidden during every other
    choice of a tile, and when the map is zoomed out so far that the labels have no words.
  - **Scouting** shows its steps at the top of the screen: uncover a tile, uncover a second one (one
    more for each "Scouting +1 hex"), move or stay (U6.2 to U6.4). The current step is highlighted,
    finished ones are ticked, and a sentence says what was found and what to do. The tiles glow gold
    with "Uncover", "Move" and "Stay". One click uncovers a tile, moves the unit or lets it stay. An
    opened tile the unit cannot enter says why. After the last step the steps close. A scouting
    begun with the Scout button in the bottom bar can be ended with "Cancel" or Escape until the
    first tile is uncovered. The map moves when the steps would cover the tiles to choose. The
    bottom bar shows only the scouting unit until the scouting is over.
  - **Clicking a tile** that is not glowing opens its panel (UI2.5) when it is discovered, whoever
    stands on it. An undiscovered tile opens nothing. With the keyboard, the button "Step through the
    discovered tiles", which shows only when Tab reaches it, does the same.
  - **Names of tiles.** No text, button, tooltip, message or name for a screen reader holds a
    tile's number or coordinate. A tile is named by what is on it ("Human in Shrublands", "Village
    in Meadows", "Meadows with nuts"), or "undiscovered tile". Pointing at a unit or settlement in
    a list lights up its tile, and clicking it selects it and brings it into view. During a scouting
    a click only brings it into view.
  - Every hex with a player's piece has its board coloured in that player's colour, with an icon
    badge for each piece: a standing figure for a [Human], a beast's head for a [Warrior], a
    feathered war bonnet for a [Leader], and a tent for a settlement. Icons always stay upright.
  - A tapped unit sits on the ground. Its badge is dark, with a dashed ring and the icon in the
    player's colour.
  - During the player's own turn, their selected unit or settlement is strongly highlighted, and
    its board has a pale border.
  - The land of an exhausted hex is grey and cracked; the pieces on it keep their colours. Its
    exhaustion counter is a stone in the colour of the tribe that exhausted it, with a bare tree, at
    the top left corner of the board.
  - A hex whose food type the player has a discovery for has a green border around its board. Every
    number on a hex board shows what foraging the hex gives the player now: with their discoveries,
    their Leader's and settlements' Food bonus and their upgrades' higher costs. A number better
    for the player than the printed one shows in green.
  - **Event tiles** show the one event that happens on them (E1.7). They are still pictures, in 6
    versions that differ between neighbours. An Inhospitable tile lies under a violet thunderstorm
    with rain and lightning. An Easy going tile has a drawn deer, a small bird and a badger, fox
    or rabbit; tiles next to each other never have the same small animal. A Plenty tile has a big
    and a small reed basket, empty or with herbs and berries. The board, pieces and coloured
    outlines stay visible on top, and animals and baskets stand beside the board. The board of an
    event tile has a bottom border in the event's colour: stormy violet, misty silver, mossy
    green. Easy going and Plenty tiles also have an edge in that colour inside the tribe's own
    outline, easy to notice.
  - **Events that matter to a unit.** Every Inhospitable tile with units of the player has a red
    mark with a "!" at its upper right corner, also when nothing is selected. It says that the
    player loses 2 Health for each unit still there when they end their turn, and that a unit cannot
    forage or hunt there (E1.4). A move that Easy going makes free (E1.5) has "Move (free)" on its
    tile, in the event's colour in place of gold; it says that the move costs no Action and does not
    use up the unit's move. Once that free move is used, the labels are gold again for the rest of
    the turn. On a Plenty tile the unit's map buttons read "Forage +1" and "Hunt +1", in the event's
    colour, where the event gives more (E1.6), and say what the extra is. Each explanation shows on
    pointing at the mark, label or button, or reaching it with the keyboard. After the match none
    of this is shown.
  - Every hex with a settlement is outlined in its tribe's colour.
  - Every hex with a domestication shows the tribe's pen of animals or field of grain in its
    colour (ST6.1). Its board counts as holding the tribe's piece, with no badge for the
    domestication (Q118.4).
- **UI2.3** **The top bar** shows the round and season, whose turn it is, the 3 event spots with
  their event cards, the time left in the current turn, and the player's free time and time bank
  (TL1).
  - **The Events window** opens with a click or the keyboard on any of the 3 events. It shows the 3
    events side by side, the clicked one marked. Each has a larger version of its picture, its name,
    the kind of tile it happens on now, or that it happens nowhere when its card is empty, and
    everything it does (E1.4 to E1.6) in plain words. Below them it says that the events change at
    the start of every winter round (E1.3), and that only the first one happens on a tile that
    several name (E1.7).
- **UI2.4** **The tribes panel** lists every tribe: its player and colour, whether they are away
  or have left, their Influence and Strength, victory points with the end points in brackets
  (SC1.4), age and time bank. The card of the tribe whose turn it is has that tribe's colour as its
  background; the others are dark. Once its player has taken back an action in this turn, the card
  says so, with the number: "Took back 2 actions" (UN3.1). Where the tribes do not all fit, the
  panel scrolls to it each time the number rises.
- **UI2.5** **The selected hex panel** opens for any discovered tile. It shows a large picture of
  the selected hex, cut to its outline, with its pieces, the event that happens there (UI2.2) and a
  large copy of its board: its food or extra type, its forage type, and what foraging it gives the
  player, improved amounts in green (UI2.2). Below it are what the tile's event does, the units on
  the hex and the action buttons.
  - The player's own unit has one button for each action its kind can take at some time in the game,
    such as Forage the land, Hunt, Attack and Train, also while it is still locked. A button that
    cannot be used now is greyed out (UI2.12). The tribe's Exhaust, Recover and Trade stand with
    every unit.
  - "Rebuild" stands there once for each level that can be rebuilt, and once, greyed out, when there
    is none. The two buttons for attacking a settlement, to conquer or to destroy it, stand there
    only beside another tribe's settlement.
  - A trade is greyed out also when the resources ticked for it cost more Influence than the tribe
    has (TR1.5).
  - After the match, and for a player who has left it, there are no action buttons.
- **UI2.6** **The stats panel** shows the player's own tribe, or another tribe the player chooses in
  the tribes panel, in this order. Its heading, such as "Your board", has the painted square in the
  tribe's colour before it, the same one as in the tribes panel. A line with nothing to show is
  hidden until it has something; a 0 stays.
  1. Victory points, with the end points in brackets (SC1.4), and age, half the row each.
  2. The Food and Health bars, against their limits, and right under them the button "Upkeep (level
     X)", with the upkeep level in place of X and everything the tribe pays at the end of a turn: 2
     Food for each unit and the cost of its upkeep level, added together ("12 Food, 1 Culture, 1
     Opportunity"). The button opens the Upkeep window.
     - Clay-red stripes in the bars show what the tribe would lose if its turn ended now, with the
       number beside the amount ("-3 3 of 6"). It follows the steps of T5, so Food that comes in
       before upkeep, such as from a city, pays first. In the Food bar it is the part of the Food it
       has now that the tribe then pays, at most all of it. In the Health bar it is 1 for each Food, Culture or Opportunity it is
       short of and 2 for each of its units on an Inhospitable tile, less the Health that comes in
       before upkeep. Food gained after upkeep is not taken off. While the tribe chooses the unit it
       loses during these steps, the stripes show what the steps still to come would take.
     - When Health would reach 0, all of it is striped, and "You will lose a unit" stands beside it
       if the tribe has more than 1 unit (TB3.3). On another tribe's board it says "Will lose a
       unit".
     - Outside the tribe's own turn the stripes count from what it has now, without the past-tense
       effects (T4.1) of its last turn. After the match, and for a tribe that has left, there are
       none.
     - **The Upkeep window** says how upkeep works and what happens when it cannot be paid. It shows
       what the tribe pays now as a sum, for its units and for its level; the upkeep trail from 0 to
       16, with what each point adds (TB7.4), lit up to the tribe's level, where a level below 0 is
       marked at 0 with its number; and everything that raises or lowers the level (TB7.1), with how
       much each counts and how much it adds or takes off for the tribe now. When that adds up to
       more than 16 or less than -5, the window says the sum and that the level stays between them
       (TB7.2).
  3. The resources in one row, with how many are held and how many fit ("Resources 2 of 6").
  4. Boxes for Action, Influence and craft, a third of the row each; below them the buttons Strength
     and Experience, half the row each; then the hex upgrades.
     - **Strength** shows the Strength count, with the Strength that counts in combat now in
       brackets behind it when the two differ (TB4.5): "3 (2)", otherwise "3". The button opens the
       Strength window, also on another tribe's board, with that tribe's numbers.
     - **The Strength window** says what Strength is, the tribe's number and what the brackets mean,
       how to gain it (W3.1, TB5.3 and discoveries), and what it does: what each kind of unit fights
       with (C1.1), and what it gives in Influence (TB4.3), victory points (SC1.2) and upkeep
       (TB7.1). Below that it says whom a unit can attack and what the attacked tribe loses (C2.3,
       C2.5), and what makes a unit stronger in a fight (C1.2).
     - **Experience** shows how much the tribe has. On the player's own board it is a button that
       opens the Experience window, and it lights up while the player can use one of the boxes or
       clear the marks now. On another tribe's board it is a plain box.
     - **The Experience window** says what experience is, how much the tribe has and how much fits
       (TB5.1), and how to gain it (TB5.2). Below that are the four boxes (TB5.3) and the button
       that lets all of them be used again (TB5.4). Each says what it costs and gives. One that
       cannot be used now is greyed out (UI2.12), and a used box has a tick. While the resources are
       full, the choice of what to give up is here too. The window stays open after spending. After
       the match, and for a player who has left it, it still opens, with its buttons greyed out.
  5. The units, then the settlements in the same style, on another tribe's board only.
  6. **Your tile bonuses**, on the player's own board only: one line for each kind of tile that
     gives the player more because of their discoveries, with its icon and name, what it gives extra
     and how many discovered tiles there are. A bonus with a condition says so ("on or next to
     Waterbody"). Bonuses for the same kind of tile are one line. Clicking a line lights up its
     tiles as Find does (UI2.10); resting the mouse on it names the discoveries.
  7. **Learnings**, on the player's own board only: everything else the tribe gained for good in the
     game: its abilities and bonuses, and its lasting gains (what it has unlocked, its home terrain,
     limits and upkeep raised or lowered, domestications). Each line says where it came from.
  8. **The board actions**, on the player's own board only: "1 Influence: +1 craft". The button says
     what it costs and gives, and is greyed out when it cannot be used now (UI2.12).
  9. The exhaustion counters, holding places and the other lines.
- **UI2.7** **The bottom bar** shows the selected unit or settlement, the list "Your tribe", a Scout
  button while one of the player's units is selected, a Discoveries button with the number of
  holding places used, a Traditions button, Undo, and End turn. While the game asks the player for a
  choice, that choice stands in the place of the first three.
  - **Undo** takes back the player's last action (UN1.1), one with each press. When nothing can be
    taken back it is greyed out and says why (UN2.5, UI2.12). After an Undo the unit that it puts
    back on its tile, untaps, gives back a move or makes untrained is selected, and after a building
    the unit that stood on the settlement's tile. When there is no such unit, as after trading or
    exhausting a hex, the selection stays.
  - **Discoveries is dusty lavender-blue** while the player has an Idea, also during another
    player's turn. **End turn is light terracotta orange** while the player can end their turn, all
    their units are tapped and they have no Idea left. A unit created this turn (U5.2) does not
    count, as it cannot be tapped yet. Otherwise Discoveries is brown and End turn ochre. After the
    match, and for a player who has left it, Discoveries is brown. A screen reader says in words
    what the two colours mean.
  - **"Your tribe"** is one list of the player's units and settlements, each with its number at its
    left. At first the units come first and the settlements after them. The button of a tapped unit
    is dark blue-grey, with a small tick, and its number is dimmed. When the entries do not fit on 2
    lines, all of them show less, one step at a time: first without the tile ("Human" in place of
    "Human in Forest"), then without the grip dots, then with an icon in place of the name; if even
    that does not fit, the list scrolls. Pointing at an entry shows its full text.
  - **The order** of the list is the player's own. They change it by dragging an entry to another
    place, or with the keyboard, at any time in a running match, also during another player's turn
    or after their own time has run out, at no cost; the numbers follow at once. A drag never
    selects an entry. A new unit comes right after the last unit in the list, a new settlement at
    the end, also a conquered one. When one is lost, those after it move up. A unit keeps its place
    when it moves, escapes or is trained, and a settlement when it is upgraded. The order stays for
    the rest of the match, also after opening the page again or in a saved game. Only the player
    sees it (V2.4).
  - **A turn goes through the units by itself.** When the player's turn begins, the first untapped
    unit in the list that can still do something is selected, or the first untapped one when none
    can; when all are tapped, nothing is. A choice the game asks for as the turn begins (TB1.2) is
    answered first. The same happens when the player opens the page during their turn. A unit can do something while an action of its own, such as moving, foraging,
    trading or exhausting a hex, is possible now.
    - The selection stays after every action that leaves the selected unit able to do something, and
      goes with the unit when it moves. When the unit is tapped, lost or can do nothing more, the
      next unit in the list that can do something is selected, after the last one from the start of
      the list. When there is none, nothing new is selected. A scouting that has begun, or a choice
      the game asks for, is finished first.
    - Settlements are passed over, but the player can select any unit or settlement at any time, and
      the line goes on from there. A selected settlement or other tile stays selected. Ending the
      turn clears the selection.
    - A unit the game selects is brought into view as if the player had clicked it in the list. An
      open chat then stays open, and the keyboard focus stays in a text field or an open window.
- **UI2.8** **Discoveries** opens a window with the card row, the cards the player holds and their
  discoveries, and their complete cards. Every discovery has its own picture, a cave painting on
  rough rock, small on the card; pointing at the discovery or reaching it with the keyboard shows it
  large. The 3 discoveries of a card are on 3 different kinds of rock, and no two discoveries have
  the same main scene. A steal button shows the full price ("Steal: 4 Influence", D4.1).
  **Traditions** opens a window with the traditions and the spirit guidances.
  - "Master" stands there once for each thing that can be mastered, and once, greyed out, when there
    is nothing to master. "Discover" is greyed out until a discovery is chosen on its card.
  - After the match, and for a player who has left it, the buttons in both windows are greyed out.
- **UI2.9** Every resource has its own icon, drawn on the board game's motifs, in its own colour;
  Health is orange and Strength is red. The 11 food and extra types have full-colour icons with a
  dark outline.
  - The event spots carry cave paintings in a worn ring in the colours of UI2.2, showing the same
    lightning (Inhospitable), stag (Easy going) and basket (Plenty) as the map.
  - The players' icons (AC2.5) look painted on stone, with rough edges.
  - Culture is a gate of three standing stones, in Culture's purple.
  - Victory points (a stepped pyramid with a blazing sun on top), age (a moon), upkeep (a camp
    fire), experience (an eye-like diamond with a ring in the middle, inside a larger diamond with
    short lashes around it) and craft (a fish hook with a curled top and a barbed point) have an
    icon too. Victory points have a colour of their own.
  - Wherever the game screen names a stat, food type or extra type, its icon stands right before the
    name. A place with room for only the icon has the name as its tooltip. The name of a discovery
    is written without icons, also when a stat is part of it ("Storing Food"). A choice between
    stats is a row of buttons with their icons.
- **UI2.10** The game menu holds the rules, signing up for a guest user (AC1.3), the account
  settings, the vote to close the match (SV1) and leaving the match (SV4). The place under the
  tribes panel shows one of three things at a time: "Find on the map", the room chat, or the
  selected hex panel (UI2.5).
  - A match opens with Find, unless the player's turn begins at once (UI2.7). Clicking a tile shows
    its panel, and opening the chat shows the chat. A unit the game selects by itself takes the
    place of Find, but not of an open chat (UI2.7). Closing the
    chat brings back what was there; with no tile selected Find comes back, unless the player closed
    it. The browser remembers that, also for later matches. A half-written message is kept.
  - What is not shown has its button there: "Find", which shows when a search is on, and "Chat",
    with the number of unread messages. The map keeps its size.
  - **Find on the map** has an icon for each food and extra type ("On the tile"), for what
    foraging gives ("What it gives", side benefits included, costs not) and for the Action,
    Influence and Strength hexes ("Upgrades"). Each has its name and the number of discovered tiles
    that have it, and is faded at 0. Choosing icons gives the tiles that have any of them a bright
    gold edge and darkens the other discovered tiles, except those that can be chosen (UI2.2): they
    glow as without a search, inside the bright edge when they match. A line says what is looked
    for and how many tiles match, and "Clear" ends it. The search goes on while the panel is hidden, and is not
    drawn while the player scouts. Undiscovered tiles are never lit or counted.
- **UI2.11** When an action would pay Health for missing Food (A1.6), its button, on the map too,
  shows, before the click, what the player would pay in Food and Health: "-3 Food -2 Health". This
  holds for scouting, Forage the land, spirit guidance 4 and discoveries that cost Food. The board
  of a hex keeps the hex's own price.
- **UI2.12** In a match, a button for an action that the rules refuse now stays in its place, greyed
  out, and does nothing when clicked. The close vote (SV1.4) counts as such an action. Pointing at
  the button, or reaching it with the keyboard, says why in one short sentence, such as "Needs 1
  Action" or "This unit is tapped".
  - When there are several reasons it gives the first of these: it is not the player's turn; a
    scouting or a choice must be finished first; the unit is new, tapped or has used its moves; the
    action is still locked; a limit is reached; there is no tile or target for it; the price cannot
    be paid, with what is missing. Undo gives its own reasons (UN2.5) after the first two.
  - Beside an enemy that cannot be attacked, the button for attacking says which of these it is: the
    enemy is too strong (C2.3), its tile is one the unit cannot enter (C2.1), or it is in a
    settlement, which has its own buttons (UI2.5).
  - A reason never tells what is on an undiscovered tile.
  - The buttons on the map (UI2.2) show only while they can be used.

## 3. Other screens

- **UI3.1** The site also has:
  - **the lobby:** creating a room, the public rooms, joining with a code, the player's saved
    games (SV2.1), the players online (AC3) and the player's own username and icon. Behind it and
    every other screen before a match is one picture, always the same: a cave wall lit by fire,
    with painted animals. The panels of these screens are dark smoked hide with uneven edges and
    light text. The site's name is painted in ochre, with a painted tent beside it;
  - **the waiting room**, also for continuing a saved game (SV3);
  - **the end-of-match screen**, with the match record (HI1) and the rematch (RM4.3);
  - **match histories and match records** (HI2);
  - **the account screens:** signup, login, forgotten password, account settings, and the
    privacy notice (AC4);
  - **the rules page**, made from the rule files of this spec: under the lobby's cave wall, dark
    text on pale hide. It looks the same on every computer, also one set to dark mode;
  - **the maintenance message** (RM9) and the message for a screen that is too small (UI1.2).
- **UI3.2** The site's browser tab shows the site's icon, the painted tent that stands beside the
  site's name (UI3.1), as an SVG with a PNG fallback.
