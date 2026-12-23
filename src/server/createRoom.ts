import type { CreateRoomIntent } from "../shared/CreateRoomIntent";
import type { SiteReply } from "../shared/SiteReply";
import { COUNT_UNFINISHED_MATCHES } from "./COUNT_UNFINISHED_MATCHES";
import { findAccount } from "./findAccount";
import { findBusyRejection } from "./findBusyRejection";
import { MOST_UNFINISHED_MATCHES } from "./MOST_UNFINISHED_MATCHES";
import { newRoomCode } from "./newRoomCode";
import { PLACE_OF_ACCOUNT } from "./PLACE_OF_ACCOUNT";
import { randomHex } from "./randomHex";
import { refreshRoom } from "./refreshRoom";
import { rejectedMessage } from "./rejectedMessage";
import { siteViewMessage } from "./siteViewMessage";
import { siteViewOf } from "./siteViewOf";
import type { StoredAccount } from "./StoredAccount";

const ROOM_ID_BYTES = 16;
const CODE_ATTEMPTS = 5;

const INSERT_ROOM = `INSERT INTO rooms (id, code, size, public, state, players, accepted, created_at)
SELECT ?2, ?3, ?4, ?5, 'waiting', json_array(${PLACE_OF_ACCOUNT}), '[]', ?6
FROM accounts WHERE id = ?1 AND room_id IS NULL AND (${COUNT_UNFINISHED_MATCHES}) < ?7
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
        account.id,
        roomId,
        newRoomCode(),
        intent.size,
        intent.isPublic ? 1 : 0,
        Date.now(),
        MOST_UNFINISHED_MATCHES,
      ),
    db.prepare(SEAT_CREATOR).bind(roomId, account.id),
  ]);
  return (inserted?.meta.changes ?? 0) > 0 ? roomId : null;
}

export async function createRoom(
  env: Env,
  account: StoredAccount,
  intent: CreateRoomIntent,
  attemptsLeft = CODE_ATTEMPTS,
): Promise<SiteReply> {
  const db = env.DB;
  const rejection = await findBusyRejection(db, account);
  if (rejection !== null) {
    return rejectedMessage(null, rejection);
  }
  const roomId = await insertRoom(db, account, intent);
  if (roomId !== null) {
    await refreshRoom(env, roomId);
    return siteViewMessage(await siteViewOf(db, { ...account, roomId }));
  }
  if (attemptsLeft <= 1) {
    throw new Error("no free room code was found");
  }
  const current = await findAccount(db, account.id);
  return current === null
    ? rejectedMessage(null, "invalid_token")
    : createRoom(env, current, intent, attemptsLeft - 1);
}
