import type { ReactElement, ReactNode } from "react";
import styles from "./App.module.css";
import { HomeScenery } from "./HomeScenery";
import { MIN_SCREEN_WIDTH } from "./MIN_SCREEN_WIDTH";
import { useIsScreenLargeEnough } from "./useIsScreenLargeEnough";

type Props = {
  readonly children: ReactNode;
};

export function LargeScreenPage({ children }: Props): ReactElement {
  const isScreenLargeEnough = useIsScreenLargeEnough();
  return (
    <main className={styles["page"]}>
      {isScreenLargeEnough ? (
        children
      ) : (
        <>
          <HomeScenery />
          <section className={styles["message"]}>
            <img className={styles["messageTent"]} src="/painted-tent.svg" alt="" />
            <h1 className={styles["messageHeading"]}>Dawn of Man needs a larger screen.</h1>
            <p className={styles["messageText"]}>
              Please use a browser window at least {MIN_SCREEN_WIDTH} pixels wide.
            </p>
          </section>
        </>
      )}
    </main>
  );
}
