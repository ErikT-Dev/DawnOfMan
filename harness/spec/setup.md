# Setup

## 1. Players and turn order

- **S1.1** A match has 2, 3 or 4 players.
- **S1.2** The turn order is decided at the beginning of the game and stays fixed for the whole
  match. Players are numbered 1 to 4 in turn order.

## 2. The map

- **S2.1** Every match is played on a new island made from all 84 hexes of `data/hexes.yaml`,
  whatever the number of players. The island is built around one hex, its centre. It is one
  piece with no gaps, roughly as wide as it is tall, with an uneven coast, and open sea
  surrounds it (M1.6). All hexes are laid face down (M3.1).
- **S2.2** Each of the 8 land types (M1.3) is split into 2 to 4 pockets of 1 to 5 neighbouring
  hexes, and the pockets are spread over the island. Two pockets of the same land type never
  touch. Within a land type, which hex goes where is random.
- **S2.3** The 2 Mountain Belt hexes are neighbours, and neither touches the open sea. Each
  of the 4 Sea hexes touches the open sea, as a bay.
- **S2.4** Each player gets 2 start hexes, never Mountain Belt or Sea:
  - one start hex is 4 hexes from the centre and the other 5 hexes from the centre;
  - a player's two start hexes are 7 hexes apart;
  - a start hex is at least 3 hexes from every start hex of the other players;
  - the start is the same for every player: the distances from a player's two start hexes to
    all the other players' start hexes are the same list of numbers for every player;
  - at least one neighbour of every start hex is neither Mountain Belt nor Sea.
- **S2.5** The start hexes are turned face up, and 1 [Human] of their player is placed on each.
- **S2.6** Once the event cards lie in their spots (S4.3), 1 more hex is turned face up next to each
  of these [Human], so 4 hexes are face up for each player. It is picked at random from the
  neighbours that [Human] could move onto in its first turn: not Mountain Belt or Sea, not an
  Inhospitable hex (E1.4), and not another Mountain or Waterbody hex when the [Human] stands on one
  (M4.3). If it could move onto none of them, the hex is picked from all its neighbours that are
  not Mountain Belt or Sea.
- **S2.7** The hexes of S2.6 cost the player nothing and give nothing: they do not count as
  scouting (U6).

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
  | Resource pool | 1 Production (T2.1), resource limit 6 |
  | Upkeep level | 0 |
  | Experience and craft | 0 |
  | Exhaustion counters | 3 in its supply |
  | Victory points | 0 |
  | Age | 0 |
  | Home terrain | none |

## 4. Decks and events

- **S4.1** The 152 discovery cards of `data/cards.yaml` are split into 7 decks by age, and each
  deck is shuffled on its own.
- **S4.2** The age 0 deck is put in play and its top 3 cards are turned face up: this is the
  card row. The other decks wait in age order.
- **S4.3** The 24 event cards (E2.1) are shuffled and the top 3 are put face up, one in each of
  the 3 event spots. The other 21 stay face down as the event deck.
