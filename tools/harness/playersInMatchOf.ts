import * as v from "valibot";
import type { TestHarness } from "wrangler";
import { queryRows } from "./queryRows.ts";

const FIND_PLAYERS = `SELECT accounts.username FROM unfinished_matches
JOIN accounts ON accounts.id = unfinished_matches.account_id
WHERE unfinished_matches.room_id = ?1 ORDER BY accounts.username`;

const PLAYER_ROW_SCHEMA = v.object({ username: v.string() });

export async function playersInMatchOf(
  server: TestHarness,
  roomId: string,
): Promise<ReadonlyArray<string>> {
  const rows = await queryRows(server, FIND_PLAYERS, roomId);
  return rows.map((row) => v.parse(PLAYER_ROW_SCHEMA, row).username);
}
