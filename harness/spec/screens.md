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
  (decisions D11, D12).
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
- **UI2.3** **The top bar** shows the round and season, whose turn it is, the 3 event spots with
  their event cards, the time left in the current turn, and the player's free time and time
  bank (TL1).
- **UI2.4** **The tribes panel** lists every tribe: its player and colour, whether they are away
  or have left, their Influence and Strength, victory points, age and time bank.
- **UI2.5** **The selected hex panel** shows a large picture of the selected hex, cut to its
  outline, with a large copy of its board: its food or extra type, its forage type, and what
  foraging it gives the player, improved amounts in green (UI2.2). Below it are the units on the
  hex and buttons for the actions that can be taken there, such as Forage the land.
- **UI2.6** **The stats panel** shows the player's own tribe:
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
- **UI2.10** The game menu holds the rules, the vote to close the match (SV1) and leaving the
  match (SV4). The room chat opens from the game screen.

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
