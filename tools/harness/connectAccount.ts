import { parseServerMessage } from "../../src/shared/parseServerMessage.ts";
import { accountNamed } from "./accountNamed.ts";
import { describeSiteReply } from "./describeSiteReply.ts";
import { keepAccount } from "./keepAccount.ts";
import { latestViewIn } from "./latestViewIn.ts";
import { openRoomConnection } from "./openRoomConnection.ts";
import { postAs } from "./postAs.ts";
import { SITE_TABS } from "./SITE_TABS.ts";
import type { SiteContext } from "./SiteContext.ts";

const TAB_OF_THE_MATCH = 1;

function isShowingRoom(messages: ReadonlyArray<string>): boolean {
  return messages.some((raw) => {
    const message = parseServerMessage(raw);
    return message.ok && message.value.type === "room_view";
  });
}

export async function connectAccount(context: SiteContext, name: string): Promise<string> {
  const reply = await postAs(context, name, "open_site");
  const account = accountNamed(context, name);
  const room = "view" in reply ? reply.view.room : null;
  if (room === null || account.token === null || account.connection !== null) {
    return describeSiteReply(reply);
  }
  const connection = await openRoomConnection(context.server, room.code, account.token);
  await connection.waitFor(
    room.state === "running" ? (messages) => latestViewIn(messages) !== null : isShowingRoom,
    `the view of ${name}`,
  );
  await SITE_TABS.open(context.server, { name, tab: TAB_OF_THE_MATCH }, account.token);
  keepAccount(context, { ...account, connection, deliveredFrom: connection.messages().length });
  return describeSiteReply(reply);
}
