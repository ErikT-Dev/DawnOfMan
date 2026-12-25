import * as v from "valibot";
import type { TestHarness } from "wrangler";
import { inExpectedOrder } from "./inExpectedOrder.ts";
import { openRecord } from "./openRecord.ts";
import { queryRows } from "./queryRows.ts";
import { roomCodeOfRecord } from "./roomCodeOfRecord.ts";

const DELETED_PLAYER = "Deleted player";

const RECORD_IDS_SCHEMA = v.array(v.object({ id: v.string() }));
const EXPECTED_SCHEMA = v.array(v.object({ room: v.string() }));

type RecordForThen = {
  readonly room: string;
  readonly places: ReadonlyArray<string>;
  readonly results: ReadonlyArray<string>;
  readonly points: ReadonlyArray<number>;
};

async function readRecord(server: TestHarness, id: string): Promise<RecordForThen> {
  const record = await openRecord(server, id);
  return {
    room: await roomCodeOfRecord(server, record),
    places: record.players.map(({ player }) => player?.username ?? DELETED_PLAYER),
    results: record.players.map(({ result }) => result),
    points: record.players.map(({ totalPoints }) => totalPoints),
  };
}

export async function recordsForThen(
  server: TestHarness,
  expected: unknown,
): Promise<ReadonlyArray<RecordForThen>> {
  const ids = v.parse(
    RECORD_IDS_SCHEMA,
    await queryRows(server, "SELECT id FROM match_records ORDER BY ended_at"),
  );
  const records = await Promise.all(ids.map(async ({ id }) => readRecord(server, id)));
  const rooms = inExpectedOrder(
    records.map(({ room }) => room),
    v.parse(EXPECTED_SCHEMA, expected).map(({ room }) => room),
  );
  return [...records].sort((first, second) => rooms.indexOf(first.room) - rooms.indexOf(second.room));
}
