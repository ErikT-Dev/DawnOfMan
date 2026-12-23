import type { ReactElement, ReactNode } from "react";
import styles from "./AccountSettings.module.css";
import site from "./site.module.css";

type Props = {
  readonly name: string;
  readonly action: ReactNode;
  readonly children: ReactNode;
};

export function AccountSetting({ name, action, children }: Props): ReactElement {
  return (
    <li className={styles["setting"]}>
      <div className={styles["value"]}>
        <h3 className={`${site["label"] ?? ""} ${styles["name"] ?? ""}`}>{name}</h3>
        {children}
      </div>
      {action}
    </li>
  );
}
