import type { Settlement } from "../shared/Settlement";
import type { UnitView } from "../shared/UnitView";
import type { TribePieces } from "./TribePieces";

const FIRST_PIECE_ID = 1;

export function withPiecesNumbered(
  units: ReadonlyArray<UnitView>,
  settlements: ReadonlyArray<Settlement>,
): TribePieces {
  const firstSettlementId = FIRST_PIECE_ID + units.length;
  const numberedUnits = units.map((unit, index) => ({ ...unit, id: FIRST_PIECE_ID + index }));
  const numberedSettlements = settlements.map((settlement, index) => ({
    ...settlement,
    id: firstSettlementId + index,
  }));
  return {
    units: numberedUnits,
    settlements: numberedSettlements,
    pieceOrder: [...numberedUnits, ...numberedSettlements].map(({ id }) => id),
    nextPieceId: firstSettlementId + settlements.length,
  };
}
