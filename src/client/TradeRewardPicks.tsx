import type { ReactElement } from "react";
import type { Resource } from "../shared/Resource";
import styles from "./GameScreen.module.css";

type Props = {
  readonly offered: ReadonlyArray<Resource>;
  readonly taken: ReadonlyArray<Resource>;
  readonly onChange: (taken: ReadonlyArray<Resource>) => void;
};

export function TradeRewardPicks({ offered, taken, onChange }: Props): ReactElement | null {
  if (offered.length === 0) {
    return null;
  }
  return (
    <fieldset className={styles["techPicks"]}>
      <legend className={styles["panelHeading"]}>Trade rewards to take</legend>
      {offered.map((resource) => (
        <label key={resource} className={styles["techPick"]}>
          <input
            type="checkbox"
            checked={taken.includes(resource)}
            onChange={() => {
              onChange(
                taken.includes(resource)
                  ? taken.filter((other) => other !== resource)
                  : [...taken, resource],
              );
            }}
          />
          Take {resource}
        </label>
      ))}
    </fieldset>
  );
}
