import type { Tribe } from "../../src/rules/Tribe.ts";

export type PaidCost = {
  readonly payer: Tribe;
  readonly healthPrice: number;
  readonly missingFood: number;
};
