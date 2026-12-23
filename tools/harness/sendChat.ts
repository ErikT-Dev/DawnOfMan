import { PROTOCOL_VERSION } from "../../src/shared/PROTOCOL_VERSION.ts";
import { parseServerMessage } from "../../src/shared/parseServerMessage.ts";
import { accountNamed } from "./accountNamed.ts";
import { keepAccount } from "./keepAccount.ts";
import { openRoomConnection } from "./openRoomConnection.ts";
import { readRoomRows } from "./readRoomRows.ts";
import type { RoomConnection } from "./RoomConnection.ts";
import type { SiteAccount } from "./SiteAccount.ts";
import type { SiteContext } from "./SiteContext.ts";

function replyAmong(messages: ReadonlyArray<string>): string | null {
  for (const raw of messages) {
    const message = parseServerMessage(raw);
    if (message.ok && message.value.type !== "view" && message.value.type !== "room_view") {
      return message.value.type === "rejected" ? message.value.reason : message.value.type;
    }
  }
  return null;
}

async function connectionOf(context: SiteContext, account: SiteAccount): Promise<RoomConnection> {
  if (account.connection !== null) {
    return account.connection;
  }
  const rooms = await readRoomRows(context.server, "TRUE");
  const [room] = rooms;
  if (room === undefined || rooms.length > 1 || account.token === null) {
    throw new Error(`the site driver cannot tell which room ${account.name} chats in`);
  }
  const connection = await openRoomConnection(context.server, room.code, account.token);
  keepAccount(context, { ...account, connection, deliveredFrom: 0 });
  return connection;
}

export async function sendChat(context: SiteContext, name: string, text: string): Promise<string> {
  const account = accountNamed(context, name);
  const connection = await connectionOf(context, account);
  const sentAt = account.connection === null ? 0 : connection.messages().length;
  connection.send(
    JSON.stringify({
      type: "send_chat",
      protocolVersion: PROTOCOL_VERSION,
      token: account.token,
      text,
    }),
  );
  await connection.waitFor(
    (messages) => replyAmong(messages.slice(sentAt)) !== null,
    `the reply to the chat of ${name}`,
  );
  return replyAmong(connection.messages().slice(sentAt)) ?? "";
}
