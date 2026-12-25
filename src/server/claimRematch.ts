import { accountsIn } from "./accountsIn";
import { NOTE_UNFINISHED_MATCH } from "./NOTE_UNFINISHED_MATCH";
import type { StoredRoom } from "./StoredRoom";

const CLAIM_REMATCH = `UPDATE rooms SET state = 'running', accepted = ?2,
size = json_array_length(players), ended_at = NULL, match_players = NULL, record_id = NULL
WHERE id = ?1 AND state = 'ended' AND ?2 = (
  SELECT json_group_array(place.value ->> 'account' ORDER BY place.key)
  FROM json_each(rooms.players) AS place
)`;

export async function claimRematch(db: D1Database, room: StoredRoom): Promise<void> {
  await db.batch([
    db.prepare(CLAIM_REMATCH).bind(room.id, JSON.stringify(accountsIn(room))),
    db.prepare(NOTE_UNFINISHED_MATCH).bind(room.id),
  ]);
}
