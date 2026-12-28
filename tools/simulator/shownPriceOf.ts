import { foodPricesOf } from "../../src/rules/foodPricesOf.ts";
import type { GameAction } from "../../src/rules/GameAction.ts";
import type { GameState } from "../../src/rules/GameState.ts";
import { namedTechEffectsOf } from "../../src/rules/namedTechEffectsOf.ts";
import type { Tribe } from "../../src/rules/Tribe.ts";
import type { FoodAction } from "../../src/shared/FoodAction.ts";
import type { FoodPrice } from "../../src/shared/FoodPrice.ts";

function isPriceOf(shown: FoodAction, action: GameAction): boolean {
  switch (shown.type) {
    case "scout":
      return action.type === "start_scouting";
    case "forage":
      return action.type === "forage" && action.at === shown.at;
    case "receive_spirit_guidance":
      return action.type === "receive_spirit_guidance" && action.number === shown.number;
    case "use_ability":
      return action.type === "use_ability" && action.tech === shown.tech;
  }
}

export function shownPriceOf(
  before: GameState,
  payer: Tribe,
  action: GameAction,
): FoodPrice | undefined {
  return foodPricesOf(before, payer, namedTechEffectsOf(payer)).find((price) =>
    isPriceOf(price.action, action),
  );
}
