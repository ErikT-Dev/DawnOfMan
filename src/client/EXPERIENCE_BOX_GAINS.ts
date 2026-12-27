import type { ExperienceBox } from "../shared/ExperienceBox";

export const EXPERIENCE_BOX_GAINS: Readonly<Record<ExperienceBox, string>> = {
  1: "+1 Morale",
  3: "+1 Production",
  5: "+1 Strength",
  10: "Upkeep −1, +1 victory point",
};
