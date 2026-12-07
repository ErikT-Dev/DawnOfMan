# Setup

## 1. Players and turn order

- **S1.1** A match has 2, 3 or 4 players.
- **S1.2** The turn order is decided at the start and stays fixed for the whole match. Players
  are numbered 1 to 4 in turn order.

## 2. The map

- **S2.1** The 84 hexes of `data/hexes.yaml` are shuffled and laid face down in 12 columns and
  7 rows. Rows 2, 4 and 6 sit half a hex to the right of the rows above and below them.
- **S2.2** Each player gets 2 neighbouring start hexes, by the number of players (column, row):
  - 2 players: player 1 on (2,4) and (3,4); player 2 on (10,4) and (11,4).
  - 3 players: player 1 on (2,2) and (3,2); player 2 on (10,2) and (11,2); player 3 on (6,6)
    and (7,6).
  - 4 players: player 1 on (2,2) and (3,2); player 2 on (10,2) and (11,2); player 3 on (2,6)
    and (3,6); player 4 on (10,6) and (11,6).
- **S2.3** If a start hex is Mountain Belt or Sea, it is swapped with the nearest face-down hex
  that is neither.
- **S2.4** The start hexes are turned face up, and 1 [Human] of their player is placed on each.

## 3. A tribe's starting values

- **S3.1** Every tribe starts with:

  | Value | Start |
  |---|---|
  | Units | 2 [Human] on its start hexes |
  | Action count | 2 (1 per unit) |
  | Influence count | 1 |
  | Strength | 0 |
  | Food | 3, Food limit 6 |
  | Health | 8, Health limit 8 |
  | Resource pool | empty, resource limit 6 |
  | Upkeep level | 0 |
  | Experience and craft | 0 |
  | Exhaustion counters | 3 in its supply |
  | Victory points | 0 |
  | Age | 0 |
  | Land type | none |

## 4. Decks and events

- **S4.1** The 152 discovery cards of `data/cards.yaml` are split into 7 decks by age, and each
  deck is shuffled on its own.
- **S4.2** The age 0 deck is put in play and its top 3 cards are turned face up: this is the
  card row. The other decks wait in age order.
- **S4.3** The 24 event cards (E2.1) are shuffled and the top 3 are put face up, one in each of
  the 3 event spots.

## 5. Game mode

- **S5.1** At the start the players choose the game mode: in the free mode a card's techs may be
  discovered in any order; in the ordered mode they must be discovered from the bottom of the
  card up (D5.4).
