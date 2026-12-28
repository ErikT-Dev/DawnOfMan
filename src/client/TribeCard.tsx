import type { ComponentProps, ReactElement } from "react";
import type { ClockView } from "../shared/ClockView";
import styles from "./GameScreen.module.css";
import { GameIcon } from "./icons/GameIcon";
import { StatText } from "./icons/StatText";
import { tribeCardLine } from "./tribeCardLine";
import { TribeCardHeader } from "./TribeCardHeader";
import { TribeTimeBank } from "./TribeTimeBank";
import { victoryPointsText } from "./victoryPointsText";

type Props = ComponentProps<typeof TribeCardHeader> & {
  readonly isMatchOver: boolean;
  readonly clock: ClockView | null;
  readonly clockOffsetMs: number;
};

function tribeClass(isOwn: boolean, hasLeft: boolean): string {
  const className = (isOwn ? styles["ownTribe"] : styles["tribe"]) ?? "";
  return hasLeft ? `${className} ${styles["leftTribe"] ?? ""}` : className;
}

export function TribeCard(props: Props): ReactElement {
  const { tribe, isMatchOver, clock, clockOffsetMs, isOwn } = props;
  const counts = [
    ["Influence", tribe.influenceCount],
    ["Strength", tribe.strength],
    ["Victory points", victoryPointsText(tribe, isMatchOver)],
    ["Age", tribe.age],
  ] as const;
  return (
    <li className={tribeClass(isOwn, tribe.hasLeft)}>
      <TribeCardHeader {...props} />
      <dl className={styles["tribeCounts"]}>
        {counts.map(([name, count]) => (
          <div key={name} className={styles["tribeCount"]}>
            <dt title={name}>
              <GameIcon name={name} label={name} tone="own-light" />
            </dt>
            <dd>{count}</dd>
          </div>
        ))}
      </dl>
      <p className={styles["tribeLine"]}>
        <StatText text={tribeCardLine(tribe)} tone="own-light" /> ·{" "}
        <TribeTimeBank tribe={tribe} clock={clock} clockOffsetMs={clockOffsetMs} />
      </p>
    </li>
  );
}
