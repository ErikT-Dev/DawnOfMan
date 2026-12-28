import type { FoodPrice } from "../../shared/FoodPrice";

export const START_FOOD_PRICES: ReadonlyArray<FoodPrice> = [
  { action: { type: "scout" }, food: 1, health: 0, missingFood: 0 },
  { action: { type: "receive_spirit_guidance", number: 4 }, food: 3, health: 6, missingFood: 6 },
];
