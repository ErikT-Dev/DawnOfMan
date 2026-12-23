import type { TestHarness } from "wrangler";
import type { SiteBindings } from "./SiteBindings.ts";

export async function queryRowsTogether(
  server: TestHarness,
  queries: ReadonlyArray<string>,
): Promise<ReadonlyArray<ReadonlyArray<unknown>>> {
  const env = await server.getWorker<SiteBindings>().getEnv();
  const answers = await env.DB.batch(queries.map((query) => env.DB.prepare(query)));
  return answers.map(({ results }) => results);
}
