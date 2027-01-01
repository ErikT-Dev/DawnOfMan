import type { ReactElement } from "react";
import { EventExplanation } from "./EventExplanation";
import { explanationSideOf } from "./explanationSideOf";
import type { TilePlace } from "./TilePlace";
import styles from "./InhospitableMark.module.css";
import { useExplanation } from "./useExplanation";
import { warningMarkStyle } from "./warningMarkStyle";

type Props = {
  readonly tile: string;
  readonly place: TilePlace;
  readonly onFocus: () => void;
};

const WHAT_HAPPENS =
  "If this unit is still here when you end your turn, you lose 2 Health. It cannot forage or hunt here.";

export function InhospitableMark({ tile, place, onFocus }: Props): ReactElement {
  const { id, isExplained, explain, stopExplaining } = useExplanation();
  return (
    <li className={styles[isExplained ? "explained" : "place"]} style={warningMarkStyle(place)}>
      <button
        type="button"
        className={styles["mark"]}
        aria-label={`Inhospitable: ${tile}`}
        aria-describedby={id}
        onMouseEnter={explain}
        onMouseLeave={stopExplaining}
        onFocus={() => {
          explain();
          onFocus();
        }}
        onBlur={stopExplaining}
        onClick={explain}
      />
      <EventExplanation
        id={id}
        event="Inhospitable"
        text={WHAT_HAPPENS}
        side={explanationSideOf(place)}
        isShown={isExplained}
      />
    </li>
  );
}
