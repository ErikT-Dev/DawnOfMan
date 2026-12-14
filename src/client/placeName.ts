import type { HexKey } from "../shared/HexKey";
import { PLAYER_COLOURS } from "../shared/PLAYER_COLOURS";
import type { PlayerView } from "../shared/PlayerView";
import { hexNameAt } from "./hexNameAt";
import { unitOnHex } from "./unitOnHex";

export function placeName(view: PlayerView, at: HexKey): string {
  const occupant = unitOnHex(view, at);
  const name = hexNameAt(view, at);
  return occupant === null
    ? name
    : `${name}, ${PLAYER_COLOURS[occupant.seat]} ${occupant.unit.kind}`;
}
