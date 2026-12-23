import type { SiteReply } from "../shared/SiteReply";
import { COUNT_UNFINISHED_MATCHES } from "./COUNT_UNFINISHED_MATCHES";
import { findAccount } from "./findAccount";
import { findJoinRejection } from "./findJoinRejection";
import { findRoom } from "./findRoom";
import { MOST_UNFINISHED_MATCHES } from "./MOST_UNFINISHED_MATCHES";
import { PLACE_OF_ACCOUNT } from "./PLACE_OF_ACCOUNT";
import { refreshRoom } from "./refreshRoom";
import { rejectedMessage } from "./rejectedMessage";
import { REJOIN_WAIT_MS } from "./REJOIN_WAIT_MS";
import { siteViewMessage } from "./siteViewMessage";
import { siteViewOf } from "./siteViewOf";
import type { StoredAccount } from "./StoredAccount";

const ADD_PLAYER = `UPDATE rooms
SET players = json_insert(players, '$[#]', json((SELECT ${PLACE_OF_ACCOUNT} FROM accounts WHERE id = ?1))),
asked_at = CASE WHEN json_array_length(players) + 1 = size THEN ?3 END
WHERE id = ?2 AND state = 'waiting' AND json_array_length(players) < size
AND EXISTS (SELECT 1 FROM accounts WHERE id = ?1 AND room_id IS NULL)
AND NOT EXISTS (SELECT 1 FROM rejoin_waits WHERE room_id = ?2 AND account_id = ?1 AND removed_at > ?4)
AND (${COUNT_UNFINISHED_MATCHES}) < ?5`;

const SEAT_PLAYER = `UPDATE accounts SET room_id = ?2
WHERE id = ?1 AND room_id IS NULL AND EXISTS (
  SELECT 1 FROM rooms, json_each(rooms.players)
  WHERE rooms.id = ?2 AND json_extract(json_each.value, '$.account') = ?1
)`;

async function addPlayer(db: D1Database, account: StoredAccount, roomId: string): Promise<boolean> {
  const now = Date.now();
  const [added] = await db.batch([
    db
      .prepare(ADD_PLAYER)
      .bind(account.id, roomId, now, now - REJOIN_WAIT_MS, MOST_UNFINISHED_MATCHES),
    db.prepare(SEAT_PLAYER).bind(account.id, roomId),
  ]);
  return (added?.meta.changes ?? 0) > 0;
}

export async function joinRoom(env: Env, account: StoredAccount, code: string): Promise<SiteReply> {
  const db = env.DB;
  const room = await findRoom(db, { code });
  const rejection = await findJoinRejection(db, account, room);
  if (rejection !== null || room === null) {
    return rejectedMessage(null, rejection ?? "room_not_found");
  }
  if (await addPlayer(db, account, room.id)) {
    await refreshRoom(env, room.id);
    return siteViewMessage(await siteViewOf(db, { ...account, roomId: room.id }));
  }
  const current = await findAccount(db, account.id);
  const reason =
    current === null
      ? "invalid_token"
      : await findJoinRejection(db, current, await findRoom(db, { code }));
  return rejectedMessage(null, reason ?? "room_full");
}
