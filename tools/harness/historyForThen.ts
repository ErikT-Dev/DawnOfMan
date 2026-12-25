import * as v from "valibot";
import type { TestHarness } from "wrangler";
import { queryRows } from "./queryRows.ts";
import { roomCodeOfRecord } from "./roomCodeOfRecord.ts";

const EXPECTED_HISTORY_SCHEMA = v.record(v.string(), v.unknown());

const FIND_HISTORY = `SELECT match_records.id, match_records.record ->> 'startedAt' AS startedAt
FROM accounts JOIN match_histories ON match_histories.account_id = accounts.id
JOIN match_records ON match_records.id = match_histories.record_id
WHERE accounts.username = ?1 ORDER BY match_histories.ended_at DESC`;

const HISTORY_SCHEMA = v.array(v.object({ id: v.string(), startedAt: v.number() }));

async function historyOf(server: TestHarness, name: string): Promise<ReadonlyArray<string>> {
  const records = v.parse(HISTORY_SCHEMA, await queryRows(server, FIND_HISTORY, name));
  return Promise.all(records.map(async (record) => roomCodeOfRecord(server, record)));
}

export async function historyForThen(
  server: TestHarness,
  expected: unknown,
): Promise<Readonly<Record<string, ReadonlyArray<string>>>> {
  const names = Object.keys(v.parse(EXPECTED_HISTORY_SCHEMA, expected));
  return Object.fromEntries(
    await Promise.all(names.map(async (name) => [name, await historyOf(server, name)] as const)),
  );
}
