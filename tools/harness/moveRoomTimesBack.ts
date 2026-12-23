import * as v from "valibot";
import type { TestHarness } from "wrangler";
import type { SiteBindings } from "./SiteBindings.ts";

const TIMED_COLUMN_SCHEMA = v.object({ table: v.string(), column: v.string() });

const TIMED_COLUMNS = `SELECT tables.name AS "table", columns.name AS "column"
FROM sqlite_master AS tables, pragma_table_info(tables.name) AS columns
WHERE tables.type = 'table' AND tables.name NOT GLOB '_cf_*' AND columns.name GLOB '*_at'`;

export async function moveRoomTimesBack(
  server: TestHarness,
  roomId: string,
  byMs: number,
): Promise<void> {
  const storage = await server
    .getWorker<SiteBindings>()
    .getDurableObjectStorage("ROOMS", { name: roomId });
  for (const row of await storage.exec(TIMED_COLUMNS)) {
    const { table, column } = v.parse(TIMED_COLUMN_SCHEMA, row);
    await storage.exec(`UPDATE ${table} SET ${column} = ${column} - ?`, byMs);
  }
}
