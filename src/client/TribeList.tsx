import { useId, type ReactElement } from "react";
import type { PlayerView } from "../shared/PlayerView";
import { LiftedEntry } from "./LiftedEntry";
import type { TileList } from "./TileList";
import { TribeEntryButton } from "./TribeEntryButton";
import styles from "./TribeList.module.css";
import type { TribeOrder } from "./TribeOrder";
import { useShownInEntries } from "./useShownInEntries";
import { useTribeReordering } from "./useTribeReordering";

type Props = {
  readonly view: PlayerView;
  readonly tileList: TileList;
  readonly tribeOrder: TribeOrder;
};

const LIST_NAME = "Your tribe";

export function TribeList({ view, tileList, tribeOrder }: Props): ReactElement {
  const helpId = useId();
  const { listRef, entries, lifted, announcement, reordering } = useTribeReordering(
    view,
    tribeOrder,
  );
  const shown = useShownInEntries(listRef, entries.map(({ fullText }) => fullText).join("\n"));
  const liftedEntry = entries.find(({ id }) => id === lifted?.id);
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
              <TribeEntryButton
                entry={entry}
                shown={shown}
                tileList={tileList}
                reordering={reordering}
                helpId={helpId}
              />
            </li>
          ))}
        </ul>
      </div>
      <p id={helpId} hidden>
        Drag it to another place, or hold Shift and press the left or right arrow key.
      </p>
      <p className={styles["announcement"]} aria-live="polite">
        {announcement}
      </p>
      {lifted === null || liftedEntry === undefined ? null : (
        <LiftedEntry
          entry={liftedEntry}
          held={lifted}
          shown={shown}
          isSelected={liftedEntry.at === tileList.selected}
        />
      )}
    </div>
  );
}
