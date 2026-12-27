import { useEffect, useRef, type ReactElement } from "react";
import controls from "./controls.module.css";
import styles from "./GameScreen.module.css";
import { StatText } from "./icons/StatText";
import { rejectionText } from "./rejectionText";
import type { ShownRejection } from "./ShownRejection";

type Props = {
  readonly rejection: ShownRejection | null;
  readonly onDismiss: () => void;
};

export function RejectionNotice({ rejection, onDismiss }: Props): ReactElement | null {
  const notice = useRef<HTMLDivElement>(null);
  useEffect(() => {
    notice.current?.scrollIntoView({ block: "nearest" });
  }, [rejection]);
  if (rejection === null) {
    return null;
  }
  return (
    <div ref={notice} className={styles["rejection"]}>
      <p role="alert" className={styles["notice"]}>
        <StatText text={rejectionText(rejection)} tone="own-light" />
      </p>
      <button type="button" className={controls["button"]} onClick={onDismiss}>
        Dismiss
      </button>
    </div>
  );
}
