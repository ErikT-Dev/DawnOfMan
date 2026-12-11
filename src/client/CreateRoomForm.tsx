import type { ReactElement } from "react";
import controls from "./controls.module.css";
import styles from "./Lobby.module.css";

type Props = {
  readonly isSending: boolean;
  readonly onCreateRoom: () => void;
};

export function CreateRoomForm({ isSending, onCreateRoom }: Props): ReactElement {
  return (
    <form
      className={styles["choice"]}
      aria-labelledby="create-room-heading"
      onSubmit={(event) => {
        event.preventDefault();
        onCreateRoom();
      }}
    >
      <h3 id="create-room-heading" className={styles["choiceHeading"]}>
        Create a room
      </h3>
      <p className={styles["text"]}>A private room for 2 players, joined with its code.</p>
      <button type="submit" className={controls["button"]} disabled={isSending}>
        Create room
      </button>
    </form>
  );
}
