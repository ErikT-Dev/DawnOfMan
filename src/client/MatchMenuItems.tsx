import type { ReactElement } from "react";
import { ActionButton } from "./ActionButton";
import styles from "./GameDialog.module.css";
import site from "./site.module.css";

type Props = {
  readonly whyNoVote: string | null;
  readonly isSending: boolean;
  readonly onCloseMatch: () => void;
  readonly onLeaveMatch: () => void;
};

export function MatchMenuItems(props: Props): ReactElement {
  const { whyNoVote, isSending, onCloseMatch, onLeaveMatch } = props;
  return (
    <>
      <li className={styles["menuItem"]}>
        <ActionButton
          whyNot={whyNoVote}
          className={styles["menuLink"]}
          explainedBy="close-match-explained"
          isWaiting={isSending}
          onClick={onCloseMatch}
        >
          Close match
        </ActionButton>
        <p id="close-match-explained" className={`${site["muted"] ?? ""} ${styles["calm"] ?? ""}`}>
          Asks the other players who are connected. If all say yes within 1 minute, the match closes
          and is kept as a saved game. You can call one vote each round.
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
