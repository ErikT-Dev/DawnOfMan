# Ages and unlocking

## 1. Ages

- **AG1.1** A tribe's age is the highest age among its complete cards. It starts at 0. It can
  skip ages: completing an age 3 card while in age 1 takes the tribe straight to age 3.
- **AG1.2** Many parts of the game start locked. Each is unlocked for a tribe in one of three
  ways:
  - by age: once the tribe has reached an age, or skipped past it, it can unlock everything of
    that age by mastering it, once per age (A2);
  - by a discovery: learning a discovery that names a locked part unlocks it, also a "Master:"
    discovery before it is mastered and a "Choose one:" discovery whichever effect is chosen; the
    locked parts each discovery unlocks are listed with it in `data/cards.yaml`;
  - by meeting: when one of the tribe's units is connected to a unit of another tribe, the tribe
    unlocks everything that tribe has unlocked, and the other tribe everything this one has. It
    happens at once, after any action or escape that connects them, in any player's turn.
- **AG1.3** The parts each age unlocks:

  | Age | Unlocks |
  |---|---|
  | 1 | trade, hex exhaustion |
  | 2 | [Warrior], hex recovery |
  | 3 | settlement |
  | 4 | [Leader] |
  | 5 | village, domestication |
  | 6 | city, crossing the sea |

- **AG1.4** The upkeep level drops by 1 for every age the tribe moves forward, skipped ages
  included: going from age 1 to age 3 lowers it by 2 (TB7.1).
