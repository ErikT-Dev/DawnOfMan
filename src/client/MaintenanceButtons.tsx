import type { ReactElement } from "react";
import type { MaintenanceControl } from "./MaintenanceControl";
import styles from "./MaintenancePanel.module.css";
import site from "./site.module.css";

type Props = {
  readonly isUnderMaintenance: boolean;
  readonly openRooms: number;
  readonly control: MaintenanceControl;
};

export function MaintenanceButtons({
  isUnderMaintenance,
  openRooms,
  control,
}: Props): ReactElement {
  const { isSending, switchOn, switchOff, takePass } = control;
  return (
    <div className={styles["buttons"]}>
      {isUnderMaintenance && openRooms === 0 ? null : (
        <button
          type="button"
          className={site["primaryButton"]}
          disabled={isSending}
          onClick={() => void switchOn()}
        >
          {isUnderMaintenance ? "Close the open rooms" : "Switch maintenance on"}
        </button>
      )}
      {isUnderMaintenance ? (
        <button
          type="button"
          className={site["primaryButton"]}
          disabled={isSending}
          onClick={() => void switchOff()}
        >
          Switch maintenance off
        </button>
      ) : null}
      <button
        type="button"
        className={site["link"]}
        disabled={isSending}
        onClick={() => void takePass()}
      >
        Use the site in this browser
      </button>
    </div>
  );
}
