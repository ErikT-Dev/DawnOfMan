import { useId, useState, type ReactElement } from "react";
import { EventExplanation } from "./EventExplanation";
import { explanationSideOf } from "./explanationSideOf";
import type { TilePlace } from "./TilePlace";
import styles from "./InhospitableMark.module.css";
import { warningMarkStyle } from "./warningMarkStyle";

type Props = {
  readonly tile: string;
  readonly place: TilePlace;
  readonly onFocus: () => void;
};

const WHAT_HAPPENS =
  "If this unit is still here when you end your turn, you lose 2 Health. It cannot forage or hunt here.";

export function InhospitableMark({ tile, place, onFocus }: Props): ReactElement {
  const explanationId = useId();
  const [isExplained, setIsExplained] = useState(false);
  function explain(): void {
    setIsExplained(true);
  }
  function stopExplaining(): void {
    setIsExplained(false);
  }
  return (
    <li className={styles[isExplained ? "explained" : "place"]} style={warningMarkStyle(place)}>
      <button
        type="button"
        className={styles["mark"]}
        aria-label={`Inhospitable: ${tile}`}
        aria-describedby={explanationId}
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
        id={explanationId}
        event="Inhospitable"
        text={WHAT_HAPPENS}
        side={explanationSideOf(place)}
        isShown={isExplained}
      />
    </li>
  );
}
