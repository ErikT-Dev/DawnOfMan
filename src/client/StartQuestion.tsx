import type { ReactElement } from "react";
import type { RoomView } from "../shared/RoomView";
import site from "./site.module.css";
import styles from "./WaitingRoom.module.css";

type Props = {
  readonly room: RoomView;
  readonly username: string;
  readonly isSending: boolean;
  readonly onAccept: () => void;
};

export function StartQuestion({ room, username, isSending, onAccept }: Props): ReactElement {
  if (room.accepted.includes(username)) {
    return <p className={site["text"]}>You have accepted. Waiting for the others to accept.</p>;
  }
  return (
    <div className={styles["question"]}>
      <p className={site["text"]}>The room is full. Accept to start the match.</p>
      <button
        type="button"
        className={site["primaryButton"]}
        disabled={isSending}
        onClick={onAccept}
      >
        Accept
      </button>
    </div>
  );
}
