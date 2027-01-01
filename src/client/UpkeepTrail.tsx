import type { CSSProperties, ReactElement } from "react";
import type { Seat } from "../shared/Seat";
import { UPKEEP_COSTS } from "../shared/UPKEEP_COSTS";
import { UPKEEP_LEVEL_BOUNDS } from "../shared/UPKEEP_LEVEL_BOUNDS";
import { playerColourToken } from "./playerColourToken";
import { UpkeepTrailPoint } from "./UpkeepTrailPoint";
import styles from "./UpkeepWindow.module.css";

type Props = {
  readonly level: number;
  readonly seat: Seat;
  readonly tribeName: string;
};

type TrailStyle = CSSProperties & Readonly<Record<`--${string}`, string | number>>;

const POINTS = [...Array(UPKEEP_LEVEL_BOUNDS.highest + 1).keys()];

export function UpkeepTrail({ level, seat, tribeName }: Props): ReactElement {
  const markedPoint = Math.max(0, level);
  const marker = level < 0 ? `${tribeName} (${String(level)})` : tribeName;
  const isInFirstHalf = markedPoint < POINTS.length / 2;
  const colour = playerColourToken(seat);
  const style: TrailStyle = {
    "--points": POINTS.length,
    "--points-to-nearest-end": isInFirstHalf ? markedPoint : POINTS.length - 1 - markedPoint,
    "--tribe-colour": `var(${colour})`,
    "--tribe-text-colour": `var(${colour}-tapped)`,
  };
  return (
    <div className={styles["trail"]} style={style}>
      <div
        className={styles[isInFirstHalf ? "markerFromStart" : "markerFromEnd"]}
        aria-hidden="true"
      >
        <bdi>{marker}</bdi>
      </div>
      <ol className={styles["points"]} aria-label="Upkeep trail">
        {POINTS.map((point) => (
          <UpkeepTrailPoint
            key={point}
            point={point}
            adds={UPKEEP_COSTS.find((cost) => cost.level === point)?.pays ?? null}
            isReached={point <= level}
            marker={point === markedPoint ? marker : null}
          />
        ))}
      </ol>
    </div>
  );
}
