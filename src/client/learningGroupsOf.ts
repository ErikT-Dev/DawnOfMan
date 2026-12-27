import type { Learnings } from "../shared/Learnings";
import { cardText } from "./cardText";
import { lastingLearningLine } from "./lastingLearningLine";
import type { LearningGroup } from "./LearningGroup";
import { techListText } from "./techListText";

export function learningGroupsOf(learnings: Learnings): ReadonlyArray<LearningGroup> {
  const groups: ReadonlyArray<LearningGroup> = [
    {
      name: "Abilities and bonuses",
      lines: learnings.bonuses.map(({ text, from }) => ({
        what: cardText(text),
        gain: "",
        from: techListText(from),
      })),
    },
    { name: "Lasting", lines: learnings.lasting.map(lastingLearningLine) },
  ];
  return groups.filter((group) => group.lines.length > 0);
}
