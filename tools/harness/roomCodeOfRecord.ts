import * as v from "valibot";
import type { TestHarness } from "wrangler";
import { matchRecordIdOf } from "../../src/server/matchRecordIdOf.ts";
import { queryRows } from "./queryRows.ts";

const REPLAYED_ROOMS_SCHEMA = v.array(v.object({ code: v.string(), roomId: v.string() }));

export async function roomCodeOfRecord(
  server: TestHarness,
  { recordId, startedAt }: { readonly recordId: string; readonly startedAt: number },
): Promise<string> {
  const rooms = v.parse(
    REPLAYED_ROOMS_SCHEMA,
    await queryRows(server, "SELECT code, room_id AS roomId FROM replays"),
  );
  for (const { code, roomId } of rooms) {
    if ((await matchRecordIdOf(roomId, startedAt)) === recordId) {
      return code;
    }
  }
  throw new Error(`the match record ${recordId} belongs to no room with a replay`);
}
