# Time limits

## 1. The time of a turn

- **TL1.1** Every turn has a time limit, in seconds:

  210 + (round number − 1) × 120 ÷ 19, rounded to the nearest second, and at most 330; in
  round 1, 90 seconds more

  That is 5 minutes in round 1, 3 minutes 36 seconds in round 2, about 6 seconds more each
  round, and 5 minutes 30 seconds from round 20 on. It counts from the start of the player's
  turn (T3.1).

  | Round | 1 | 2 | 5 | 10 | 15 | 20+ |
  |---|---|---|---|---|---|---|
  | Time limit | 5:00 | 3:36 | 3:55 | 4:27 | 4:58 | 5:30 |

- **TL1.2** Every player has a time bank of 15 minutes for the whole game.
- **TL1.3** The first 75 seconds of every turn (165 seconds in round 1) are free time: they do
  not use the time bank.
- **TL1.4** After the free time, the player's clock runs from their time bank until they end
  their turn, or until the time limit of the turn is reached.
- **TL1.5** When a player ends their turn, the part of that turn's free time they have not used is
  added to their time bank, up to its starting 15 minutes.
- **TL1.6** When a player's time bank is empty, they have only the free time.
- **TL1.7** Time banks are kept in milliseconds and shown rounded down to whole seconds. Every
  player sees every player's time bank, counting down live.

## 2. Choices outside the actions

- **TL2.1** Some choices are made outside the actions of the player's own turn: which unit to lose
  when Health reaches 0 (TB3.3), also during another player's turn (C2.5), and how an attacked
  unit escapes (C3.2, C3.3, C3.6).
- **TL2.2** Each such choice has 30 seconds. The first 5 are free time; after them the clock runs
  from the choosing player's time bank. When the time bank runs out first, the choice ends there
  (TL1.6). The unused free time of a choice is not added to the time bank. While a choice waits,
  the clock of the player whose turn it is stops, also when that player is the one choosing, and
  only the choice's clock runs. When several choices wait one after another, each has its own 30
  seconds from the moment it is asked.

## 3. Running out of time

- **TL3.1** When a player's time runs out in their turn, their turn ends as if they had ended it
  (T3.4). The actions they took stand.
- **TL3.2** When a player's time runs out on a choice of TL2, the choice is made at random from
  the choices allowed.
- **TL3.3** All time is measured by the server, at the moment it receives a player's message. A
  message received at or after the player's deadline is rejected as out of time
  (`out_of_time`). Every time-out is recorded in the game's action log.

## 4. Away and closed matches

- **TL4.1** A player who is not connected is away, and every player sees this. An away player
  keeps their seat, and their time runs as normal.
- **TL4.2** When every player in the match has been away for 5 minutes, the match closes and is
  kept as a saved game (SV1.7). Players can also close a match by vote (SV1).
- **TL4.3** A closed match goes on where it stopped (SV3). The clock of the turn or choice in
  progress goes on from where it stopped, and its player first gets their free time again
  (75 seconds in a turn, 165 in round 1, 5 seconds on a choice of TL2), without using their time
  bank. This free time is not added to their time bank (TL1.5).
