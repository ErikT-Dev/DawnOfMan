import type { HexKey } from "../../shared/HexKey";
import type { PlayerView } from "../../shared/PlayerView";
import { hexNeighbours } from "../hexNeighbours";
import { mySettlements } from "../mySettlements";
import { myUnits } from "../myUnits";

export function openingHexesOf(view: PlayerView): ReadonlyArray<HexKey> {
  const own = [...myUnits(view), ...mySettlements(view)].map(({ at }) => at);
  const ownAndNext = [...own, ...own.flatMap(hexNeighbours)];
  return view.hexes
    .filter((hex) => hex.kind === "face_up" && ownAndNext.includes(hex.at))
    .map(({ at }) => at);
}
