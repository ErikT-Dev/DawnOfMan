import type { RoomView } from "../shared/RoomView";

export function isSavedGameRoom({ state, matchPlayers }: RoomView): boolean {
  return state === "waiting" && matchPlayers.length > 0;
}
