import type { AccountId } from "./AccountId";
import { leaveWaitingRoom } from "./leaveWaitingRoom";
import { REJOIN_WAIT_MS } from "./REJOIN_WAIT_MS";
import { START_QUESTION_LASTS_MS } from "./START_QUESTION_LASTS_MS";

const FORGET_PAST_WAITS = "DELETE FROM rejoin_waits WHERE room_id = ?1 AND removed_at <= ?2";

const ADD_REJOIN_WAIT = `INSERT OR REPLACE INTO rejoin_waits (room_id, account_id, removed_at)
SELECT rooms.id, ?2, ?3 FROM rooms
WHERE rooms.id = ?1 AND rooms.state = 'waiting' AND rooms.asked_at > ?4
AND EXISTS (SELECT 1 FROM json_each(rooms.players) AS place WHERE place.value ->> 'account' = ?2)`;

const PLAYER_WHO_DECLINED = `SELECT account_id FROM rejoin_waits
WHERE room_id = ?1 ->> 'room' AND account_id = ?1 ->> 'account' AND removed_at = ?1 ->> 'now'`;

export async function declineStart(
  db: D1Database,
  account: AccountId,
  roomId: string,
  now: number,
): Promise<boolean> {
  const [, declined] = await db.batch([
    db.prepare(FORGET_PAST_WAITS).bind(roomId, now - REJOIN_WAIT_MS),
    db.prepare(ADD_REJOIN_WAIT).bind(roomId, account, now, now - START_QUESTION_LASTS_MS),
    ...leaveWaitingRoom(db, {
      query: PLAYER_WHO_DECLINED,
      value: JSON.stringify({ room: roomId, account, now }),
    }),
  ]);
  return (declined?.meta.changes ?? 0) > 0;
}
