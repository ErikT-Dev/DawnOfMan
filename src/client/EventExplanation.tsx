import type { ReactElement } from "react";
import type { EventSpot } from "../shared/EventSpot";
import styles from "./EventExplanation.module.css";
import { eventColoursOf } from "./eventColoursOf";
import type { ExplanationSide } from "./ExplanationSide";
import { StatText } from "./icons/StatText";

type Props = {
  readonly id: string;
  readonly event: EventSpot;
  readonly text: string;
  readonly side: ExplanationSide;
  readonly isShown: boolean;
};

export function EventExplanation({ id, event, text, side, isShown }: Props): ReactElement {
  const place = [side.across, side.down].map((name) => styles[name] ?? "").join(" ");
  return (
    <span
      id={id}
      role="tooltip"
      className={`${styles["explanation"] ?? ""} ${place}`}
      style={eventColoursOf(event)}
      hidden={!isShown}
    >
      <span className={styles["event"]}>{event}</span> <StatText text={text} tone="own-light" />
    </span>
  );
}
