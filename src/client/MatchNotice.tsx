import type { ReactElement } from "react";
import controls from "./controls.module.css";
import styles from "./SiteScreens.module.css";

type Props = {
  readonly text: string;
  readonly onDismiss: () => void;
};

export function MatchNotice({ text, onDismiss }: Props): ReactElement {
  return (
    <div className={`${styles["notice"] ?? ""} ${styles["matchNotice"] ?? ""}`}>
      <p className={styles["matchNoticeText"]} role="alert">
        {text}
      </p>
      <button type="button" className={controls["button"]} onClick={onDismiss}>
        Dismiss
      </button>
    </div>
  );
}
