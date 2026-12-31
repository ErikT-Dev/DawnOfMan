import { useId, useRef, type ReactElement, type ReactNode } from "react";
import styles from "./GameDialog.module.css";
import { StatText } from "./icons/StatText";
import type { PanelSurface } from "./PanelSurface";
import { useDialogFocus } from "./useDialogFocus";

type Props = {
  readonly title: string;
  readonly size: "wide" | "medium" | "narrow";
  readonly surface?: PanelSurface;
  readonly closeLabel?: string;
  readonly onClose: () => void;
  readonly children: ReactNode;
};

export function GameDialog({
  title,
  size,
  surface = "slate",
  closeLabel = "Close",
  onClose,
  children,
}: Props): ReactElement {
  const headingId = useId();
  const dialog = useRef<HTMLDivElement>(null);
  useDialogFocus(dialog, onClose);
  return (
    <div className={styles["overlay"]}>
      <div
        ref={dialog}
        className={`${styles["dialog"] ?? ""} ${styles[size] ?? ""} ${styles[surface] ?? ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={headingId}
      >
        <div className={styles["header"]}>
          <h2 id={headingId} className={styles["title"]}>
            <StatText text={title} tone="own-light" />
          </h2>
          <button type="button" className={styles["button"]} onClick={onClose}>
            {closeLabel}
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
