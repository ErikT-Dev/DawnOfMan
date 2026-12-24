import * as v from "valibot";
import type { TestHarness } from "wrangler";
import { queryRows } from "./queryRows.ts";

const ROOM_ID_SCHEMA = v.object({ id: v.string() });

export async function roomIdsToWaitIn(server: TestHarness): Promise<ReadonlyArray<string>> {
  const rows = await queryRows(
    server,
    "SELECT id FROM rooms WHERE state <> 'saved' UNION SELECT room_id FROM replays",
  );
  return rows.map((row) => v.parse(ROOM_ID_SCHEMA, row).id);
}
