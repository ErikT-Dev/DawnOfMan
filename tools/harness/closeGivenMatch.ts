import type { TestHarness } from "wrangler";
import { apply } from "../../src/rules/apply.ts";
import { queryRows } from "./queryRows.ts";
import { readRoomRows } from "./readRoomRows.ts";
import { readSavedMatch } from "./readSavedMatch.ts";
import { restartRoom } from "./restartRoom.ts";
import { roomStorageOf } from "./roomStorageOf.ts";
import type { SiteBindings } from "./SiteBindings.ts";

const CLOSE_NOW = "UPDATE rooms SET closed_at = ?2 WHERE id = ?1";

const WRITE_STATE = "UPDATE saved_match SET state = json_set(state, '$.game', json(?))";

export async function closeGivenMatch(server: TestHarness, code: string): Promise<void> {
  const [room] = await readRoomRows(server, "code = ?1", code);
  if (room === undefined) {
    throw new Error(`the room ${code} in given has no match to close`);
  }
  const { game } = await readSavedMatch(server, room.id);
  const closed = apply(game, {
    type: "close_match",
    by: game.turn,
    receivedAt: game.turnClock.runningSince ?? game.choiceClockStartedAt ?? Date.now(),
  });
  if (!closed.ok) {
    throw new Error(`the match of ${code} in given could not close: ${closed.error}`);
  }
  await (await roomStorageOf(server, room.id)).exec(WRITE_STATE, JSON.stringify(closed.value));
  await restartRoom(server, room.id);
  const env = await server.getWorker<SiteBindings>().getEnv();
  await env.ROOMS.getByName(room.id).refresh();
  const [saved] = await readRoomRows(server, "code = ?1", code);
  if (saved?.state !== "saved") {
    throw new Error(`the match of ${code} in given is not a saved game`);
  }
  await queryRows(server, CLOSE_NOW, room.id, Date.now());
}
