import type { RoomSize } from "../shared/RoomSize";
import type { SiteReply } from "../shared/SiteReply";
import type { AccountId } from "./AccountId";
import { findRoom } from "./findRoom";
import { finishStart } from "./finishStart";
import { IS_FREE_TO_JOIN } from "./IS_FREE_TO_JOIN";
import { moveToRoom } from "./moveToRoom";
import { newBotPlace } from "./newBotPlace";
import { newRoomCode } from "./newRoomCode";
import { NOTE_UNFINISHED_MATCH } from "./NOTE_UNFINISHED_MATCH";
import { randomHex } from "./randomHex";
import { refreshLeftRoom } from "./refreshLeftRoom";
import { rejectedMessage } from "./rejectedMessage";
import type { RoomPlace } from "./RoomPlace";
import { siteViewMessage } from "./siteViewMessage";
import { siteViewOf } from "./siteViewOf";
import type { StoredAccount } from "./StoredAccount";

const ROOM_ID_BYTES = 16;
const CODE_ATTEMPTS = 5;
const BOT_NUMBERS = [1, 2, 3];

const INSERT_TEST_ROOM = `INSERT INTO rooms
(id, code, size, public, state, players, accepted, created_at, is_test)
SELECT ?2, ?3, json_array_length(?4), 0, 'running', ?4, ?5, ?6, 1
FROM accounts WHERE id = ?1 AND ${IS_FREE_TO_JOIN}
ON CONFLICT DO NOTHING`;

function placesFor({ id, username, icon }: StoredAccount, size: RoomSize): RoomPlace[] {
  const bots = BOT_NUMBERS.slice(0, size - 1).map((number) => newBotPlace(number));
  return [{ account: id, username, icon }, ...bots];
}

async function insertTestRoom(
  db: D1Database,
  account: AccountId,
  places: ReadonlyArray<RoomPlace>,
): Promise<string | null> {
  const roomId = randomHex(ROOM_ID_BYTES);
  const accepted = places.map((place) => place.account);
  const [inserted] = await db.batch([
    db
      .prepare(INSERT_TEST_ROOM)
      .bind(
        account,
        roomId,
        newRoomCode(),
        JSON.stringify(places),
        JSON.stringify(accepted),
        Date.now(),
      ),
    ...moveToRoom(db, account, roomId),
    db.prepare(NOTE_UNFINISHED_MATCH).bind(roomId),
  ]);
  return (inserted?.meta.changes ?? 0) > 0 ? roomId : null;
}

async function isFreeToJoin(db: D1Database, account: AccountId): Promise<boolean> {
  return (
    (await db.prepare(`SELECT ${IS_FREE_TO_JOIN} AS isFree`).bind(account).first("isFree")) === 1
  );
}

export async function createTestRoom(
  env: Env,
  account: StoredAccount,
  size: RoomSize,
): Promise<SiteReply> {
  const db = env.DB;
  const places = placesFor(account, size);
  for (let attempt = 0; attempt < CODE_ATTEMPTS; attempt += 1) {
    const roomId = await insertTestRoom(db, account.id, places);
    const room = roomId === null ? null : await findRoom(db, { id: roomId });
    if (room !== null) {
      await finishStart(env, room);
      await refreshLeftRoom(env, account);
      return siteViewMessage(await siteViewOf(db, { ...account, roomId }));
    }
    if (!(await isFreeToJoin(db, account.id))) {
      return rejectedMessage(null, "already_busy");
    }
  }
  throw new Error("no free room code was found");
}
