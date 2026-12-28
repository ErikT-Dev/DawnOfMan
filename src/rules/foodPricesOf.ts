import type { FoodAction } from "../shared/FoodAction";
import type { FoodPrice } from "../shared/FoodPrice";
import type { HexEffect } from "../shared/HexEffect";
import { SPIRIT_GUIDANCES } from "../shared/SPIRIT_GUIDANCES";
import { findForagerRejection } from "./findForagerRejection";
import { forageEffectOf } from "./forageEffectOf";
import type { GameState } from "./GameState";
import { hexForagedBy } from "./hexForagedBy";
import { isHexForageable } from "./isHexForageable";
import type { NamedTechEffect } from "./NamedTechEffect";
import { realPriceOf } from "./realPriceOf";
import { SCOUT_COST } from "../shared/SCOUT_COST";
import { spiritGuidanceCostOf } from "./spiritGuidanceCostOf";
import type { Tribe } from "./Tribe";

type ActionCost = {
  readonly action: FoodAction;
  readonly cost: HexEffect;
};

function forageCosts(state: GameState, tribe: Tribe): ReadonlyArray<ActionCost> {
  return tribe.units
    .filter((unit) => !unit.isTapped && findForagerRejection({ tribe, unit }) === undefined)
    .flatMap(({ at }) => {
      const mapHex = state.hexes.find((hex) => hex.at === at);
      const hex = mapHex === undefined ? undefined : hexForagedBy(tribe, mapHex);
      return hex !== undefined && isHexForageable(hex, state.events)
        ? [{ action: { type: "forage", at }, cost: forageEffectOf(tribe, hex) }]
        : [];
    });
}

function spiritGuidanceCosts(tribe: Tribe): ReadonlyArray<ActionCost> {
  return SPIRIT_GUIDANCES.filter((number) => !tribe.spiritGuidance.includes(number)).map(
    (number) => ({
      action: { type: "receive_spirit_guidance", number },
      cost: spiritGuidanceCostOf(number),
    }),
  );
}

function abilityCosts(named: ReadonlyArray<NamedTechEffect>): ReadonlyArray<ActionCost> {
  return named.flatMap(({ tech, effect }) =>
    effect.kind === "ability"
      ? [{ action: { type: "use_ability", tech }, cost: effect.cost }]
      : [],
  );
}

export function foodPricesOf(
  state: GameState,
  tribe: Tribe,
  named: ReadonlyArray<NamedTechEffect>,
): ReadonlyArray<FoodPrice> {
  const costs: ReadonlyArray<ActionCost> = [
    { action: { type: "scout" }, cost: SCOUT_COST },
    ...forageCosts(state, tribe),
    ...spiritGuidanceCosts(tribe),
    ...abilityCosts(named),
  ];
  return costs.flatMap(({ action, cost }) => {
    const costInFood = Math.max(0, -(cost.Food ?? 0));
    const price = costInFood === 0 ? undefined : realPriceOf(tribe, cost, "paid_in_health");
    if (price === undefined) {
      return [];
    }
    const food = Math.abs(price.Food ?? 0);
    return [
      { action, food, health: Math.abs(price.Health ?? 0), missingFood: costInFood - food },
    ];
  });
}
