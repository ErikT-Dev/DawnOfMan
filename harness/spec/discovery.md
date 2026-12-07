# Discovery cards

## 1. The cards

- **D1.1** There are 152 discovery cards, listed in `data/cards.yaml`. Each holds 3 techs and an
  age, 0 to 6.
- **D1.2** There is one deck per age. Only one deck is in play at a time, starting with age 0.
- **D1.3** The related techs printed at the bottom of a card are for reference only and have no
  effect in play.

## 2. The card row and taking cards

- **D2.1** The card row holds 3 face-up cards from the deck in play. A player takes one of them
  by paying -1 Influence.
- **D2.2** After a card is taken, the row is refilled:
  - 2 players: the other 2 cards are discarded and 3 new ones are turned up.
  - 3 players: the first remaining card is discarded, the other moves to first place, and 2 new
    ones are turned up.
  - 4 players: players 1 and 2 are the discarders. When a discarder takes a card, the first
    remaining card is discarded, the other moves to first place, and 2 new ones are turned up.
    When player 3 or 4 takes a card, the remaining cards move to first and second place and 1
    new one is turned up.
- **D2.3** When the deck in play runs out, the remaining cards stay in the row. When one of them
  is taken, the next age's deck comes into play and the row is filled with 3 new cards from it.
- **D2.4** When the last card of the age 6 deck is turned up, the game ends at the end of that
  round (T6.1).
- **D2.5** Some techs give a bonus "when you receive a discovery card": taking or stealing one.

## 3. Holding cards

- **D3.1** A player can hold 3 cards that are not yet complete. Techs that say "Can hold 1
  discovery card more" add a holding place each.
- **D3.2** A player cannot take or steal a card while all their holding places are full.
- **D3.3** A complete card no longer takes a holding place.

## 4. Stealing a card

- **D4.1** A player can take a card from another player if none of its techs has been
  discovered. It costs -3 Influence, plus 1 Influence for every Influence that player left
  unspent at the end of their last turn (T5.9).

## 5. Discovering techs

- **D5.1** In each day round a player receives 1 Research in their morning (T1.3). It is like any
  other Research: it scores 1 victory point (SC1.1), it can be kept for a later turn, and it is
  spent on a discovery. If the player already holds a Research, or their pool is full, the free
  one is lost and scores nothing.
- **D5.2** Discover: the player pays -1 Research -1 Action and discovers 2 techs on cards they
  hold.
- **D5.3** In the free game mode a card's 3 techs may be discovered in any order.
- **D5.4** In the ordered game mode a card's techs must be discovered from the bottom of the card
  up.
- **D5.5** A discovered tech is in effect at once, unless its effect starts with "Work:". Such a
  tech is in effect only after it has been worked (A2).

## 6. Completing a card

- **D6.1** A card is complete when all 3 of its techs are discovered and in effect. A card that
  has no "Work:" tech must also be worked once before it is complete.
- **D6.2** A complete card belongs to its player for the rest of the game, frees its holding
  place and can raise the tribe's age (AG1.1).

## 7. How tech effects are read

- **D7.1** "Health +1 Health": hexes of that working type give that much more when worked. The
  same goes for "Hunting", "Scouting", "Trade", "Birth", "Settlement" and the like: that action
  or hex gives more.
- **D7.2** "Ability: … (limit 1)": an action the player may take in the actions part of their
  turn, paying what it shows, at most as many times per turn as its limit.
- **D7.3** "Work: …": in effect only after the work is done (A2).
- **D7.4** "Pay: …": a one-time purchase the player may make at any later point in the actions
  part of their turn.
- **D7.5** "Choose one: …": the player chooses when the tech is discovered; the choice lasts.
- **D7.6** An effect in brackets: when the player already has the effect before the brackets from
  another tech, they get the one in the brackets instead. With 3 techs "Production +1 Skill
  (+1 Food)", a worked Production hex gives 1 Skill and 2 Food more.
- **D7.7** "Connected": on the hex or on a neighbouring hex (M2.3).
- **D7.8** "Settlement": settlements, villages and cities are all settlements.
- **D7.9** The past tense ("moved", "were connected", "hunted") happens in the evening (T4.1).
- **D7.10** "When starved": when the player was short of Food at the end of the turn (T5.8).
- **D7.11** "When attacked": when one of the player's units is attacked.
- **D7.12** "+3 resource counters": the resource limit rises by 3 (TB1.4).
- **D7.13** "-1 upkeep counter": the upkeep level drops by 1 (TB7.1).
- **D7.14** "Increase Action count by 1", "increase Influence count by 1": the count rises by 1
  for good, from the next morning (TB4.5).
