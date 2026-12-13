import type { Seat } from "../shared/Seat";
import type { SpendExperienceIntent } from "../shared/SpendExperienceIntent";

export type SpendExperienceAction = SpendExperienceIntent & {
  readonly by: Seat;
};
