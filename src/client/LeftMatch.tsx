import { useId, type ReactElement } from "react";
import styles from "./EndOfMatch.module.css";
import site from "./site.module.css";

type Props = {
  readonly isSending: boolean;
  readonly onLeaveRoom: () => void;
};

export function LeftMatch({ isSending, onLeaveRoom }: Props): ReactElement {
  const headingId = useId();
  return (
    <section className={styles["end"]} aria-labelledby={headingId}>
      <h3 id={headingId} className={styles["title"]}>
        You left the match
      </h3>
      <p className={styles["text"]}>
        The others play on without your tribe. You can watch and chat here, and you see the result
        if you are still in the room when the match ends.
      </p>
      <div className={styles["leave"]}>
        <button
          type="button"
          className={site["primaryButton"]}
          disabled={isSending}
          onClick={onLeaveRoom}
        >
          Back to lobby
        </button>
        <p className={site["muted"]}>This takes you out of the room for good.</p>
      </div>
    </section>
  );
}
