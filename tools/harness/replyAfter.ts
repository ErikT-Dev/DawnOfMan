import { parseServerMessage } from "../../src/shared/parseServerMessage.ts";
import type { RoomConnection } from "./RoomConnection.ts";

function replyAmong(messages: ReadonlyArray<string>): string | null {
  for (const raw of messages) {
    const message = parseServerMessage(raw);
    if (message.ok && message.value.type !== "view" && message.value.type !== "room_view") {
      return message.value.type === "rejected" ? message.value.reason : message.value.type;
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
