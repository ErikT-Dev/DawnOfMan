import type { TestHarness } from "wrangler";
import { endOfUtcDay } from "../../src/server/endOfUtcDay.ts";
import { queryRows } from "./queryRows.ts";

const INSERT_EMAILS = `WITH RECURSIVE numbers (number) AS
(SELECT 1 WHERE ?1 > 0 UNION ALL SELECT number + 1 FROM numbers WHERE number < ?1)
INSERT INTO sent_emails (id, account_id, address_hash, day_ends_at)
SELECT lower(hex(randomblob(16))),
COALESCE((SELECT id FROM accounts WHERE username = ?2), 'given-' || number),
'given-' || lower(hex(randomblob(16))), ?3 FROM numbers`;

export async function seedSentEmails(
  server: TestHarness,
  count: number,
  username: string | null,
): Promise<void> {
  if (count > 0) {
    await queryRows(server, INSERT_EMAILS, count, username ?? "", endOfUtcDay(Date.now()));
  }
}
