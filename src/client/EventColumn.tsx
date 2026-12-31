import type { ReactElement } from "react";
import type { EventCard } from "../shared/EventCard";
import type { EventSpot } from "../shared/EventSpot";
import { EVENT_SPOT_TEXTS } from "./EVENT_SPOT_TEXTS";
import { eventColoursOf } from "./eventColoursOf";
import styles from "./EventsWindow.module.css";
import { StatText } from "./icons/StatText";
import { LARGE_EVENT_PICTURES } from "./LARGE_EVENT_PICTURES";
import siteTitle from "./SiteTitle.module.css";

type Props = {
  readonly spot: EventSpot;
  readonly card: EventCard;
  readonly isOpened: boolean;
};

export function EventColumn({ spot, card, isOpened }: Props): ReactElement {
  const isEmpty = card === "Empty";
  return (
    <li className={styles[isOpened ? "openedEvent" : "event"]} style={eventColoursOf(spot)}>
      <img className={styles["picture"]} src={LARGE_EVENT_PICTURES[spot]} alt="" />
      <h3 className={styles["name"]}>
        {spot}
        {isOpened ? <span className={siteTitle["unseen"]}>, the event you opened</span> : null}
      </h3>
      <p className={styles["tiles"]}>
        <StatText text={isEmpty ? "Nowhere now" : card} tone="own-light" />
      </p>
      <p className={styles["when"]}>
        {isEmpty ? "The card is empty" : "Happens on these tiles now"}
      </p>
      <ul className={styles["effects"]} aria-label={`What ${spot} does`}>
        {EVENT_SPOT_TEXTS[spot].map((text) => (
          <li key={text}>
            <StatText text={text} tone="own-light" />
          </li>
        ))}
      </ul>
    </li>
  );
}
