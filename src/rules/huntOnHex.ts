import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import type { UnitKind } from "../shared/UnitKind";
import { canKindHunt } from "./canKindHunt";
import { changeTribe } from "./changeTribe";
import { findActingUnit } from "./findActingUnit";
import { gainFood } from "./gainFood";
import { gainWhatFits } from "./gainWhatFits";
import type { GameState } from "./GameState";
import type { HuntAction } from "./HuntAction";
import { hexForagedBy } from "./hexForagedBy";
import { HUNT_COST } from "./HUNT_COST";
import { huntingBonusGainsOf } from "./huntingBonusGainsOf";
import { isConnectedToLeader } from "./isConnectedToLeader";
import { isEventSpotHex } from "./isEventSpotHex";
import { LEADER_FOOD_BONUS } from "./LEADER_FOOD_BONUS";
import type { MapHex } from "./MapHex";
import { payHexCost } from "./payHexCost";
import { plentyHuntingFoodOf } from "./plentyHuntingFoodOf";
import { tapUnit } from "./tapUnit";
import type { Tribe } from "./Tribe";

const HUNTING_FOOD: Readonly<Record<UnitKind, number>> = { Human: 1, Warrior: 4, Leader: 4 };

function huntingTribe(
  state: GameState,
  tribe: Tribe,
  kind: UnitKind,
  hex: MapHex,
): Result<Tribe, ReasonCode> {
  if (!canKindHunt(tribe, kind)) {
    return { ok: false, error: "cannot_hunt" };
  }
  const paid = payHexCost(tribe, HUNT_COST);
  if (!paid.ok) {
    return paid;
  }
  const leaderBonus = isConnectedToLeader(tribe, hex.at) ? LEADER_FOOD_BONUS : 0;
  const plentyBonus = plentyHuntingFoodOf(state.events, hex);
  const hunted = gainWhatFits(
    gainFood({ ...paid.value, turnHunts: tribe.turnHunts + 1 }, HUNTING_FOOD[kind] + leaderBonus + plentyBonus),
    huntingBonusGainsOf(tribe, hex, state.hexes),
  );
  return { ok: true, value: tapUnit(hunted, hex.at) };
}

export function huntOnHex(state: GameState, action: HuntAction): Result<GameState, ReasonCode> {
  const found = findActingUnit(state, action.by, action.at);
  if (!found.ok) {
    return found;
  }
  const mapHex = state.hexes.find((candidate) => candidate.at === action.at);
  const hex = mapHex === undefined ? undefined : hexForagedBy(found.value.tribe, mapHex);
  if (hex !== undefined && isEventSpotHex(state.events, "Inhospitable", hex)) {
    return { ok: false, error: "cannot_hunt" };
  }
  if (hex?.forage !== "Food") {
    return { ok: false, error: "not_a_food_hex" };
  }
  const { kind } = found.value.unit;
  return changeTribe(state, action.by, (tribe) => huntingTribe(state, tribe, kind, hex));
}
