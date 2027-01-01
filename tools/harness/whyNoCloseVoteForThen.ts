import * as v from "valibot";
import { closeVoteRefusalOf } from "../../src/shared/closeVoteRefusalOf.ts";
import { parseServerMessage } from "../../src/shared/parseServerMessage.ts";
import type { RoomView } from "../../src/shared/RoomView.ts";
import { accountNamed } from "./accountNamed.ts";
import { latestViewIn } from "./latestViewIn.ts";
import { receiveEverythingSent } from "./receiveEverythingSent.ts";
import type { SiteContext } from "./SiteContext.ts";

function latestRoomIn(messages: ReadonlyArray<string>): RoomView | undefined {
  return messages
    .flatMap((raw) => {
      const message = parseServerMessage(raw);
      return message.ok && message.value.type === "room_view" ? [message.value.room] : [];
    })
    .at(-1);
}

async function refusalFor(context: SiteContext, name: string): Promise<string> {
  const account = accountNamed(context, name);
  await receiveEverythingSent(account);
  const messages = account.connection?.messages() ?? [];
  const room = latestRoomIn(messages);
  const view = latestViewIn(messages);
  if (room === undefined || view === null) {
    throw new Error(`${name} sees no running match`);
  }
  return closeVoteRefusalOf(room, view.round) ?? "none";
}

export async function whyNoCloseVoteForThen(
  context: SiteContext,
  expected: unknown,
): Promise<Readonly<Record<string, string>>> {
  const names = Object.keys(v.parse(v.record(v.string(), v.unknown()), expected));
  const refusals = names.map(async (name) => [name, await refusalFor(context, name)] as const);
  return Object.fromEntries(await Promise.all(refusals));
}
