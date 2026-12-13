import type { InfluenceToCraftIntent } from "../shared/InfluenceToCraftIntent";
import type { Seat } from "../shared/Seat";

export type InfluenceToCraftAction = InfluenceToCraftIntent & {
  readonly by: Seat;
};
