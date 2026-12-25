import type { ReactElement } from "react";
import type { AccountId } from "../shared/AccountId";
import { AccountPanel } from "./AccountPanel";
import { HistoryProblem } from "./HistoryProblem";
import type { HistoryStoreState } from "./HistoryStoreState";
import { MatchHistoryList } from "./MatchHistoryList";
import type { SiteStoreState } from "./SiteStoreState";

type Props = {
  readonly state: SiteStoreState;
  readonly read: HistoryStoreState;
  readonly player: AccountId;
  readonly onOpenAgain: () => void;
  readonly onShowMore: () => void;
};

export function MatchHistoryPage(props: Props): ReactElement {
  const { state, read, player, onOpenAgain, onShowMore } = props;
  const { history, problem, isReading } = read;
  return (
    <AccountPanel title="Match history" state={state}>
      {history?.player.account === player ? (
        <MatchHistoryList
          history={history}
          problem={problem}
          isReading={isReading}
          onShowMore={onShowMore}
        />
      ) : (
        <HistoryProblem problem={problem} onOpenAgain={onOpenAgain} />
      )}
    </AccountPanel>
  );
}
