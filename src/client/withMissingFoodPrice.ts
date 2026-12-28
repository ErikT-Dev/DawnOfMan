import type { FoodAction } from "../shared/FoodAction";
import type { PlayerView } from "../shared/PlayerView";
import { missingFoodPriceOf } from "./missingFoodPriceOf";

export function withMissingFoodPrice(view: PlayerView, name: string, action: FoodAction): string {
  const price = missingFoodPriceOf(view, action);
  return price === null ? name : `${name}: ${price}`;
}
