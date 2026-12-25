import * as v from "valibot";
import type { TestHarness } from "wrangler";
import { queryRows } from "./queryRows.ts";

const FIND_SAVED_GAMES = `SELECT rooms.code FROM unfinished_matches
JOIN accounts ON accounts.id = unfinished_matches.account_id
JOIN rooms ON rooms.id = unfinished_matches.room_id
WHERE accounts.username = ?1 AND rooms.closed_at IS NOT NULL AND rooms.state <> 'running'
ORDER BY rooms.code`;

const CODE_ROW_SCHEMA = v.object({ code: v.string() });

export async function savedGamesOf(
  server: TestHarness,
  name: string,
): Promise<ReadonlyArray<string>> {
  const rows = await queryRows(server, FIND_SAVED_GAMES, name);
  return rows.map((row) => v.parse(CODE_ROW_SCHEMA, row).code);
}
