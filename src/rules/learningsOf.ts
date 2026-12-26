import type { Learnings } from "../shared/Learnings";
import { bonusLearningsOf } from "./bonusLearningsOf";
import { lastingLearningsOf } from "./lastingLearningsOf";
import type { NamedTechEffect } from "./NamedTechEffect";

export function learningsOf(
  tribe: Parameters<typeof lastingLearningsOf>[0],
  named: ReadonlyArray<NamedTechEffect>,
): Learnings {
  return {
    bonuses: bonusLearningsOf(named),
    lasting: lastingLearningsOf(tribe, named),
  };
}
