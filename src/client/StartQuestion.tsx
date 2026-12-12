import type { ReactElement } from "react";
import type { RoomView } from "../shared/RoomView";
import controls from "./controls.module.css";
import styles from "./WaitingRoom.module.css";

type Props = {
  readonly room: RoomView;
  readonly username: string;
  readonly isSending: boolean;
  readonly onAccept: () => void;
};

export function StartQuestion({ room, username, isSending, onAccept }: Props): ReactElement {
  if (room.accepted.includes(username)) {
    return <p className={styles["text"]}>You have accepted. Waiting for the others to accept.</p>;
  }
  return (
    <div className={styles["question"]}>
      <p className={styles["text"]}>The room is full. Accept to start the match.</p>
      <button type="button" className={controls["button"]} disabled={isSending} onClick={onAccept}>
        Accept
      </button>
    </div>
  );
}
