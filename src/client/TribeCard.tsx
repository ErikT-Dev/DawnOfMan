import type { ComponentProps, CSSProperties, ReactElement } from "react";
import type { ClockView } from "../shared/ClockView";
import styles from "./GameScreen.module.css";
import { GameIcon } from "./icons/GameIcon";
import { StatText } from "./icons/StatText";
import { TakenBackCount } from "./TakenBackCount";
import { tribeCardLine } from "./tribeCardLine";
import { TribeCardHeader } from "./TribeCardHeader";
import { TribeTimeBank } from "./TribeTimeBank";
import { turnCardShade } from "./turnCardShade";
import { victoryPointsText } from "./victoryPointsText";

type Props = ComponentProps<typeof TribeCardHeader> & {
  readonly hasTurn: boolean;
  readonly takenBackCount: number;
  readonly isMatchOver: boolean;
  readonly clock: ClockView | null;
  readonly clockOffsetMs: number;
};

type CardStyle = CSSProperties & Readonly<Record<`--${string}`, string>>;

function tribeClass(hasTurn: boolean, hasLeft: boolean): string | undefined {
  if (hasLeft) {
    return styles["leftTribe"];
  }
  return hasTurn ? styles["tribeWithTurn"] : styles["tribe"];
}

export function TribeCard(props: Props): ReactElement {
  const { tribe, isMatchOver, clock, clockOffsetMs, hasTurn, takenBackCount } = props;
  const isMarked = hasTurn && !tribe.hasLeft;
  const tone = isMarked ? "current" : "own-light";
  const style: CardStyle | undefined = isMarked
    ? { "--panel-shade": turnCardShade(tribe.seat) }
    : undefined;
  const counts = [
    ["Influence", tribe.influenceCount],
    ["Strength", tribe.strength],
    ["Victory points", victoryPointsText(tribe, isMatchOver)],
    ["Age", tribe.age],
  ] as const;
  return (
    <li className={tribeClass(hasTurn, tribe.hasLeft)} style={style}>
      <TribeCardHeader {...props} />
      <dl className={styles["tribeCounts"]}>
        {counts.map(([name, count]) => (
          <div key={name} className={styles["tribeCount"]}>
            <dt title={name}>
              <GameIcon name={name} label={name} tone={tone} />
            </dt>
            <dd>{count}</dd>
          </div>
        ))}
      </dl>
      <p className={styles["tribeLine"]}>
        <StatText text={tribeCardLine(tribe)} tone={tone} /> ·{" "}
        <TribeTimeBank tribe={tribe} clock={clock} clockOffsetMs={clockOffsetMs} />
        <TakenBackCount count={isMarked ? takenBackCount : 0} />
      </p>
    </li>
  );
}
