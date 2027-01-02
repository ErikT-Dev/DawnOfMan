import type { HexKey } from "../shared/HexKey";
import type { OwnPiece } from "../shared/OwnPiece";
import type { PlayerView } from "../shared/PlayerView";
import { mySettlements } from "./mySettlements";
import { myUnits } from "./myUnits";

type OwnUnit = Extract<OwnPiece, { readonly kind: "unit" }>;

function hadActed(unit: OwnUnit, before: PlayerView, view: PlayerView): boolean {
  const earlier = before.own.pieces.find(({ id }) => id === unit.id);
  const acted = myUnits(before).find(({ at }) => at === earlier?.at);
  const now = myUnits(view).find(({ at }) => at === unit.at);
  return (
    acted !== undefined &&
    now !== undefined &&
    (acted.at !== now.at ||
      acted.movesUsed > now.movesUsed ||
      (acted.isTapped && !now.isTapped) ||
      acted.kind !== now.kind)
  );
}

function isSettlementTakenBackOn(at: HexKey, before: PlayerView, view: PlayerView): boolean {
  const [built, now] = [before, view].map((shown) =>
    mySettlements(shown).find((settlement) => settlement.at === at),
  );
  return built?.level !== now?.level;
}

export function unitThatActedBeforeUndo(before: PlayerView, view: PlayerView): HexKey | null {
  const tiles = view.own.pieces.flatMap((piece) =>
    piece.kind === "unit" && hadActed(piece, before, view) ? [piece.at] : [],
  );
  const builder = tiles.find((at) => isSettlementTakenBackOn(at, before, view));
  return builder ?? tiles[0] ?? null;
}
