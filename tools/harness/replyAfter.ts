import { parseServerMessage } from "../../src/shared/parseServerMessage.ts";
import type { RoomConnection } from "./RoomConnection.ts";

function replyAmong(messages: ReadonlyArray<string>): string | null {
  for (const raw of messages) {
    const message = parseServerMessage(raw);
    if (message.ok && "reason" in message.value) {
      return message.value.reason;
    }
    if (message.ok && "actionId" in message.value) {
      return message.value.type;
    }
  }
  return null;
}

export async function replyAfter(
  connection: RoomConnection,
  sentAt: number,
  what: string,
): Promise<string> {
  await connection.waitFor((messages) => replyAmong(messages.slice(sentAt)) !== null, what);
  return replyAmong(connection.messages().slice(sentAt)) ?? "";
}
