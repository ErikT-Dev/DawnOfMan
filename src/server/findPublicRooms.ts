import * as v from "valibot";
import type { PublicRoomView } from "../shared/PublicRoomView";
import { publicPlayerOf } from "./publicPlayerOf";
import { ROOM_COLUMNS } from "./ROOM_COLUMNS";
import { ROOM_ROW_SCHEMA } from "./ROOM_ROW_SCHEMA";

const MOST_ROOMS_LISTED = 40;

const FIND_PUBLIC_ROOMS = `SELECT ${ROOM_COLUMNS} FROM rooms
WHERE state = 'waiting' AND closed_at IS NULL AND public = 1 AND asked_at IS NULL AND json_array_length(players) < size
ORDER BY created_at LIMIT ?1`;

const PUBLIC_ROOMS_SCHEMA = v.array(ROOM_ROW_SCHEMA);

export async function findPublicRooms(db: D1Database): Promise<ReadonlyArray<PublicRoomView>> {
  const { results } = await db.prepare(FIND_PUBLIC_ROOMS).bind(MOST_ROOMS_LISTED).all();
  return v.parse(PUBLIC_ROOMS_SCHEMA, results).map(({ code, size, players }) => ({
    code,
    size,
    players: players.map(publicPlayerOf),
  }));
}
