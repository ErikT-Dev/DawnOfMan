import * as v from "valibot";
import type { TestHarness } from "wrangler";
import { noMatchRecordsYet } from "./noMatchRecordsYet.ts";

const EXPECTED_HISTORY_SCHEMA = v.record(v.string(), v.unknown());

export async function historyForThen(
  server: TestHarness,
  expected: unknown,
): Promise<Readonly<Record<string, ReadonlyArray<never>>>> {
  const none = await noMatchRecordsYet(server);
  const names = Object.keys(v.parse(EXPECTED_HISTORY_SCHEMA, expected));
  return Object.fromEntries(names.map((name) => [name, none]));
}
