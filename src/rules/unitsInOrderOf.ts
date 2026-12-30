import type { Tribe } from "./Tribe";
import type { Unit } from "./Unit";

export function unitsInOrderOf({ units, pieceOrder }: Tribe): ReadonlyArray<Unit> {
  return pieceOrder.flatMap((id) => units.filter((unit) => unit.id === id));
}
