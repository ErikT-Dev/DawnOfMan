import type { ReactElement } from "react";
import type { MatchRecordView } from "../shared/MatchRecordView";
import styles from "./MatchHistories.module.css";
import { MatchRecordTable } from "./MatchRecordTable";
import { matchTimeText } from "./matchTimeText";
import type { PanelSurface } from "./PanelSurface";
import { playedTimeText } from "./playedTimeText";

type Props = {
  readonly record: MatchRecordView;
  readonly surface: PanelSurface;
};

export function MatchRecord({ record, surface }: Props): ReactElement {
  const { startedAt, endedAt, playedMs, rounds, players } = record;
  const facts = [
    { name: "Started", value: matchTimeText(startedAt) },
    { name: "Ended", value: matchTimeText(endedAt) },
    { name: "Time played", value: playedTimeText(playedMs) },
    { name: "Rounds", value: String(rounds) },
  ];
  return (
    <>
      <dl className={styles["matchFacts"]}>
        {facts.map(({ name, value }) => (
          <div key={name} className={styles["matchFact"]}>
            <dt>{name}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <MatchRecordTable players={players} surface={surface} />
    </>
  );
}
