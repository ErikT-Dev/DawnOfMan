import type { HexKey } from "../shared/HexKey";
import { distinctValues } from "./distinctValues";
import { hexNeighbours } from "./hexNeighbours";
import type { Tribe } from "./Tribe";

export function connectedPlacesOf({ units }: Pick<Tribe, "units">): ReadonlyArray<HexKey> {
  return distinctValues(units.flatMap(({ at }) => [at, ...hexNeighbours(at)]));
}
