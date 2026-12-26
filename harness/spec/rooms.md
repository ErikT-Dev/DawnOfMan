# Rooms, chat and the site

## 1. Rooms

- **RM1.1** A match is played in a **room**. A room has 2 to 4 players.
- **RM1.2** Any player can create a room. They choose whether it is **public** or **private**, and
  its size: 2, 3 or 4 players. Creating a room needs the human check (AC1.12).
- **RM1.3** The player who created the room is its **owner**. If the owner leaves the room, the
  player who joined next becomes the owner.
- **RM1.4** While the room waits for players, the owner can change its size to 2, 3 or 4, as long
  as the new size is at least the number of players in it.
- **RM1.5** Every room has a 6-character **room code** of the capital letters A–Z and the digits,
  without O, 0, I, 1 and L. No two rooms that exist at the same time have the same code.
- **RM1.6** Any player can join a waiting room that is not full with its code.
- **RM1.7** Public rooms with a free place are listed in the lobby, with the players in each and the
  number of free places, and can be joined with one click. The list shows the 40 that have waited
  longest. Private rooms are joined with the code only.
- **RM1.8** While a room waits, any player can leave it. A room with no players left is closed.
- **RM1.9** **Starting:** as soon as the room is full, every player in it is asked to accept the
  match and has 20 seconds to do so. Every player sees the usernames of those who have accepted.
  If all accept, the match starts.
- **RM1.10** If anyone declines or does not accept within the 20 seconds, the match does not start
  and the asking ends at once. Those who declined or did not answer are removed from the room and
  can join it again after 2 minutes. Everyone else stays and keeps waiting. A player who leaves,
  or whose place is freed by RM1.4 or RM1.11, also ends the asking at once, without a rejoin wait.
- **RM1.11** A player whose connection to a waiting room has been closed for 10 seconds is removed
  from it. A page refresh within 10 seconds keeps their place. The 10 seconds also run from the
  moment a player joins until they first connect.
- **RM1.12** A player with 3 unfinished matches cannot create or join a room (SV2.2).
- **RM1.13** When a match starts, its turn order (S1.2) is drawn at random. The players get the
  colours blue, red, purple and yellow, in turn order.

## 2. One thing at a time

- **RM2.1** A player can be in only one of these at a time: waiting in a room (a room to continue
  a saved game included, SV3.1), or playing a running match. Their saved games do not count.
- **RM2.2** Once a match has ended, its players are free to join another room; doing so takes
  them out of the finished match's room.

## 3. Connections

- **RM3.1** A player has a match open in one browser tab at a time. Opening it in another tab
  moves it there; the old tab shows that the match was opened somewhere else. The same holds for
  the room before and after its match.
- **RM3.2** A player who is not connected is away (TL4.1) and keeps their seat.

## 4. After the match

- **RM4.1** After a match ends, its players can stay in its room and keep chatting.
- **RM4.2** The room is deleted when its last player leaves it, or 24 hours after the match
  ended, whichever comes first. Its chat is deleted with it. The match record (HI1) is kept.
- **RM4.3** **Rematch:** after a match ends, any player in its room can ask for a rematch while at
  least 2 players are in the room. Every player in the room, the one who asked included, is asked
  to accept within 20 seconds, and sees who has accepted. If all accept, a new match starts in the
  room with those players, on a new island. Otherwise no match starts and the room stays as it
  was; nobody is removed. A player who leaves the room ends the asking at once. One rematch is
  asked at a time. When a rematch starts, the 24 hours of RM4.2 start again when it ends.

## 5. Chat

- **RM5.1** Every room has a room chat shared by its players: while it waits, during the match,
  after the match, and in a saved game, whose chat is kept with it and goes on when it continues.
- **RM5.2** Every player in the room can send messages and read every message sent since they
  joined it. A player who left the match takes no further part in its chat once they leave the
  room.
- **RM5.3** A message reaches every player in the room except those who muted its sender. While a
  player's chat is not on screen, new messages add to an unread count. There is no sound.
- **RM5.4** A message is one line of plain text, 1 to 200 characters as the player sees them (an
  emoji counts as 1), and at most 800 bytes. Line breaks, tabs and other control characters
  become spaces, also the invisible ones that turn the direction of the text around; spaces at the
  start and end are removed; an empty message is not sent.
- **RM5.5** A player can send at most 1 message every 2 seconds and at most 100 messages in one
  room. A player who reaches a limit is told which one and when they can send again. A refused
  message is not sent, not saved and not counted.
- **RM5.6** **Mute:** a player can mute another player in the room. They stop seeing that player's
  messages, earlier ones included; nobody else is affected and the muted player is not told. A mute
  lasts until it is undone or the room is deleted; once undone, they can read all of that player's
  messages again.
- **RM5.7** Every message is saved before other players see it.

## 6. Replays

- **RM6.1** The record needed to replay a match exactly, its random seed and every action, is
  available only to the people who run the site, who can export it from any room at any time.
- **RM6.2** After a match ends, its replay record is kept for 30 days, apart from the room. A
  saved game that expires (SV2.3) is deleted with its replay record.

## 7. Daily limits

- **RM7.1** Days run from 00:00 to 00:00 UTC.
- **RM7.2** **Actions per player:** a player can take at most 2,000 accepted actions a day, in all
  matches together; ending the turn counts. A player who has reached the limit cannot create or
  join a room, take part in a rematch or continue a saved game until the next day. Time-outs and
  closing do not count. In a running match, their further actions are refused with
  `daily_limit_reached`; ending the turn, the choices outside the actions (TL2), making room in a
  full pool and the further steps of a scouting under way (U6.2) are still accepted, and count.
- **RM7.3** **Match starts per player:** a player can start at most 10 matches a day, counting
  every match they take part in from its start, rematches included. Continuing a saved game is
  not a start. It is checked when they create or join a room, when they ask for or accept a
  rematch, and again when the match starts.
  When a match cannot start because a player has reached RM7.2 or RM7.3, the asking ends at once,
  that player is removed from the room without a rejoin wait and told why, and everyone else keeps
  waiting. A rematch removes nobody (RM4.3): asking for it or accepting it is refused.
- **RM7.4** **Matches per day on the site:** at most 50 matches can start or continue a day on the
  whole site, counted together. Once that many have, a room that would start or continue is told
  "Daily game limit reached, try again after 00:00 UTC"; its players stay in it, and the room asks
  again the next time it is full. Asking for or accepting a rematch is refused with
  `site_game_limit`. Running matches are not affected.
- **RM7.5** **Site-wide caps:** at most 2,000 chat messages and at most 90 emails can be sent a day
  on the whole site. Once a cap is reached, players are told "Daily limit reached, try again after
  00:00 UTC".

## 8. Messages

- **RM8.1** Every message from a browser carries a protocol version. A message with an older or
  unknown version is rejected with `wrong_protocol_version`, and the page asks to be reloaded.
- **RM8.2** Every message carries the player's session token. A message with an unknown or forged
  token is rejected with `invalid_token`. A room code is never proof of identity.
- **RM8.3** Every action carries an action id chosen by the browser. An action with an id the
  player already used gets the original result again and changes nothing more. Only accepted
  actions are saved: a rejected action resent after the room has been reloaded from storage is
  checked again like a new action. An action id that starts with `server:` is kept for the
  room's own entries in the log (its time-outs), and an action carrying one is rejected with
  `malformed_message`.
- **RM8.4** Every action carries the player's state version it was based on. A player's state
  version changes only with their own accepted actions and with changes they are allowed to see.
  An action based on an older version is rejected with `stale_state`, and the browser fetches
  the current view.
- **RM8.5** A message that cannot be read, or lacks a field, is rejected with
  `malformed_message`; an unknown action with `unknown_action`.
- **RM8.6** A connection that has sent 30 rejected messages within one minute is closed. The
  player can connect again.
- **RM8.7** On one connection, a mute or an unmute less than 2 seconds after the last accepted one,
  and a rematch question less than 2 seconds after the last one it asked, are refused with
  `too_fast`.
- **RM8.8** An action aimed at a place out of the player's sight (M3.3) is refused with
  `hex_face_down`, whether an undiscovered hex or open sea lies there.

## 9. Maintenance

- **RM9.1** The people who run the site can switch it into maintenance and back, with the site's
  secret; without it, the site answers as if the address did not exist. The switch stays as it is
  across deploys and restarts until switched again.
- **RM9.2** Switching maintenance on closes every running match (SV1.8) and every waiting room.
  While it is on, nothing can start or continue, nobody can sign up or log in, and anything sent
  to the site is refused with `maintenance`; every page shows the maintenance message, a page that
  is already open included.
- **RM9.3** With the secret, the people who run the site can ask how many matches are running,
  and use the site as when maintenance is off, to check it before it reopens. They do this and
  switch maintenance on the page `/maintenance/`, the one page that stays open to everyone.
- **RM9.4** When maintenance is switched off, the site works as before; saved games can be
  continued again.

## 10. Test rooms

- **RM10.1** With the site's secret, the people who run the site can create a test room whose
  other seats are played by bots. A match in a test room counts toward no limit and gets no match
  record. It can be closed, continued and left like any other; the bots accept every question and
  do not keep it open (SV1.7). When no person is left in it, it ends and its room is closed.
