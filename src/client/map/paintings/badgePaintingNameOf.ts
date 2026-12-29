import { PLAYER_COLOURS } from "../../../shared/PLAYER_COLOURS";
import type { Seat } from "../../../shared/Seat";

export function badgePaintingNameOf(isTapped: boolean, seat: Seat): string {
  return `badge-${isTapped ? "tapped-" : ""}${PLAYER_COLOURS[seat]}`;
}
