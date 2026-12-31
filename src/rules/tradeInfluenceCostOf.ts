import { techEffectsOf } from "./techEffectsOf";
import type { Tribe } from "./Tribe";

export function tradeInfluenceCostOf(trader: Tribe, resourcesTaken: number): number {
  const effects = techEffectsOf(trader);
  const freeTrades = effects.reduce(
    (count, effect) => (effect.kind === "free_trades" ? count + effect.count : count),
    0,
  );
  if (trader.tradedWith.length < freeTrades) {
    return 0;
  }
  const less = effects.reduce(
    (total, effect) => (effect.kind === "trade_cost_less" ? total + effect.amount : total),
    0,
  );
  return Math.max(0, resourcesTaken - less);
}
