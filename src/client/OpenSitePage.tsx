import { Suspense, type ReactElement } from "react";
import { isHistoryPage } from "./isHistoryPage";
import { LazyAccountScreen } from "./LazyAccountScreen";
import { LazyHistoryScreen } from "./LazyHistoryScreen";
import type { SitePage } from "./SitePage";
import styles from "./SiteScreens.module.css";
import type { SiteStore } from "./SiteStore";
import type { SiteStoreState } from "./SiteStoreState";

type Props = {
  readonly store: SiteStore;
  readonly state: SiteStoreState;
  readonly page: SitePage;
  readonly onReload: () => void;
};

export function OpenSitePage({ page, ...site }: Props): ReactElement {
  return (
    <Suspense fallback={<p className={styles["opening"]}>Opening.</p>}>
      {isHistoryPage(page) ? (
        <LazyHistoryScreen {...site} page={page} />
      ) : (
        <LazyAccountScreen {...site} page={page} />
      )}
    </Suspense>
  );
}
