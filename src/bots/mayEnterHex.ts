import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import type { TribeView } from "../shared/TribeView";
import { faceUpHexAt } from "./faceUpHexAt";
import { isInhospitableHex } from "./isInhospitableHex";

function mayEnterLand(view: PlayerView, tribe: TribeView, at: HexKey): boolean {
  switch (faceUpHexAt(view, at)?.land) {
    case undefined:
    case "Mountain Belt":
      return false;
    case "Sea":
      return tribe.unlocked.includes("crossing the sea");
    case "Forest":
    case "Highlands":
    case "Jungle":
    case "Meadows":
    case "Shrublands":
    case "Taiga":
    case "Tundra":
    case "Wetlands":
      return true;
  }
}

function isOtherTribesSettlement(view: PlayerView, tribe: TribeView, at: HexKey): boolean {
  return view.tribes.some(
    (other) =>
      other.seat !== tribe.seat && other.settlements.some((settlement) => settlement.at === at),
  );
}

export function mayEnterHex(view: PlayerView, tribe: TribeView, at: HexKey): boolean {
  return (
    mayEnterLand(view, tribe, at) &&
    !isInhospitableHex(view, at) &&
    !isOtherTribesSettlement(view, tribe, at)
  );
}
