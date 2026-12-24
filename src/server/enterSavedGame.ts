import type { AccountId } from "./AccountId";
import { BOT_ACCOUNT_PREFIX } from "./BOT_ACCOUNT_PREFIX";
import { IS_FREE_TO_JOIN } from "./IS_FREE_TO_JOIN";
import { moveToRoom } from "./moveToRoom";
import { PLACE_OF_ACCOUNT } from "./PLACE_OF_ACCOUNT";
import { REJOIN_WAIT_MS } from "./REJOIN_WAIT_MS";

const IS_BOT = `place.value ->> 'account' LIKE '${BOT_ACCOUNT_PREFIX}%'`;

const ENTER_SAVED_GAME = `UPDATE rooms SET state = 'waiting',
players = json_insert(
  CASE state WHEN 'saved' THEN (
    SELECT json_group_array(json(place.value)) FROM json_each(rooms.match_players) AS place
    WHERE ${IS_BOT}
  ) ELSE players END,
  '$[#]', json((SELECT ${PLACE_OF_ACCOUNT} FROM accounts WHERE id = ?1))
),
accepted = CASE state WHEN 'saved' THEN (
  SELECT json_group_array(place.value ->> 'account') FROM json_each(rooms.match_players) AS place
  WHERE ${IS_BOT}
) ELSE accepted END,
size = (
  SELECT count(*) FROM json_each(rooms.match_players) AS place
  WHERE ${IS_BOT} OR EXISTS (
    SELECT 1 FROM unfinished_matches
    WHERE account_id = place.value ->> 'account' AND room_id = rooms.id
  )
)
WHERE id = ?2 AND (state = 'saved' OR (state = 'waiting' AND closed_at IS NOT NULL))
AND EXISTS (SELECT 1 FROM unfinished_matches WHERE account_id = ?1 AND room_id = ?2)
AND ${IS_FREE_TO_JOIN}
AND NOT EXISTS (SELECT 1 FROM rejoin_waits WHERE room_id = ?2 AND account_id = ?1 AND removed_at > ?3)`;

export async function enterSavedGame(
  db: D1Database,
  account: AccountId,
  roomId: string,
): Promise<boolean> {
  const [entered] = await db.batch([
    db.prepare(ENTER_SAVED_GAME).bind(account, roomId, Date.now() - REJOIN_WAIT_MS),
    ...moveToRoom(db, account, roomId),
  ]);
  return (entered?.meta.changes ?? 0) > 0;
}
