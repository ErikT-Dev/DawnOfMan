import type { TestHarness } from "wrangler";
import { siteStatementMaker } from "./siteStatementMaker.ts";

export async function queryRows(
  server: TestHarness,
  query: string,
  ...values: ReadonlyArray<string | number>
): Promise<ReadonlyArray<unknown>> {
  const { statementFor } = await siteStatementMaker(server);
  const { results } = await statementFor({ query, values }).all();
  return results;
}
