# Saved games and leaving

## 1. Closing a match

- **SV1.1** Any player in a running match can call a vote to **close** it.
- **SV1.2** The vote asks every other player in the match who is connected. Players who are away
  are not asked and count as voting yes. If no other player is connected, the match closes at
  once.
- **SV1.3** Each player asked has 1 minute to answer. If all answer yes, the match closes. A no
  ends the vote at once and the match goes on; a player who does not answer in time counts as
  voting no. A player who goes away after being asked can still answer when they are back. A player
  who leaves the match is no longer asked; if the player who called the vote leaves it, the vote
  ends.
- **SV1.4** One vote is open at a time, and each player can call at most one vote per round.
  Every clock keeps running during a vote.
- **SV1.5** While a vote is open, every player in the match sees who called it and how many of
  the players asked have answered yes.
- **SV1.6** **Closing:** the match stops at once, also in the middle of a turn or a choice (TL2),
  and is kept exactly as it is. A closed match is a **saved game** of each of its players. Its
  players go back to the lobby.
- **SV1.7** A match also closes when every player still in it has been away for 5 minutes (TL4.2).
- **SV1.8** Switching maintenance on closes every running match as in SV1.6.

## 2. Saved games

- **SV2.1** The lobby lists each player's saved games. For each it shows the players with their
  icons, the round, the player's own victory points (SC1.4), when it was closed, and which players
  are waiting to continue it (SV3.2).
- **SV2.2** A player's **unfinished matches** are their running match and their saved games. A
  player can have at most 3. A player with 3 cannot create or join a room or start a rematch;
  this is refused with `too_many_unfinished_matches`, and the lobby offers to leave one of their
  saved games (SV4.1).
- **SV2.3** A saved game that has not been continued within 60 days of when it was last closed is
  deleted: it ends without a winner and gets no match record. Deleting runs once a day, so a
  saved game is deleted up to one day after its 60 days, never sooner. While a player waits in its
  room to continue it, it is not deleted.

## 3. Continuing a saved game

- **SV3.1** Any player of a saved game can **continue** it from their list. This opens the
  match's room as a waiting room that only the players still in the match can join, from their list
  or with its code; RM2.1 applies. Its size is the number of players still in the match.
- **SV3.2** The other players see in their saved games list that the match is waiting for them,
  and who is in its room.
- **SV3.3** When every player still in the match is in the room, each is asked to accept within
  20 seconds and sees who has accepted. If all accept, the match goes on where it stopped. A player
  who declines or does not answer is removed from the room and can join it again after 2 minutes.
- **SV3.4** A player whose connection to the room has been closed for 10 seconds is removed from
  it, as in RM1.11. A room with no players left closes; the match stays a saved game.
- **SV3.5** When a match goes on, the clock of the turn or choice in progress goes on from where
  it stopped, and its player first gets their free time again (TL4.3). While that runs, the clock
  stands still; after it, the clock goes on with any free time the player had left when the match
  closed.
- **SV3.6** Continuing counts toward the site's matches per day (RM7.4), not toward a player's
  match starts (RM7.3).

## 4. Leaving a match

- **SV4.1** Any player can leave a match at any time, running or saved. They cannot come back and
  cannot win. Leaving a saved game removes it from their list.
- **SV4.2** When a player leaves, every unit and settlement of theirs is removed from the map, and
  the discovery cards they hold, complete or not, are discarded. They also lose their Food,
  resources, Action, Influence, Strength and age; their victory points stay. Exhaustion counters
  on the map stay.
- **SV4.3** A player who left gets no more turns. If they leave during their own turn, it ends at
  once. A choice they still had to make (TL2) is made at random (TL3.2). An attack of theirs that
  still waits for an escape is called off, and the attacked unit stays where it is.
- **SV4.4** If only one player is left, the match ends and that player wins, also in a saved game.
  If no player is left, the match ends without a winner and gets no match record.
- **SV4.5** These also count as leaving every match a player is in, running or saved: deleting
  their account (AC1.15), a guest user logging out (AC1.14), and a guest account being deleted
  for not being used (AC1.16).
- **SV4.6** A player who leaves a running match sees that they left, the room chat and a way back
  to the lobby, which takes them out of the room, as joining another room does (RM2.2).
  If they are still in the room when the match ends, they see its result.
