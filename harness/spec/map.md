# The map

## 1. The hexes

- **M1.1** The map has the 84 hexes of `data/hexes.yaml`: 78 land hexes, 2 Mountain Belt and
  4 Sea. Every hex is a tile of its own.
- **M1.2** Each hex shows a land type at the top, a working type and its effect in the middle,
  and a food type or extra type at the bottom.
- **M1.3** Land types: Forest, Highlands, Jungle, Meadows, Shrublands, Taiga, Tundra, Wetlands;
  and Mountain Belt and Sea.
- **M1.4** Food types: Berries, Fruits, Leafy Greens, Legumes, Mushrooms, Nuts, Tubers. Extra
  types: Waterbody, Mountain, Herds, Grains. A hex with a food type at the bottom is a food hex.
- **M1.5** A rule that names a type, such as "Mushrooms", "Waterbody" or "Taiga", means every
  hex that shows that type at the top or at the bottom. A rule that names a working type, such
  as "Skill +1 Skill", means the hexes with that working type.
- **M1.6** The map is an island (S2.1). The ring of sea around it is not part of the map: it is
  not a hex, has no type and can never be entered. It is not the Sea land type of M1.3.

## 2. Neighbours, connected and distance

- **M2.1** Every hex touches up to 6 others: its neighbours.
- **M2.2** The distance between two hexes is the number of steps from neighbour to neighbour
  needed to get from one to the other.
- **M2.3** A hex is connected to something when the hex itself has that thing or one of its
  neighbours has it. Two units are connected when they stand on neighbouring hexes.

## 3. Unexplored hexes

- **M3.1** Hexes start face down. A face-down hex is unexplored: no unit can enter it and
  nothing can be done on it.
- **M3.2** A hex is turned face up by scouting (U6) and then stays face up for the rest of the
  game, for every player.
- **M3.3** Every player sees where every face-down hex lies, so the outline of the island is
  known from the beginning of the game, but nothing else about a face-down hex.

## 4. Hexes that are hard to cross

- **M4.1** Mountain Belt can never be entered.
- **M4.2** Sea cannot be entered until the tribe has unlocked crossing the sea (age 6, AG1.3).
- **M4.3** Mountain and Waterbody hexes can be entered, but a unit standing on one cannot move
  straight to another; it must first step onto a hex that is neither.
- **M4.4** Once a tribe has a boat tech (Raft, Logboat or Hide Boat: "Waterbody is no longer
  impassable"), Waterbody no longer counts for M4.3; Mountain still does. A boat tech does not
  let units enter Sea.
- **M4.5** A unit standing on a hex it could not enter (because of an event, or after losing the
  ability) may still leave it, but not come back.

## 5. Land type

- **M5.1** A tribe has no land type at the beginning of the game. With the tradition Choose land
  type (TD1.2) it chooses the land type of a hex one of its [Human] stands on; from then on that
  is its land type.
- **M5.2** The tribe gains +1 Food each time one of its [Human] moves onto a hex of its land
  type.
- **M5.3** A unit of the tribe has +1 Strength when it is attacked on a hex of its land type.
