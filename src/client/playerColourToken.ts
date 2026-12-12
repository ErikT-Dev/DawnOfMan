import type { Seat } from "../shared/Seat";
import { PLAYER_COLOURS } from "../shared/PLAYER_COLOURS";

export function playerColourToken(seat: Seat): string {
  return `--colour-player-${PLAYER_COLOURS[seat]}`;
}
