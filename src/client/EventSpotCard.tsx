import type { ReactElement } from "react";
import type { EventCard } from "../shared/EventCard";
import type { EventSpot } from "../shared/EventSpot";
import { EVENT_PICTURES } from "./EVENT_PICTURES";
import { eventColoursOf } from "./eventColoursOf";
import styles from "./GameScreen.module.css";
import { StatText } from "./icons/StatText";

type Props = {
  readonly spot: EventSpot;
  readonly card: EventCard;
  readonly isOpen: boolean;
  readonly onOpen: () => void;
};

export function EventSpotCard({ spot, card, isOpen, onOpen }: Props): ReactElement {
  return (
    <li className={styles["eventPlace"]}>
      <button
        type="button"
        className={styles["eventSpot"]}
        style={eventColoursOf(spot)}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        onClick={onOpen}
      >
        <img className={styles["eventPicture"]} src={EVENT_PICTURES[spot]} alt="" />
        <span className={styles["eventText"]}>
          <span className={styles["eventSpotName"]}>{spot}</span>
          <span className={styles["eventCard"]}>
            <StatText text={card} tone="own-light" />
          </span>
        </span>
      </button>
    </li>
  );
}
