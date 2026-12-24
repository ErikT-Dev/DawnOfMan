import { randomUUID } from "node:crypto";
import { PROTOCOL_VERSION } from "../../src/shared/PROTOCOL_VERSION.ts";
import type { RematchIntent } from "../../src/shared/RematchIntent.ts";
import { accountNamed } from "./accountNamed.ts";
import { replyAfter } from "./replyAfter.ts";
import type { SiteContext } from "./SiteContext.ts";

export async function sendRematch(
  context: SiteContext,
  name: string,
  intent: RematchIntent,
): Promise<string> {
  const { connection, token } = accountNamed(context, name);
  if (connection === null) {
    throw new Error(`${name} has no connection to a room for ${intent.type}`);
  }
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
