import { PLENTY_CHOICES } from "../shared/PLENTY_CHOICES";
import type { PlentyExtra } from "../shared/PlentyExtra";
import { canKindHunt } from "./canKindHunt";
import { findForagerRejection } from "./findForagerRejection";
import type { GameState } from "./GameState";
import { isHexForageable } from "./isHexForageable";
import { isPlentyChoiceHex } from "./isPlentyChoiceHex";
import type { MapHex } from "./MapHex";
import { plentyGainOf } from "./plentyGainOf";
import { plentyHuntingFoodOf } from "./plentyHuntingFoodOf";
import type { Tribe } from "./Tribe";
import type { Unit } from "./Unit";

function forageExtraOf(state: GameState, tribe: Tribe, unit: Unit, hex: MapHex): number {
  if (
    findForagerRejection({ tribe, unit }) !== undefined ||
    !isHexForageable(hex, state.events)
  ) {
    return 0;
  }
  const choice = isPlentyChoiceHex(state.events, hex) ? PLENTY_CHOICES[0] : undefined;
  const gain = plentyGainOf(state.events, hex, choice);
  return gain.ok ? Object.values(gain.value).reduce((sum, amount) => sum + amount, 0) : 0;
}

export function plentyExtraOf(
  state: GameState,
  tribe: Tribe,
  unit: Unit,
  hex: MapHex,
): PlentyExtra {
  const canHunt = hex.forage === "Food" && canKindHunt(tribe, unit.kind);
  return {
    at: unit.at,
    forage: forageExtraOf(state, tribe, unit, hex),
    hunt: canHunt ? plentyHuntingFoodOf(state.events, hex) : 0,
  };
}
