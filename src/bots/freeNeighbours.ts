import { HARD_TO_CROSS_EXTRAS } from "../shared/HARD_TO_CROSS_EXTRAS";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import type { TribeView } from "../shared/TribeView";
import { faceUpHexAt } from "./faceUpHexAt";
import { neighboursOfKind } from "./neighboursOfKind";

function isHardToCross(view: PlayerView, at: HexKey): boolean {
  const extra = faceUpHexAt(view, at)?.extra;
  return extra !== undefined && HARD_TO_CROSS_EXTRAS.includes(extra);
}

function mayEnter(view: PlayerView, tribe: TribeView, at: HexKey): boolean {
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

export function freeNeighbours(
  view: PlayerView,
  tribe: TribeView,
  at: HexKey,
): ReadonlyArray<HexKey> {
  const occupied = view.tribes.flatMap((other) => other.units.map((unit) => unit.at));
  const isLeavingHardGround = isHardToCross(view, at);
  return neighboursOfKind(at, view, "face_up").filter(
    (key) =>
      !occupied.includes(key) &&
      mayEnter(view, tribe, key) &&
      !(isLeavingHardGround && isHardToCross(view, key)),
  );
}
