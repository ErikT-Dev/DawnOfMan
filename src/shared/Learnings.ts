import type { BonusLearning } from "./BonusLearning";
import type { ForagingLearning } from "./ForagingLearning";
import type { LastingLearning } from "./LastingLearning";

export type Learnings = {
  readonly foraging: ReadonlyArray<ForagingLearning>;
  readonly bonuses: ReadonlyArray<BonusLearning>;
  readonly lasting: ReadonlyArray<LastingLearning>;
};
