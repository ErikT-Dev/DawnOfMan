import * as v from "valibot";
import { queryRows } from "./queryRows.ts";
import { readRoomRows } from "./readRoomRows.ts";
import type { SiteBindings } from "./SiteBindings.ts";
import type { SiteContext } from "./SiteContext.ts";

const POLL_INTERVAL_MS = 20;
const POLL_LIMIT = 250;
const ACCOUNT_ID_SCHEMA = v.object({ id: v.string() });

export async function waitUntilClosedOnServer(
  context: SiteContext,
  name: string,
  code: string,
): Promise<void> {
  const [room] = await readRoomRows(context.server, "code = ?1", code);
  const [row] = await queryRows(context.server, "SELECT id FROM accounts WHERE username = ?1", name);
  if (room === undefined || row === undefined) {
    return;
  }
  const { id: account } = v.parse(ACCOUNT_ID_SCHEMA, row);
  const env = await context.server.getWorker<SiteBindings>().getEnv();
  const stub = env.ROOMS.getByName(room.id);
  for (let poll = 0; poll < POLL_LIMIT; poll += 1) {
    if (!(await stub.connectedAccounts()).includes(account)) {
      return;
    }
    await new Promise((resolve) => setTimeout(resolve, POLL_INTERVAL_MS));
  }
  throw new Error(`the room ${code} still lists ${name}'s closed connection`);
}
