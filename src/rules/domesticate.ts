import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import { changeTribe } from "./changeTribe";
import type { DomesticateAction } from "./DomesticateAction";
import { DOMESTICATION_COST } from "../shared/DOMESTICATION_COST";
import { DOMESTICATION_EXTRAS } from "../shared/DOMESTICATION_EXTRAS";
import { findOwnUnit } from "./findOwnUnit";
import type { GameState } from "./GameState";
import { hasBothDomestications } from "./hasBothDomestications";
import { hexDistance } from "./hexDistance";
import { isUnlocked } from "./isUnlocked";
import { payHexCost } from "./payHexCost";
import { techEffectsOf } from "./techEffectsOf";
import type { Tribe } from "./Tribe";

type DomesticationBonus = { readonly range: number; readonly productionLess: number };

function domesticationBonusOf(tribe: Tribe): DomesticationBonus {
  return techEffectsOf(tribe).reduce(
    (bonus, effect) =>
      effect.kind === "domestication"
        ? {
            range: bonus.range + effect.range,
            productionLess: bonus.productionLess + effect.productionLess,
          }
        : bonus,
    { range: 0, productionLess: 0 },
  );
}

function findDomesticationRejection(
  state: GameState,
  tribe: Tribe,
  action: DomesticateAction,
  range: number,
): ReasonCode | undefined {
  if (!isUnlocked(tribe, "domestication")) {
    return "not_unlocked";
  }
  if (tribe.domesticated.includes(action.kind)) {
    return "limit_reached";
  }
  const domesticator = findOwnUnit(state, action.by, action.unit);
  if (!domesticator.ok) {
    return domesticator.error;
  }
  if (domesticator.value.unit.kind !== "Human") {
    return "no_such_unit";
  }
  if (hexDistance(action.unit, action.at) > range) {
    return "not_neighbouring";
  }
  const hex = state.hexes.find((candidate) => candidate.at === action.at);
  return hex?.extra === DOMESTICATION_EXTRAS[action.kind] ? undefined : "invalid_choice";
}

function domesticatedTribe(
  state: GameState,
  tribe: Tribe,
  action: DomesticateAction,
): Result<Tribe, ReasonCode> {
  const bonus = domesticationBonusOf(tribe);
  const rejection = findDomesticationRejection(state, tribe, action, bonus.range);
  if (rejection !== undefined) {
    return { ok: false, error: rejection };
  }
  const production = Math.min(0, (DOMESTICATION_COST.Production ?? 0) + bonus.productionLess);
  const paid = payHexCost(tribe, { ...DOMESTICATION_COST, Production: production });
  if (!paid.ok) {
    return paid;
  }
  const domesticated = { ...paid.value, domesticated: [...tribe.domesticated, action.kind] };
  const influenceRise = hasBothDomestications(domesticated) ? 1 : 0;
  return {
    ok: true,
    value: { ...domesticated, influenceCount: domesticated.influenceCount + influenceRise },
  };
}

export function domesticate(
  state: GameState,
  action: DomesticateAction,
): Result<GameState, ReasonCode> {
  return changeTribe(state, action.by, (tribe) => domesticatedTribe(state, tribe, action));
}
