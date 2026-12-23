import type { CreateRoomIntent } from "../shared/CreateRoomIntent";
import type { SiteReply } from "../shared/SiteReply";
import { findAccount } from "./findAccount";
import { newRoomCode } from "./newRoomCode";
import { randomHex } from "./randomHex";
import { rejectedMessage } from "./rejectedMessage";
import { siteViewMessage } from "./siteViewMessage";
import { siteViewOf } from "./siteViewOf";
import type { StoredAccount } from "./StoredAccount";

const ROOM_ID_BYTES = 16;
const CODE_ATTEMPTS = 5;

const INSERT_ROOM = `INSERT INTO rooms (id, code, size, public, state, players, accepted, created_at)
SELECT ?1, ?2, ?3, ?4, 'waiting', json_array(json_object('account', ?5, 'username', ?6)), '[]', ?7
WHERE EXISTS (SELECT 1 FROM accounts WHERE id = ?5 AND room_id IS NULL)
ON CONFLICT DO NOTHING`;

const SEAT_CREATOR = `UPDATE accounts SET room_id = ?1
WHERE id = ?2 AND room_id IS NULL AND EXISTS (SELECT 1 FROM rooms WHERE id = ?1)`;

async function insertRoom(
  db: D1Database,
  account: StoredAccount,
  intent: CreateRoomIntent,
): Promise<string | null> {
  const roomId = randomHex(ROOM_ID_BYTES);
  const [inserted] = await db.batch([
    db
      .prepare(INSERT_ROOM)
      .bind(
        roomId,
        newRoomCode(),
        intent.size,
        intent.isPublic ? 1 : 0,
        account.id,
        account.username,
        Date.now(),
      ),
    db.prepare(SEAT_CREATOR).bind(roomId, account.id),
  ]);
  return (inserted?.meta.changes ?? 0) > 0 ? roomId : null;
}

export async function createRoom(
  db: D1Database,
  account: StoredAccount,
  intent: CreateRoomIntent,
  attemptsLeft = CODE_ATTEMPTS,
): Promise<SiteReply> {
  if (account.roomId !== null) {
    return rejectedMessage(null, "already_busy");
  }
  const roomId = await insertRoom(db, account, intent);
  if (roomId !== null) {
    return siteViewMessage(await siteViewOf(db, { ...account, roomId }));
  }
  if (attemptsLeft <= 1) {
    throw new Error("no free room code was found");
  }
  const current = await findAccount(db, account.id);
  return current === null
    ? rejectedMessage(null, "invalid_token")
    : createRoom(db, current, intent, attemptsLeft - 1);
}
