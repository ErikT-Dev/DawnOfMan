import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import { breaksUnitLimits } from "./breaksUnitLimits";
import { findOwnUnit } from "./findOwnUnit";
import type { GameState } from "./GameState";
import { isUnlocked } from "./isUnlocked";
import { TRAIN_COST } from "./TRAIN_COST";
import type { TrainAction } from "./TrainAction";
import { TRAINED_KINDS } from "./TRAINED_KINDS";
import type { Tribe } from "./Tribe";
import type { Unit } from "./Unit";

function canPay(tribe: Tribe): boolean {
  const { Production, Birth, Morale } = TRAIN_COST.resources;
  return (
    tribe.action >= TRAIN_COST.action &&
    tribe.influence >= TRAIN_COST.influence &&
    tribe.resources.Production >= Production &&
    tribe.resources.Birth >= Birth &&
    tribe.resources.Morale >= Morale
  );
}

function findTrainRejection(
  tribe: Tribe,
  unit: Unit,
  trainedKind: "Warrior" | "Leader",
): ReasonCode | undefined {
  if (!isUnlocked(tribe, trainedKind)) {
    return "not_unlocked";
  }
  const kinds = tribe.units.map((candidate) => candidate.kind);
  const trainedKinds = tribe.units.map((candidate) =>
    candidate === unit ? trainedKind : candidate.kind,
  );
  if (breaksUnitLimits(kinds, trainedKinds)) {
    return "unit_limit";
  }
  return canPay(tribe) ? undefined : "cannot_pay";
}

function trainedTribe(tribe: Tribe, unit: Unit, trainedKind: "Warrior" | "Leader"): Tribe {
  const { Production, Birth, Morale } = TRAIN_COST.resources;
  return {
    ...tribe,
    action: tribe.action - TRAIN_COST.action,
    influence: tribe.influence - TRAIN_COST.influence,
    resources: {
      ...tribe.resources,
      Production: tribe.resources.Production - Production,
      Birth: tribe.resources.Birth - Birth,
      Morale: tribe.resources.Morale - Morale,
    },
    units: tribe.units.map((candidate) =>
      candidate === unit ? { ...candidate, kind: trainedKind } : candidate,
    ),
  };
}

export function trainUnit(state: GameState, train: TrainAction): Result<GameState, ReasonCode> {
  const found = findOwnUnit(state, train.by, train.at);
  if (!found.ok) {
    return found;
  }
  const { tribe, unit } = found.value;
  const trainedKind = TRAINED_KINDS[unit.kind];
  if (trainedKind === null) {
    return { ok: false, error: "no_such_unit" };
  }
  const rejection = findTrainRejection(tribe, unit, trainedKind);
  if (rejection !== undefined) {
    return { ok: false, error: rejection };
  }
  const tribes = state.tribes.map((candidate) =>
    candidate === tribe ? trainedTribe(candidate, unit, trainedKind) : candidate,
  );
  return { ok: true, value: { ...state, tribes } };
}
