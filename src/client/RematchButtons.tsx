import type { ReactElement } from "react";
import type { RematchIntent } from "../shared/RematchIntent";
import type { RoomView } from "../shared/RoomView";
import styles from "./EndOfMatch.module.css";
import { FEWEST_REMATCH_PLAYERS } from "./rematchText";
import site from "./site.module.css";

type Props = {
  readonly room: RoomView;
  readonly isBlocked: boolean;
  readonly onSend: (intent: RematchIntent) => void;
};

export function RematchButtons({ room, isBlocked, onSend }: Props): ReactElement {
  if (room.rematchQuestionEndsAt === null) {
    return (
      <div className={styles["buttons"]}>
        <button
          type="button"
          className={site["primaryButton"]}
          disabled={isBlocked || room.players.length < FEWEST_REMATCH_PLAYERS}
          onClick={() => {
            onSend({ type: "ask_rematch" });
          }}
        >
          Ask for a rematch
        </button>
      </div>
    );
  }
  const hasYourYes = room.players.some(({ isYou, hasAccepted }) => isYou && hasAccepted);
  return (
    <div className={styles["buttons"]}>
      {hasYourYes ? null : (
        <button
          type="button"
          className={site["primaryButton"]}
          disabled={isBlocked}
          onClick={() => {
            onSend({ type: "answer_rematch", answer: "yes" });
          }}
        >
          Accept
        </button>
      )}
      <button
        type="button"
        className={site["link"]}
        disabled={isBlocked}
        onClick={() => {
          onSend({ type: "answer_rematch", answer: "no" });
        }}
      >
        Decline
      </button>
    </div>
  );
}
