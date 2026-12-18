import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import type { UnitKind } from "../shared/UnitKind";
import { changeTribe } from "./changeTribe";
import { EVENT_EFFECTS } from "./EVENT_EFFECTS";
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
import { tapUnit } from "./tapUnit";
import type { Tribe } from "./Tribe";

const HUNTING_FOOD: Readonly<Record<UnitKind, number>> = { Human: 1, Warrior: 4, Leader: 4 };
const AGE_ENDING_HUMAN_HUNTING = 2;

function huntingTribe(
  state: GameState,
  tribe: Tribe,
  kind: UnitKind,
  hex: MapHex,
): Result<Tribe, ReasonCode> {
  if (kind === "Human" && tribe.age >= AGE_ENDING_HUMAN_HUNTING) {
    return { ok: false, error: "cannot_hunt" };
  }
  if (tribe.action < HUNT_COST.action) {
    return { ok: false, error: "cannot_pay" };
  }
  const leaderBonus = isConnectedToLeader(tribe, hex.at) ? LEADER_FOOD_BONUS : 0;
  const plentyBonus = isEventSpotHex(state.events, "Plenty", hex)
    ? EVENT_EFFECTS.plentyHuntingFood
    : 0;
  const paid = {
    ...tribe,
    action: tribe.action - HUNT_COST.action,
    turnHunts: tribe.turnHunts + 1,
  };
  const hunted = gainWhatFits(
    gainFood(paid, HUNTING_FOOD[kind] + leaderBonus + plentyBonus),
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
