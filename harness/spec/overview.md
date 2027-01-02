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
- Guest and registered accounts, public and private rooms, and a room chat.
- A match closes by vote, or when everyone is away, and is continued later; each player keeps
  at most 3 unfinished matches.
- A match history for every player.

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
  - `discovery.md` (D): discovery cards, taking, stealing, learning, completing, the effects of
    discoveries
  - `ages.md` (AG): ages and unlocking
  - `settlements.md` (ST): settlements, levels, conquest, rebuilding, domestication
  - `traditions.md` (TD): traditions and spirit guidance
  - `events.md` (E): events
  - `scoring.md` (SC): victory points
  - `visibility.md` (V): what each player can see
  - `time.md` (TL): time limits, the time bank, running out of time, away players and closed
    matches
- The site around the game:
  - `undo.md` (UN): taking back the actions of the turn
  - `accounts.md` (AC): accounts, usernames, player icons, players online, the privacy notice
  - `rooms.md` (RM): rooms, starting a match, connections, rematches, chat, replays, daily
    limits, messages, maintenance and test rooms
  - `saving.md` (SV): closing a match, saved games, continuing them, and leaving a match
  - `history.md` (HI): match records and match histories
  - `screens.md` (UI): screen sizes, the game screen and the other screens
- The game data: `data/hexes.yaml` (the 84 hexes) and `data/cards.yaml` (the 152 discovery
  cards).

## Out of scope

- Phones and tablets: the game is for desktop browsers only.
- Ranked games and ratings: every match is casual.
- Playing against the computer: bots exist only for the simulator and tests.
