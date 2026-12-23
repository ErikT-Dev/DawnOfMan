import type { ReactElement, ReactNode } from "react";
import type { RoomView } from "../shared/RoomView";
import { PlayerIconImage } from "./PlayerIconImage";
import site from "./site.module.css";
import { StartQuestion } from "./StartQuestion";
import styles from "./WaitingRoom.module.css";

type Props = {
  readonly room: RoomView;
  readonly accountLinks: ReactNode;
  readonly isSending: boolean;
  readonly onAccept: () => void;
};

export function WaitingRoom(props: Props): ReactElement {
  const { room, accountLinks } = props;
  return (
    <section className={site["panel"]} aria-labelledby="waiting-room-heading">
      <div className={site["header"]}>
        <h2 id="waiting-room-heading" className={site["title"]}>
          Waiting room
        </h2>
        <nav className={styles["links"]} aria-label="Site">
          {accountLinks}
        </nav>
      </div>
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
        {room.players.map(({ username, icon, isYou, hasAccepted }, place) => (
          <li key={place} className={styles["player"]}>
            <PlayerIconImage icon={icon} size="medium" />
            <span className={styles["playerName"]}>{isYou ? `${username} (you)` : username}</span>
            {hasAccepted ? <span className={styles["accepted"]}>Accepted</span> : null}
          </li>
        ))}
      </ul>
      {room.startQuestionEndsAt !== null ? (
        <StartQuestion {...props} />
      ) : (
        <p className={site["text"]}>Waiting for players to join.</p>
      )}
    </section>
  );
}
