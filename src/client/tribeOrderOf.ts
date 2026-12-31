import type { GameStore } from "./GameStore";
import type { GameStoreState } from "./GameStoreState";
import type { TribeOrder } from "./TribeOrder";

export function tribeOrderOf(
  store: GameStore,
  { pending, acceptedOrder }: Pick<GameStoreState, "pending" | "acceptedOrder">,
): TribeOrder {
  const sent = pending.flatMap(({ intent }) =>
    intent.type === "change_order" ? [intent.order] : [],
  );
  return {
    waiting: sent.at(-1) ?? acceptedOrder,
    change: (order) => {
      store.sendIntent({ type: "change_order", order });
    },
  };
}
