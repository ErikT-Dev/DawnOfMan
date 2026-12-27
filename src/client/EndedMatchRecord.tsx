import { useEffect, useMemo, useSyncExternalStore, type ReactElement } from "react";
import { HistoryProblem } from "./HistoryProblem";
import { HistoryStore } from "./HistoryStore";
import { MatchRecord } from "./MatchRecord";
import type { SiteStore } from "./SiteStore";

type Props = {
  readonly store: SiteStore;
  readonly recordId: string;
};

export function EndedMatchRecord({ store, recordId }: Props): ReactElement {
  const histories = useMemo(() => new HistoryStore(store), [store]);
  const { record, problem } = useSyncExternalStore(histories.subscribe, histories.getState);
  useEffect(() => {
    void histories.open({ kind: "match_record", recordId });
  }, [histories, recordId]);
  return record === null ? (
    <HistoryProblem
      problem={problem}
      onOpenAgain={() => void histories.open({ kind: "match_record", recordId })}
    />
  ) : (
    <MatchRecord record={record} surface="slate" />
  );
}
