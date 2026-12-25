# Screens

What the screens show and do. How they look is in the designs; where a design and this file
disagree, this file wins.

## 1. Screen sizes

- **UI1.1** The site is for desktop browsers with mouse and keyboard. It is fully usable from
  1280×720 up to 2560×1440 pixels, without horizontal scrolling.
- **UI1.2** In a browser window under 1280 pixels wide, every page shows only a message asking
  for a larger screen.
- **UI1.3** The game screen is laid out for 1920×1080. On a larger screen the whole screen scales
  up evenly, and the map gets the extra room. On a smaller screen the side panels get narrower,
  the map gets less room, and panel contents that no longer fit scroll inside their panel; the top
  and bottom bars always show whole. The bottom bar's choices (the player's units, where the
  selected unit can move, a choice the player must make) wrap into two rows; only choices beyond
  those two rows scroll inside the bar.
- **UI1.4** Everything a player clicks is at least 24×24 pixels.

## 2. The game screen

- **UI2.1** The approved design of the game screen is the "Dawn of Man game screen" design
  (decisions D11, D12). **Differences from the design.** Where this file wins over the design:
  - The rules open from the game menu (UI2.10); the top bar has no Rules link of its own
    (Q103.4).
  - Each Learning says where it came from on a line below it, not in a tooltip (UI2.6, Q102.3).
  - A hex board's numbers are what foraging gives the player now, the Leader's and settlements'
    Food bonus included, green where better than printed (UI2.2, Q109.2).
  - A selected settlement has no action buttons: the rules give a settlement no action of its own
    (Q109.1).
  - The stats panel shows the tribe chosen in the tribes panel (UI2.6, Q102.1).
  - The bottom bar's choices wrap into two rows of smaller buttons (UI1.3, Q108.1).

  Deviations from the design, kept on purpose:
  - Every action taken from the selected hex, Attack, Create and Trade included, is a button in
    the selected hex panel; the bottom bar holds the selected piece, the player's units and
    settlements to select ("Your units", "Your settlements"), Move to and Scout (Q101.1, Q109.1).
  - Action buttons name the action without a cost line below it (Q111.1).
  - The bottom bar's "Selected" summary is one line: the piece, its hex, and whether it is tapped
    or new (Q111.1).
  - The Traditions button carries no count (Q111.1).
  - The top bar's menu button reads "Menu" (Q103.4, Q111.1).
  - The top bar shows the time as three labelled times, "Turn ends in", "Free time" and "Time
    bank" (Q129.1, Q150.31).
  - Each tribe's line in the tribes panel also counts its end points (Q111.1).
  - The map zooms in up to 4 times the whole-island view (Q100.1), and four pan buttons sit
    around "Show the whole island" (Q108.3).
  - The design has no room chat (UI2.10). Its button, with the unread count, is in the top right
    corner of the map; the open chat takes the button's place as a panel over the full height of
    the map, and the island is drawn smaller beside it (Q148.28).
  - The design has no end of the match (UI3.1). The game screen stays, with the map, the boards and
    the chat. A card at the top of the stats panel shows the winners, the players in the room and
    those who left it, the rematch (RM4.3) and "Leave room". A rematch question also shows inside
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
    dashed, dimmed card marked "Left" in the tribes panel (UI2.4). The end-of-match card says when
    the winner is the last player left, or when nobody is left (Q149.23).
  - In the tribes panel a click on a player's name opens their match history (HI2.3). A small button
    "Board" on each tribe's card shows that tribe in the stats panel (UI2.6, Q150.26).
  - In the Traditions window, Choose home terrain has one Adopt button for each hex with a Human of
    the player, and names the home terrain once it is chosen (Q150.33).
  - In the Discoveries window the player ticks the techs to discover, which may be on two cards
    (D5.2); the Discover button of a card with a ticked tech discovers all the ticked ones. Every
    tech on a card has its picture, and says when it is mastered and which option was chosen. The
    buttons for mastering (A2) stand between the cards held and the complete cards, and the
    resource to give up for a card's bonus is chosen above the card row (Q94.7, Q150.33).
  - The numbers on the map's hex boards are in the system's sans-serif font (Q99.1).
  - The stats panel keeps the board's rows in their order, Age among them (Q102.2); its tiles
    are 4 to a row, and the settlements, lost settlements and domestications one line each
    (Q108.4). Where the panel is too narrow for 4 tiles of readable width (below 1920 pixels),
    fewer tiles stand in a row, and the upkeep cost takes two tiles' room, so no word is cut
    (Q122.2).
- **UI2.2** **The map** fills the screen behind the panels. The player zooms in and out, and back
  to the whole island, with buttons and the mouse wheel, and moves it by dragging.
  - Every hex with a player's piece has its board coloured in that player's colour, with an icon
    badge for each piece: a standing figure for a [Human], a beast's head for a [Warrior], a
    feathered war bonnet for a [Leader], and a tent for a settlement. Icons always stay upright.
  - A tapped unit's badge is dark, with a dashed ring and the icon in the player's colour.
  - During the player's own turn, their selected unit or settlement is strongly highlighted.
  - A hex whose food type the player has a tech for has a green border around its board. Every
    number on a hex board shows what foraging the hex gives the player now: with their techs,
    their Leader's and settlements' Food bonus and their upgrades' higher costs. A number better
    for the player than the printed one shows in green.
  - Every hex of the 3 event types has a soft dashed outline in its event spot's colour.
  - Every hex with a settlement is outlined in its tribe's colour.
  - Every hex with a domestication shows the tribe's pen of animals or field of grain in its
    colour (ST6.1). Its board counts as holding the tribe's piece, with no badge for the
    domestication (Q118.4).
- **UI2.3** **The top bar** shows the round and season, whose turn it is, the 3 event spots with
  their event cards, the time left in the current turn, and the player's free time and time
  bank (TL1).
- **UI2.4** **The tribes panel** lists every tribe: its player and colour, whether they are away
  or have left, their Influence and Strength, victory points, age and time bank.
- **UI2.5** **The selected hex panel** shows a large picture of the selected hex, cut to its
  outline, with a large copy of its board: its food or extra type, its forage type, and what
  foraging it gives the player, improved amounts in green (UI2.2). Below it are the units on the
  hex and buttons for the actions that can be taken there, such as Forage the land.
- **UI2.6** **The stats panel** shows the player's own tribe, or another tribe the player chooses
  in the tribes panel, without its Learnings:
  - victory points, Food and Health against their limits, the Action, Influence and Strength
    counts, and the resources;
  - upkeep, experience and craft, units and settlements, and the exhaustion counters;
  - **Learnings:** everything the tribe gained for good in the game: what its techs add to
    foraging each kind of hex, its abilities and bonuses, and its lasting gains (what it has
    unlocked, its home terrain, limits and upkeep raised or lowered, domestications). Each line
    says where it came from.
- **UI2.7** **The bottom bar** shows the selected unit or settlement and its actions, a
  Discoveries button with the number of holding places used, a Traditions button, and End turn.
- **UI2.8** **Discoveries** opens a window with the card row, the cards the player holds and their
  techs, and their complete cards. **Traditions** opens a window with the traditions and the
  spirit guidances.
- **UI2.9** Every resource has its own icon, drawn on the board game's motifs, in its own colour.
  The event spots carry rock-art icons: crossed bones (Inhospitable), footprints (Easy going) and
  an aurochs (Plenty).
- **UI2.10** The game menu holds the rules, signing up for a guest user (AC1.3), the account
  settings, the vote to close the match (SV1) and leaving the match (SV4). The room chat opens from
  the game screen.

## 3. Other screens

- **UI3.1** The site also has:
  - **the lobby:** creating a room, the public rooms, joining with a code, the player's saved
    games (SV2.1), the players online (AC3) and the player's own username and icon;
  - **the waiting room**, also for continuing a saved game (SV3);
  - **the end-of-match screen**, with the match record (HI1) and the rematch (RM4.3);
  - **match histories and match records** (HI2);
  - **the account screens:** signup, login, forgotten password, account settings, and the
    privacy notice (AC4);
  - **the rules page**, made from the rule files of this spec;
  - **the maintenance message** (RM9) and the message for a screen that is too small (UI1.2).
- **UI3.2** The site's browser tab shows the site's icon, a tent drawn in the game screen's icon
  style (D11, D14), as an SVG with a PNG fallback.
