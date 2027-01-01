import type { UnitInMatch } from "./UnitInMatch";
import { isInTradeRange } from "./isInTradeRange";
import { tradeWithTribe } from "./tradeWithTribe";

export function canUnitTrade({
  state,
  tribe,
  unit,
}: Pick<UnitInMatch, "state" | "tribe" | "unit">): boolean {
  return state.tribes.some(
    (partner) =>
      isInTradeRange(state, { ...tribe, units: [unit] }, partner) &&
      tradeWithTribe(state, {
        type: "trade",
        by: tribe.seat,
        with: partner.seat,
        gain: "Food",
      }).ok,
  );
}
