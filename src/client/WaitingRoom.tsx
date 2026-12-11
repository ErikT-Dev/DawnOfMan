import type { ReactElement } from "react";
import type { RoomView } from "../shared/RoomView";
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
    <section className={styles["room"]} aria-labelledby="waiting-room-heading">
      <h2 id="waiting-room-heading" className={styles["heading"]}>
        Waiting room
      </h2>
      <dl className={styles["code"]}>
        <dt className={styles["codeLabel"]}>Room code</dt>
        <dd className={styles["codeValue"]}>{room.code}</dd>
      </dl>
      <p className={styles["text"]}>Give this code to the other players so they can join.</p>
      <h3 id="players-heading" className={styles["playersHeading"]}>
        Players ({room.players.length} of {room.size})
      </h3>
      <ul className={styles["players"]} aria-labelledby="players-heading">
        {room.players.map((player) => (
          <li key={player} className={styles["player"]}>
            <span>{player === username ? `${player} (you)` : player}</span>
            {room.accepted.includes(player) ? (
              <span className={styles["accepted"]}>Accepted</span>
            ) : null}
          </li>
        ))}
      </ul>
      {room.isAskingToStart ? (
        <StartQuestion {...props} />
      ) : (
        <p className={styles["text"]}>Waiting for players to join.</p>
      )}
    </section>
  );
}
