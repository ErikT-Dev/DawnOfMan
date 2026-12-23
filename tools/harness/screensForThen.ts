import * as v from "valibot";
import { accountNamed } from "./accountNamed.ts";
import { postAs } from "./postAs.ts";
import type { SiteContext } from "./SiteContext.ts";

const SCREENS = { waiting: "waiting_room", running: "game" } as const;

async function screenOf(context: SiteContext, name: string): Promise<string | undefined> {
  if (context.lastReplyTo.get(name) === "link_expired") {
    return "link_expired";
  }
  if (accountNamed(context, name).token === null) {
    return undefined;
  }
  const reply = await postAs(context, name, "open_site");
  if (!("view" in reply)) {
    return undefined;
  }
  return reply.view.room === null ? "lobby" : SCREENS[reply.view.room.state];
}

export async function screensForThen(
  context: SiteContext,
  expected: unknown,
): Promise<Readonly<Record<string, unknown>>> {
  const screens: Record<string, unknown> = {};
  for (const name of Object.keys(v.parse(v.record(v.string(), v.unknown()), expected))) {
    screens[name] = await screenOf(context, name);
  }
  return screens;
}
