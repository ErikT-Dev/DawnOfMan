import type { ReactElement } from "react";
import controls from "./controls.module.css";
import styles from "./GameScreen.module.css";
import { REASON_TEXTS } from "./REASON_TEXTS";
import type { ShownRejection } from "./ShownRejection";

type Props = {
  readonly rejection: ShownRejection | null;
  readonly onDismiss: () => void;
};

export function RejectionNotice({ rejection, onDismiss }: Props): ReactElement | null {
  if (rejection === null) {
    return null;
  }
  return (
    <div className={styles["rejection"]}>
      <p role="alert" className={styles["notice"]}>
        {REASON_TEXTS[rejection.reason]}
      </p>
      <button type="button" className={controls["button"]} onClick={onDismiss}>
        Dismiss
      </button>
    </div>
  );
}
