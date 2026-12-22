import type { ReactElement } from "react";
import type { RoomView } from "../shared/RoomView";
import { GameIcon } from "./icons/GameIcon";
import site from "./site.module.css";
import { StartQuestion } from "./StartQuestion";
import styles from "./WaitingRoom.module.css";

type Props = {
  readonly room: RoomView;
  readonly username: string;
  readonly isSending: boolean;
  readonly onAccept: () => void;
};

export function WaitingRoom(props: Props): ReactElement {
  const { room, username } = props;
  return (
    <section className={site["panel"]} aria-labelledby="waiting-room-heading">
      <h2 id="waiting-room-heading" className={site["title"]}>
        Waiting room
      </h2>
      <div className={site["card"]}>
        <dl className={styles["code"]}>
          <dt className={site["label"]}>Room code</dt>
          <dd className={styles["codeValue"]}>{room.code}</dd>
        </dl>
        <p className={site["muted"]}>Give this code to the other players so they can join.</p>
      </div>
      <h3 id="players-heading" className={site["subtitle"]}>
        Players ({room.players.length} of {room.size})
      </h3>
      <ul className={styles["players"]} aria-labelledby="players-heading">
        {room.players.map((player) => (
          <li key={player} className={styles["player"]}>
            <GameIcon name="Human" label={null} tone="current" />
            <span className={styles["playerName"]}>
              {player === username ? `${player} (you)` : player}
            </span>
            {room.accepted.includes(player) ? (
              <span className={styles["accepted"]}>Accepted</span>
            ) : null}
          </li>
        ))}
      </ul>
      {room.isAskingToStart ? (
        <StartQuestion {...props} />
      ) : (
        <p className={site["text"]}>Waiting for players to join.</p>
      )}
    </section>
  );
}
