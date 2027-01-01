import type { HexKey } from "../shared/HexKey";
import { hexNeighbours } from "./hexNeighbours";
import type { Tribe } from "./Tribe";

export function ownNeighboursOf(
  { units }: Pick<Tribe, "units">,
  at: HexKey,
): ReadonlyArray<HexKey> {
  return hexNeighbours(at).filter((place) => units.some((unit) => unit.at === place));
}
