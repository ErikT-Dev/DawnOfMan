import type { ChatPlayer } from "./ChatPlayer";
import { chatPlayersIn } from "./chatPlayersIn";
import { CREATE_CHAT_TABLES } from "./CREATE_CHAT_TABLES";
import type { RoomPlace } from "./RoomPlace";
import type { RoomSql } from "./RoomSql";

const NOTE_LEAVERS = `UPDATE chat_players SET is_here = 0
WHERE is_here = 1 AND account NOT IN (SELECT value ->> 'account' FROM json_each(?))`;

const NOTE_PLAYERS_HERE = `INSERT INTO chat_players (account, username, joined_after, is_here)
SELECT value ->> 'account', value ->> 'username',
(SELECT coalesce(max(id), 0) FROM chat_messages), 1 FROM json_each(?) WHERE TRUE
ON CONFLICT (account) DO UPDATE SET is_here = 1, username = excluded.username,
joined_after = iif(chat_players.is_here = 1, chat_players.joined_after, excluded.joined_after)
WHERE chat_players.is_here = 0 OR chat_players.username <> excluded.username`;

export function noteChatPlayers(
  sql: RoomSql,
  places: ReadonlyArray<RoomPlace>,
): ReadonlyArray<ChatPlayer> {
  const here = JSON.stringify(places.map(({ account, username }) => ({ account, username })));
  sql.exec(CREATE_CHAT_TABLES);
  sql.exec(NOTE_LEAVERS, here);
  sql.exec(NOTE_PLAYERS_HERE, here);
  return chatPlayersIn(sql);
}
