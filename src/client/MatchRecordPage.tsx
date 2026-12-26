import type { ReactElement } from "react";
import { AccountPanel } from "./AccountPanel";
import { HISTORY_PAGE_LINKS } from "./HISTORY_PAGE_LINKS";
import { HistoryProblem } from "./HistoryProblem";
import type { HistoryStoreState } from "./HistoryStoreState";
import styles from "./MatchHistories.module.css";
import { MatchRecord } from "./MatchRecord";
import site from "./site.module.css";
import type { SiteStoreState } from "./SiteStoreState";

type Props = {
  readonly state: SiteStoreState;
  readonly read: HistoryStoreState;
  readonly recordId: string;
  readonly onOpenAgain: () => void;
};

export function MatchRecordPage({ state, read, recordId, onOpenAgain }: Props): ReactElement {
  const { history, record, problem } = read;
  return (
    <AccountPanel title="Match record" state={state}>
      {history === null ? null : (
        <a
          className={`${site["link"] ?? ""} ${styles["backToHistory"] ?? ""}`}
          href={`${HISTORY_PAGE_LINKS.matchHistory}${history.player.account}`}
        >
          Back to the match history of {history.player.username}
        </a>
      )}
      {record?.recordId === recordId ? (
        <MatchRecord record={record} surface="hide" />
      ) : (
        <HistoryProblem problem={problem} onOpenAgain={onOpenAgain} />
      )}
    </AccountPanel>
  );
}
