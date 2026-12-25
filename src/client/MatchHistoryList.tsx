import type { ReactElement } from "react";
import type { MatchHistoryView } from "../shared/MatchHistoryView";
import { HistoryProblem } from "./HistoryProblem";
import type { HistoryStoreState } from "./HistoryStoreState";
import styles from "./MatchHistories.module.css";
import { MatchHistoryEntry } from "./MatchHistoryEntry";
import { PlayerIconImage } from "./PlayerIconImage";
import site from "./site.module.css";

type Props = {
  readonly history: MatchHistoryView;
  readonly problem: HistoryStoreState["problem"];
  readonly isReading: boolean;
  readonly onShowMore: () => void;
};

export function MatchHistoryList(props: Props): ReactElement {
  const { history, problem, isReading, onShowMore } = props;
  const { player, entries, moreAfter } = history;
  return (
    <>
      <div className={styles["owner"]}>
        <PlayerIconImage icon={player.icon} size="medium" />
        <h3 className={`${site["subtitle"] ?? ""} ${styles["ownerName"] ?? ""}`}>
          {player.username}
        </h3>
      </div>
      {entries.length === 0 ? (
        <p className={site["muted"]}>
          No ended matches yet. A match shows here once it is over; a closed match waits among the
          saved games of its players.
        </p>
      ) : (
        <ol className={styles["entries"]} aria-label={`Matches of ${player.username}`}>
          {entries.map((entry) => (
            <MatchHistoryEntry key={entry.recordId} entry={entry} />
          ))}
        </ol>
      )}
      {problem === null ? null : <HistoryProblem problem={problem} onOpenAgain={onShowMore} />}
      {moreAfter === null || problem !== null ? null : (
        <button
          type="button"
          className={`${site["link"] ?? ""} ${styles["more"] ?? ""}`}
          disabled={isReading}
          onClick={onShowMore}
        >
          Show more matches
        </button>
      )}
    </>
  );
}
