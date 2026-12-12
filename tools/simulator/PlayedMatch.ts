import type { SimulatedMatch } from "./SimulatedMatch.ts";
import type { SimulationOptions } from "./SimulationOptions.ts";

export type PlayedMatch = {
  readonly options: SimulationOptions;
  readonly match: SimulatedMatch;
};
