import type { GameStore } from "./GameStore";
import type { GameStoreState } from "./GameStoreState";
import { isAnswerAwaited } from "./isAnswerAwaited";
import type { TribeOrder } from "./TribeOrder";

export function tribeOrderOf(
  store: GameStore,
  state: Pick<GameStoreState, "pending" | "acceptedOrder" | "isViewAwaited">,
): TribeOrder {
  const sent = state.pending.flatMap(({ intent }) =>
    intent.type === "change_order" ? [intent.order] : [],
  );
  return {
    waiting: sent.at(-1) ?? state.acceptedOrder,
    canChangeNow: !isAnswerAwaited(state),
    change: (order) => {
      store.sendIntent({ type: "change_order", order });
    },
  };
}
