import { acceptMatch } from "./acceptMatch";
import { createRoom } from "./createRoom";
import { joinRoom } from "./joinRoom";
import type { Player } from "./Player";

export async function startMatch(first: Player, second: Player): Promise<void> {
  await joinRoom(second, await createRoom(first));
  await acceptMatch([first, second]);
}
