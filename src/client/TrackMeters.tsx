import type { ReactElement } from "react";
import { StatText } from "./icons/StatText";
import { MeterAmounts } from "./MeterAmounts";
import { MeterBar } from "./MeterBar";
import stats from "./StatsPanel.module.css";
import type { TrackMeter } from "./TrackMeter";
import styles from "./TrackMeters.module.css";

type Props = {
  readonly meters: ReadonlyArray<TrackMeter>;
};

export function TrackMeters({ meters }: Props): ReactElement {
  return (
    <dl className={stats["meters"]} aria-label="Food and Health">
      {meters.map((meter) => (
        <div key={meter.name} className={styles["meter"]}>
          <dt>
            <StatText text={meter.name} tone="own-light" />
          </dt>
          <dd>
            <MeterAmounts meter={meter} />
            <MeterBar meter={meter} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
