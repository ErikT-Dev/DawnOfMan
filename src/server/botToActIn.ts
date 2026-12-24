import { isBot } from "./isBot";
import type { RoomMatch } from "./RoomMatch";
import type { RoomPlayer } from "./RoomPlayer";
import { seatToActOf } from "./seatToActOf";

export function botToActIn({ state, players }: RoomMatch): RoomPlayer | null {
  const seat = seatToActOf(state);
  return players.find((player) => player.seat === seat && isBot(player.account)) ?? null;
}
