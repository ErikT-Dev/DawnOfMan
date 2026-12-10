# Dawn of Man: overview

## The pitch

Dawn of Man is an online, turn-based strategy game for 2 to 4 players on a map of 84 hexes. Each
player leads a tribe from the first upright apes to the first written words: exploring a hidden
land, feeding their people, discovering new ways of living, raising settlements and growing
stronger than their rivals. A match lasts many sessions and is saved after every action. When
the last discovery card of the last age is turned up, the tribe with the most victory points
wins.

The game is the owner's own board game, played online. The owner's approved rulebook is the
"Dawn of Man rules" page; this spec holds the same rules, and from now on the page is made from
the spec.

## Version 1 at a glance

- 2 to 4 players in one match, each at their own desktop browser.
- The whole board game: the 84-hex map, units, combat, trade, the 152 discovery cards in 7 age
  decks, settlements, traditions, spirit guidance, events and scoring.
- The engine decides every rule; a player's screen shows only what that player may see.

## In scope

- Every rule in the spec files that hold rules:
  - `setup.md` (S): setting up a match
  - `turns.md` (T): rounds, the parts of a turn, the end of a turn, the end of the game
  - `map.md` (M): hexes, neighbours, exploring, moving restrictions, home terrain
  - `tribe.md` (TB): resources, Food, Health, counts, experience, craft, upkeep, the boards
  - `units.md` (U): unit kinds and limits, tapping, moving, creating, scouting, training
  - `actions.md` (A): the complete list of actions, and mastering
  - `working.md` (W): foraging hexes, upgrade hexes, exhausting and recovering
  - `combat.md` (C): Strength, attacking, escaping, attacking settlements, hunting
  - `trade.md` (TR): trade
  - `discovery.md` (D): discovery cards, taking, stealing, discovering, completing, tech effects
  - `ages.md` (AG): ages and unlocking
  - `settlements.md` (ST): settlements, levels, conquest, rebuilding, domestication
  - `traditions.md` (TD): traditions and spirit guidance
  - `events.md` (E): events
  - `scoring.md` (SC): victory points
  - `visibility.md` (V): what each player can see
  - `time.md` (TL): time limits, the time bank, running out of time, away players and pausing
- The game data: `data/hexes.yaml` (the 84 hexes) and `data/cards.yaml` (the 152 discovery
  cards).

## Out of scope

- Still to be written with the owner before the phases are planned: accounts, creating and
  joining a match, leaving, the screens, and how a match is saved and resumed between sessions
  and how long an unfinished match is kept.
- Phones and tablets: the game is for desktop browsers only.
- Playing against the computer: bots exist only for the simulator and tests.
