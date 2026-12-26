import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import type { HexChoice } from "./HexChoice";
import { isDiscoveredHex } from "./isDiscoveredHex";
import { mySettlements } from "./mySettlements";
import { myUnits } from "./myUnits";

function hasOwnPiece(view: PlayerView, at: HexKey): boolean {
  return [...myUnits(view), ...mySettlements(view)].some((piece) => piece.at === at);
}

function canMoveTo(view: PlayerView, unit: HexKey | null, at: HexKey): boolean {
  return view.own.tileChoices.units.some(
    (choices) => choices.unit === unit && choices.move.includes(at),
  );
}

export function chooseHex(view: PlayerView, selected: HexKey | null, at: HexKey): HexChoice {
  if (selected === at) {
    return { kind: "clear" };
  }
  if (selected !== null && canMoveTo(view, selected, at) && !hasOwnPiece(view, at)) {
    return { kind: "move", intent: { type: "move", from: selected, to: at } };
  }
  return isDiscoveredHex(view, at) ? { kind: "select", at } : { kind: "none" };
}
