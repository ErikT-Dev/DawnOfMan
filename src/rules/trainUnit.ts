import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import { breaksUnitLimits } from "./breaksUnitLimits";
import { changeTribe } from "./changeTribe";
import { findOwnUnit } from "./findOwnUnit";
import type { GameState } from "./GameState";
import { isUnlocked } from "./isUnlocked";
import { payHexCost } from "./payHexCost";
import { TRAIN_COST } from "./TRAIN_COST";
import type { TrainAction } from "./TrainAction";
import { TRAINED_KINDS } from "./TRAINED_KINDS";
import type { Tribe } from "./Tribe";
import type { Unit } from "./Unit";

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
  return breaksUnitLimits(kinds, trainedKinds) ? "unit_limit" : undefined;
}

function trainedTribe(
  tribe: Tribe,
  unit: Unit,
  trainedKind: "Warrior" | "Leader",
): Result<Tribe, ReasonCode> {
  const rejection = findTrainRejection(tribe, unit, trainedKind);
  if (rejection !== undefined) {
    return { ok: false, error: rejection };
  }
  const paid = payHexCost(tribe, TRAIN_COST);
  if (!paid.ok) {
    return paid;
  }
  const units = paid.value.units.map((candidate) =>
    candidate === unit ? { ...candidate, kind: trainedKind } : candidate,
  );
  return { ok: true, value: { ...paid.value, units } };
}

export function trainUnit(state: GameState, train: TrainAction): Result<GameState, ReasonCode> {
  const found = findOwnUnit(state, train.by, train.at);
  if (!found.ok) {
    return found;
  }
  const { unit } = found.value;
  const trainedKind = TRAINED_KINDS[unit.kind];
  return trainedKind === null
    ? { ok: false, error: "no_such_unit" }
    : changeTribe(state, train.by, (tribe) => trainedTribe(tribe, unit, trainedKind));
}
