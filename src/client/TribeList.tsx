import type { ReactElement } from "react";
import type { PlayerView } from "../shared/PlayerView";
import type { TileList } from "./TileList";
import { tribeEntriesOf } from "./tribeEntriesOf";
import { TribeEntryButton } from "./TribeEntryButton";
import styles from "./TribeList.module.css";
import { useShownInEntries } from "./useShownInEntries";

type Props = {
  readonly view: PlayerView;
  readonly tileList: TileList;
};

const LIST_NAME = "Your tribe";

export function TribeList({ view, tileList }: Props): ReactElement {
  const entries = tribeEntriesOf(view);
  const { listRef, shown } = useShownInEntries(entries.map(({ fullText }) => fullText).join("\n"));
  return (
    <div className={styles["tribeList"]}>
      <h3 className={styles["heading"]}>{LIST_NAME}</h3>
      <div className={styles["room"]}>
        <ul ref={listRef} className={styles["entries"]} aria-label={LIST_NAME} data-shown={shown}>
          {entries.map((entry) => (
            <li key={entry.id} className={entry.isTapped ? styles["tappedEntry"] : styles["entry"]}>
              <span className={styles["number"]} aria-hidden="true">
                {entry.number}
              </span>
              <TribeEntryButton entry={entry} shown={shown} tileList={tileList} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
