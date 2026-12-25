import type { ReactElement } from "react";
import type { HistoryEntryView } from "../shared/HistoryEntryView";
import { countText } from "./countText";
import { HISTORY_PAGE_LINKS } from "./HISTORY_PAGE_LINKS";
import { MATCH_RESULT_TEXTS } from "./MATCH_RESULT_TEXTS";
import styles from "./MatchHistories.module.css";
import { matchTimeText } from "./matchTimeText";
import { placeText } from "./placeText";
import { RecordedPlayerName } from "./RecordedPlayerName";
import site from "./site.module.css";

type Props = {
  readonly entry: HistoryEntryView;
};

export function MatchHistoryEntry({ entry }: Props): ReactElement {
  const { recordId, endedAt, result, place, totalPoints, winners, playerCount, rounds } = entry;
  const endedAtText = matchTimeText(endedAt);
  return (
    <li className={styles["entry"]}>
      <div className={styles["facts"]}>
        <time className={styles["date"]} dateTime={new Date(endedAt).toISOString()}>
          {endedAtText}
        </time>
        <span className={site["muted"]}>
          {countText(playerCount, "player", "players")} · {countText(rounds, "round", "rounds")}
        </span>
      </div>
      <div className={styles["facts"]}>
        <strong className={styles[result]}>
          {MATCH_RESULT_TEXTS[result]}, {placeText(place)} of {playerCount}
        </strong>
        <span className={site["muted"]}>
          {countText(totalPoints, "victory point", "victory points")}
        </span>
      </div>
      <div className={styles["facts"]}>
        <span className={site["muted"]}>{winners.length === 1 ? "Winner" : "Winners"}</span>
        <ul className={styles["winners"]} aria-label="Winners">
          {winners.map(({ player, totalPoints: winningPoints }, index) => (
            <li key={index} className={styles["winner"]}>
              <RecordedPlayerName player={player} />
              <span className={styles["winningPoints"]}>
                {countText(winningPoints, "point", "points")}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <a
        className={site["link"]}
        href={`${HISTORY_PAGE_LINKS.matchRecord}${recordId}`}
        aria-label={`Full record of the match of ${endedAtText}`}
      >
        Full record
      </a>
    </li>
  );
}
