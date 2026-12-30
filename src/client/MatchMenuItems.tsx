import type { ReactElement } from "react";
import styles from "./GameDialog.module.css";
import site from "./site.module.css";

type Props = {
  readonly isVoteOpen: boolean;
  readonly isSending: boolean;
  readonly onCloseMatch: () => void;
  readonly onLeaveMatch: () => void;
};

export function MatchMenuItems(props: Props): ReactElement {
  const { isVoteOpen, isSending, onCloseMatch, onLeaveMatch } = props;
  return (
    <>
      <li className={styles["menuItem"]}>
        <button
          type="button"
          className={styles["menuLink"]}
          aria-describedby="close-match-explained"
          disabled={isVoteOpen || isSending}
          onClick={onCloseMatch}
        >
          Close match
        </button>
        <p id="close-match-explained" className={`${site["muted"] ?? ""} ${styles["calm"] ?? ""}`}>
          {isVoteOpen
            ? "A vote to close the match is open."
            : "Asks the other players who are connected. If all say yes within 1 minute, the match closes and is kept as a saved game. You can call one vote each round."}
        </p>
      </li>
      <li>
        <button
          type="button"
          className={styles["menuLink"]}
          aria-haspopup="dialog"
          disabled={isSending}
          onClick={onLeaveMatch}
        >
          Leave match
        </button>
      </li>
    </>
  );
}
