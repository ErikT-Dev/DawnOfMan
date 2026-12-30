import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import type { ChangeOrderAction } from "./ChangeOrderAction";
import type { GameState } from "./GameState";
import { seatTribeOf } from "./seatTribeOf";
import { updateTribe } from "./updateTribe";

export function changeOrder(
  state: GameState,
  { by, order }: ChangeOrderAction,
): Result<GameState, ReasonCode> {
  const present = seatTribeOf(state, by).pieceOrder;
  const isEveryPieceNamedOnce =
    order.length === present.length && present.every((id) => order.includes(id));
  return isEveryPieceNamedOnce
    ? { ok: true, value: updateTribe(state, by, (tribe) => ({ ...tribe, pieceOrder: [...order] })) }
    : { ok: false, error: "invalid_choice" };
}
