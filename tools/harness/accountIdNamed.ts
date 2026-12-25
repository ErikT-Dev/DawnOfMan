import * as v from "valibot";
import type { TestHarness } from "wrangler";
import { queryRows } from "./queryRows.ts";

const ACCOUNTS_SCHEMA = v.tuple([v.object({ id: v.string() })]);

export async function accountIdNamed(server: TestHarness, username: string): Promise<string> {
  const rows = await queryRows(server, "SELECT id FROM accounts WHERE username = ?1", username);
  const [{ id }] = v.parse(ACCOUNTS_SCHEMA, rows);
  return id;
}
