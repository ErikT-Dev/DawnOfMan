import { PROTOCOL_VERSION } from "../../src/shared/PROTOCOL_VERSION.ts";
import { isRoomViewIn } from "./isRoomViewIn.ts";
import type { SiteAccount } from "./SiteAccount.ts";

export async function receiveEverythingSent({ connection, name, token }: SiteAccount): Promise<void> {
  if (connection === null) {
    return;
  }
  const sentAt = connection.messages().length;
  connection.send(JSON.stringify({ type: "resync", protocolVersion: PROTOCOL_VERSION, token }));
  await connection.waitFor(
    (messages) => isRoomViewIn(messages.slice(sentAt)),
    `the room as ${name} sees it`,
  );
}
