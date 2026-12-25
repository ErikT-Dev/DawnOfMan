import type { Tribe } from "./Tribe";

export type ScoredTribe = Pick<
  Tribe,
  "units" | "settlements" | "domesticated" | "upgrades" | "influenceCount" | "strength"
>;
