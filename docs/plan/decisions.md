# Decisions

Decisions about the plan, numbered D1, D2, … in the order they are made. A decision is never
renumbered; a decision that replaces another says so, and the old one says "replaced by Dn".

## Open

Decisions a phase needs before it starts. In build mode `builds-alone`, Claude settles them
(`kit/process/plan.md`, "Deciding without the owner") and moves them to Decided with a pointer
to `open-questions.md`.

### Rules that come with the map design

- **Raised by:** the owner (2026-12-08).
- **Open:** the map design is approved (D6 to D9). It comes with rules that the spec does not
  have yet, or that contradict it. Each is put to the owner and written into the spec before
  anything is built (WF-03):
  - **Map size and shape.** S2.1 lays the 84 hexes in 12 columns and 7 rows. The approved map
    is an island of about 60 land hexes in a ring of sea, roughly square, with an uneven coast.
  - **Which hexes make the map.** Every hex in `data/hexes.yaml` is unique. A map smaller than
    84 hexes needs a rule for which hexes it uses; the mock-up repeated hexes when a land type
    ran out.
  - **The four Sea hexes** of `data/hexes.yaml`: part of the sea ring, inland water, or dropped.
  - **How land types are placed.** The approved mock-up places each land type in pockets of 1
    to 5 hexes, in two or three places on the island, with about the same number of hexes per
    land type and the two Mountain Belt hexes side by side.
  - **Start hexes.** S2.2 gives start hexes by column and row, which an island does not have.
  - **Face-down hexes.** S2.1 lays the hexes face down; the design does not yet show an
    unexplored hex.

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

### D3. Land types are terrain; food and extra types are icons

- **Decided by:** the owner (2026-12-07).
- **Decision:** a hex's 3D tile shows its land type through its terrain. Its food or extra type
  is shown as an icon on the tile, not as a 3D prop, so players can tell every hex apart at a
  glance. The look is the "earthy, warm" style chosen from the Blender samples.
- **Why:** small 3D props for food types cannot be told apart at normal zoom.

### D4. The original font is not used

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

- **Decided by:** the owner (2026-12-08).
- **Decision:** units stand directly on the terrain, with no base, in their tribe's colour
  (red, blue, purple, white). A Human is one figure carrying a basket of food with a visible
  outline. A Warrior is two men, one with a stone club and one with a stone axe. A Leader is
  three figures: the Leader in front, with a feather headdress and a flint-tipped spear with
  ties in the tribe's colour, a man with a club and an unarmed man. A tapped unit's figures sit
  on stones. Reference: `docs/design/map/units.jpg`.
- **Why:** the number and kind of figures tells the units apart without reading anything.

### D9. Settlements and domestication

- **Decided by:** the owner (2026-12-08).
- **Decision:** a settlement is a camp of two tents, a fire, a drying rack and a pennant; a
  village is five huts, a totem and a palisade; a city is a longhouse, huts, standing stones, a
  stone wall and two pennants. Domesticated animals are a fenced pen with animals; domesticated
  grains are a field of grain. Pennants and decorations are in the tribe's colour. Reference:
  `docs/design/map/settlements.jpg`.
- **Why:** each level of settlement must look bigger and more permanent than the one before.
