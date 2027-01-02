import { PLAYER_COLOURS } from "../shared/PLAYER_COLOURS";
import type { Seat } from "../shared/Seat";

export function turnCardShade(seat: Seat): string {
  return `var(--colour-turn-card-${PLAYER_COLOURS[seat]})`;
}
