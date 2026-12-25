import type { ReactElement } from "react";
import type { SavedGamePlayerView } from "../shared/SavedGamePlayerView";
import { PlayerIconImage } from "./PlayerIconImage";
import { PlayerNameLink } from "./PlayerNameLink";
import styles from "./SavedGames.module.css";

type Props = {
  readonly player: SavedGamePlayerView;
};

export function SavedGamePlayer({ player }: Props): ReactElement {
  const { account, username, icon, hasLeft, isWaiting } = player;
  return (
    <li className={styles["player"]}>
      <PlayerIconImage icon={icon} size="small" />
      <span className={hasLeft ? styles["nameOfLeaver"] : styles["name"]}>
        <PlayerNameLink account={account} username={username} />
        {hasLeft ? " (left)" : null}
        {isWaiting ? <span className={styles["waiting"]}> (waiting)</span> : null}
      </span>
    </li>
  );
}
