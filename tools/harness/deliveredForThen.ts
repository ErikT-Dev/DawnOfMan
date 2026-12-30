import * as v from "valibot";
import { accountNamed } from "./accountNamed.ts";
import { chatTextsIn } from "./chatTextsIn.ts";
import { receiveEverythingSent } from "./receiveEverythingSent.ts";
import type { SiteContext } from "./SiteContext.ts";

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
