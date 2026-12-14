import type { ExperienceBox } from "./ExperienceBox";
import type { Resource } from "./Resource";

export type SpendExperienceIntent = {
  readonly type: "spend_experience";
  readonly box: ExperienceBox;
  readonly makeRoom?: Resource;
};
