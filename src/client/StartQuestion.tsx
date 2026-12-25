import type { ReactElement } from "react";
import type { RoomView } from "../shared/RoomView";
import site from "./site.module.css";
import { QuestionTimeLeft } from "./QuestionTimeLeft";
import { startQuestionText } from "./startQuestionText";
import styles from "./WaitingRoom.module.css";

type Props = {
  readonly room: RoomView;
  readonly clockOffsetMs: number;
  readonly isSending: boolean;
  readonly onAccept: () => void;
  readonly onDecline: () => void;
};

function needsAnswer({ startQuestionEndsAt, players }: RoomView): boolean {
  return startQuestionEndsAt !== null && players.some(({ hasAccepted }) => !hasAccepted);
}

function hasYourYes({ players }: RoomView): boolean {
  return players.some(({ isYou, hasAccepted }) => isYou && hasAccepted);
}

export function StartQuestion(props: Props): ReactElement {
  const { room, clockOffsetMs, isSending, onAccept, onDecline } = props;
  const isAsking = room.startQuestionEndsAt !== null;
  return (
    <div className={isAsking ? styles["question"] : styles["waiting"]}>
      <p className={styles["questionText"]} aria-live="polite">
        {startQuestionText(room)}
      </p>
      {room.startQuestionEndsAt !== null && needsAnswer(room) ? (
        <>
          <QuestionTimeLeft endsAt={room.startQuestionEndsAt} clockOffsetMs={clockOffsetMs} />
          <div className={styles["answers"]}>
            {hasYourYes(room) ? null : (
              <button
                type="button"
                className={site["primaryButton"]}
                disabled={isSending}
                onClick={onAccept}
              >
                Accept
              </button>
            )}
            <button type="button" className={site["link"]} disabled={isSending} onClick={onDecline}>
              Decline
            </button>
          </div>
          <p className={`${site["muted"] ?? ""} ${styles["answerHint"] ?? ""}`}>
            A player who declines or does not answer in time leaves the room, and can join it again
            after 2 minutes.
          </p>
        </>
      ) : null}
      {room.isHeldBack ? (
        <p className={`${site["muted"] ?? ""} ${styles["answerHint"] ?? ""}`}>
          Everyone keeps their place. The room asks again the next time it fills up: after 00:00
          UTC, have one player leave and join it again.
        </p>
      ) : null}
    </div>
  );
}
