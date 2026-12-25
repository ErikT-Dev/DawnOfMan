import type { ReactElement } from "react";
import type { SavedGameView } from "../shared/SavedGameView";
import { chatTimeText } from "./chatTimeText";
import { SavedGamePlayer } from "./SavedGamePlayer";
import styles from "./SavedGames.module.css";
import site from "./site.module.css";

type Props = {
  readonly game: SavedGameView;
  readonly shownAt: number;
  readonly isSending: boolean;
  readonly onContinue: () => void;
  readonly onLeave: () => void;
};

export function SavedGameItem(props: Props): ReactElement {
  const { game, shownAt, isSending, onContinue, onLeave } = props;
  const { code, round, victoryPoints, closedAt, players } = game;
  const isCalled = players.some(({ isWaiting }) => isWaiting);
  return (
    <li className={`${styles["game"] ?? ""} ${isCalled ? (styles["called"] ?? "") : ""}`}>
      <p className={styles["facts"]}>
        <strong className={styles["round"]}>Round {round}</strong>
        <span>Your victory points: {victoryPoints}</span>
        <span>Closed {chatTimeText(closedAt, shownAt)}</span>
      </p>
      <ul className={styles["players"]} aria-label={`Players of match ${code}`}>
        {players.map((player, place) => (
          <SavedGamePlayer key={place} player={player} />
        ))}
      </ul>
      <div className={styles["actions"]}>
        <div className={styles["room"]}>
          <span>Room {code}</span>
          {isCalled ? <span className={styles["waiting"]}>Waiting for you</span> : null}
        </div>
        <button
          type="button"
          className={site["link"]}
          aria-label={`Leave match ${code}`}
          disabled={isSending}
          onClick={onLeave}
        >
          Leave match
        </button>
        <button
          type="button"
          className={site["primaryButton"]}
          aria-label={`Continue match ${code}`}
          disabled={isSending}
          onClick={onContinue}
        >
          Continue
        </button>
      </div>
    </li>
  );
}
