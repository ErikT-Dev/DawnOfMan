import type { ReactElement } from "react";
import styles from "./DiscoveriesWindow.module.css";

export function FreeHoldingPlace(): ReactElement {
  return (
    <li className={styles["freePlace"]}>
      Free holding place
      <span className={styles["freeOutline"]} />
    </li>
  );
}
