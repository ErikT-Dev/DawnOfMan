import type { UnitView } from "../shared/UnitView";
import type { Tribe } from "./Tribe";

export function withNewUnit(tribe: Tribe, unit: UnitView): Tribe {
  const id = tribe.nextPieceId;
  const order = tribe.pieceOrder;
  const placeOfLastUnit = Math.max(-1, ...tribe.units.map((present) => order.indexOf(present.id)));
  return {
    ...tribe,
    units: [...tribe.units, { ...unit, id }],
    pieceOrder: [
      ...order.slice(0, placeOfLastUnit + 1),
      id,
      ...order.slice(placeOfLastUnit + 1),
    ],
    nextPieceId: id + 1,
  };
}
