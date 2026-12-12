import * as v from "valibot";
import { queryRows } from "./queryRows.ts";
import { readRoomRows } from "./readRoomRows.ts";
import type { SiteBindings } from "./SiteBindings.ts";
import type { SiteContext } from "./SiteContext.ts";

const ACCOUNT_NAME_SCHEMA = v.object({ id: v.string(), username: v.string() });

export async function onlineForThen(context: SiteContext): Promise<ReadonlyArray<unknown>> {
  const env = await context.server.getWorker<SiteBindings>().getEnv();
  const inAMatch = new Set<string>();
  for (const { id } of await readRoomRows(context.server, "state = ?1", "running")) {
    for (const account of await env.ROOMS.getByName(id).connectedAccounts()) {
      inAMatch.add(account);
    }
  }
  const accounts = (await queryRows(context.server, "SELECT id, username FROM accounts")).map(
    (row) => v.parse(ACCOUNT_NAME_SCHEMA, row),
  );
  return [...context.accounts.keys()].flatMap((name) => {
    const account = accounts.find(({ username }) => username === name);
    return account !== undefined && inAMatch.has(account.id)
      ? [{ name, status: "in_a_match" }]
      : [];
  });
}
