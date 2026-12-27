import type { ReactElement } from "react";
import stats from "./StatsPanel.module.css";
import { TrackPair } from "./TrackPair";
import type { TrackRow } from "./TrackRow";

type Props = {
  readonly lines: ReadonlyArray<TrackRow>;
};

export function TrackLines({ lines }: Props): ReactElement {
  return (
    <dl className={stats["lines"]} aria-label="Supplies and gains">
      {lines.map((line) => (
        <TrackPair key={line.name} row={line} className={stats["line"] ?? ""} />
      ))}
    </dl>
  );
}
