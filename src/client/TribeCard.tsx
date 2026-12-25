import type { ComponentProps, ReactElement } from "react";
import type { ClockView } from "../shared/ClockView";
import styles from "./GameScreen.module.css";
import { GameIcon } from "./icons/GameIcon";
import { tribeCardLine } from "./tribeCardLine";
import { TribeCardHeader } from "./TribeCardHeader";
import { TribeTimeBank } from "./TribeTimeBank";

type Props = ComponentProps<typeof TribeCardHeader> & {
  readonly clock: ClockView | null;
  readonly clockOffsetMs: number;
};

function tribeClass(isOwn: boolean, hasLeft: boolean): string {
  const className = (isOwn ? styles["ownTribe"] : styles["tribe"]) ?? "";
  return hasLeft ? `${className} ${styles["leftTribe"] ?? ""}` : className;
}

export function TribeCard(props: Props): ReactElement {
  const { tribe, clock, clockOffsetMs, isOwn } = props;
  const { influenceCount, strength, victoryPoints, age } = tribe;
  return (
    <li className={tribeClass(isOwn, tribe.hasLeft)}>
      <TribeCardHeader {...props} />
      <dl className={styles["tribeCounts"]}>
        <div className={styles["tribeCount"]}>
          <dt>
            <GameIcon name="Influence" label="Influence" tone="own-light" />
          </dt>
          <dd>{influenceCount}</dd>
        </div>
        <div className={styles["tribeCount"]}>
          <dt>
            <GameIcon name="Strength" label="Strength" tone="own-light" />
          </dt>
          <dd>{strength}</dd>
        </div>
        <div className={styles["tribeCount"]}>
          <dt>
            <abbr title="Victory points">VP</abbr>
          </dt>
          <dd>{victoryPoints}</dd>
        </div>
        <div className={styles["tribeCount"]}>
          <dt>Age</dt>
          <dd>{age}</dd>
        </div>
      </dl>
      <p className={styles["tribeLine"]}>
        {tribeCardLine(tribe)} ·{" "}
        <TribeTimeBank tribe={tribe} clock={clock} clockOffsetMs={clockOffsetMs} />
      </p>
    </li>
  );
}
