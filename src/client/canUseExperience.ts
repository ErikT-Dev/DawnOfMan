import type { PlayerView } from "../shared/PlayerView";

export function canUseExperience({ own }: PlayerView): boolean {
  const { experienceBoxes, clearMarks } = own.actionChecks;
  return [...experienceBoxes.map(({ check }) => check), clearMarks].some(
    ({ kind }) => kind === "possible",
  );
}
