# Decisions

Decisions about the plan, numbered D1, D2, … in the order they are made. A decision is never
renumbered; a decision that replaces another says so, and the old one says "replaced by Dn".

## Open

Decisions a phase needs before it starts. In build mode `builds-alone`, Claude settles them
(`kit/process/plan.md`, "Deciding without the owner") and moves them to Decided with a pointer
to `open-questions.md`.

None yet.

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

- **Decided by:** the owner (2026-12-08).
- **Decision:** a hex's food or extra type and its working type are shown together on one label
  that floats above the middle of the tile on a thin pole (the "signpost" mock-up). The food or
  extra type sits in a round frame and the working type in a hexagonal one. The game draws the
  label over the terrain, so nothing hides it. Sea, Mountain Belt and face-down hexes carry no
  label.
- **Why:** in the map mock-ups, icons lying on the ground were hidden by trees, and standing
  badges were hard to match to their hex; the pole shows which hex a label belongs to.

