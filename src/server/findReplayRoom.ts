import * as v from "valibot";

const FIND_ROOM = `SELECT id FROM rooms WHERE code = ?1
AND (state <> 'waiting' OR closed_at IS NOT NULL)`;

const FIND_LATEST_REPLAY = `SELECT room_id AS id FROM replays WHERE code = ?1
ORDER BY ended_at DESC LIMIT 1`;

const ROOM_ID_SCHEMA = v.nullable(v.string());

export async function findReplayRoom(db: D1Database, code: string): Promise<string | null> {
  const id =
    (await db.prepare(FIND_ROOM).bind(code).first("id")) ??
    (await db.prepare(FIND_LATEST_REPLAY).bind(code).first("id"));
  return v.parse(ROOM_ID_SCHEMA, id);
}
