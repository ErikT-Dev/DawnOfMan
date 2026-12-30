import type { ActionCheck } from "./ActionCheck";
import type { ExperienceBox } from "./ExperienceBox";

export type ExperienceBoxCheck = {
  readonly box: ExperienceBox;
  readonly check: ActionCheck;
};
