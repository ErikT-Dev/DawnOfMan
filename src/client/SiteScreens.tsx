import { Suspense, useEffect, type ReactElement, type ReactNode } from "react";
import type { AccountPage } from "./AccountPage";
import { accountPageOf } from "./accountPageOf";
import type { GameScreenParts } from "./GameScreenParts";
import { hasMatch } from "./hasMatch";
import { GameIcon } from "./icons/GameIcon";
import { LazyAccountScreen } from "./LazyAccountScreen";
import { ReloadRequest } from "./ReloadRequest";
import { SiteScreen } from "./SiteScreen";
import type { SiteStoreState } from "./SiteStoreState";
import { siteNoticeText } from "./siteNoticeText";
import type { SiteStore } from "./SiteStore";
import styles from "./SiteScreens.module.css";
import { useAddressHash } from "./useAddressHash";
import { useOpenGameStore } from "./useOpenGameStore";
import { useSiteStoreState } from "./useSiteStoreState";

type Props = {
  readonly store: SiteStore;
  readonly gameParts: GameScreenParts;
  readonly humanCheck: ReactNode;
  readonly onReload: () => void;
};

function siteClass({ view, roomPause }: SiteStoreState, page: AccountPage | null): string {
  const isLobbyShown = page === null && roomPause === null && (view?.room ?? null) === null;
  return isLobbyShown
    ? `${styles["site"] ?? ""} ${styles["fullHeight"] ?? ""}`
    : (styles["site"] ?? "");
}

export function SiteScreens({ store, gameParts, humanCheck, onReload }: Props): ReactElement {
  const state = useSiteStoreState(store);
  const hash = useAddressHash();
  useEffect(() => {
    void store.refresh();
  }, [store]);
  useEffect(() => {
    store.clearRejection();
  }, [store, hash]);
  const { view, token } = state;
  const openRoom = state.roomPause === null ? view?.room : null;
  const gameStore = useOpenGameStore(gameParts.openGameHost, openRoom, token, store);
  const page = state.isOpening ? null : accountPageOf(hash);
  const notice = page === null ? siteNoticeText(state) : null;
  const isInMatch = openRoom !== null && openRoom !== undefined && hasMatch(openRoom);
  const isScreenShown = page === null || isInMatch;
  return (
    <div className={isInMatch ? styles["match"] : siteClass(state, page)}>
      <h1 className={styles["heading"]}>
        <GameIcon name="Settlement" label={null} tone="current" />
        Dawn of Man
      </h1>
      {state.failure === "outdated" ? (
        <ReloadRequest onReload={onReload} />
      ) : (
        <>
          {notice === null ? null : (
            <p className={styles["notice"]} role="alert">
              {notice}
            </p>
          )}
          <div className={styles["screen"]} inert={page !== null}>
            {isScreenShown ? (
              <SiteScreen
                store={store}
                state={state}
                gameStore={gameStore}
                gameParts={gameParts}
                onReload={onReload}
              />
            ) : null}
          </div>
          <div className={page === null ? styles["besideScreen"] : styles["account"]}>
            {page === null ? null : (
              <Suspense fallback={<p className={styles["opening"]}>Opening.</p>}>
                <LazyAccountScreen store={store} state={state} page={page} onReload={onReload} />
              </Suspense>
            )}
            {humanCheck}
          </div>
        </>
      )}
    </div>
  );
}
