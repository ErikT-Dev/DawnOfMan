import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import type { TribeView } from "../shared/TribeView";
import { givesFoodWhenForaged } from "./givesFoodWhenForaged";
import { mayEnterHex } from "./mayEnterHex";
import { neighboursOfKind } from "./neighboursOfKind";

const FOOD_SEARCH_STEPS = 2;

export function hasFoodNear(view: PlayerView, tribe: TribeView, at: HexKey): boolean {
  let reached: ReadonlyArray<HexKey> = [at];
  let frontier: ReadonlyArray<HexKey> = [at];
  for (let steps = 1; steps <= FOOD_SEARCH_STEPS; steps += 1) {
    const known = reached;
    frontier = frontier
      .flatMap((from) => neighboursOfKind(from, view, "face_up"))
      .filter((key, index, keys) => !known.includes(key) && keys.indexOf(key) === index)
      .filter((key) => mayEnterHex(view, tribe, key));
    reached = [...known, ...frontier];
  }
  return reached.some((key) => givesFoodWhenForaged(view, key));
}
