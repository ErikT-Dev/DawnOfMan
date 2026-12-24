import { FORGET_UNFINISHED_MATCH } from "./FORGET_UNFINISHED_MATCH";
import { refreshPlayersOnline } from "./refreshPlayersOnline";
import type { StoredRoom } from "./StoredRoom";

const END_MATCH = `UPDATE rooms SET state = 'ended', ended_at = ?2, match_players = coalesce(match_players, players)
WHERE id = ?1 AND state = 'running'`;

const NOTE_REPLAY = `INSERT OR IGNORE INTO replays (code, ended_at, room_id)
SELECT code, ended_at, id FROM rooms WHERE id = ?1 AND state = 'ended'`;

export async function noteMatchEnd(env: Env, room: StoredRoom, endedAt: number): Promise<void> {
  await env.DB.batch([
    env.DB.prepare(END_MATCH).bind(room.id, endedAt),
    env.DB.prepare(NOTE_REPLAY).bind(room.id),
    env.DB.prepare(FORGET_UNFINISHED_MATCH).bind(room.id),
  ]);
  await refreshPlayersOnline(
    env,
    room.players.map(({ account }) => account),
  );
}
