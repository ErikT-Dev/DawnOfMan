import type { ReactElement } from "react";
import type { EventCard } from "../shared/EventCard";
import type { EventSpot } from "../shared/EventSpot";
import { eventSpotColourToken } from "./eventSpotColourToken";
import styles from "./GameScreen.module.css";
import { GameIcon } from "./icons/GameIcon";

type Props = {
  readonly spot: EventSpot;
  readonly card: EventCard;
};

export function EventSpotCard({ spot, card }: Props): ReactElement {
  return (
    <li className={styles["eventSpot"]}>
      <span
        className={styles["eventIcon"]}
        style={{ background: `var(${eventSpotColourToken(spot)}-spot)` }}
      >
        <GameIcon name={spot} label={null} tone="current" />
      </span>
      <span className={styles["eventText"]}>
        <span className={styles["eventSpotName"]}>{spot}</span>
        <span className={styles["eventCard"]}>{card}</span>
      </span>
    </li>
  );
}
