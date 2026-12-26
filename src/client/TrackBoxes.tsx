import type { ReactElement } from "react";
import stats from "./StatsPanel.module.css";
import type { TrackBox } from "./TrackBox";
import { TrackPair } from "./TrackPair";

type Props = {
  readonly label: string;
  readonly boxes: ReadonlyArray<TrackBox>;
};

export function TrackBoxes({ label, boxes }: Props): ReactElement {
  return (
    <dl className={stats["boxes"]} aria-label={label}>
      {boxes.map((box) => (
        <TrackPair
          key={box.name}
          row={box}
          className={`${stats["box"] ?? ""} ${stats[box.width] ?? ""}`}
        />
      ))}
    </dl>
  );
}
