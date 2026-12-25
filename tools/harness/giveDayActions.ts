import type { TestHarness } from "wrangler";
import type { GivenDay } from "./GivenDay.ts";
import { readRoomRows } from "./readRoomRows.ts";
import { restartRoom } from "./restartRoom.ts";
import { roomStorageOf } from "./roomStorageOf.ts";

const WRITE_ACTIONS = "UPDATE saved_match SET state = json_set(state, '$.dayActions', json(?))";

export async function giveDayActions(
  server: TestHarness,
  code: string,
  { dayEndsAt, actionsOf }: GivenDay,
): Promise<void> {
  const [room] = await readRoomRows(server, "code = ?1", code);
  if (room === undefined) {
    throw new Error(`the room ${code} in given has no match to count actions in`);
  }
  const actions = Object.fromEntries(
    room.players.map(({ account, username }) => [account, actionsOf[username] ?? 0]),
  );
  if (Object.values(actions).every((count) => count === 0)) {
    return;
  }
  await (await roomStorageOf(server, room.id)).exec(
    WRITE_ACTIONS,
    JSON.stringify({ dayEndsAt, actions }),
  );
  await restartRoom(server, room.id);
}
