import type { Tribe } from "./Tribe";

export function withoutPiece(tribe: Tribe, lostId: number | undefined): Tribe {
  return {
    ...tribe,
    units: tribe.units.filter(({ id }) => id !== lostId),
    settlements: tribe.settlements.filter(({ id }) => id !== lostId),
    pieceOrder: tribe.pieceOrder.filter((id) => id !== lostId),
  };
}
