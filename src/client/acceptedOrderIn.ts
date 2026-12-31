import type { ActionId } from "../shared/ActionId";
import type { GameStoreState } from "./GameStoreState";
import { isSameOrder } from "./isSameOrder";

export function acceptedOrderIn(
  { view, pending, acceptedOrder }: Pick<GameStoreState, "view" | "pending" | "acceptedOrder">,
  accepted: ActionId,
): ReadonlyArray<number> | null {
  const intent = pending.find(({ actionId }) => actionId === accepted)?.intent;
  if (intent?.type !== "change_order") {
    return acceptedOrder;
  }
  const present = view?.own.pieces.map(({ id }) => id) ?? [];
  return isSameOrder(intent.order, present) ? null : intent.order;
}
