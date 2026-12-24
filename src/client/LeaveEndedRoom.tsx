import type { ReactElement } from "react";
import styles from "./EndOfMatch.module.css";
import site from "./site.module.css";

type Props = {
  readonly isLeaving: boolean;
  readonly onLeave: () => void;
};

export function LeaveEndedRoom({ isLeaving, onLeave }: Props): ReactElement {
  return (
    <div className={styles["leave"]}>
      <button type="button" className={site["link"]} disabled={isLeaving} onClick={onLeave}>
        Leave room
      </button>
      <p className={site["muted"]}>
        Back to the lobby. A player who leaves cannot come back to this room.
      </p>
    </div>
  );
}
