import { accountNamed } from "./accountNamed.ts";
import { readRoomRows } from "./readRoomRows.ts";
import type { SiteContext } from "./SiteContext.ts";

export async function runningRoomCodeFor(context: SiteContext, name: string): Promise<string> {
  const { connection } = accountNamed(context, name);
  if (connection !== null) {
    return connection.code;
  }
  const [room] = await readRoomRows(context.server, "state = ?1", "running");
  if (room === undefined) {
    throw new Error(`no match is running for ${name} to vote in`);
  }
  return room.code;
}
