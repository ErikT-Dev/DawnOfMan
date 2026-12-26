import type { ReactElement } from "react";
import { StatText } from "./icons/StatText";
import stats from "./StatsPanel.module.css";
import type { TrackMeter } from "./TrackMeter";

type Props = {
  readonly meters: ReadonlyArray<TrackMeter>;
};

function filledWidth({ filled, limit }: TrackMeter): string {
  const share = limit === 0 ? 0 : Math.min(1, filled / limit);
  return `${String(share * 100)}%`;
}

export function TrackMeters({ meters }: Props): ReactElement {
  return (
    <dl className={stats["meters"]} aria-label="Food and Health">
      {meters.map((meter) => (
        <div key={meter.name} className={stats["meter"]}>
          <dt>
            <StatText text={meter.name} tone="own-light" />
          </dt>
          <dd>
            <span className={stats["meterValue"]}>{meter.value}</span>
            <span className={stats["meterTrack"]} aria-hidden="true">
              <span
                className={stats["meterFill"]}
                style={{
                  width: filledWidth(meter),
                  background: `var(--colour-meter-${meter.name.toLowerCase()})`,
                }}
              />
            </span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
