import { useEffect, useMemo, type ReactElement, type ReactNode } from "react";
import { accountPageOf } from "./accountPageOf";
import type { GameScreenParts } from "./GameScreenParts";
import { hasMatch } from "./hasMatch";
import { GameIcon } from "./icons/GameIcon";
import { historyPageOf } from "./historyPageOf";
import { isHistoryPage } from "./isHistoryPage";
import { MaintenanceMessage } from "./MaintenanceMessage";
import { OpenSitePage } from "./OpenSitePage";
import { ReloadRequest } from "./ReloadRequest";
import { SiteNotice } from "./SiteNotice";
import { SiteScreen } from "./SiteScreen";
import type { SitePage } from "./SitePage";
import type { SiteStoreState } from "./SiteStoreState";
import { siteNoticeText } from "./siteNoticeText";
import type { SiteStore } from "./SiteStore";
import styles from "./SiteScreens.module.css";
import { trySiteAgain } from "./trySiteAgain";
import { useAddressHash } from "./useAddressHash";
import { useOpenGameStore } from "./useOpenGameStore";
import { useSiteStoreState } from "./useSiteStoreState";

type Props = {
  readonly store: SiteStore;
  readonly gameParts: GameScreenParts;
  readonly humanCheck: ReactNode;
  readonly onReload: () => void;
};

function siteClass(state: SiteStoreState, page: SitePage | null): string {
  const { view, roomPause, isUnderMaintenance } = state;
  const isLobbyShown = page === null && roomPause === null && (view?.room ?? null) === null;
  const background = new URLSearchParams(window.location.search).get("background") ?? "1";
  const art = isLobbyShown ? `${styles["art"] ?? ""} ${styles[`art${background}`] ?? ""}` : "";
  return isLobbyShown || isUnderMaintenance
    ? `${styles["site"] ?? ""} ${styles["fullHeight"] ?? ""} ${art}`
    : (styles["site"] ?? "");
}

function pageClass(page: SitePage | null): string {
  if (page === null) {
    return styles["besideScreen"] ?? "";
  }
  return `${styles["account"] ?? ""} ${isHistoryPage(page) ? (styles["history"] ?? "") : ""}`;
}

function messageInPlaceOfSite(
  store: SiteStore,
  { failure, isUnderMaintenance }: SiteStoreState,
  onReload: () => void,
): ReactElement | null {
  if (failure === "outdated") {
    return <ReloadRequest onReload={onReload} />;
  }
  return isUnderMaintenance ? (
    <MaintenanceMessage onTryAgain={async () => trySiteAgain(store)} />
  ) : null;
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
  const pageAtAddress = useMemo(() => accountPageOf(hash) ?? historyPageOf(hash), [hash]);
  const { view, token } = state;
  const openRoom = state.roomPause === null ? view?.room : null;
  const gameStore = useOpenGameStore(gameParts.openGameHost, openRoom, token, store);
  const page = state.isOpening ? null : pageAtAddress;
  const notice = page === null ? siteNoticeText(state) : null;
  const isInMatch = openRoom !== null && openRoom !== undefined && hasMatch(openRoom);
  const isScreenShown = page === null || isInMatch;
  return (
    <div className={isInMatch ? styles["match"] : siteClass(state, page)}>
      <h1 className={styles["heading"]}>
        <GameIcon name="Settlement" label={null} tone="current" />
        Dawn of Man
      </h1>
      {messageInPlaceOfSite(store, state, onReload) ?? (
        <>
          <SiteNotice text={notice} onDismiss={isInMatch ? store.dismissNotice : null} />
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
          <div className={pageClass(page)}>
            {page === null ? null : (
              <OpenSitePage store={store} state={state} page={page} onReload={onReload} />
            )}
            {humanCheck}
          </div>
        </>
      )}
    </div>
  );
}
