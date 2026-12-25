import * as v from "valibot";
import type { TestHarness } from "wrangler";
import { inExpectedOrder } from "./inExpectedOrder.ts";
import { queryRows } from "./queryRows.ts";
import { roomCodeOfRecord } from "./roomCodeOfRecord.ts";

const DELETED_PLAYER = "Deleted player";

const RECORDS_SCHEMA = v.array(
  v.object({
    id: v.string(),
    record: v.pipe(
      v.string(),
      v.parseJson(),
      v.object({
        startedAt: v.number(),
        players: v.array(
          v.object({
            account: v.string(),
            result: v.string(),
            victoryPoints: v.number(),
            endPoints: v.record(v.string(), v.number()),
          }),
        ),
      }),
    ),
  }),
);
const ACCOUNTS_SCHEMA = v.array(v.object({ id: v.string(), username: v.string() }));
const EXPECTED_SCHEMA = v.array(v.object({ room: v.string() }));

type RecordForThen = {
  readonly room: string;
  readonly places: ReadonlyArray<string>;
  readonly results: ReadonlyArray<string>;
  readonly points: ReadonlyArray<number>;
};

async function readRecords(server: TestHarness): Promise<ReadonlyArray<RecordForThen>> {
  const rows = v.parse(
    RECORDS_SCHEMA,
    await queryRows(server, "SELECT id, record FROM match_records ORDER BY ended_at"),
  );
  const accounts = v.parse(
    ACCOUNTS_SCHEMA,
    await queryRows(server, "SELECT id, username FROM accounts"),
  );
  return Promise.all(
    rows.map(async ({ id, record: { startedAt, players } }) => ({
      room: await roomCodeOfRecord(server, { id, startedAt }),
      places: players.map(
        ({ account }) => accounts.find((known) => known.id === account)?.username ?? DELETED_PLAYER,
      ),
      results: players.map(({ result }) => result),
      points: players.map(({ victoryPoints, endPoints }) =>
        Object.values(endPoints).reduce((sum, points) => sum + points, victoryPoints),
      ),
    })),
  );
}

export async function recordsForThen(
  server: TestHarness,
  expected: unknown,
): Promise<ReadonlyArray<RecordForThen>> {
  const records = await readRecords(server);
  const rooms = inExpectedOrder(
    records.map(({ room }) => room),
    v.parse(EXPECTED_SCHEMA, expected).map(({ room }) => room),
  );
  return [...records].sort((first, second) => rooms.indexOf(first.room) - rooms.indexOf(second.room));
}
