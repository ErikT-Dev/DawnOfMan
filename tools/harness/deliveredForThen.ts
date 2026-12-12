import * as v from "valibot";
import { accountNamed } from "./accountNamed.ts";
import { chatTextsIn } from "./chatTextsIn.ts";
import type { SiteContext } from "./SiteContext.ts";

export function deliveredForThen(
  context: SiteContext,
  expected: unknown,
): Readonly<Record<string, ReadonlyArray<string>>> {
  const names = Object.keys(v.parse(v.record(v.string(), v.unknown()), expected));
  return Object.fromEntries(
    names.map((name) => {
      const { connection, deliveredFrom, delivered } = accountNamed(context, name);
      const received = connection?.messages().slice(deliveredFrom) ?? [];
      return [name, [...delivered, ...chatTextsIn(received)]];
    }),
  );
}
