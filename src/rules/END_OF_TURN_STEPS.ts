import type { EndOfTurnStep } from "./EndOfTurnStep";

export const END_OF_TURN_STEPS: ReadonlyArray<EndOfTurnStep> = [
  "city_and_past_tense",
  "upkeep",
  "feeding",
  "events",
  "unspent_influence",
];
