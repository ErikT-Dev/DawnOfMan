import type { ReactElement } from "react";
import type { RoomView } from "../shared/RoomView";
import styles from "./EndOfMatch.module.css";
import { PlayerIconImage } from "./PlayerIconImage";
import { PlayerNameLink } from "./PlayerNameLink";
import { playersWhoLeft } from "./playersWhoLeft";

type Props = {
  readonly room: RoomView;
};

function answerText(hasAccepted: boolean): ReactElement {
  return hasAccepted ? (
    <span className={styles["accepted"]}>Accepted</span>
  ) : (
    <span className={styles["unanswered"]}>No answer yet</span>
  );
}

export function EndedRoomPlayers({ room }: Props): ReactElement {
  const isAsked = room.rematchQuestionEndsAt !== null;
  return (
    <ul className={styles["players"]} aria-label="Players in the room">
      {room.players.map(({ account, username, icon, isYou, hasAccepted }, place) => (
        <li key={place} className={styles["player"]}>
          <PlayerIconImage icon={icon} size="small" />
          <span className={styles["playerName"]}>
            <PlayerNameLink account={account} username={username} />
            {isYou ? " (you)" : null}
          </span>
          {isAsked ? answerText(hasAccepted) : null}
        </li>
      ))}
      {playersWhoLeft(room).map(({ account, username, icon }, place) => (
        <li key={room.players.length + place} className={styles["player"]}>
          <PlayerIconImage icon={icon} size="small" />
          <span className={styles["playerName"]}>
            <PlayerNameLink account={account} username={username} />
          </span>
          <span className={styles["unanswered"]}>Left the room</span>
        </li>
      ))}
    </ul>
  );
}
