import type { Settlement } from "../shared/Settlement";
import type { Tribe } from "./Tribe";

export function withNewSettlement(tribe: Tribe, settlement: Settlement): Tribe {
  const id = tribe.nextPieceId;
  return {
    ...tribe,
    settlements: [...tribe.settlements, { ...settlement, id }],
    pieceOrder: [...tribe.pieceOrder, id],
    nextPieceId: id + 1,
  };
}
