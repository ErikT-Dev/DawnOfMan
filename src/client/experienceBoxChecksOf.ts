import type { ActionChecks } from "../shared/ActionChecks";
import { EXPERIENCE_BOXES } from "../shared/EXPERIENCE_BOXES";
import type { ExperienceBoxCheck } from "../shared/ExperienceBoxCheck";

export function experienceBoxChecksOf({
  experienceBoxes,
  clearMarks,
}: ActionChecks): ReadonlyArray<ExperienceBoxCheck> {
  return experienceBoxes.length === 0
    ? EXPERIENCE_BOXES.map((box) => ({ box, check: clearMarks }))
    : experienceBoxes;
}
