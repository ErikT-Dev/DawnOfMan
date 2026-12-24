import { evictDurableObject, runInDurableObject } from "cloudflare:test";
import { env } from "cloudflare:workers";
import { expect } from "vitest";

export async function endMatchOnWaking(id: string): Promise<void> {
  const stub = env.ROOMS.getByName(id);
  await runInDurableObject(stub, async (instance, { storage }) => {
    storage.sql.exec("DELETE FROM action_log");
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
  await env.ROOMS.getByName(id).connectedAccounts();
  await expect
    .poll(async () =>
      env.DB.prepare("SELECT state FROM rooms WHERE id = ?").bind(id).first("state"),
    )
    .toBe("ended");
}
