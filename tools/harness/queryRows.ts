import type { TestHarness } from "wrangler";
import type { SiteBindings } from "./SiteBindings.ts";

export async function queryRows(
  server: TestHarness,
  query: string,
  ...values: ReadonlyArray<string | number>
): Promise<ReadonlyArray<unknown>> {
  const env = await server.getWorker<SiteBindings>().getEnv();
  const { results } = await env.DB.prepare(query)
    .bind(...values)
    .all();
  return results;
}
