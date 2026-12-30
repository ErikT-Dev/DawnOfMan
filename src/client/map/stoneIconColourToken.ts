import { PLAYER_COLOURS } from "../../shared/PLAYER_COLOURS";
import type { Seat } from "../../shared/Seat";
import { playerColourToken } from "../playerColourToken";

export function stoneIconColourToken(isTapped: boolean, seat: Seat): string {
  if (isTapped) {
    return `${playerColourToken(seat)}-tapped`;
  }
  return PLAYER_COLOURS[seat] === "yellow" ? "--colour-badge-icon-dark" : "--colour-badge-icon";
}
