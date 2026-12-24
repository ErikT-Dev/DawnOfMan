import { leaversIn } from "./leaversIn";
import type { RoomMatch } from "./RoomMatch";
import type { RoomPlayer } from "./RoomPlayer";

export function playersStillIn(
  room: Pick<RoomMatch, "players" | "state">,
): ReadonlyArray<RoomPlayer> {
  const leavers = leaversIn(room);
  return room.players.filter((player) => !leavers.includes(player));
}
