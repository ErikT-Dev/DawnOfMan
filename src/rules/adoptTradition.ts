import type { HexKey } from "../shared/HexKey";
import type { LandType } from "../shared/LandType";
import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import type { AdoptTraditionAction } from "./AdoptTraditionAction";
import { changeTribe } from "./changeTribe";
import type { GameState } from "./GameState";
import { payHexCost } from "./payHexCost";
import { TRADITION_COST } from "../shared/TRADITION_COST";
import { TRADITION_EXTRA_COSTS } from "../shared/TRADITION_EXTRA_COSTS";
import { TRADITION_TIMES } from "../shared/TRADITION_TIMES";
import type { Tribe } from "./Tribe";

type HomeTerrainChoice = { readonly homeTerrain: LandType | null };

function homeTerrainAt(
  state: GameState,
  tribe: Tribe,
  at: HexKey,
): Result<HomeTerrainChoice, ReasonCode> {
  if (!tribe.units.some((unit) => unit.kind === "Human" && unit.at === at)) {
    return { ok: false, error: "no_such_unit" };
  }
  const hex = state.hexes.find((candidate) => candidate.at === at);
  return hex === undefined
    ? { ok: false, error: "no_such_unit" }
    : { ok: true, value: { homeTerrain: hex.land } };
}

function homeTerrainChoiceOf(
  state: GameState,
  tribe: Tribe,
  action: AdoptTraditionAction,
): Result<HomeTerrainChoice, ReasonCode> {
  const isChoosingHomeTerrain = action.tradition === "Choose home terrain";
  if (action.at === undefined) {
    return isChoosingHomeTerrain
      ? { ok: false, error: "invalid_choice" }
      : { ok: true, value: { homeTerrain: tribe.homeTerrain } };
  }
  if (!isChoosingHomeTerrain) {
    return { ok: false, error: "invalid_choice" };
  }
  return homeTerrainAt(state, tribe, action.at);
}

function adoptingTribe(
  state: GameState,
  tribe: Tribe,
  action: AdoptTraditionAction,
): Result<Tribe, ReasonCode> {
  const times = tribe.traditions[action.tradition];
  if (times >= TRADITION_TIMES[action.tradition]) {
    return { ok: false, error: "limit_reached" };
  }
  const choice = homeTerrainChoiceOf(state, tribe, action);
  if (!choice.ok) {
    return choice;
  }
  const paid = payHexCost(tribe, { ...TRADITION_COST, ...TRADITION_EXTRA_COSTS[action.tradition] });
  if (!paid.ok) {
    return paid;
  }
  return {
    ok: true,
    value: {
      ...paid.value,
      homeTerrain: choice.value.homeTerrain,
      traditions: { ...tribe.traditions, [action.tradition]: times + 1 },
    },
  };
}

export function adoptTradition(
  state: GameState,
  action: AdoptTraditionAction,
): Result<GameState, ReasonCode> {
  return changeTribe(state, action.by, (tribe) => adoptingTribe(state, tribe, action));
}
