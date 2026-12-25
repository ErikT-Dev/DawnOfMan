import type { TestHarness } from "wrangler";
import { roomStorageOf } from "./roomStorageOf.ts";

const CLOCK_TIMES = [
  "$.game.turnClock.runningSince",
  "$.game.choiceClockStartedAt",
  "$.dayActions.dayEndsAt",
];

const MOVE_CLOCK = `UPDATE saved_match SET state = json_set(state, ${CLOCK_TIMES.map(
  (path) => `'${path}', state ->> '${path}' - ?1`,
).join(", ")})`;

export async function moveMatchClockBack(
  server: TestHarness,
  roomId: string,
  byMs: number,
): Promise<void> {
  await (await roomStorageOf(server, roomId)).exec(MOVE_CLOCK, byMs);
}
