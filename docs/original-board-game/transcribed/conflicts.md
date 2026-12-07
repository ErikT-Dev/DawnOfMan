# Dawn of Man: conflicts, gaps and unclear points

Everything the files disagree on, leave unfinished or leave unclear, numbered so step 2 can
refer to it. Sources are abbreviated as in `rules.md`.

- **Conflicts (C):** two files say different things. The newest file wins (owner's decision,
  2026-12-06); the winner is marked. The owner may still overrule any of them.
- **Gaps (G):** a file starts a rule and does not finish it, or leaves a value out. These need
  the owner.
- **Unclear (U):** the words can be read more than one way. These need the owner, or a decision
  recorded in step 2.
- **Grid rules (H):** rules that depend on the square card grid and need a hex version (owner's
  decision: Claude proposes them in step 2).

## Conflicts

| # | Topic | Versions, newest first | Wins |
|---|---|---|---|
| C1 | Attack cost | [NR] -2 Action -1 Opportunity -1 Skill -1 Morale · [IC] -2 Action -1 Skill -1 Morale -1 Opportunity -1 Health · [RB] -2 Action -2 Skill -1 Morale -1 Health | [NR] |
| C2 | Hunting | [NR] -1 Action = +4 Food; [Human] hunts for 1 Food until age 2 · [IC] same · [RB] tap [Warrior] or [Leader] on a food tile, -2 Action -1 Skill +4 Food; [Human] cannot hunt | [NR] |
| C3 | Domestication cost | [NR] [IC] -2 Action -1 Production -2 Opportunity · [RB] -2 Action -1 Production | [NR] |
| C4 | Adopting a tradition | [NR] -1 Action -1 Influence · [IC] -1 Action · [RB] (policies) -1 Action | [NR] |
| C5 | Policies vs traditions | [NR] [IC] traditions (list in rules.md 15.3) · [RB] policies (15.2); policies could be stopped, traditions say nothing about stopping | [NR] |
| C6 | +1 Strength tradition | [NR] listed, then "Traditions: remove +1 strength" · [IC] listed · [RB] listed as a policy | [NR]: removed |
| C7 | Food limit tradition | [NR] "(twice)", then "Add 1: increase food limit by 3" · [IC] 2 circles · [RB] twice | [NR]; see U3 |
| C8 | Extra cost of the 0-cost exhaustion and recovery traditions | [NR] extra 6 Opportunity / 6 Culture · [IC] -4 Opportunity / -4 Culture | [NR] |
| C9 | Spirit guidance list | [NR] no "12 Food" · [IC] has "12 Food" | [NR] |
| C10 | Craft per experience | [NR] "5 craft instead of 6" (and "every 5 craft produces 1 experience") · [IC] 6 | [NR] |
| C11 | Starting Food | [NR] 3 · [RB] 6 (the pyramid starts on 6) | [NR] |
| C12 | Production tile output | [NR] "Production tile produces 2 production" · Tile Cards print +1 | [NR] |
| C13 | Event: impassable type | [NR] -2 Health per unit · [IC] -1 Health per unit, and bonus counters | [NR] |
| C14 | Events list | [NR] 3 spots with 3 effects · [IC] 6 numbered effects (events.md) | [NR] |
| C15 | Tile exhaustion cost | [IC] -1 Action -1 Opportunity "+" · [RB] -1 Action -3 Opportunity, +1 Opportunity per exhaustion counter in play | [IC]; see U6 |
| C16 | Tile recover cost | [IC] -1 Influence -2 Culture · [RB] -1 Influence -3 Culture | [IC] |
| C17 | Removing upkeep | [IC] -1 every new age · [RB] also 1 for every 5 Influence | [IC]: no Influence rule |
| C18 | Adding upkeep for traditions | [IC] +1 for adopting traditions · [RB] (policies) +1 per policy | [IC] (same effect) |
| C19 | Experience box | [HB] "-5" gives +1 Strength · [RB] "-6" | [HB]; but see U9 |
| C20 | Victory point for creating units | [RB] "max 4 points, 2 [Human] from starting do not count" · [IC] no limit printed | [IC]; see U10 |
| C21 | Victory point "+1 for 4 upgrade counters" | [IC] yes · [RB] no | [IC] |
| C22 | Victory point for experience | [RB] "(max 1)" each · [IC] no "(max 1)" | [IC]; see U10 |
| C23 | Escape direction | [IC] "moves 2 tiles in same direction" · [RB] attacked player chooses; not toward the attacker; may turn if blocked | [IC]; see U11 |
| C24 | What the attacker gets | [IC] "attacker works that tile without [Human]" · [RB] "attacker works the attacked tile this turn" | [IC] (same effect, clearer) |
| C25 | Courage / Opportunity | [RB] Courage · every newer file Opportunity | Opportunity |
| C26 | Tech card / discovery card | [IC] [TU] discovery card · [TC] [RB] tech card | discovery card |
| C27 | Tech card changes | 30 cards have newer versions in [TU] (`tech-card-updates.yaml`, each with its changes) | [TU] |
| C28 | Fertilizer card in [TU] | printed twice: version A as in v7, version B with Altering Land "Choose one: exhaustion costs 0 Opportunity or Opportunity +1" | **open**: the file does not say which; version B is the only one that changes anything |
| C29 | Cave Setteling card in [TU] | printed twice: version A "Life on Ground: recover costs 0 Culture", version B "Choose one: recover costs 0 Culture or Opportunity +1" | **open**: the file does not say which; version B is printed later in the file |
| C30 | Number of tech cards | [RB] 154 · [TC] 152 | [TC] (the cards that exist) |

## Gaps

| # | Where | What is missing |
|---|---|---|
| G1 | [NR] "Starting position:" | The sentence ends there, followed by a photo of a 3-player game (2 units each, on face-down cards in a grid 7 wide). The Rule Book's starting-position grids (page 2) are too small to copy reliably; they need reading from the printed page or a decision. |
| G2 | [NR] "Upgrade: every one has their own increase in" | The sentence ends there. Presumably each upgrade tile (Influence, Strength, Action) has its own upgrade count instead of one shared count. |
| G3 | [RB] "Rebuild:" | Heading with no text in the Rule Book; [IC] and [NR] give the cost, [NR] adds "destroyed settlement can be rebuilt in a new place". Where and when it can be done is not said. |
| G4 | [RB] "+1" victory point | A victory point line with "+1" and nothing else. |
| G5 | [RB] related techs | "When you take a tech card and have a tech with a same name as one of those written at the bottom, you gain 1 [icon]": the icon is displaced in the Word file and lands at the bottom of the page. The nearest stray icon is Production. |
| G6 | [RB] first turn | "Take 1 tech card from the tech card deck and receive 1 [icon]": the icon is displaced as in G5; a stray Production icon sits on the next line. |
| G7 | [IC] event 6 | "Bonus counter acts as 5" ends there; bonus counters appear nowhere else (and [NR] drops them). |
| G8 | [IC] card steal | "-3 Influence, +" and exhaustion "-1 Action -1 Opportunity, +": the "+" stands for an extra amount the card does not spell out (the Rule Book's versions spell it out). |
| G9 | [TC] card 37, Water Sense | "Health connected to waterbody +1" with no icon (other "Health ..." techs give Health). |
| G10 | [TC] card 39, Body Modifaction | "Ability: (+2 Food)" with no cost and no limit. |
| G11 | [TU] Smithy | "Work: ability: -2 Influence +1 Skill () (limit 1)": empty brackets. |
| G12 | [TU] drafts | 5 unfinished frames with stray letters (`tech-card-updates.yaml`, drafts). |
| G13 | [TC] side notes | Words beside the card pages, outside any card: "Wisdom", "Spread", "Crafting" (page 3), "Attaching" (page 5), "Herding Stick", "Herding Bell" (page 15), "Traditions" (page 19). Possibly names for future cards. |
| G14 | Related tech names | 14 names at the bottom of cards match no tech exactly, mostly spelling: Tool Using / Tool Making (Using Tools, Making Tools?), Social Image (Socail Image), Herbal Remedey, Orche (Ocrhe), The Unkown, Shamansim, War Painting (War Paintings), Tribe Identity (Tribal Identity), Nomandic Life, Water Carring (Water Carrying), Sex Labor (Sex Divison Labor), Milk (Animal Milk?), Carfting (no tech "Crafting" exists; see G13). |
| G15 | [NR] research card | "If card does not have work, then in order to fully complete the card you must work once": whether that work is the normal work cost is not said. |

## Unclear

| # | Where | The question |
|---|---|---|
| U1 | Events | Are the 3 event "tile cards" the type cards of the Event Cards file? What do the dice in the photo do? What is a "non-research token turn"? |
| U2 | Spirit guidance | Are the amounts (4 Health, 9 Food, ...) paid to remove the upkeep counter, or must the player hold them? Each one once (one circle each)? |
| U3 | Food limit tradition | Does "Add 1: increase food limit by 3" mean it can now be taken three times, or that one more tradition is added? |
| U4 | Craft | What is craft for besides experience? Where is it tracked (no board shows it)? "Work adds 2 craft": every work (tech work, age unlock work)? |
| U5 | Trade rewards on techs | "Trade +1 Skill": the files say trade gives +1 Food and costs Influence per "different resource"; what resources are traded, and does a "Trade +1 X" tech add X to each trade? |
| U6 | Exhaustion "+" | Is the extra cost per exhaustion counter in play still +1 Opportunity ([RB]), with the base now -1 Opportunity instead of -3? |
| U7 | Hunting | [NR] "-1 Action = +4 Food": does it still need a food tile and tapping the unit? Can every unit type hunt, and from which age can [Warrior] hunt (they unlock at age 2, when [Human] stop)? |
| U8 | Resource limit | Does the limit of 6 count Research and Birth too? Is Research the only resource limited to one ("only one can be owned at a time")? |
| U9 | Experience | The box is "-5" on the board, but the victory point says "using -6 experience". Is it +1 victory point for using the -5 box? |
| U10 | Victory points | Do "every time you create a unit" and the experience points have a maximum? |
| U11 | Escape | Who chooses the direction now, and what happens when the unit cannot move 2 tiles? |
| U12 | Connected | "Connected" means "the tile itself has that something or is next to that something" [RB]; for units, does "connected" mean adjacent? |
| U13 | Strength | Is Strength a player count (one number for all units, shown on the shared board) with [Human] counting half? Which unit's Strength counts in an attack? |
| U14 | Free research | "Every second turn": counted from each player's first turn? |
| U15 | Upgrade cost | "Pay its amount once more for every upgrade count": the tile's whole cost again per upgrade count? |
| U16 | Settlement Strength | "Tile on settlement has +1 Strength for every 2 Influence you have": Strength of a defender on that tile? |

## Grid rules that need a hex version

The original map is a 6×7 grid of cards, 2 square tiles per card (a 12×7 grid of tiles). The
online game uses hexes. These rules depend on the square grid:

| # | Rule | Why it depends on the grid |
|---|---|---|
| H1 | Map layout 6×7 cards, 2 tiles each; opening a card opens 2 tiles | A hex map has single hexes, not 2-tile cards |
| H2 | Land type = the right-hand tile of your starting card | "Right-hand" of a card |
| H3 | Card orientation (top 3 rows upside down, bottom 4 right way up) | Decides which tile is left or right on a card |
| H4 | Starting positions on the 6×7 grid, per player count | Grid coordinates |
| H5 | Scouting opens the next card and "another tile card next to the newly opened tile card" | Card-sized reveal |
| H6 | Village range includes "diagonally connected" tiles (the 8 squares around) | A hex has 6 neighbours and no diagonals |
| H7 | Escape moves 2 tiles "in the same direction" / "straight direction" | Straight lines differ on hexes |
| H8 | Trade range "a tile between" two [Human] | Distance on a hex grid |
| H9 | Events change "tile cards" in 3 spots | Depends on U1 |
