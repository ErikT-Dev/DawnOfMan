import type { TestHarness } from "wrangler";
import { queryRows } from "./queryRows.ts";

const INSERT_STARTS = `WITH RECURSIVE numbers (number) AS
(SELECT 1 WHERE ?1 > 0 UNION ALL SELECT number + 1 FROM numbers WHERE number < ?1)
INSERT INTO match_starts (day_ends_at, id, is_continued, players)
SELECT ?3, lower(hex(randomblob(16))), 0,
COALESCE((SELECT json_array(id) FROM accounts WHERE username = ?2), '[]') FROM numbers`;

export async function seedMatchStarts(
  server: TestHarness,
  count: number,
  username: string | null,
  dayEndsAt: number,
): Promise<void> {
  if (count > 0) {
    await queryRows(server, INSERT_STARTS, count, username ?? "", dayEndsAt);
  }
}
