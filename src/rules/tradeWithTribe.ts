import type { HexKey } from "../shared/HexKey";
import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import type { TradeGain } from "../shared/TradeGain";
import { changeTribe } from "./changeTribe";
import { gainFood } from "./gainFood";
import type { GameState } from "./GameState";
import { hasDrawnThisTurn } from "./hasDrawnThisTurn";
import { hexDistance } from "./hexDistance";
import { isUnlocked } from "./isUnlocked";
import type { TradeAction } from "./TradeAction";
import { TRADE_COST } from "./TRADE_COST";
import { TRADE_DISTANCE_WITHOUT_RANGE } from "./TRADE_DISTANCE_WITHOUT_RANGE";
import type { Tribe } from "./Tribe";

function humanPlacesOf(tribe: Tribe): ReadonlyArray<HexKey> {
  return tribe.units.filter((unit) => unit.kind === "Human").map((unit) => unit.at);
}

function isInTradeRange(trader: Tribe, partner: Tribe): boolean {
  const partnerPlaces = humanPlacesOf(partner);
  return humanPlacesOf(trader).some((traderPlace) =>
    partnerPlaces.some(
      (partnerPlace) => hexDistance(traderPlace, partnerPlace) <= TRADE_DISTANCE_WITHOUT_RANGE,
    ),
  );
}

function findPartnerRejection(trader: Tribe, partner: Tribe): ReasonCode | undefined {
  if (trader.tradedWith.includes(partner.seat) || hasDrawnThisTurn(trader)) {
    return "limit_reached";
  }
  if (!isInTradeRange(trader, partner)) {
    return "out_of_trade_range";
  }
  return trader.action < TRADE_COST.action ? "cannot_pay" : undefined;
}

function gainOfTrade(tribe: Tribe, gain: TradeGain): Tribe {
  switch (gain) {
    case "Food":
      return gainFood(tribe, 1);
    case "Action":
      return { ...tribe, action: tribe.action + 1 };
  }
}

function tradingTribe(
  trader: Tribe,
  partner: Tribe | undefined,
  gain: TradeGain,
): Result<Tribe, ReasonCode> {
  if (!isUnlocked(trader, "trade")) {
    return { ok: false, error: "not_unlocked" };
  }
  if (partner === undefined || partner.seat === trader.seat) {
    return { ok: false, error: "invalid_choice" };
  }
  const rejection = findPartnerRejection(trader, partner);
  if (rejection !== undefined) {
    return { ok: false, error: rejection };
  }
  const paid = {
    ...trader,
    action: trader.action - TRADE_COST.action,
    tradedWith: [...trader.tradedWith, partner.seat],
  };
  return { ok: true, value: gainOfTrade(paid, gain) };
}

export function tradeWithTribe(state: GameState, action: TradeAction): Result<GameState, ReasonCode> {
  const partner = state.tribes.find((tribe) => tribe.seat === action.with);
  return changeTribe(state, action.by, (trader) => tradingTribe(trader, partner, action.gain));
}
