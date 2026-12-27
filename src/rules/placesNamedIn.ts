import type { HexKey } from "../shared/HexKey";
import type { PlayerAction } from "./PlayerAction";

export function placesNamedIn(action: PlayerAction): ReadonlyArray<HexKey> {
  const places = [
    "at" in action ? action.at : undefined,
    "from" in action ? action.from : undefined,
    "to" in action ? action.to : undefined,
    "unit" in action ? action.unit : undefined,
    "helper" in action ? action.helper : undefined,
    "moveTo" in action ? action.moveTo : undefined,
    ...("parents" in action ? action.parents : []),
    ...("path" in action ? action.path : []),
  ];
  return places.filter((place) => place !== undefined);
}
