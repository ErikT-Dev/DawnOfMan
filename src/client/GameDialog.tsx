import { useId, useRef, type ReactElement, type ReactNode } from "react";
import controls from "./controls.module.css";
import styles from "./GameDialog.module.css";
import { useDialogFocus } from "./useDialogFocus";

type Props = {
  readonly title: string;
  readonly size: "wide" | "narrow";
  readonly onClose: () => void;
  readonly children: ReactNode;
};

export function GameDialog({ title, size, onClose, children }: Props): ReactElement {
  const headingId = useId();
  const dialog = useRef<HTMLDivElement>(null);
  useDialogFocus(dialog, onClose);
  return (
    <div className={styles["overlay"]}>
      <div
        ref={dialog}
        className={`${styles["dialog"] ?? ""} ${styles[size] ?? ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={headingId}
      >
        <div className={styles["header"]}>
          <h2 id={headingId} className={styles["title"]}>
            {title}
          </h2>
          <button type="button" className={controls["button"]} onClick={onClose}>
            Close
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
