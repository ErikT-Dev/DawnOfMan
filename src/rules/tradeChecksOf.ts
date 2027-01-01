import type { ActionCheck } from "../shared/ActionCheck";
import type { Seat } from "../shared/Seat";
import type { TradeCheck } from "../shared/TradeCheck";
import { checkOfAttempt } from "./checkOfAttempt";
import { findTurnRejection } from "./findTurnRejection";
import { firstRefusalOf } from "./firstRefusalOf";
import type { GameState } from "./GameState";
import { TRADE_COST } from "./TRADE_COST";
import { tradeInfluenceCostOf } from "./tradeInfluenceCostOf";
import { tradeResourcesOf } from "./tradeResourcesOf";
import { tradeWithTribe } from "./tradeWithTribe";
import type { Tribe } from "./Tribe";

function checksByResourcesTaken(
  state: GameState,
  tribe: Tribe,
  partner: Seat,
): ReadonlyArray<ActionCheck> {
  const offered = tradeResourcesOf(tribe);
  return Array.from({ length: offered.length + 1 }, (nothing, count) =>
    checkOfAttempt(tribe, {
      result: tradeWithTribe(state, {
        type: "trade",
        by: tribe.seat,
        with: partner,
        gain: "Food",
        resources: offered.slice(0, count),
      }),
      get price() {
        return { Action: -TRADE_COST.action, Influence: -tradeInfluenceCostOf(tribe, count) };
      },
    }),
  );
}

export function tradeChecksOf(state: GameState, tribe: Tribe): ReadonlyArray<TradeCheck> {
  const by = tribe.seat;
  const turnRefusal = firstRefusalOf([findTurnRejection(state, by)]);
  return state.tribes
    .filter(({ seat }) => seat !== by)
    .map(({ seat }) => ({
      with: seat,
      checksByResourcesTaken:
        turnRefusal === undefined
          ? checksByResourcesTaken(state, tribe, seat)
          : [turnRefusal, ...tradeResourcesOf(tribe).map(() => turnRefusal)],
    }));
}
