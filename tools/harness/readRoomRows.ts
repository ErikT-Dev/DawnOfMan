import * as v from "valibot";
import type { TestHarness } from "wrangler";
import { queryRows } from "./queryRows.ts";
import { ROOM_ROW_SCHEMA } from "./ROOM_ROW_SCHEMA.ts";

type RoomRow = v.InferOutput<typeof ROOM_ROW_SCHEMA>;

export async function readRoomRows(
  server: TestHarness,
  condition: string,
  ...values: ReadonlyArray<string>
): Promise<ReadonlyArray<RoomRow>> {
  const rows = await queryRows(
    server,
    `SELECT id, code, size, public, state, players FROM rooms WHERE ${condition}`,
    ...values,
  );
  return rows.map((row) => v.parse(ROOM_ROW_SCHEMA, row));
}
