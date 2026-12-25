import * as v from "valibot";
import type { TestHarness } from "wrangler";
import { accountIdNamed } from "./accountIdNamed.ts";
import { openRecord } from "./openRecord.ts";
import { postSiteIntent } from "./postSiteIntent.ts";
import { roomCodeOfRecord } from "./roomCodeOfRecord.ts";

const EXPECTED_HISTORY_SCHEMA = v.record(v.string(), v.unknown());

async function historyOf(server: TestHarness, name: string): Promise<ReadonlyArray<string>> {
  const player = await accountIdNamed(server, name);
  const reply = await postSiteIntent(server, "open_history", { player, after: null });
  if (reply.type !== "match_history") {
    throw new Error(`the match history of ${name} was answered with ${reply.type}`);
  }
  return Promise.all(
    reply.history.entries.map(async ({ recordId }) =>
      roomCodeOfRecord(server, await openRecord(server, recordId)),
    ),
  );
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
