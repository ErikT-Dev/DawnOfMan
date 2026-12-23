import { useEffect, type ReactElement, type ReactNode } from "react";
import type { GameScreenParts } from "./GameScreenParts";
import { GameIcon } from "./icons/GameIcon";
import { ReloadRequest } from "./ReloadRequest";
import { SiteScreen } from "./SiteScreen";
import { siteNoticeText } from "./siteNoticeText";
import type { SiteStore } from "./SiteStore";
import styles from "./SiteScreens.module.css";
import { useSiteStoreState } from "./useSiteStoreState";
import { useWaitingRoomRefresh } from "./useWaitingRoomRefresh";

type Props = {
  readonly store: SiteStore;
  readonly gameParts: GameScreenParts;
  readonly humanCheck: ReactNode;
  readonly onReload: () => void;
};

export function SiteScreens({ store, gameParts, humanCheck, onReload }: Props): ReactElement {
  const state = useSiteStoreState(store);
  useEffect(() => {
    void store.refresh();
  }, [store]);
  useWaitingRoomRefresh(store, state.view?.room?.state === "waiting");
  const notice = siteNoticeText(state);
  const isInMatch = state.view?.room?.state === "running";
  return (
    <div className={isInMatch ? styles["match"] : styles["site"]}>
      <h1 className={styles["heading"]}>
        <GameIcon name="Settlement" label={null} tone="current" />
        Dawn of Man
      </h1>
      {state.failure === "outdated" ? (
        <ReloadRequest onReload={onReload} />
      ) : (
        <>
          <SiteScreen store={store} state={state} gameParts={gameParts} onReload={onReload} />
          {humanCheck}
          {notice === null ? null : (
            <p className={styles["notice"]} role="alert">
              {notice}
            </p>
          )}
        </>
      )}
    </div>
  );
}
