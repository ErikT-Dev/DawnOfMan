import { forgetConnection } from "./forgetConnection.ts";
import { readRoomRows } from "./readRoomRows.ts";
import type { SiteContext } from "./SiteContext.ts";

export async function forgetRemovedPlayers(context: SiteContext): Promise<void> {
  for (const account of [...context.accounts.values()]) {
    const { connection, name } = account;
    if (connection === null) {
      continue;
    }
    const [room] = await readRoomRows(context.server, "code = ?1", connection.code);
    if (!(room?.players ?? []).some(({ username }) => username === name)) {
      await forgetConnection(context, account, connection);
    }
  }
}
