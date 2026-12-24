import type { TestHarness } from "wrangler";
import { readRoomRows } from "./readRoomRows.ts";
import { restartRoom } from "./restartRoom.ts";
import { roomStorageOf } from "./roomStorageOf.ts";

const NAME_A_WINNER = "UPDATE saved_match SET state = json_set(state, '$.game.winners', json('[1]'))";

export async function endGivenMatch(server: TestHarness, code: string): Promise<void> {
  const [room] = await readRoomRows(server, "code = ?1", code);
  if (room === undefined) {
    throw new Error(`the room ${code} in given has no match to end`);
  }
  await (await roomStorageOf(server, room.id)).exec(NAME_A_WINNER);
  await restartRoom(server, room.id);
}
