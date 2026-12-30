import type { TestHarness } from "wrangler";
import { queryRowsTogether } from "./queryRowsTogether.ts";
import { siteTimeColumns } from "./siteTimeColumns.ts";

export async function moveSiteTimesBack(server: TestHarness, byMs: number): Promise<void> {
  const timedTables = (await siteTimeColumns(server)).filter(({ columns }) => columns.length > 0);
  await queryRowsTogether(
    server,
    timedTables.map(({ table, columns }) => ({
      query: `UPDATE ${table} SET ${columns.map((column) => `${column} = ${column} - ?1`).join(", ")}`,
      values: [byMs],
    })),
  );
}
