import type { ReactElement } from "react";
import type { RoomView } from "../shared/RoomView";
import site from "./site.module.css";
import styles from "./WaitingRoom.module.css";

type Props = {
  readonly room: RoomView;
  readonly isSending: boolean;
  readonly onAccept: () => void;
};

export function StartQuestion({ room, isSending, onAccept }: Props): ReactElement {
  if (room.players.some(({ isYou, hasAccepted }) => isYou && hasAccepted)) {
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
