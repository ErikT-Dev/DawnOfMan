import * as v from "valibot";
import { postAs } from "./postAs.ts";
import type { SiteContext } from "./SiteContext.ts";

const SCREENS = { waiting: "waiting_room", running: "game", ended: "end_of_match" } as const;

async function screenOf(context: SiteContext, name: string): Promise<string | undefined> {
  const lastReply = context.lastReplyTo.get(name);
  if (lastReply === "link_expired" || lastReply === "match_history") {
    return lastReply;
  }
  const reply = await postAs(context, name, "open_site");
  if (reply.type === "rejected" && reply.reason === "maintenance") {
    return "maintenance";
  }
  if (reply.type === "visitor_view") {
    return "login";
  }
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
