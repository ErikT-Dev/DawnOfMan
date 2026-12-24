import type { TestHarness } from "wrangler";
import { siteTableNames } from "./siteTableNames.ts";

export async function noMatchRecordsYet(server: TestHarness): Promise<ReadonlyArray<never>> {
  const tables = (await siteTableNames(server)).filter((name) => /record|history/u.test(name));
  if (tables.length > 0) {
    throw new Error(`the site driver must read the match records from ${tables.join(", ")}`);
  }
  return [];
}
