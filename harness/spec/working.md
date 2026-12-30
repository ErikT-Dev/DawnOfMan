# Foraging the land

## 1. How the land is foraged

- **W1.1** Forage the land, an action: an untapped [Human] or the untapped [Leader] forages the
  hex it stands on. It costs no Action, and the unit is tapped (U3). The player chooses which
  units forage and in what order, so a resource gained on one hex can pay for the next.
- **W1.2** Foraging a hex gives what its effect shows with a plus and costs what it shows with a
  minus. Health pays for missing Food (A1.6). If the player cannot pay the cost, the hex cannot be
  foraged (A1.5, A1.7). Where the effect offers a choice, such as on a Plenty hex (E1.6), the
  player makes it when the hex is foraged.
- **W1.3** Discoveries add to what a forage type gives: "Health +1 Health" means a Health hex gives
  1 Health more when foraged.
- **W1.4** A [Warrior] or [Leader] that attacks forages the hex it attacked, as part of the attack
  (C2.6). This foraging never uses Health for missing Food: if the tribe has too little Food, or
  cannot pay the rest of the cost, the hex is not foraged.
- **W1.5** A city forages its own hex at the end of each of its owner's turns, without a unit
  (ST3.3). As in W1.4, it never uses Health for missing Food.
- **W1.6** Exhausted hexes, Inhospitable hexes (E1.4), Mountain Belt and Sea are never foraged.

## 2. Forage types

- **W2.1** The forage types, as printed on the hexes of `data/hexes.yaml`:

  | Forage type | Hexes | Effect |
  |---|---|---|
  | Food | 30 | +3 Food |
  | Culture | 7 | +1 Culture |
  | Skill | 6 | +1 Skill -1 Opportunity |
  | Morale | 6 | +1 Morale -1 Culture |
  | Opportunity | 6 | +1 Opportunity |
  | Production | 6 | +2 Production -2 Skill -2 Morale -1 Health |
  | Health | 6 | +1 Health +1 Food on 4 hexes; +2 Health on 2 |
  | Birth | 4 | +1 Birth -6 Food -2 Health |
  | Experimenting | 4 | +1 Idea -3 Production -1 Skill -1 Culture on 2 hexes; +1 Idea -4 Production -1 Skill -1 Culture on 2 |
  | Influence | 1 | Influence count +1; -6 Culture (upgrade hex) |
  | Strength | 1 | Strength +1; -6 Opportunity (upgrade hex) |
  | Action | 1 | Action count +1; -5 Morale (upgrade hex) |
  | None | 6 | Mountain Belt and Sea; never foraged |

## 3. Upgrade hexes

- **W3.1** The Influence, Strength and Action hexes raise a count for good: foraging one raises
  the Influence count, Strength or Action count by 1.
- **W3.2** Each of the three has its own upgrade count, which also rises by 1.
- **W3.3** Foraging an upgrade hex costs its printed cost, plus 3 more for every upgrade of that
  kind the tribe already has:

  | Upgrade hex | 1st | 2nd | 3rd |
  |---|---|---|---|
  | Influence, paid in Culture | 6 | 9 | 12 |
  | Strength, paid in Opportunity | 6 | 9 | 12 |
  | Action, paid in Morale | 5 | 8 | 11 |

- **W3.4** The cost is paid from the resource pool, so it must fit in the resource limit (TB1.2):
  6 at the beginning of the game, 3 more with each adoption of the tradition More resources and
  with each discovery that says "Increase resource limit by 3" (TB1.4).

## 4. Exhausting and recovering hexes

- **W4.1** Exhaust (once hex exhaustion is unlocked): the tribe puts one of its exhaustion
  counters on a face-up hex connected to one of its units. It costs -1 Action -1 Opportunity,
  plus 1 Opportunity for every exhaustion counter it already has on the map. A tribe has 3
  counters.
- **W4.2** An exhausted hex cannot be foraged and nothing can be built on it. Hunting on it is
  allowed (C5).
- **W4.3** A hex with a settlement cannot be exhausted.
- **W4.4** Recover (once hex recovery is unlocked): the tribe removes an exhaustion counter from a
  hex connected to one of its units. It costs -1 Influence -2 Culture. The counter goes back to
  its owner. The hex is marked as recovered for the rest of the turn and can be foraged from the
  next turn.
