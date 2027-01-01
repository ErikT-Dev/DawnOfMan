import { accountsForThen } from "./accountsForThen.ts";
import { deliveredForThen } from "./deliveredForThen.ts";
import { historyForThen } from "./historyForThen.ts";
import { onlineForThen } from "./onlineForThen.ts";
import { publicRoomsForThen } from "./publicRoomsForThen.ts";
import { recordsForThen } from "./recordsForThen.ts";
import { roomsForThen } from "./roomsForThen.ts";
import { screensForThen } from "./screensForThen.ts";
import type { SiteContext } from "./SiteContext.ts";
import { whyNoCloseVoteForThen } from "./whyNoCloseVoteForThen.ts";

export async function readSiteThen(
  context: SiteContext,
  field: string,
  expected: unknown,
): Promise<unknown> {
  switch (field) {
    case "rejected":
      return context.stepReplies.at(-1) ?? undefined;
    case "accounts":
      return accountsForThen(context, expected);
    case "rooms":
      return roomsForThen(context, expected);
    case "screen":
      return screensForThen(context, expected);
    case "delivered":
      return deliveredForThen(context, expected);
    case "online":
      return onlineForThen(context);
    case "public_rooms":
      return publicRoomsForThen(context);
    case "log":
      return context.exportedLogs.at(-1);
    case "records":
      return recordsForThen(context.server, expected);
    case "history":
      return historyForThen(context.server, expected);
    case "emails":
      return context.emails.map(({ to, kind }) => ({ to, kind }));
    case "why_no_close_vote":
      return whyNoCloseVoteForThen(context, expected);
    default:
      throw new Error(`the site driver does not handle then ${field} yet`);
  }
}
