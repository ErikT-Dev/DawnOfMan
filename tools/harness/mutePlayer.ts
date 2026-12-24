import { parseServerMessage } from "../../src/shared/parseServerMessage.ts";
import { accountNamed } from "./accountNamed.ts";
import { sendRoomRequest } from "./sendRoomRequest.ts";
import type { SiteContext } from "./SiteContext.ts";

function chatIdIn(messages: ReadonlyArray<string>, username: string): number | null {
  const ids = messages.flatMap((raw) => {
    const message = parseServerMessage(raw);
    return message.ok && message.value.type === "room_view"
      ? message.value.room.players
          .filter((player) => player.username === username)
          .map(({ chatId }) => chatId)
      : [];
  });
  return ids.at(-1) ?? null;
}

export async function mutePlayer(
  context: SiteContext,
  name: string,
  { action, target }: { readonly action: "mute" | "unmute"; readonly target: string },
): Promise<string> {
  const account = accountNamed(context, name);
  const player = chatIdIn(account.connection?.messages() ?? [], target);
  if (account.connection === null || player === null) {
    throw new Error(`${name} does not see ${target} in a room to ${action}`);
  }
  return sendRoomRequest(account, account.connection, { type: action, player });
}
