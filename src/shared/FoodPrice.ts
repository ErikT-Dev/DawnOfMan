import type { FoodAction } from "./FoodAction";

export type FoodPrice = {
  readonly action: FoodAction;
  readonly food: number;
  readonly health: number;
  readonly missingFood: number;
};
