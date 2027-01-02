# Decisions

Decisions about the plan, numbered D1, D2, … in the order they are made. A decision is never
renumbered; a decision that replaces another says so, and the old one says "replaced by Dn".

## Open

Decisions a phase needs before it starts. Claude settles them
(`kit/process/plan.md`, "Deciding without the owner") and moves them to Decided with a pointer
to `open-questions.md`.

None.

## Decided

### D1. The game's icons are all new

- **Decided by:** the owner (2026-12-07).
- **Decision:** no icon from the original board game is used in the game. Every icon (units,
  resources, working types, food types, extra types and the rest) is redesigned to fit the
  game's own look. The rulebook page keeps the original icons until the new ones exist.
- **Why:** the original art does not fit the style of the 3D game.

### D2. The discovery card pictures are placeholders until release

- **Decided by:** the owner (2026-12-07).
- **Decision:** the pictures on the discovery cards (`docs/rulebook/art/`) may be used while the
  game is built, but every one of them is recreated before the game is released.
- **Why:** they are not free to use.
- **Since phase 16 (2026-12-27):** the paintings of D15 have replaced them. `docs/rulebook/art/` is no longer in the
  repository, and nothing uses its pictures any more.

### D3. Land types are terrain; food and extra types are icons

- **Partly replaced by D17.**
- **Decided by:** the owner (2026-12-07).
- **Decision:** a hex's 3D tile shows its land type through its terrain. Its food or extra type
  is shown as an icon on the tile, not as a 3D prop, so players can tell every hex apart at a
  glance. The look is the "earthy, warm" style chosen from the Blender samples.
- **Why:** small 3D props for food types cannot be told apart at normal zoom.

### D4. The original font is not used

- **Replaced by D16.**
- **Decided by:** the owner (2026-12-07).
- **Decision:** the original board game's font (APREHISTORY) is not used in the game. A new font
  is chosen with the game's look. The rulebook page keeps it until then, like the icons (D1).
- **Why:** it is part of the original game's art, which does not fit the new style.

### D5. A hex's icons stand on a signpost

- **Replaced by D6.**
- **Decided by:** the owner (2026-12-08).
- **Decision:** a hex's food or extra type and its working type are shown together on one label
  that floats above the middle of the tile on a thin pole (the "signpost" mock-up). The food or
  extra type sits in a round frame and the working type in a hexagonal one. The game draws the
  label over the terrain, so nothing hides it. Sea, Mountain Belt and face-down hexes carry no
  label.
- **Why:** in the map mock-ups, icons lying on the ground were hidden by trees, and standing
  badges were hard to match to their hex; the pole shows which hex a label belongs to.

### D6. A hex's information is on a tilted board at the front of the tile

- **Partly replaced by D17.**
- **Decided by:** the owner (2026-12-08). Replaces D5.
- **Decision:** hex tiles are large (about twice the size first drawn), because each carries a
  lot of information. A board lies at the front of every hex except Sea and Mountain Belt,
  tilted 25 degrees: its front edge rests on the ground and its back edge is raised. Its top
  half shows the food or extra type in a round frame and the working type in a hexagonal frame;
  its bottom half, in a muted yellow, shows what working the hex gives, as green "+" and red
  "–" amounts beside resource icons in dark discs. On an empty hex the board is large and near
  the middle; when a unit or settlement occupies the hex, the board is small and moves to the
  front edge, and the middle of the hex is cleared for the piece.
- **Why:** the working numbers belong on the map, and a board lying on the tile can be read at
  a glance without hiding the terrain or the pieces.
- **Reference:** `docs/design/map/island.jpg`, `docs/design/map/terrains.jpg`.

### D7. The look of each land type

- **Partly replaced by D17.**
- **Decided by:** the owner (2026-12-08).
- **Decision:** every hex is a low-poly tile covered in its land type's props, built as in
  `docs/design/map/terrains.jpg`: Forest (broad-leaved trees), Jungle (tall trees with high
  crowns, palms, vines and big-leaf plants, brighter green), Meadows (grass and flowers),
  Shrublands (green shrubs on a yellow-ochre ground, more yellow than Meadows), Wetlands (many
  small ponds and reeds), Highlands (separate hills, heather, rocks), Taiga (dark pines),
  Tundra (dark soil with patches of snow), Mountain Belt (snow-capped peaks, no board) and Sea
  (textured water). Land hexes next to the sea have a sandy shore and shallow water.
- **Why:** each land type must be told apart at a glance at whole-map zoom.

### D8. Units are groups of figures without bases

- **Partly replaced by D17.**
- **Decided by:** the owner (2026-12-08).
- **Decision:** units stand directly on the terrain, with no base, in their tribe's colour
  (red, blue, purple, white). A Human is one figure carrying a basket of food with a visible
  outline. A Warrior is two men, one with a stone club and one with a stone axe. A Leader is
  three figures: the Leader in front, with a feather headdress and a flint-tipped spear with
  ties in the tribe's colour, a man with a club and an unarmed man. A tapped unit's figures sit
  on stones. Reference: `docs/design/map/units.jpg`.
- **Why:** the number and kind of figures tells the units apart without reading anything.
- **Note:** the tribe colours are those of the spec, blue, red, purple and yellow (RM1.13); the
  white of this decision becomes yellow (Q18).

### D9. Settlements and domestication

- **Partly replaced by D17.**
- **Decided by:** the owner (2026-12-08).
- **Decision:** a settlement is a camp of two tents, a fire, a drying rack and a pennant; a
  village is five huts, a totem and a palisade; a city is a longhouse, huts, standing stones, a
  stone wall and two pennants. Domesticated animals are a fenced pen with animals; domesticated
  grains are a field of grain. Pennants and decorations are in the tribe's colour. Reference:
  `docs/design/map/settlements.jpg`.
- **Why:** each level of settlement must look bigger and more permanent than the one before.

### D10. The map is a new island every match

- **Decided by:** the owner (2026-12-08), with the map design (D6 to D9).
- **Decision:** every match is played on a new island made from all 84 hexes, the same size
  for every number of players, because the hexes are balanced as a set. Land types lie in
  pockets spread over the island; the 2 Mountain Belt hexes form one range inland; the 4 Sea
  hexes are bays on the coast; the ring of sea around the island is scenery. A player's two
  start hexes are no longer neighbours: they are 7 hexes apart, one 4 and one 5 hexes from the
  centre, at least 3 hexes from other players, with the same distances for every player.
  Face-down hexes show the island's outline and nothing else. Written into the spec as S2.1 to
  S2.5, M1.6 and M3.3 (Q9).
- **Why:** the owner wanted a map that looks like a place, with some randomness but no corner
  of one land type, and a start that is equally fair for every player.

### D11. Player pieces are marked on the map, with icons on the original motifs

- **Partly replaced by D17.**
- **Decided by:** the owner (2026-12-10), while designing the game screen.
- **Decision:** every hex with a player's piece has its board coloured in that player's colour,
  and each piece has an icon badge on the board: a standing figure for a [Human], a snarling
  beast's head for a [Warrior], a feathered war bonnet for a [Leader] and a tent for a
  settlement. The unit icons are new drawings on the motifs of the original board game's icons,
  not the originals (D1). The selected unit or settlement is highlighted strongly during the
  player's own turn. A tapped unit's badge is dark with a dashed ring and an icon in the
  player's colour; icons always stay upright.
  A hex whose food type the player has a discovery for gets a green border around its board,
  and every number on a hex board that the player's learnings improve is shown in green and
  highlighted, with the player's own amount.
  Every resource icon has its own colour. Hexes of the 3 event types are outlined with a dashed
  line in their spot's colour, and the event spots carry rock-art icons: crossed bones
  (Inhospitable), footprints (Easy going), an aurochs (Plenty).
  The resource and count icons (Food, Health, Action, Influence, Strength and the seven
  resources) are redrawn the same way, as vector icons on the original motifs. The original
  icon images are never used in the game: their low resolution does not look good.
- **Why:** the owner wants every piece on the map to be easy to find and to tell apart, and the
  game to keep the board game's look without its low-resolution images.

### D12. The game screen is approved; other screens are designed while building

- **Partly replaced by D17.**
- **Decided by:** the owner (2026-12-10).
- **Decision:** the game screen design (claude.ai artifact "Dawn of Man game screen",
  https://claude.ai/artifact/2ctjeQdBk21fncj8fQ4oqm) is approved as the starting point. No other
  screen is designed in advance: the lobby, menus, the rules page and the other screens are
  designed by Claude while each is built, and the owner asks for changes afterwards.
- **Why:** the owner spends their attention on the game screen and corrects the rest when they
  see it.

### D13. Matches are closed by vote and continued later

- **Decided by:** the owner (2026-12-10).
- **Decision:** the site around the game works like the owner's other game where it applies,
  with these differences: a match can be closed by a vote and continued later, and every closed
  match is kept without anyone choosing to save it; each player keeps at most 3 saved games;
  there are no ranked games and no ratings, but every player has a match history. The owner
  approved every proposal of Q17 as written.
- **Why:** a match lasts many sessions, so it must stop and start again without being lost.

### D14. The site's tab icon is a tent, from phase 03

- **Partly replaced by D17.**
- **Decided by:** the owner (2026-12-12), after phase 02 went live without a tab icon.
- **Decision:** the site gets a browser tab icon in phase 03: a new vector drawing of the
  settlement's tent (the settlement badge's motif, D11; the camp's tents, D9), in the game
  screen's icon style, never an original board game image (D1). The owner confirms the icon,
  shown as a picture under For the owner's approval, before phase 03 deploys, and may replace it
  in a later phase.
- **Why:** the site had only the browser's blank default icon, and the icon should come from
  the project's own visual material.

### D15. The second round of the look, and a hidden shoreline

- **Partly replaced by D17.**
- **Decided by:** the owner (2026-12-26), in the note `docs/feedback-notes/2026.12.26 - ready.txt`.
- **Decision:** everything the note calls finished, approved, chosen or confirmed is the owner's own
  decision, and so is its point 18: all 18 points are one phase (16), the game changes first, then
  the 456 tech pictures, with the first batch shown to the owner. It changes earlier decisions:
  - D2: the pictures are one per tech, painted like a cave wall, and are made in 16, not 15.
  - D10: the island's outline is hidden until it is discovered.
  - D11: storms, animals and baskets replace the dashed outlines of event tiles, and the event
    icons are cave paintings of a storm, a deer and baskets. Health is orange, Strength red.
  - D12: the order of the stats panel, the place under the tribes panel and the slate panels
    replace those parts of the approved design.
- **Why:** the owner worked the look out on test pages and approved it there.

### D16. The original font is used after all

- **Decided by:** the owner (2026-12-28), in the note `2026.12.28 - ready.txt`, point 7.
- **Decision:** headings and main buttons use the original board game's font (APREHISTORY), larger
  and with thicker strokes. Small text and numbers keep Alegreya Sans. The owner made the font and
  holds its copyright. It replaces D4; the game changes when the note is built.
- **Why:** the new cave-painting look suits the hand-painted letters, which the earlier style did
  not.

### D17. The whole site looks like cave paintings

- **Decided by:** the owner (2026-12-28), in the note `2026.12.28 - ready.txt`, points 1, 2 and 4 to 13, with the
  approved pictures in `design/sketches/`. Built in phase 18. The details are in Q185.
- **Decision:** the map is painted in flat pictures, over a dark blue cave wall; every button, box, panel and window
  looks like hide, soot or stone with worn edges; the lobby stands before one cave painting. It changes earlier decisions:
  - D3: the land shows in a painted tile, not a 3D one, and the style is the cave paintings', not "earthy, warm".
    Food and extra types stay icons.
  - D6: the board is a piece of light hide with a dark border, and its frames are painted pebbles. Its place and what
    it shows stay.
  - D7: the colours are those of `approved-land-colours.png`, and trees stay inside their tile. What grows on each land
    stays.
  - D8: units are paintings. A tapped unit sits on the ground, not on stones. Which figures a unit has stays.
  - D9: settlements, pens and fields are paintings with the same parts.
  - D11: the badges and the event icons are painted anew, and the edge of an event tile replaces its glow. The
    colours, the motifs and what is marked stay.
  - D12: the design's layout stays; its look goes. The note also gives the look of the screens Claude designed.
  - D14: the tab icon is the painted tent.
  - D15: the pale hide, the plain buttons and the 3 home pictures go. The slate panels in a match, the tech pictures and
    the hidden shoreline stay.
- **Why:** the owner worked the look out on pictures and approved it there.

### D18. A turn that goes by itself, and windows that explain

- **Decided by:** the owner (2026-12-30), in the note `2026.12.30 - ready.txt`, with approved sketches for points 3, 5, 6,
  7, 8 and 10 in `design/sketches/`. Built in phase 19; the gaps are settled in Q213.
- **Decision:** one Idea teaches one discovery, and "tech" is called "discovery". It changes parts of D12:
  - The units and settlements are one ordered list, "Your tribe", in place of two rows.
  - Actions that cannot be taken stay in their place in grey and say why, in place of disappearing.
  - "Upkeep (level X)" under Health replaces the boxes for the upkeep level and cost.
- **Why:** the owner played on the live site. The owner knows that point 1 makes progress slower, and wants it.

### D19. Strength and experience have windows, and the fog fills the game screen

- **Decided by:** the owner (2027-01-02), in the note `2027.01.02 - ready.txt`, with approved pictures in
  `design/sketches/1-7-game-screen/`. Built in phase 20; the gaps are settled in Q247.
- **Decision:** it changes parts of D12, D17 and D18:
  - The painted cave wall leaves the game screen; the map's fog fills it. The lobby keeps its cave painting.
  - Strength and Strength in effect are one stat, and Strength and Experience are buttons that open a window each. Experience
    is spent in its window, and its icon is an eye-like diamond in place of a bone.
  - The player's own board has no lists of units and settlements; "Your tribe" in the bottom bar shows them.
  - End turn and Discoveries change colour, and the card of the tribe whose turn it is has that tribe's colour.
- **Why:** the owner played on the live site and worked the changes out on pictures.

### D20. A player can take back their actions of the turn

- **Decided by:** the owner (2027-01-02), in the note `2027.01.03 - ready.txt`. Built in phase 21; the gaps are settled in Q252.
- **Decision:** an Undo button takes back the player's last action, one more with each press, as far as the beginning of
  their turn. An action that revealed something, had a random result, affected another player or made one choose stays, with
  everything before it. Time is not given back, and the other players see that an action was taken back.
- **Why:** the owner played on the live site.
