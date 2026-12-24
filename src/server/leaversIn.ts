import { hasTribeLeft } from "../rules/hasTribeLeft";
import type { RoomMatch } from "./RoomMatch";
import type { RoomPlayer } from "./RoomPlayer";

export function leaversIn({
  players,
  state,
}: Pick<RoomMatch, "players" | "state">): ReadonlyArray<RoomPlayer> {
  const leftSeats = state.tribes.filter(hasTribeLeft).map(({ seat }) => seat);
  return players.filter(({ seat }) => leftSeats.includes(seat));
}
