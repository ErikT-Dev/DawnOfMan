import * as v from "valibot";
import type { TestHarness } from "wrangler";
import { oncePerServer } from "./oncePerServer.ts";
import { queryRows } from "./queryRows.ts";

const TABLE_SCHEMA = v.object({ name: v.string() });

const SITE_TABLES = `SELECT name FROM sqlite_master WHERE type = 'table'
AND name NOT GLOB 'sqlite_*' AND name NOT GLOB '_cf_*' AND name <> 'd1_migrations'`;

async function readTableNames(server: TestHarness): Promise<ReadonlyArray<string>> {
  return (await queryRows(server, SITE_TABLES)).map((row) => v.parse(TABLE_SCHEMA, row).name);
}

const tableNamesOnce = oncePerServer(readTableNames);

export async function siteTableNames(server: TestHarness): Promise<ReadonlyArray<string>> {
  return tableNamesOnce(server);
}
