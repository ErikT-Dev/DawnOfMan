import { leaveUnlessPlaying } from "./leaveUnlessPlaying";
import { REJOIN_WAIT_MS } from "./REJOIN_WAIT_MS";
import { START_QUESTION_LASTS_MS } from "./START_QUESTION_LASTS_MS";
import type { AccountId } from "../shared/AccountId";

const FORGET_PAST_WAITS = "DELETE FROM rejoin_waits WHERE room_id = ?1 AND removed_at <= ?2";

const PLACES_IN_ROOM = `INSERT OR REPLACE INTO rejoin_waits (room_id, account_id, removed_at)
SELECT rooms.id, place.value ->> 'account', ?2 FROM rooms, json_each(rooms.players) AS place
WHERE rooms.id = ?1 AND rooms.state = 'waiting'`;

const WAIT_FOR_DECLINING = `${PLACES_IN_ROOM} AND rooms.asked_at > ?3
AND place.value ->> 'account' = ?4`;

const WAIT_FOR_NOT_ANSWERING = `${PLACES_IN_ROOM} AND rooms.asked_at <= ?3
AND place.value ->> 'account' NOT IN (SELECT value FROM json_each(rooms.accepted))`;

const REMOVED_PLAYERS = `SELECT account_id FROM rejoin_waits
WHERE room_id = ?1 ->> 'room' AND removed_at = ?1 ->> 'now'`;

const ROOM_THEY_LEAVE = "SELECT ?1 ->> 'room'";

type Removal = {
  readonly roomId: string;
  readonly now: number;
  readonly declinedBy: AccountId | null;
};

export async function removeWithRejoinWait(
  db: D1Database,
  { roomId, now, declinedBy }: Removal,
): Promise<boolean> {
  const during = [roomId, now, now - START_QUESTION_LASTS_MS] as const;
  const [, removed] = await db.batch([
    db.prepare(FORGET_PAST_WAITS).bind(roomId, now - REJOIN_WAIT_MS),
    declinedBy === null
      ? db.prepare(WAIT_FOR_NOT_ANSWERING).bind(...during)
      : db.prepare(WAIT_FOR_DECLINING).bind(...during, declinedBy),
    ...leaveUnlessPlaying(
      db,
      { query: REMOVED_PLAYERS, value: JSON.stringify({ room: roomId, now }) },
      ROOM_THEY_LEAVE,
    ),
  ]);
  return (removed?.meta.changes ?? 0) > 0;
}
