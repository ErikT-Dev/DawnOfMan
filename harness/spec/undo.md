# Undo

## 1. Taking an action back

- **UN1.1** During their turn a player can take back their last action with **Undo**. Each Undo
  takes back one more action, the latest first, as far as the beginning of the turn. Undo is a help
  of the site, not an action of the game (A1.1), and costs nothing.
- **UN1.2** Undo puts everything back as it was just before the action: what was paid and gained,
  the victory points it scored (SC1.1), the map, the pieces, the cards, and what was learned or
  unlocked. Only the clocks (UN1.5), the players' orders (UN1.6) and the count of UN3.1 go on.
- **UN1.3** An action is taken back together with every choice the player made in it, such as the
  resource they gave up for room (TB1.2).
- **UN1.4** Undo reaches back to the end of the morning (T3.2), a choice made in the morning
  included in it. Ending the turn is final.
- **UN1.5** Undo gives back no time: the turn's clock and the time bank go on as if nothing had
  been taken back (TL1).
- **UN1.6** Changing the order of units and settlements (UI2.7) is not one of the actions Undo takes
  back, and every player's order stays as it is. A unit whose creation is taken back leaves the
  order.

## 2. What stays done

- **UN2.1** An action that reveals something new, or whose result is random, cannot be taken back,
  and neither can anything before it. These are scouting (U6), and taking or drawing a discovery
  card (D2, D7.27). What the player does after it can be taken back.
- **UN2.2** The same holds for an action that affects another player or makes another player choose
  something: an attack (C2, C4), stealing a card (D4), an action by which another tribe unlocks
  something through meeting (AG1.2), and recovering a hex that carries another tribe's exhaustion
  counter (W4.4).
- **UN2.3** When another player leaves the match (SV4), nothing done before that can be taken back.
- **UN2.4** A scouting that has begun (U6.2), or a choice that is waiting, is finished first; until
  then Undo is refused with `choice_waiting`.
- **UN2.5** When nothing can be taken back, Undo is refused with the reason: `nothing_to_undo`, the
  player has done nothing yet this turn, or has taken all of it back; `undo_revealed`, the last
  action still standing is one of UN2.1; `undo_other_player`, it is one of UN2.2, or UN2.3 holds.

## 3. Around an Undo

- **UN3.1** Every player sees the match as it is after the Undo at once. Until the turn ends, they
  also see how many actions the player whose turn it is has taken back in it.
- **UN3.2** An Undo is an accepted action for the daily limit (RM7.2) and for the player's state
  version (RM8.4), and the action it took back stays counted.
- **UN3.3** The replay record (RM6.1) holds both the action and the Undo, in the order they came.
- **UN3.4** In a match that was closed during a turn and goes on (SV3), the player can still take
  back what they could before.
