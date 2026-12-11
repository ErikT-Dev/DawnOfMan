import { useEffect, type ReactElement } from "react";
import { ReloadRequest } from "./ReloadRequest";
import { SiteScreen } from "./SiteScreen";
import { siteNoticeText } from "./siteNoticeText";
import type { SiteStore } from "./SiteStore";
import styles from "./SiteScreens.module.css";
import { useSiteStoreState } from "./useSiteStoreState";
import { useWaitingRoomRefresh } from "./useWaitingRoomRefresh";

type Props = {
  readonly store: SiteStore;
  readonly onReload: () => void;
};

export function SiteScreens({ store, onReload }: Props): ReactElement {
  const state = useSiteStoreState(store);
  useEffect(() => {
    void store.refresh();
  }, [store]);
  useWaitingRoomRefresh(store, state.view?.room?.state === "waiting");
  const notice = siteNoticeText(state);
  return (
    <div className={styles["site"]}>
      <h1 className={styles["heading"]}>Dawn of Man</h1>
      {state.failure === "outdated" ? (
        <ReloadRequest onReload={onReload} />
      ) : (
        <>
          <SiteScreen store={store} state={state} />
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
