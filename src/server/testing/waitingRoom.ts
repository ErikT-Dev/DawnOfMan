import { makeGuestToken } from "./makeGuestToken";
import { roomOfReply } from "./roomOfReply";
import { sendAs } from "./sendAs";

export async function waitingRoom(size: number, names: ReadonlyArray<string>): Promise<string[]> {
  const tokens = await Promise.all(names.map(makeGuestToken));
  const [owner = "", ...joiners] = tokens;
  const { reply } = await sendAs(owner, "create_room", { isPublic: false, size });
  for (const token of joiners) {
    await sendAs(token, "join_room", { code: roomOfReply(reply).code });
  }
  return tokens;
}
