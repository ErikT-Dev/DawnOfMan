import type { ReactElement } from "react";
import type { HistoryStoreState } from "./HistoryStoreState";
import styles from "./MatchHistories.module.css";
import { REASON_TEXTS } from "./REASON_TEXTS";
import site from "./site.module.css";

type Props = {
  readonly problem: HistoryStoreState["problem"];
  readonly onOpenAgain: () => void;
};

export function HistoryProblem({ problem, onOpenAgain }: Props): ReactElement {
  if (problem === null) {
    return <p className={site["muted"]}>Opening.</p>;
  }
  const isSaidByPanel = problem === "unreachable" || problem === "outdated";
  const isGone = problem === "player_not_found" || problem === "record_not_found";
  return (
    <div className={styles["problem"]}>
      {isSaidByPanel ? null : (
        <p className={site["text"]} role="alert">
          {REASON_TEXTS[problem]}
        </p>
      )}
      {isGone ? null : (
        <button type="button" className={site["primaryButton"]} onClick={onOpenAgain}>
          Try again
        </button>
      )}
    </div>
  );
}
