import type { CSSProperties, ReactElement } from "react";
import type { EventCard } from "../shared/EventCard";
import type { EventSpot } from "../shared/EventSpot";
import { EVENT_PICTURES } from "./EVENT_PICTURES";
import { eventSpotColourToken } from "./eventSpotColourToken";
import styles from "./GameScreen.module.css";
import { StatText } from "./icons/StatText";

type Props = {
  readonly spot: EventSpot;
  readonly card: EventCard;
};

type EventColours = CSSProperties & Readonly<Record<"--event-light" | "--event-dark", string>>;

function coloursOf(spot: EventSpot): EventColours {
  const token = eventSpotColourToken(spot);
  return { "--event-light": `var(${token})`, "--event-dark": `var(${token}-dark)` };
}

export function EventSpotCard({ spot, card }: Props): ReactElement {
  return (
    <li className={styles["eventSpot"]} style={coloursOf(spot)}>
      <img className={styles["eventPicture"]} src={EVENT_PICTURES[spot]} alt="" />
      <span className={styles["eventText"]}>
        <span className={styles["eventSpotName"]}>{spot}</span>
        <span className={styles["eventCard"]}>
          <StatText text={card} tone="own-light" />
        </span>
      </span>
    </li>
  );
}
