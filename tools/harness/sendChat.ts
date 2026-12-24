import { accountNamed } from "./accountNamed.ts";
import { openRoomConnection } from "./openRoomConnection.ts";
import { readRoomRows } from "./readRoomRows.ts";
import { replyAfter } from "./replyAfter.ts";
import { sendRoomRequest } from "./sendRoomRequest.ts";
import type { SiteAccount } from "./SiteAccount.ts";
import type { SiteContext } from "./SiteContext.ts";

const FIRST_TAB = 1;

async function sendFromOutside(context: SiteContext, account: SiteAccount): Promise<string> {
  const rooms = await readRoomRows(context.server, "TRUE");
  const [room] = rooms;
  if (room === undefined || rooms.length > 1 || account.token === null) {
    throw new Error(`the site driver cannot tell which room ${account.name} chats in`);
  }
  const connection = await openRoomConnection(context.server, room.code, account.token, FIRST_TAB);
  return replyAfter(connection, 0, `the room's answer to ${account.name}`);
}

export async function sendChat(context: SiteContext, name: string, text: string): Promise<string> {
  const account = accountNamed(context, name);
  return account.connection === null
    ? sendFromOutside(context, account)
    : sendRoomRequest(account, account.connection, { type: "send_chat", text });
}
