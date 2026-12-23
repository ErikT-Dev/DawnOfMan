import type { TestHarness } from "wrangler";
import { oncePerServer } from "./oncePerServer.ts";
import type { SiteBindings } from "./SiteBindings.ts";
import type { SiteStatement } from "./SiteStatement.ts";
import type { StatementMaker } from "./StatementMaker.ts";

async function createStatementMaker(server: TestHarness): Promise<StatementMaker> {
  const { DB: database } = await server.getWorker<SiteBindings>().getEnv();
  const prepared = new Map<string, SiteStatement>();
  return {
    database,
    statementFor: ({ query, values }) => {
      const statement = prepared.get(query) ?? database.prepare(query);
      prepared.set(query, statement);
      return values.length === 0 ? statement : statement.bind(...values);
    },
  };
}

const makerOnce = oncePerServer(createStatementMaker);

export async function siteStatementMaker(server: TestHarness): Promise<StatementMaker> {
  return makerOnce(server);
}
