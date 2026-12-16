import { HARD_TO_CROSS_EXTRAS } from "../shared/HARD_TO_CROSS_EXTRAS";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import type { TribeView } from "../shared/TribeView";
import { faceUpHexAt } from "./faceUpHexAt";
import { mayEnterHex } from "./mayEnterHex";
import { neighboursOfKind } from "./neighboursOfKind";

function isHardToCross(view: PlayerView, at: HexKey): boolean {
  const extra = faceUpHexAt(view, at)?.extra;
  return extra !== undefined && HARD_TO_CROSS_EXTRAS.includes(extra);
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
      mayEnterHex(view, tribe, key) &&
      !(isLeavingHardGround && isHardToCross(view, key)),
  );
}
