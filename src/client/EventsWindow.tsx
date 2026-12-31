import type { ReactElement, ReactNode } from "react";
import { EVENT_SPOT_NAMES } from "../shared/EVENT_SPOT_NAMES";
import type { EventSpot } from "../shared/EventSpot";
import type { PlayerView } from "../shared/PlayerView";
import { EVENT_NOTES } from "./EVENT_NOTES";
import { EventColumn } from "./EventColumn";
import styles from "./EventsWindow.module.css";
import { GameDialog } from "./GameDialog";
import dialog from "./GameDialog.module.css";
import { StatText } from "./icons/StatText";

type Props = {
  readonly view: PlayerView;
  readonly opened: EventSpot;
  readonly onClose: () => void;
  readonly children: ReactNode;
};

export function EventsWindow({ view, opened, onClose, children }: Props): ReactElement {
  return (
    <GameDialog title="Events" size="wide" onClose={onClose}>
      <ol className={styles["events"]} aria-label="Events">
        {EVENT_SPOT_NAMES.map((spot, index) => {
          const card = view.events[index];
          return card === undefined ? null : (
            <EventColumn key={spot} spot={spot} card={card} isOpened={spot === opened} />
          );
        })}
      </ol>
      <div className={styles["notes"]}>
        {EVENT_NOTES.map((note) => (
          <p key={note}>
            <StatText text={note} tone="own-light" />
          </p>
        ))}
      </div>
      <div className={dialog["messages"]}>{children}</div>
    </GameDialog>
  );
}
