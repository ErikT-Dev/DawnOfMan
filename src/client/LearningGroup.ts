import type { LearningLine } from "./LearningLine";

export type LearningGroup = {
  readonly name: "Abilities and bonuses" | "Lasting";
  readonly lines: ReadonlyArray<LearningLine>;
};
