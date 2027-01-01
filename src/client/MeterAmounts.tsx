import type { ReactElement } from "react";
import type { TrackMeter } from "./TrackMeter";
import styles from "./TrackMeters.module.css";

type Props = {
  readonly meter: TrackMeter;
};

export function MeterAmounts({ meter }: Props): ReactElement {
  const { value, lost, warning } = meter;
  return (
    <span className={styles["amounts"]}>
      <span>{value}</span>
      {lost === 0 ? null : (
        <>
          <span className={styles["spokenLoss"]}>
            {`, ${String(lost)} would be lost if the turn ended now`}
          </span>
          <span className={styles["loss"]} aria-hidden="true">
            {`−${String(lost)}`}
          </span>
        </>
      )}
      {warning === null ? null : <span className={styles["warning"]}>{warning}</span>}
    </span>
  );
}
