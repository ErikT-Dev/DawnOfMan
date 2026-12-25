import type { AccountId } from "../shared/AccountId";
import { COUNT_STILL_PLAYING } from "./COUNT_STILL_PLAYING";
import { IS_BOT_PLACE } from "./IS_BOT_PLACE";
import { IS_FREE_TO_JOIN } from "./IS_FREE_TO_JOIN";
import { IS_STILL_PLAYABLE } from "./IS_STILL_PLAYABLE";
import { moveToRoom } from "./moveToRoom";
import { PLACE_OF_ACCOUNT } from "./PLACE_OF_ACCOUNT";
import { REJOIN_WAIT_MS } from "./REJOIN_WAIT_MS";

const ENTER_SAVED_GAME = `UPDATE rooms SET state = 'waiting', held_back = 0,
players = json_insert(
  CASE state WHEN 'saved' THEN (
    SELECT json_group_array(json(place.value)) FROM json_each(rooms.match_players) AS place
    WHERE ${IS_BOT_PLACE}
  ) ELSE players END,
  '$[#]', json((SELECT ${PLACE_OF_ACCOUNT} FROM accounts WHERE id = ?1))
),
accepted = CASE state WHEN 'saved' THEN (
  SELECT json_group_array(place.value ->> 'account') FROM json_each(rooms.match_players) AS place
  WHERE ${IS_BOT_PLACE}
) ELSE accepted END,
size = (${COUNT_STILL_PLAYING})
WHERE id = ?2 AND (state = 'saved' OR (state = 'waiting' AND closed_at IS NOT NULL))
AND EXISTS (SELECT 1 FROM unfinished_matches WHERE account_id = ?1 AND room_id = ?2)
AND ${IS_STILL_PLAYABLE}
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
