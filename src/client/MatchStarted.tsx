import type { ReactElement } from "react";
import type { RoomView } from "../shared/RoomView";
import styles from "./MatchStarted.module.css";

type Props = {
  readonly room: RoomView;
};

export function MatchStarted({ room }: Props): ReactElement {
  return (
    <section className={styles["panel"]} aria-labelledby="match-started-heading">
      <h2 id="match-started-heading" className={styles["heading"]}>
        The match has started.
      </h2>
      <p className={styles["text"]}>Players: {room.players.join(", ")}</p>
    </section>
  );
}
