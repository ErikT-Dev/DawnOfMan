import type { PlayerView } from "../shared/PlayerView";
import type { TribeView } from "../shared/TribeView";

export type TribeStatus = "Away" | "Left" | "Playing" | "Waiting" | "Winner";

export function tribeStatusOf(
  { turn, winners }: Pick<PlayerView, "turn" | "winners">,
  { seat, isAway, hasLeft }: Pick<TribeView, "seat" | "isAway" | "hasLeft">,
): TribeStatus | null {
  if (winners?.includes(seat) === true) {
    return "Winner";
  }
  if (hasLeft) {
    return "Left";
  }
  if (isAway) {
    return "Away";
  }
  if (winners !== null) {
    return null;
  }
  return seat === turn ? "Playing" : "Waiting";
}
