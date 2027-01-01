import type { GameStore } from "./GameStore";
import type { GameStoreState } from "./GameStoreState";
import type { TribeOrder } from "./TribeOrder";

export function tribeOrderOf(
  store: GameStore,
  {
    pending,
    acceptedOrder,
    isViewAwaited,
  }: Pick<GameStoreState, "pending" | "acceptedOrder" | "isViewAwaited">,
): TribeOrder {
  const sent = pending.flatMap(({ intent }) =>
    intent.type === "change_order" ? [intent.order] : [],
  );
  return {
    waiting: sent.at(-1) ?? acceptedOrder,
    canChangeNow: pending.length === 0 && !isViewAwaited,
    change: (order) => {
      store.sendIntent({ type: "change_order", order });
    },
  };
}
