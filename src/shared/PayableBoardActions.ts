import type { ExperienceBox } from "./ExperienceBox";

export type PayableBoardActions = {
  readonly boxes: ReadonlyArray<ExperienceBox>;
  readonly clearMarks: boolean;
  readonly influenceToCraft: boolean;
};
