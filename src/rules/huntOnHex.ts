import type { HexKey } from "../shared/HexKey";
import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import type { UnitKind } from "../shared/UnitKind";
import { changeTribe } from "./changeTribe";
import { findActingUnit } from "./findActingUnit";
import { gainFood } from "./gainFood";
import type { GameState } from "./GameState";
import type { HuntAction } from "./HuntAction";
import { HUNT_COST } from "./HUNT_COST";
import { isConnectedToLeader } from "./isConnectedToLeader";
import { LEADER_FOOD_BONUS } from "./LEADER_FOOD_BONUS";
import { tapUnit } from "./tapUnit";
import type { Tribe } from "./Tribe";

const HUNTING_FOOD: Readonly<Record<UnitKind, number>> = { Human: 1, Warrior: 4, Leader: 4 };
const AGE_ENDING_HUMAN_HUNTING = 2;

function huntingTribe(tribe: Tribe, kind: UnitKind, at: HexKey): Result<Tribe, ReasonCode> {
  if (kind === "Human" && tribe.age >= AGE_ENDING_HUMAN_HUNTING) {
    return { ok: false, error: "cannot_hunt" };
  }
  if (tribe.action < HUNT_COST.action) {
    return { ok: false, error: "cannot_pay" };
  }
  const leaderBonus = isConnectedToLeader(tribe, at) ? LEADER_FOOD_BONUS : 0;
  const paid = { ...tribe, action: tribe.action - HUNT_COST.action, turnHunts: tribe.turnHunts + 1 };
  return { ok: true, value: tapUnit(gainFood(paid, HUNTING_FOOD[kind] + leaderBonus), at) };
}

export function huntOnHex(state: GameState, action: HuntAction): Result<GameState, ReasonCode> {
  const found = findActingUnit(state, action.by, action.at);
  if (!found.ok) {
    return found;
  }
  const hex = state.hexes.find((candidate) => candidate.at === action.at);
  if (hex?.forage !== "Food") {
    return { ok: false, error: "not_a_food_hex" };
  }
  const { kind } = found.value.unit;
  return changeTribe(state, action.by, (tribe) => huntingTribe(tribe, kind, action.at));
}
