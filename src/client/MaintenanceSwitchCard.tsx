import type { ReactElement } from "react";
import type { MaintenanceState } from "../shared/MaintenanceState";
import { MaintenanceButtons } from "./MaintenanceButtons";
import type { MaintenanceControl } from "./MaintenanceControl";
import styles from "./MaintenancePanel.module.css";
import { maintenanceProgressText } from "./maintenanceProgressText";
import site from "./site.module.css";

type Props = {
  readonly state: MaintenanceState;
  readonly control: MaintenanceControl;
};

export function MaintenanceSwitchCard({ state, control }: Props): ReactElement {
  const { isUnderMaintenance, inProgress, testMatchesInProgress, openRooms } = state;
  const { isSending, hasPass } = control;
  const counts = [
    ["Running matches", inProgress],
    ["Running test matches", testMatchesInProgress],
    ["Open rooms, waiting or running", openRooms],
  ] as const;
  return (
    <section className={site["card"]} aria-labelledby="maintenance-state">
      <h2 id="maintenance-state" className={site["subtitle"]}>
        Maintenance is {isUnderMaintenance ? "on" : "off"}
      </h2>
      <dl className={styles["counts"]}>
        {counts.map(([name, count]) => (
          <div key={name} className={styles["count"]}>
            <dt>{name}</dt>
            <dd>{count}</dd>
          </div>
        ))}
      </dl>
      <p className={site["muted"]} role="status">
        {maintenanceProgressText(state, isSending)}
      </p>
      <MaintenanceButtons
        isUnderMaintenance={isUnderMaintenance}
        openRooms={openRooms}
        control={control}
      />
      {hasPass ? (
        <p className={site["text"]} role="status">
          This browser can use the site during maintenance for 12 hours.{" "}
          <a className={styles["lobbyLink"]} href="/">
            To the lobby
          </a>
        </p>
      ) : null}
    </section>
  );
}
