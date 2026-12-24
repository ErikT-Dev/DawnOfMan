import { evictDurableObject, runInDurableObject } from "cloudflare:test";
import { env } from "cloudflare:workers";
import { expect } from "vitest";
import { matchInItsLastTurn } from "./matchInItsLastTurn";

export async function matchEndedOnWaking(
  first: string,
  second: string,
): ReturnType<typeof matchInItsLastTurn> {
  const match = await matchInItsLastTurn(first, second);
  const stub = env.ROOMS.getByName(match.id);
  await runInDurableObject(stub, async (instance, { storage }) => {
    storage.sql.exec(
      "UPDATE saved_match SET state = json_set(state, '$.game.winners', json('[2]')), action_count = 1",
    );
    storage.sql.exec(
      "INSERT INTO action_log (seat, action_id, position, action) VALUES (2, 'last', 0, ?)",
      JSON.stringify({ type: "end_turn", by: 2 }),
    );
    await storage.deleteAlarm();
  });
  await evictDurableObject(stub);
  await env.ROOMS.getByName(match.id).connectedAccounts();
  await expect
    .poll(async () =>
      env.DB.prepare("SELECT state FROM rooms WHERE id = ?").bind(match.id).first("state"),
    )
    .toBe("ended");
  return match;
}
