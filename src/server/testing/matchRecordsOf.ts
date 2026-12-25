import { env } from "cloudflare:workers";
import * as v from "valibot";

const ROWS_SCHEMA = v.array(v.object({ username: v.string(), id: v.string(), record: v.string() }));

type KeptRecord = {
  readonly id: string;
  readonly record: unknown;
  readonly inHistoriesOf: ReadonlyArray<string>;
};

export async function matchRecordsOf(
  usernames: ReadonlyArray<string>,
): Promise<ReadonlyArray<KeptRecord>> {
  const { results } = await env.DB.prepare(
    `SELECT accounts.username, match_records.id, match_records.record FROM accounts
JOIN match_histories ON match_histories.account_id = accounts.id
JOIN match_records ON match_records.id = match_histories.record_id
WHERE accounts.username IN (SELECT value FROM json_each(?)) ORDER BY accounts.username`,
  )
    .bind(JSON.stringify(usernames))
    .all();
  const rows = v.parse(ROWS_SCHEMA, results);
  return [...new Map(rows.map((row) => [row.id, row])).values()].map(({ id, record }) => ({
    id,
    record: v.parse(v.unknown(), JSON.parse(record)),
    inHistoriesOf: rows.filter((row) => row.id === id).map(({ username }) => username),
  }));
}
