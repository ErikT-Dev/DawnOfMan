import type { GlowingEventSpot } from "./GlowingEventSpot";

export type EventScene = {
  readonly hasStorm: boolean;
  readonly glows: ReadonlyArray<GlowingEventSpot>;
  readonly hasAnimals: boolean;
  readonly hasBaskets: boolean;
};
