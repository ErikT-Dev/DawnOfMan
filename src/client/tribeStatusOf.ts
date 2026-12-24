import type { PlayerView } from "../shared/PlayerView";
import type { TribeView } from "../shared/TribeView";

export type TribeStatus = "Away" | "Playing" | "Waiting" | "Winner";

export function tribeStatusOf(
  { turn, winners }: Pick<PlayerView, "turn" | "winners">,
  { seat, isAway }: Pick<TribeView, "seat" | "isAway">,
): TribeStatus | null {
  if (winners?.includes(seat) === true) {
    return "Winner";
  }
  if (isAway) {
    return "Away";
  }
  if (winners !== null) {
    return null;
  }
  return seat === turn ? "Playing" : "Waiting";
}
