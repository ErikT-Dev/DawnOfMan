import { useEffect, useMemo, useSyncExternalStore, type ReactElement } from "react";
import type { HistoryPage } from "./HistoryPage";
import { HistoryStore } from "./HistoryStore";
import { MatchHistoryPage } from "./MatchHistoryPage";
import { MatchRecordPage } from "./MatchRecordPage";
import type { SiteStore } from "./SiteStore";
import type { SiteStoreState } from "./SiteStoreState";

type Props = {
  readonly store: SiteStore;
  readonly state: SiteStoreState;
  readonly page: HistoryPage;
};

export function HistoryScreen({ store, state, page }: Props): ReactElement {
  const histories = useMemo(() => new HistoryStore(store), [store]);
  const read = useSyncExternalStore(histories.subscribe, histories.getState);
  useEffect(() => {
    void histories.open(page);
  }, [histories, page]);
  function openAgain(): void {
    void histories.open(page);
  }
  return page.kind === "match_history" ? (
    <MatchHistoryPage
      key={page.player}
      state={state}
      read={read}
      player={page.player}
      onOpenAgain={openAgain}
      onShowMore={() => void histories.showMore()}
    />
  ) : (
    <MatchRecordPage
      key={page.recordId}
      state={state}
      read={read}
      recordId={page.recordId}
      onOpenAgain={openAgain}
    />
  );
}
