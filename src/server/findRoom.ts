import * as v from "valibot";
import { ROOM_ROW_SCHEMA } from "./ROOM_ROW_SCHEMA";
import type { RoomKey } from "./RoomKey";
import type { StoredRoom } from "./StoredRoom";

const ROOM_COLUMNS =
  "id, code, size, public AS isPublic, state, players, accepted, asked_at AS askedAt";

export async function findRoom(db: D1Database, key: RoomKey): Promise<StoredRoom | null> {
  const statement =
    "id" in key
      ? db.prepare(`SELECT ${ROOM_COLUMNS} FROM rooms WHERE id = ?`).bind(key.id)
      : db.prepare(`SELECT ${ROOM_COLUMNS} FROM rooms WHERE code = ?`).bind(key.code);
  const row = await statement.first();
  return row === null ? null : v.parse(ROOM_ROW_SCHEMA, row);
}
