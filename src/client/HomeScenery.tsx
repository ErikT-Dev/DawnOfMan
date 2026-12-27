import type { ReactElement } from "react";
import styles from "./HomeScenery.module.css";

export function HomeScenery(): ReactElement {
  return <div className={styles["scenery"]} />;
}
