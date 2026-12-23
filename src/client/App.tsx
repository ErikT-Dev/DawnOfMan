import type { ReactElement, ReactNode } from "react";
import styles from "./App.module.css";
import type { GameScreenParts } from "./GameScreenParts";
import { GameIcon } from "./icons/GameIcon";
import { MIN_SCREEN_WIDTH } from "./MIN_SCREEN_WIDTH";
import { SiteScreens } from "./SiteScreens";
import type { SiteStore } from "./SiteStore";
import { useIsScreenLargeEnough } from "./useIsScreenLargeEnough";

type Props = {
  readonly siteStore: SiteStore;
  readonly gameParts: GameScreenParts;
  readonly humanCheck: ReactNode;
  readonly onReload: () => void;
};

export function App({ siteStore, gameParts, humanCheck, onReload }: Props): ReactElement {
  const isScreenLargeEnough = useIsScreenLargeEnough();
  return (
    <main className={styles["page"]}>
      {isScreenLargeEnough ? (
        <SiteScreens
          store={siteStore}
          gameParts={gameParts}
          humanCheck={humanCheck}
          onReload={onReload}
        />
      ) : (
        <section className={styles["message"]}>
          <span className={styles["messageIcon"]}>
            <GameIcon name="Settlement" label={null} tone="current" />
          </span>
          <h1 className={styles["messageHeading"]}>Dawn of Man needs a larger screen.</h1>
          <p className={styles["messageText"]}>
            Please use a browser window at least {MIN_SCREEN_WIDTH} pixels wide.
          </p>
        </section>
      )}
    </main>
  );
}
