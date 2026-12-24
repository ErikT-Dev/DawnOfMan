import { refreshFreedPlayers } from "./refreshFreedPlayers";
import { RETRY_PAUSE_MS } from "./RETRY_PAUSE_MS";
import { SAVED_GAME_LASTS_MS } from "./SAVED_GAME_LASTS_MS";
import { setAlarmTo } from "./setAlarmTo";

const IS_EXPIRED = "rooms.id = ?1 AND rooms.state = 'saved' AND rooms.closed_at <= ?2";

const FORGET_EXPIRED_MATCH = `DELETE FROM unfinished_matches WHERE room_id = ?1
AND account_id IN (SELECT place.value ->> 'account'
FROM rooms, json_each(rooms.match_players) AS place WHERE ${IS_EXPIRED})
RETURNING account_id AS id`;

const DELETE_EXPIRED_ROOM = `DELETE FROM rooms WHERE ${IS_EXPIRED}`;

export async function freeExpiredSavedGame(
  storage: DurableObjectStorage,
  env: Env,
  roomId: string,
): Promise<void> {
  const now = Date.now();
  await setAlarmTo(storage, now + RETRY_PAUSE_MS);
  const closedUntil = now - SAVED_GAME_LASTS_MS;
  const [forgotten] = await env.DB.batch([
    env.DB.prepare(FORGET_EXPIRED_MATCH).bind(roomId, closedUntil),
    env.DB.prepare(DELETE_EXPIRED_ROOM).bind(roomId, closedUntil),
  ]);
  await refreshFreedPlayers(env, forgotten);
}
