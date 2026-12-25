import { useEffect, useId, useRef, type ReactElement } from "react";
import type { CloseVoteView } from "../shared/CloseVoteView";
import { closeVoteCountText, closeVoteText } from "./closeVoteText";
import styles from "./EndOfMatch.module.css";
import type { GameRoomSteps } from "./GameRoomSteps";
import { QuestionTimeLeft } from "./QuestionTimeLeft";
import site from "./site.module.css";

type Props = {
  readonly vote: CloseVoteView;
  readonly isCaller: boolean;
  readonly clockOffsetMs: number;
  readonly steps: GameRoomSteps;
};

export function CloseVoteQuestion({ vote, isCaller, clockOffsetMs, steps }: Props): ReactElement {
  const headingId = useId();
  const place = useRef<HTMLElement>(null);
  useEffect(() => {
    place.current?.scrollIntoView({ block: "nearest" });
  }, []);
  return (
    <section ref={place} className={styles["vote"]} aria-labelledby={headingId}>
      <h3 id={headingId} className={styles["title"]}>
        Close the match?
      </h3>
      <p className={styles["text"]} role="alert">
        {closeVoteText(vote, isCaller)}
      </p>
      <p className={styles["text"]} aria-live="polite">
        {closeVoteCountText(vote)}
      </p>
      <QuestionTimeLeft endsAt={vote.endsAt} clockOffsetMs={clockOffsetMs} />
      {vote.mustAnswer ? (
        <div className={styles["buttons"]}>
          <button
            type="button"
            className={site["primaryButton"]}
            disabled={steps.isSending}
            onClick={() => {
              steps.answerCloseVote("yes");
            }}
          >
            Yes, close it
          </button>
          <button
            type="button"
            className={site["link"]}
            disabled={steps.isSending}
            onClick={() => {
              steps.answerCloseVote("no");
            }}
          >
            No, play on
          </button>
        </div>
      ) : (
        <p className={site["muted"]}>
          It closes if everyone asked says yes in time. A single no ends the vote.
        </p>
      )}
    </section>
  );
}
