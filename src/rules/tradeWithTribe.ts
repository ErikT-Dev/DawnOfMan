import type { HexEffect } from "../shared/HexEffect";
import type { ReasonCode } from "../shared/ReasonCode";
import type { Resource } from "../shared/Resource";
import type { Result } from "../shared/Result";
import type { TradeGain } from "../shared/TradeGain";
import { changeTribe } from "./changeTribe";
import { gainAbilityGain } from "./gainAbilityGain";
import { gainFood } from "./gainFood";
import type { GameState } from "./GameState";
import { hasDrawnThisTurn } from "./hasDrawnThisTurn";
import { isInTradeRange } from "./isInTradeRange";
import { isUnlocked } from "./isUnlocked";
import { techEffectsOf } from "./techEffectsOf";
import type { TradeAction } from "./TradeAction";
import { TRADE_COST } from "./TRADE_COST";
import { tradeRewardsOf } from "./tradeRewardsOf";
import type { Tribe } from "./Tribe";

function findPartnerRejection(state: GameState, trader: Tribe, partner: Tribe): ReasonCode | undefined {
  if (trader.tradedWith.includes(partner.seat) || hasDrawnThisTurn(trader)) {
    return "limit_reached";
  }
  if (!isInTradeRange(state, trader, partner)) {
    return "out_of_trade_range";
  }
  return trader.action < TRADE_COST.action ? "cannot_pay" : undefined;
}

function tradeInfluenceCostOf(trader: Tribe, resourcesTaken: number): number {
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

function gainOfTrade(tribe: Tribe, gain: TradeGain): Tribe {
  switch (gain) {
    case "Food":
      return gainFood(tribe, 1);
    case "Action":
      return { ...tribe, action: tribe.action + 1 };
  }
}

function gainTradeRewards(
  tribe: Tribe,
  rewards: ReadonlyArray<HexEffect>,
  makeRoom: Resource | undefined,
): Result<Tribe, ReasonCode> {
  return rewards.reduce<Result<Tribe, ReasonCode>>(
    (result, reward) => (result.ok ? gainAbilityGain(result.value, reward, makeRoom) : result),
    { ok: true, value: tribe },
  );
}

function tradingTribe(
  state: GameState,
  trader: Tribe,
  partner: Tribe | undefined,
  action: TradeAction,
): Result<Tribe, ReasonCode> {
  if (!isUnlocked(trader, "trade")) {
    return { ok: false, error: "not_unlocked" };
  }
  if (partner === undefined || partner.seat === trader.seat) {
    return { ok: false, error: "invalid_choice" };
  }
  const rejection = findPartnerRejection(state, trader, partner);
  if (rejection !== undefined) {
    return { ok: false, error: rejection };
  }
  const taken = action.resources ?? [];
  const rewards = tradeRewardsOf(trader, taken);
  if (!rewards.ok) {
    return rewards;
  }
  const influenceCost = tradeInfluenceCostOf(trader, taken.length);
  if (trader.influence < influenceCost) {
    return { ok: false, error: "cannot_pay" };
  }
  const paid = {
    ...trader,
    action: trader.action - TRADE_COST.action,
    influence: trader.influence - influenceCost,
    tradedWith: [...trader.tradedWith, partner.seat],
  };
  return gainTradeRewards(gainOfTrade(paid, action.gain), rewards.value, action.makeRoom);
}

export function tradeWithTribe(state: GameState, action: TradeAction): Result<GameState, ReasonCode> {
  const partner = state.tribes.find((tribe) => tribe.seat === action.with);
  return changeTribe(state, action.by, (trader) => tradingTribe(state, trader, partner, action));
}
