# Discovery cards

## 1. The cards

- **D1.1** There are 152 discovery cards, listed in `data/cards.yaml`. Each holds 3 discoveries and
  an age, 0 to 6. A discovery is one of the 3 effects on a discovery card.
- **D1.2** There is one deck per age. Only one deck is in play at a time, starting with age 0.
- **D1.3** The related discoveries printed at the bottom of a card are for reference only and have
  no effect in play.

## 2. The card row and taking cards

- **D2.1** The card row holds 3 face-up cards from the deck in play. A player takes one of them
  by paying -1 Influence.
- **D2.2** The cards taken from the row are counted over the whole game, for all players and
  ages together. After a card is taken, the remaining cards move up to first and second place.
  If it was the 2nd, 4th, 6th and so on card taken, the first remaining card is discarded and
  the other moves to first place. Then the row is refilled to 3 cards from the deck.
- **D2.3** When the deck in play runs out, the remaining cards stay in the row. When one of them
  is taken, the cards left in the row are discarded, the next age's deck comes into play and the
  row is filled with 3 new cards from it.
- **D2.4** When the age 6 deck becomes empty, by turning up or drawing its last card, the game
  ends at the end of that round (T6.1).
- **D2.5** Some discoveries give a bonus "when you receive a discovery card": taking, stealing or
  drawing one (D7.27).

## 3. Holding cards

- **D3.1** A player can hold 3 cards that are not yet complete. Discoveries that say "Can hold 1
  discovery card more" add a holding place each.
- **D3.2** A player cannot take or steal a card while all their holding places are full.
- **D3.3** A complete card no longer takes a holding place.

## 4. Stealing a card

- **D4.1** A player can take a card from another player if none of its discoveries has been learned.
  It costs -3 Influence, plus 1 Influence for every Influence that player left unspent at the end of
  their last turn (T5.9).

## 5. Learning discoveries

- **D5.1** In each summer round a player receives 1 Idea in their morning (T1.3). It can be kept for
  a later turn and is spent on learning a discovery, which costs 1 Action as with any other Idea,
  but it scores no victory point (SC1.1). If the player already holds an Idea, the free one is lost;
  if their pool is full, TB1.2 applies.
- **D5.2** Discover: the player pays -1 Idea -1 Action and learns 1 discovery of their choice, on
  any card they hold. Learning 2 takes the action twice, with a second Idea gained after the first
  is spent (TB1.3). A discovery is learned only with this action.
- **D5.3** A card's 3 discoveries may be learned in any order.
- **D5.5** A learned discovery is in effect at once, unless its effect starts with "Master:". Such a
  discovery is in effect only after it has been mastered (A2).

## 6. Completing a card

- **D6.1** A card is complete when all 3 of its discoveries are learned and in effect. A card that
  has no "Master:" discovery must also be mastered once before it is complete.
- **D6.2** A complete card belongs to its player for the rest of the game, frees its holding
  place and can raise the tribe's age (AG1.1).
- **D6.3** A discovery that offers a choice between a "Master:" effect and another counts as a
  "Master:" discovery only when the "Master:" effect is chosen. The choice is made when the
  discovery is learned (D7.5), also when the whole choice starts with "Master:".

## 7. How the effects of discoveries are read

- **D7.1** "Health +1 Health": hexes of that forage type give that much more when foraged. The
  same goes for a food type, extra type or land type ("Berries +1 Food", "Waterbody +1 Food")
  and for "Settlement" (D7.17). "Hunting", "Scouting", "Trade" and "Attack": that action gives
  that much more each time it is taken.
- **D7.2** "Ability: … (limit 1)": an action the player may take in the actions part of their
  turn, paying what it shows, at most as many times per turn as its limit.
- **D7.3** "Master: …": in effect only after it is mastered (A2).
- **D7.4** "Pay: …": a one-time purchase the player may make at any later point in the actions
  part of their turn. "Pay: -1 Birth +1 Food per turn" is paid once and gives +1 Food in every
  morning of the player for the rest of the game.
- **D7.5** "Choose one: …": the player chooses when the discovery is learned; the choice lasts.
- **D7.6** An effect in brackets: when the player already has the effect before the brackets from
  another discovery, they get the one in the brackets instead. The effects before the brackets must
  be written exactly the same. With 3 discoveries "Production +1 Skill (+1 Food)", a foraged
  Production hex gives 1 Skill and 2 Food more.
- **D7.7** "Connected": on the hex or on a neighbouring hex (M2.3).
- **D7.8** "Settlement": settlements, villages and cities are all settlements.
- **D7.9** The past tense ("moved", "were connected", "hunted") happens at the end of the turn (T4.1).
- **D7.10** "When starved": when the player was short of Food at the end of the turn (T5.13). The
  gain comes right after the feeding step (T5.6).
- **D7.11** "When attacked": at once, when one of the player's units is attacked, also during
  another player's turn.
- **D7.12** "Increase resource limit by 3": the resource limit rises by 3 (TB1.4).
- **D7.13** "Lower upkeep level by 1": the upkeep level drops by 1 (TB7.1).
- **D7.14** "Increase Action count by 1", "increase Influence count by 1": the count rises by 1
  for good, from the next morning (TB4.5).
- **D7.15** Two discoveries with the same effect each give it, so the effects add up. Each
  discovery's ability, extra move and free move is its own, with its own limit.
- **D7.16** "X connected to Y +Z": hexes of forage type X that are connected to a hex of type Y
  give Z more when foraged. "Food" and "food" in a discovery mean a food hex.
- **D7.17** "Settlement +X": foraging a hex with one of the tribe's settlements gives X more, also
  when its city forages its own hex (ST3.3). "Settlement connected to Y +X": the same, when the
  settlement's hex is connected to a hex of type Y.
- **D7.18** Past-tense effects (D7.9) count as follows:

  | Effect | Gives its gain |
  |---|---|
  | When [Human] moved to, from, from or to, or into a type | once for every [Human] of the tribe that made such a move in the turn |
  | When [Warrior] moved to your home terrain | once for every [Warrior] of the tribe that did |
  | When 2 [Human] moved | once, if at least 2 of the tribe's [Human] moved in the turn |
  | When 2 of your [Human] were connected | once, if 2 of the tribe's [Human] stand on neighbouring hexes at the end of the turn |
  | When [Leader] was connected to your unit | once, if the tribe's [Leader] stands next to another of its units at the end of the turn |
  | When [Leader] was connected to settlement | once, if the tribe's [Leader] is connected to one of its settlements at the end of the turn |
  | When hunted | once for every hunt the tribe made in the turn |

- **D7.19** "While you have no [Leader] you receive +1 Food each turn": +1 Food in every morning
  in which the tribe has no [Leader].
- **D7.20** "Increase Action count by 1 once you have X", "Increase Influence count by 1 once
  you have X": the count is 1 higher while the tribe has X, from the next morning (TB4.5), like
  the bonuses of TB4.3.
- **D7.21** "[Human] +1 Strength", "[Leader] and all [Human] connected to [Leader] +1 Strength"
  and "Hexes connected to settlement +1 Strength" are bonuses in combat (C1.2), not a rise of the
  tribe's Strength. The last one applies to the tribe's units on hexes connected to its
  settlements, and to a settlement that defends with no unit on it (C4.2). "+1 Strength" alone
  raises the tribe's Strength (TB4.4).
- **D7.22** "One [Human] can move second time for -2 Action": one more [Human] each turn can make
  a second move, paying 2 Action for it; "for -1 Action" pays 1. "One [Warrior] …" works the same
  for a [Warrior]. A [Human] or [Warrior] moves at most twice in a turn.
- **D7.23** "1 free move": one move each turn costs no Action. "Moving to and from settlement is
  free": a move onto or off a hex with one of the tribe's settlements costs no Action. Either
  way the move still uses up the unit's move.
- **D7.24** "Ability: tap [Human] +2 Food" and "Ability: tap [Warrior] +1 Skill": the player taps
  an untapped unit of that kind and gains what it shows; each unit can be tapped for it once,
  since it is then tapped (U3.2).
- **D7.25** "Ability: turn settlement hex into Birth this turn": once per turn, at no cost, one
  hex with one of the tribe's settlements has the forage type Birth for that tribe until the end
  of the turn. "Ability: -1 Action, Settlement +1 Health (limit 1)": the tribe pays 1 Action and
  gains 1 Health; it needs a settlement.
- **D7.26** "Choose a food type bonus another player has for you too": the player chooses one
  discovery that another player has learned and that says "<food type> +1 Food" (such as "Berries +1
  Food"), and that the player does not have. They get its effect for good. If no other player has
  one when the discovery is learned, the player makes the choice later, once, as a free action.
- **D7.27** "When no trade occurs you can draw a discovery card": an ability, once per turn, while
  the tribe has not traded in the turn. The tribe takes the top card of the deck in play, at no
  cost, into a free holding place; it does not count as taken from the card row (D2.2). After
  it, the tribe cannot trade in that turn. "… and +1 craft" also gives 1 craft.
- **D7.28** "Exhausting connected to settlement costs 1 Opportunity more": another tribe pays 1
  Opportunity more to exhaust a hex connected to one of this tribe's settlements.
- **D7.29** "Every build": every time the tribe builds, upgrades or rebuilds a settlement. An
  Action gained by "Every build", "Every train" or "Attack +1 Action" can be spent at once.
- **D7.30** "Earn 1 extra experience when connected to your home terrain": the tribe earns 1
  more experience for an attack made by a unit connected to its home terrain.
- **D7.31** "Hunting connected to your unit +1 Opportunity": a hunt gives +1 Opportunity when
  another of the tribe's units stands next to the hunting unit.
- **D7.32** Discovery texts the rules above do not spell out are read as follows:

  | Text | Effect |
  |---|---|
  | "Opportunity +1" (in "Choose one: hex exhaustion costs 0 Opportunity or Opportunity +1") | "Opportunity +1 Opportunity" (D7.1) |
  | "Hex exhaustion costs 0 Opportunity" | exhausting a hex costs the tribe no Opportunity at all, the part for its counters included (W4) |
  | "Hex recovery costs 0 Culture" | recovering a hex costs the tribe no Culture |
  | "Increase Food limit by 3" | the Food limit rises by 3 (TB2.1), like D7.12 |
  | "Trade range +N" | the trade range is N hexes longer (TR1.3) |
  | "[Leader] second move is free" | the [Leader]'s second move of the turn costs no Action (D7.23) |
  | "Attack +X" | every attack gives X more (D7.1); an Action gained so can be spent at once (D7.29) |
  | "Attacked enemy loses 1 Health more" | the attacked tribe loses 1 Health more than C2.5 says |
  | "Earn 1 extra experience from attack" | every attack earns the tribe 1 experience more |
  | "When attacked the attacker receives -1 Health" | the attacking tribe loses 1 Health at once (D7.11), and TB3.3 applies if it reaches 0 |
  | "Every mastering +1 Morale" | every mastering of a discovery, a card or an age gives 1 Morale (A2) |
  | "Waterbody food hexes" | hexes of the extra type Waterbody whose forage type is Food |
