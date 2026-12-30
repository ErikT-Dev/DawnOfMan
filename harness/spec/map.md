# The map

## 1. The hexes

- **M1.1** The map has the 84 hexes of `data/hexes.yaml`: 78 land hexes, 2 Mountain Belt and
  4 Sea. Every hex is a tile of its own.
- **M1.2** Each hex shows its land type in its picture. The board on the hex shows its food
  type or extra type and its forage type in its upper half, and what foraging it gives in its
  bottom half.
- **M1.3** Land types: Forest, Highlands, Jungle, Meadows, Shrublands, Taiga, Tundra, Wetlands;
  and Mountain Belt and Sea.
- **M1.4** Food types: Berries, Fruits, Leafy Greens, Legumes, Mushrooms, Nuts, Tubers. Extra
  types: Waterbody, Mountain, Herds, Grains. A hex whose forage type is Food is a food hex (W2.1).
- **M1.5** A rule that names a type, such as "Mushrooms", "Waterbody" or "Taiga", means every
  hex of that land type or with that food or extra type. A rule that names a forage type, such
  as "Skill +1 Skill", means the hexes with that forage type. The 4 Sea hexes have the extra
  type Waterbody and the 2 Mountain Belt hexes the extra type Mountain, so they count wherever
  Waterbody or Mountain is named, such as "connected to Waterbody".
- **M1.6** The map is an island (S2.1). The open sea around it is not part of the map: it is
  not a hex, has no type and can never be entered, also once crossing the sea is unlocked. It is not the Sea land type of M1.3.

## 2. Neighbours, connected and distance

- **M2.1** Every hex touches up to 6 others: its neighbours.
- **M2.2** The distance between two hexes is the number of steps from neighbour to neighbour
  needed to get from one to the other.
- **M2.3** A hex is connected to something when the hex itself has that thing or one of its
  neighbours has it. Two units are connected when they stand on neighbouring hexes.

## 3. Unexplored hexes

- **M3.1** Hexes start face down. A face-down hex is unexplored: no unit can enter it and
  nothing can be done on it. It counts as no type for any rule: "connected to Waterbody" looks
  only at face-up hexes.
- **M3.2** Hexes are turned face up at the start of the match (S2.5, S2.6) and by scouting (U6). A
  hex then stays face up for the rest of the game, for every player.
- **M3.3** Every player sees a face-down hex only when it is next to a face-up one, and sees of
  it only that it is there. Everything further away is hidden, land and open sea alike, so the
  outline of the island is discovered hex by hex.

## 4. Hexes that are hard to cross

- **M4.1** Mountain Belt can never be entered.
- **M4.2** Sea cannot be entered until the tribe has unlocked crossing the sea (age 6, AG1.3).
- **M4.3** Other Mountain and Waterbody hexes can be entered, but a unit standing on one cannot
  move straight to another; it must first step onto a hex that is neither. This holds on Sea
  too, once crossing the sea is unlocked.
- **M4.4** Once a tribe has a boat discovery (Raft, Logboat or Hide Boat: "Waterbody is no longer
  impassable"), Waterbody no longer counts for M4.3; Mountain still does. A boat discovery does not
  let units enter Sea.
- **M4.5** A unit standing on a hex it could not enter (because of an event, or after losing the
  ability) may still leave it, but not come back.

## 5. Home terrain

- **M5.1** A tribe has no home terrain at the beginning of the game. With the tradition Choose
  home terrain (TD1.2) it chooses the land type of a hex one of its [Human] stands on; from then
  on that land type is its home terrain.
- **M5.2** The tribe gains +1 Food each time one of its [Human] moves onto a hex of its home
  terrain.
- **M5.3** A unit of the tribe has +1 Strength when it is attacked on a hex of its home terrain.
