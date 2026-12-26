import type { Learnings } from "../shared/Learnings";
import { bonusLearningsOf } from "./bonusLearningsOf";
import { forageBonusLinesOf } from "./forageBonusLinesOf";
import { foragingLearningOf } from "./foragingLearningOf";
import { lastingLearningsOf } from "./lastingLearningsOf";
import type { NamedTechEffect } from "./NamedTechEffect";

export function learningsOf(
  tribe: Parameters<typeof lastingLearningsOf>[0],
  named: ReadonlyArray<NamedTechEffect>,
): Learnings {
  return {
    foraging: forageBonusLinesOf(named).map(foragingLearningOf),
    bonuses: bonusLearningsOf(named),
    lasting: lastingLearningsOf(tribe, named),
  };
}
