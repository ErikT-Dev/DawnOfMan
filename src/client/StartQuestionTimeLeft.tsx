import type { ReactElement } from "react";
import { useServerNow } from "./useServerNow";
import styles from "./WaitingRoom.module.css";

type Props = {
  readonly endsAt: number;
  readonly clockOffsetMs: number;
};

const MS_PER_SECOND = 1000;

export function StartQuestionTimeLeft({ endsAt, clockOffsetMs }: Props): ReactElement {
  const now = useServerNow(clockOffsetMs);
  const seconds = Math.ceil(Math.max(0, endsAt - now) / MS_PER_SECOND);
  return (
    <p className={styles["timeLeft"]} role="timer">
      <strong className={styles["seconds"]}>{seconds}</strong>{" "}
      {seconds === 1 ? "second left" : "seconds left"}
    </p>
  );
}
