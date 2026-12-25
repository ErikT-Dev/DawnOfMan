import type { TestHarness } from "wrangler";
import { queryRows } from "./queryRows.ts";

const INSERT_ACTIONS = `INSERT INTO day_actions (day_ends_at, room_id, actions)
SELECT ?3, 'given-' || id, json_object(id, ?1) FROM accounts WHERE username = ?2`;

export async function seedDayActions(
  server: TestHarness,
  count: number,
  username: string,
  dayEndsAt: number,
): Promise<void> {
  if (count > 0) {
    await queryRows(server, INSERT_ACTIONS, count, username, dayEndsAt);
  }
}
