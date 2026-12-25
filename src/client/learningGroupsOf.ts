import type { ForagingLearning } from "../shared/ForagingLearning";
import type { Learnings } from "../shared/Learnings";
import { cardText } from "./cardText";
import { hexEffectText } from "./hexEffectText";
import { lastingLearningLine } from "./lastingLearningLine";
import type { LearningGroup } from "./LearningGroup";
import type { LearningLine } from "./LearningLine";
import { techListText } from "./techListText";

type JoinedForaging = {
  readonly hexes: ReadonlyArray<string>;
  readonly connectedTo: string | null;
  readonly gain: string;
  readonly from: ReadonlyArray<string>;
};

function joinSameGains(foraging: ReadonlyArray<ForagingLearning>): ReadonlyArray<JoinedForaging> {
  return foraging.reduce<ReadonlyArray<JoinedForaging>>((joined, learning) => {
    const gain = hexEffectText(learning.gain);
    const same = joined.find(
      (line) => line.gain === gain && line.connectedTo === learning.connectedTo,
    );
    if (same === undefined) {
      return [...joined, { ...learning, hexes: [learning.hexes], gain }];
    }
    const merged = {
      ...same,
      hexes: [...same.hexes, learning.hexes],
      from: [...same.from, ...learning.from],
    };
    return joined.map((line) => (line === same ? merged : line));
  }, []);
}

function foragingLine(joined: JoinedForaging): LearningLine {
  const hexes = joined.hexes.join(", ");
  return {
    what: joined.connectedTo === null ? hexes : `${hexes}, connected to ${joined.connectedTo}`,
    gain: joined.gain,
    from: techListText(joined.from),
  };
}

export function learningGroupsOf(learnings: Learnings): ReadonlyArray<LearningGroup> {
  const groups: ReadonlyArray<LearningGroup> = [
    { name: "Foraging", lines: joinSameGains(learnings.foraging).map(foragingLine) },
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
