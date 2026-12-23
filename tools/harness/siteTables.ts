import type { TestHarness } from "wrangler";
import { queryRowsTogether } from "./queryRowsTogether.ts";

const SITE_TABLE_QUERIES = [
  "SELECT * FROM accounts ORDER BY id",
  "SELECT * FROM rooms ORDER BY id",
  "SELECT * FROM sent_emails ORDER BY id",
  "SELECT * FROM email_links ORDER BY token_hash",
  "SELECT * FROM profile_changes ORDER BY account_id, id",
];

export async function siteTables(server: TestHarness): Promise<string> {
  return JSON.stringify(
    await queryRowsTogether(
      server,
      SITE_TABLE_QUERIES.map((query) => ({ query, values: [] })),
    ),
  );
}
