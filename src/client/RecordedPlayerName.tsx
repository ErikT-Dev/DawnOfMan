import type { ReactElement } from "react";
import type { HistoryPlayerView } from "../shared/HistoryPlayerView";
import styles from "./MatchHistories.module.css";
import { PlayerIconImage } from "./PlayerIconImage";
import { PlayerNameLink } from "./PlayerNameLink";

type Props = {
  readonly player: HistoryPlayerView | null;
};

export function RecordedPlayerName({ player }: Props): ReactElement {
  return player === null ? (
    <span className={styles["deletedPlayer"]}>Deleted player</span>
  ) : (
    <span className={styles["player"]}>
      <PlayerIconImage icon={player.icon} size="small" />
      <PlayerNameLink account={player.account} username={player.username} />
    </span>
  );
}
