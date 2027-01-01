import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import { breaksUnitLimits } from "./breaksUnitLimits";
import { changeTribe } from "./changeTribe";
import type { CreateAction } from "./CreateAction";
import { createCostOf } from "./createCostOf";
import { findEntryRejection } from "./findEntryRejection";
import { findOwnUnit } from "./findOwnUnit";
import type { GameState } from "./GameState";
import { hexDistance } from "./hexDistance";
import { payHexCost } from "./payHexCost";
import type { Tribe } from "./Tribe";
import { withNewUnit } from "./withNewUnit";

function findParentRejection(state: GameState, create: CreateAction): ReasonCode | undefined {
  for (const parent of create.parents) {
    const found = findOwnUnit(state, create.by, parent);
    if (!found.ok) {
      return found.error;
    }
    if (found.value.unit.kind !== "Human") {
      return "no_such_unit";
    }
  }
  const [first, second] = create.parents;
  return hexDistance(first, second) === 1 ? undefined : "not_neighbouring";
}

function findPlaceRejection(
  state: GameState,
  create: CreateAction,
  tribe: Tribe,
): ReasonCode | undefined {
  const neighbouringParents = create.parents.filter(
    (parent) => hexDistance(parent, create.at) === 1,
  );
  if (neighbouringParents.length === 0) {
    return "not_neighbouring";
  }
  const rejections = neighbouringParents.map((from) =>
    findEntryRejection(state, { tribe, from, to: create.at }),
  );
  return rejections.includes(undefined) ? undefined : rejections[0];
}

function findCreateRejection(
  state: GameState,
  create: CreateAction,
  tribe: Tribe,
): ReasonCode | undefined {
  const parentRejection = findParentRejection(state, create);
  if (parentRejection !== undefined) {
    return parentRejection;
  }
  const kinds = tribe.units.map((unit) => unit.kind);
  if (breaksUnitLimits(kinds, [...kinds, "Human"])) {
    return "unit_limit";
  }
  return findPlaceRejection(state, create, tribe);
}

function withNewHuman(
  state: GameState,
  create: CreateAction,
  tribe: Tribe,
): Result<Tribe, ReasonCode> {
  const rejection = findCreateRejection(state, create, tribe);
  if (rejection !== undefined) {
    return { ok: false, error: rejection };
  }
  const paid = payHexCost(tribe, createCostOf(tribe));
  if (!paid.ok) {
    return paid;
  }
  return {
    ok: true,
    value: {
      ...withNewUnit(paid.value, {
        kind: "Human",
        at: create.at,
        movesUsed: 0,
        isTapped: false,
        isNew: true,
      }),
      victoryPoints: tribe.victoryPoints + 1,
    },
  };
}

export function createHuman(state: GameState, create: CreateAction): Result<GameState, ReasonCode> {
  return changeTribe(state, create.by, (tribe) => withNewHuman(state, create, tribe));
}
