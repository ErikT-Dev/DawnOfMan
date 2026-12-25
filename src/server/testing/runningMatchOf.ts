import { acceptAll } from "./acceptAll";
import { roomIdOf } from "./roomIdOf";
import { roomOfReply } from "./roomOfReply";
import type { SavedGame } from "./SavedGame";
import { sendAs } from "./sendAs";
import { waitingRoom } from "./waitingRoom";

export async function runningMatchOf(names: ReadonlyArray<string>): Promise<SavedGame> {
  const tokens = await waitingRoom(names.length, names);
  const { code } = roomOfReply((await sendAs(tokens[0] ?? "", "open_site")).reply);
  await acceptAll(tokens);
  return { id: await roomIdOf(code), code, tokens };
}
