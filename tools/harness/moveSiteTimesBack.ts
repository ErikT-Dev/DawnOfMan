import type { TestHarness } from "wrangler";
import { queryRows } from "./queryRows.ts";
import { siteTimeColumns } from "./siteTimeColumns.ts";

const MS_PER_SECOND = 1000;

export async function moveSiteTimesBack(server: TestHarness, seconds: number): Promise<void> {
  for (const { table, columns } of await siteTimeColumns(server)) {
    if (columns.length > 0) {
      const changes = columns.map((column) => `${column} = ${column} - ?1`).join(", ");
      await queryRows(server, `UPDATE ${table} SET ${changes}`, seconds * MS_PER_SECOND);
    }
  }
}
