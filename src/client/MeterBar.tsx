import type { ReactElement } from "react";
import type { TrackMeter } from "./TrackMeter";
import styles from "./TrackMeters.module.css";

type Props = {
  readonly meter: TrackMeter;
};

function widthOf(amount: number, limit: number): string {
  const share = limit === 0 ? 0 : Math.min(1, amount / limit);
  return `${String(share * 100)}%`;
}

export function MeterBar({ meter }: Props): ReactElement {
  const { name, filled, limit, lost } = meter;
  const kept = filled - lost;
  return (
    <span className={styles["track"]} aria-hidden="true">
      {kept === 0 ? null : (
        <span
          style={{
            width: widthOf(kept, limit),
            background: `var(--colour-meter-${name.toLowerCase()})`,
          }}
        />
      )}
      {lost === 0 ? null : (
        <span className={styles["lostPart"]} style={{ width: widthOf(lost, limit) }} />
      )}
    </span>
  );
}
