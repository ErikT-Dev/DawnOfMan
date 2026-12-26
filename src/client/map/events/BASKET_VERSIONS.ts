import type { BasketPair } from "./BasketPair";
import type { EventVersions } from "./EventVersions";

export const BASKET_VERSIONS: EventVersions<BasketPair> = [
  { seed: 1.3, big: "both", small: "empty" },
  { seed: 4.1, big: "herbs", small: "berries" },
  { seed: 2.2, big: "empty", small: "berries" },
  { seed: 5.7, big: "berries", small: "empty" },
  { seed: 3.4, big: "herbs", small: "empty" },
  { seed: 0.6, big: "both", small: "berries" },
];
