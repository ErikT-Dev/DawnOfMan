import * as v from "valibot";
import type { TestHarness } from "wrangler";
import { oncePerServer } from "./oncePerServer.ts";
import { queryRows } from "./queryRows.ts";
import { siteTableNames } from "./siteTableNames.ts";

const COLUMN_SCHEMA = v.object({ name: v.string() });

type TimeColumns = {
  readonly table: string;
  readonly columns: ReadonlyArray<string>;
};

async function readTimeColumns(server: TestHarness): Promise<ReadonlyArray<TimeColumns>> {
  const tables = await siteTableNames(server);
  return Promise.all(
    tables.map(async (table) => {
      const rows = await queryRows(server, `PRAGMA table_info(${table})`);
      const columns = rows
        .map((row) => v.parse(COLUMN_SCHEMA, row).name)
        .filter((name) => name.endsWith("_at"));
      return { table, columns };
    }),
  );
}

const timeColumnsOnce = oncePerServer(readTimeColumns);

export async function siteTimeColumns(server: TestHarness): Promise<ReadonlyArray<TimeColumns>> {
  return timeColumnsOnce(server);
}
