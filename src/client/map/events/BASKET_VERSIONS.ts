import type { BasketPair } from "./BasketPair";
import type { EventVersions } from "./EventVersions";

export const BASKET_VERSIONS: EventVersions<BasketPair> = [
  { big: "both", small: "few-berries", smallIsOn: "right" },
  { big: "herbs", small: "empty", smallIsOn: "left" },
  { big: "empty", small: "few-berries", smallIsOn: "right" },
  { big: "berries", small: "empty", smallIsOn: "left" },
  { big: "herbs", small: "few-berries", smallIsOn: "right" },
  { big: "both", small: "empty", smallIsOn: "left" },
];
