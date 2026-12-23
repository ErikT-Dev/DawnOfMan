import type { TestHarness } from "wrangler";
import type { SiteQuery } from "./SiteQuery.ts";
import { siteStatementMaker } from "./siteStatementMaker.ts";

export async function queryRowsTogether(
  server: TestHarness,
  queries: ReadonlyArray<SiteQuery>,
): Promise<ReadonlyArray<ReadonlyArray<unknown>>> {
  const { database, statementFor } = await siteStatementMaker(server);
  const answers = await database.batch(queries.map(statementFor));
  return answers.map(({ results }) => results);
}
