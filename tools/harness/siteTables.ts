import type { TestHarness } from "wrangler";
import { queryRows } from "./queryRows.ts";

export async function siteTables(server: TestHarness): Promise<string> {
  const accounts = await queryRows(server, "SELECT * FROM accounts ORDER BY id");
  const rooms = await queryRows(server, "SELECT * FROM rooms ORDER BY id");
  return JSON.stringify({ accounts, rooms });
}
