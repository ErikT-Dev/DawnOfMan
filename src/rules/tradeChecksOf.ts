import type { TradeCheck } from "../shared/TradeCheck";
import { checkOfAttempt } from "./checkOfAttempt";
import { findTurnRejection } from "./findTurnRejection";
import { firstRefusalOf } from "./firstRefusalOf";
import type { GameState } from "./GameState";
import { TRADE_COST } from "./TRADE_COST";
import { tradeWithTribe } from "./tradeWithTribe";
import type { Tribe } from "./Tribe";

export function tradeChecksOf(state: GameState, tribe: Tribe): ReadonlyArray<TradeCheck> {
  const by = tribe.seat;
  const turnRefusal = firstRefusalOf([findTurnRejection(state, by)]);
  return state.tribes
    .filter(({ seat }) => seat !== by)
    .map(({ seat }) => ({
      with: seat,
      check:
        turnRefusal ??
        checkOfAttempt(tribe, {
          result: tradeWithTribe(state, { type: "trade", by, with: seat, gain: "Food" }),
          price: { Action: -TRADE_COST.action },
        }),
    }));
}
