import * as v from "valibot";
import { PROTOCOL_VERSION } from "../../src/shared/PROTOCOL_VERSION.ts";
import { accountNamed } from "./accountNamed.ts";
import { chatTextsIn } from "./chatTextsIn.ts";
import { isRoomViewIn } from "./isRoomViewIn.ts";
import type { SiteAccount } from "./SiteAccount.ts";
import type { SiteContext } from "./SiteContext.ts";

async function receiveEverythingSent({ connection, name, token }: SiteAccount): Promise<void> {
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

export async function deliveredForThen(
  context: SiteContext,
  expected: unknown,
): Promise<Readonly<Record<string, ReadonlyArray<string>>>> {
  const names = Object.keys(v.parse(v.record(v.string(), v.unknown()), expected));
  const texts = names.map(async (name) => {
    const account = accountNamed(context, name);
    await receiveEverythingSent(account);
    const received = account.connection?.messages().slice(account.deliveredFrom) ?? [];
    return [name, [...account.delivered, ...chatTextsIn(received)]] as const;
  });
  return Object.fromEntries(await Promise.all(texts));
}
