# Working hexes

## 1. How hexes are worked

- **W1.1** In the evening, each of the tribe's untapped [Human] and its untapped [Leader] may work
  the hex it stands on. The player chooses which of them work and in what order (T5.2).
- **W1.2** Working a hex gives what its effect shows with a plus and costs what it shows with a
  minus. If the player cannot pay the cost, the hex is not worked.
- **W1.3** Techs add to what a working type gives: "Health +1 Health" means a Health hex gives
  1 Health more when worked.
- **W1.4** A [Warrior] or [Leader] that attacked this turn works the hex it attacked (C2.6).
- **W1.5** A city works its own hex every evening without a unit (ST3.3).
- **W1.6** Exhausted hexes, Inhospitable hexes (E1.4), Mountain Belt and Sea are never worked.

## 2. Working types

- **W2.1** The working types, as printed on the hexes of `data/hexes.yaml`:

  | Working type | Hexes | Effect |
  |---|---|---|
  | Food | 30 | +3 Food |
  | Culture | 7 | +1 Culture |
  | Skill | 6 | +1 Skill -1 Opportunity |
  | Morale | 6 | +1 Morale -1 Culture |
  | Opportunity | 6 | +1 Opportunity |
  | Production | 6 | +2 Production -2 Skill -2 Morale -1 Health |
  | Health | 6 | +1 Health +1 Food, or +2 Health |
  | Birth | 4 | +1 Birth -6 Food -2 Health |
  | Experimenting | 4 | +1 Idea -3 Production or -4 Production, -1 Skill -1 Culture |
  | Influence | 1 | Influence count +1; -6 Culture (upgrade hex) |
  | Strength | 1 | Strength +1; -6 Opportunity (upgrade hex) |
  | Action | 1 | Action count +1; -5 Morale (upgrade hex) |
  | Impassable | 6 | Mountain Belt and Sea; never worked |

## 3. Upgrade hexes

- **W3.1** The Influence, Strength and Action hexes raise a count for good: working one raises
  the Influence count, Strength or Action count by 1.
- **W3.2** Each of the three has its own upgrade count, which also rises by 1.
- **W3.3** Working an upgrade hex costs its printed cost, plus 3 more for every upgrade of that
  kind the tribe already has:

  | Upgrade hex | 1st | 2nd | 3rd |
  |---|---|---|---|
  | Influence, paid in Culture | 6 | 9 | 12 |
  | Strength, paid in Opportunity | 6 | 9 | 12 |
  | Action, paid in Morale | 5 | 8 | 11 |

- **W3.4** The cost is paid from the resource pool, so it must fit in the resource limit (TB1.2):
  6 at the beginning of the game, 9 and 12 with the tradition More resources.

## 4. Exhausting and recovering hexes

- **W4.1** Exhaust (once hex exhaustion is unlocked): the tribe puts one of its exhaustion
  counters on a face-up hex connected to one of its units. It costs -1 Action -1 Opportunity,
  plus 1 Opportunity for every exhaustion counter it already has on the map. A tribe has 3
  counters.
- **W4.2** An exhausted hex cannot be worked and nothing can be built on it.
- **W4.3** A hex with a settlement cannot be exhausted.
- **W4.4** Recover (once hex recovery is unlocked): in the evening, after the hexes have been
  worked, the tribe removes an exhaustion counter from a hex connected to one of its units. It
  costs -1 Influence -2 Culture. The counter goes back to its owner.
