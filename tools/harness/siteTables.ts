import type { TestHarness } from "wrangler";
import { queryRowsTogether } from "./queryRowsTogether.ts";

export async function siteTables(server: TestHarness): Promise<string> {
  return JSON.stringify(
    await queryRowsTogether(server, [
      "SELECT * FROM accounts ORDER BY id",
      "SELECT * FROM rooms ORDER BY id",
      "SELECT * FROM sent_emails ORDER BY id",
      "SELECT * FROM email_links ORDER BY token_hash",
    ]),
  );
}
