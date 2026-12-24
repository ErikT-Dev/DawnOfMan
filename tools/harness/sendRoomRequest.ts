import { randomUUID } from "node:crypto";
import type { ChatIntent } from "../../src/shared/ChatIntent.ts";
import { PROTOCOL_VERSION } from "../../src/shared/PROTOCOL_VERSION.ts";
import type { RematchIntent } from "../../src/shared/RematchIntent.ts";
import { replyAfter } from "./replyAfter.ts";
import type { RoomConnection } from "./RoomConnection.ts";
import type { SiteAccount } from "./SiteAccount.ts";

export async function sendRoomRequest(
  { name, token }: SiteAccount,
  connection: RoomConnection,
  intent: ChatIntent | RematchIntent,
): Promise<string> {
  const sentAt = connection.messages().length;
  connection.send(
    JSON.stringify({
      ...intent,
      protocolVersion: PROTOCOL_VERSION,
      token,
      actionId: randomUUID(),
    }),
  );
  return replyAfter(connection, sentAt, `the reply to ${intent.type} of ${name}`);
}
