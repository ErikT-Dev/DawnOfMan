import type { SiteReply } from "../shared/SiteReply";
import { findAccount } from "./findAccount";
import { findRoom } from "./findRoom";
import { joinRejection } from "./joinRejection";
import { PLACE_OF_ACCOUNT } from "./PLACE_OF_ACCOUNT";
import { rejectedMessage } from "./rejectedMessage";
import { siteViewMessage } from "./siteViewMessage";
import { siteViewOf } from "./siteViewOf";
import type { StoredAccount } from "./StoredAccount";

const ADD_PLAYER = `UPDATE rooms
SET players = json_insert(players, '$[#]', json((SELECT ${PLACE_OF_ACCOUNT} FROM accounts WHERE id = ?1)))
WHERE id = ?2 AND state = 'waiting' AND json_array_length(players) < size
AND EXISTS (SELECT 1 FROM accounts WHERE id = ?1 AND room_id IS NULL)`;

const SEAT_PLAYER = `UPDATE accounts SET room_id = ?2
WHERE id = ?1 AND room_id IS NULL AND EXISTS (
  SELECT 1 FROM rooms, json_each(rooms.players)
  WHERE rooms.id = ?2 AND json_extract(json_each.value, '$.account') = ?1
)`;

async function addPlayer(db: D1Database, account: StoredAccount, roomId: string): Promise<boolean> {
  const [added] = await db.batch([
    db.prepare(ADD_PLAYER).bind(account.id, roomId),
    db.prepare(SEAT_PLAYER).bind(account.id, roomId),
  ]);
  return (added?.meta.changes ?? 0) > 0;
}

export async function joinRoom(
  db: D1Database,
  account: StoredAccount,
  code: string,
): Promise<SiteReply> {
  const room = await findRoom(db, { code });
  const rejection = joinRejection(account, room);
  if (rejection !== null || room === null) {
    return rejectedMessage(null, rejection ?? "room_not_found");
  }
  if (await addPlayer(db, account, room.id)) {
    return siteViewMessage(await siteViewOf(db, { ...account, roomId: room.id }));
  }
  const current = await findAccount(db, account.id);
  const reason =
    current === null ? "invalid_token" : joinRejection(current, await findRoom(db, { code }));
  return rejectedMessage(null, reason ?? "room_full");
}
