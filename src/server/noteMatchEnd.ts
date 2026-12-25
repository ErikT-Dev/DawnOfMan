import { accountsIn } from "./accountsIn";
import type { DayActions } from "./DayActions";
import { FORGET_UNFINISHED_MATCH } from "./FORGET_UNFINISHED_MATCH";
import { IS_BOT_PLACE } from "./IS_BOT_PLACE";
import { keepMatchRecord } from "./keepMatchRecord";
import type { MatchRecord } from "./MatchRecord";
import { matchRecordIdOf } from "./matchRecordIdOf";
import { noteDayActions } from "./noteDayActions";
import { refreshPlayersOnline } from "./refreshPlayersOnline";
import type { StoredRoom } from "./StoredRoom";

const END_MATCH = `UPDATE rooms SET state = 'ended', ended_at = ?2, closed_at = NULL, asked_at = NULL,
accepted = '[]', record_id = CASE is_test WHEN 0 THEN ?3 END,
match_players = coalesce(match_players, players)
WHERE id = ?1 AND (state = 'running' OR (state IN ('saved', 'waiting') AND closed_at IS NOT NULL))`;

const NOTE_REPLAY = `INSERT OR IGNORE INTO replays (code, ended_at, room_id)
SELECT code, ended_at, id FROM rooms WHERE id = ?1 AND state = 'ended'`;

const DELETE_EMPTY_ROOM = `DELETE FROM rooms WHERE id = ?1 AND state = 'ended'
AND NOT EXISTS (SELECT 1 FROM json_each(rooms.players) AS place WHERE NOT ${IS_BOT_PLACE})`;

export async function noteMatchEnd(
  env: Env,
  room: StoredRoom,
  record: MatchRecord,
  dayActions: DayActions,
): Promise<void> {
  const recordId = record.players.some(({ result }) => result === "won")
    ? await matchRecordIdOf(room.id, record.startedAt)
    : null;
  await env.DB.batch([
    env.DB.prepare(END_MATCH).bind(room.id, record.endedAt, recordId),
    env.DB.prepare(NOTE_REPLAY).bind(room.id),
    ...(recordId === null
      ? []
      : keepMatchRecord(env.DB, { room: room.id, record: recordId }, record)),
    env.DB.prepare(FORGET_UNFINISHED_MATCH).bind(room.id),
    ...noteDayActions(env.DB, room.id, dayActions),
    env.DB.prepare(DELETE_EMPTY_ROOM).bind(room.id),
  ]);
  await refreshPlayersOnline(env, accountsIn({ players: room.matchPlayers ?? room.players }));
}
