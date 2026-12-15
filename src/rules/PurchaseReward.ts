import type { HexEffect } from "../shared/HexEffect";

export type PurchaseReward =
  | { readonly kind: "morning_gain"; readonly gain: HexEffect }
  | { readonly kind: "influence_count"; readonly amount: number };
