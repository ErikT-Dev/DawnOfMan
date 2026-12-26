import { useId, type ReactElement } from "react";
import type { Learnings } from "../shared/Learnings";
import { StatText } from "./icons/StatText";
import { learningGroupsOf } from "./learningGroupsOf";
import stats from "./StatsPanel.module.css";

type Props = {
  readonly learnings: Learnings;
};

export function LearningsList({ learnings }: Props): ReactElement | null {
  const headingId = useId();
  const groups = learningGroupsOf(learnings);
  if (groups.length === 0) {
    return null;
  }
  return (
    <section className={stats["learnings"]} aria-labelledby={headingId}>
      <h4 id={headingId} className={stats["label"]}>
        Learnings
      </h4>
      {groups.map((group) => (
        <div key={group.name}>
          <h5 className={stats["learningGroup"]}>{group.name}</h5>
          <dl className={stats["learningLines"]} aria-label={group.name}>
            {group.lines.map((line, index) => (
              <div key={`${String(index)}-${line.what}`} className={stats["learningLine"]}>
                <dt>
                  <StatText text={line.what} tone="own-light" />
                </dt>
                <dd>
                  {line.gain === "" ? null : <StatText text={line.gain} tone="own-light" />}
                  <span className={stats["learningSource"]}>
                    <StatText text={line.from} tone="own-light" />
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </section>
  );
}
