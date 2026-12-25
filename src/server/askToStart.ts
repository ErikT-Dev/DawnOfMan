import { openStartQuestion } from "./openStartQuestion";
import type { RemovedPlayer } from "./RemovedPlayer";
import { removePlayersAtLimit } from "./removePlayersAtLimit";

export async function askToStart(
  env: Env,
  roomId: string,
  now: number,
): Promise<ReadonlyArray<RemovedPlayer>> {
  const removed = await removePlayersAtLimit(env.DB, roomId, now);
  if (removed.length === 0) {
    await openStartQuestion(env, roomId, now);
  }
  return removed;
}
