import type { FoodAction } from "../shared/FoodAction";
import type { PlayerView } from "../shared/PlayerView";
import { isSameFoodAction } from "./isSameFoodAction";
import { signedAmount } from "./signedAmount";

export function missingFoodPriceOf(view: PlayerView, action: FoodAction): string | null {
  const price = view.own.foodPrices.find((candidate) => isSameFoodAction(candidate.action, action));
  if (price === undefined || price.missingFood === 0) {
    return null;
  }
  const healthText = `${signedAmount(-price.health)} Health`;
  return price.food === 0 ? healthText : `${signedAmount(-price.food)} Food ${healthText}`;
}
