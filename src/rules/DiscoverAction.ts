import type { DiscoverIntent } from "../shared/DiscoverIntent";
import type { Seat } from "../shared/Seat";

export type DiscoverAction = DiscoverIntent & {
  readonly by: Seat;
};
