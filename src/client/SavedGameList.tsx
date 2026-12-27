import { useState, type ReactElement } from "react";
import type { SavedGameView } from "../shared/SavedGameView";
import { LeaveMatchQuestion } from "./LeaveMatchQuestion";
import { SavedGameItem } from "./SavedGameItem";
import styles from "./SavedGames.module.css";
import site from "./site.module.css";

type Props = {
  readonly games: ReadonlyArray<SavedGameView>;
  readonly isLeavingOffered: boolean;
  readonly isSending: boolean;
  readonly onContinue: (code: string) => void;
  readonly onLeave: (code: string) => void;
};

export function SavedGameList(props: Props): ReactElement | null {
  const { games, isLeavingOffered, isSending, onContinue, onLeave } = props;
  const [shownAt] = useState(() => Date.now());
  const [askedCode, setAskedCode] = useState<string | null>(null);
  const asked = games.find(({ code }) => code === askedCode);
  if (games.length === 0) {
    return null;
  }
  return (
    <section
      className={`${site["card"] ?? ""} ${isLeavingOffered ? (styles["offer"] ?? "") : ""}`}
      aria-labelledby="saved-games-heading"
    >
      <div className={site["header"]}>
        <h3 id="saved-games-heading" className={site["subtitle"]}>
          Saved games
        </h3>
        <p className={site["muted"]}>Each is kept for 60 days after it was last closed.</p>
      </div>
      {isLeavingOffered ? (
        <p className={styles["offerText"]}>
          Leave one of these matches to create or join another room.
        </p>
      ) : null}
      <ul className={styles["games"]} aria-labelledby="saved-games-heading">
        {games.map((game) => (
          <SavedGameItem
            key={game.code}
            game={game}
            shownAt={shownAt}
            isSending={isSending}
            onContinue={() => {
              onContinue(game.code);
            }}
            onLeave={() => {
              setAskedCode(game.code);
            }}
          />
        ))}
      </ul>
      {asked === undefined ? null : (
        <div className={styles["questionLayer"]}>
          <LeaveMatchQuestion
            surface="hide"
            isSending={isSending}
            onLeave={() => {
              setAskedCode(null);
              onLeave(asked.code);
            }}
            onClose={() => {
              setAskedCode(null);
            }}
          >
            {null}
          </LeaveMatchQuestion>
        </div>
      )}
    </section>
  );
}
