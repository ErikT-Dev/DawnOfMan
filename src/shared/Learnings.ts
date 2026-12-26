import type { BonusLearning } from "./BonusLearning";
import type { LastingLearning } from "./LastingLearning";

export type Learnings = {
  readonly bonuses: ReadonlyArray<BonusLearning>;
  readonly lasting: ReadonlyArray<LastingLearning>;
};
