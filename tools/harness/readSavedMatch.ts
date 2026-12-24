import * as v from "valibot";
import type { TestHarness } from "wrangler";
import { SAVED_ROOM_STATE_SCHEMA } from "../../src/server/SAVED_ROOM_STATE_SCHEMA.ts";
import type { SavedRoomState } from "../../src/server/SavedRoomState.ts";
import { roomStorageOf } from "./roomStorageOf.ts";

const MATCH_ROW_SCHEMA = v.object({
  state: v.pipe(v.string(), v.parseJson(), SAVED_ROOM_STATE_SCHEMA),
});

export async function readSavedMatch(
  server: TestHarness,
  roomId: string,
): Promise<SavedRoomState> {
  const storage = await roomStorageOf(server, roomId);
  const [row] = await storage.exec("SELECT state FROM saved_match");
  return v.parse(MATCH_ROW_SCHEMA, row).state;
}
