import { useId, type ReactElement } from "react";
import type { Learnings } from "../shared/Learnings";
import { learningGroupsOf } from "./learningGroupsOf";
import stats from "./StatsPanel.module.css";

type Props = {
  readonly learnings: Learnings;
};

export function LearningsList({ learnings }: Props): ReactElement {
  const headingId = useId();
  const groups = learningGroupsOf(learnings);
  return (
    <section className={stats["learnings"]} aria-labelledby={headingId}>
      <h4 id={headingId} className={stats["label"]}>
        Learnings
      </h4>
      {groups.length === 0 ? <p className={stats["note"]}>Nothing learned for good yet.</p> : null}
      {groups.map((group) => (
        <div key={group.name}>
          <h5 className={stats["learningGroup"]}>{group.name}</h5>
          <dl className={stats["learningLines"]} aria-label={group.name}>
            {group.lines.map((line, index) => (
              <div key={`${String(index)}-${line.what}`} className={stats["learningLine"]}>
                <dt>{line.what}</dt>
                <dd>
                  {line.gain === "" ? null : <span>{line.gain}</span>}
                  <span className={stats["learningSource"]}>{line.from}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </section>
  );
}
