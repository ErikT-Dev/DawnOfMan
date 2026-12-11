import type { ReactElement } from "react";
import styles from "./App.module.css";
import { MIN_SCREEN_WIDTH } from "./MIN_SCREEN_WIDTH";
import { useIsScreenLargeEnough } from "./useIsScreenLargeEnough";

export function App(): ReactElement {
  const isScreenLargeEnough = useIsScreenLargeEnough();
  return (
    <main className={styles["page"]}>
      {isScreenLargeEnough ? (
        <h1 className={styles["heading"]}>Dawn of Man</h1>
      ) : (
        <section className={styles["message"]}>
          <h1 className={styles["messageHeading"]}>Dawn of Man needs a larger screen.</h1>
          <p className={styles["messageText"]}>
            Please use a browser window at least {MIN_SCREEN_WIDTH} pixels wide.
          </p>
        </section>
      )}
    </main>
  );
}
