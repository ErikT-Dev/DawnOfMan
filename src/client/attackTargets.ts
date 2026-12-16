import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import { hexNeighbours } from "./hexNeighbours";
import { settlementOnHex } from "./settlementOnHex";
import { unitOnHex } from "./unitOnHex";

export function attackTargets(view: PlayerView, from: HexKey): ReadonlyArray<HexKey> {
  return hexNeighbours(from).filter((at) => {
    const occupant = unitOnHex(view, at) ?? settlementOnHex(view, at);
    return occupant !== null && occupant.seat !== view.seat;
  });
}
