import type { CSSProperties, ReactElement, ReactNode, Ref } from "react";
import { EventExplanation } from "./EventExplanation";
import type { EventHint } from "./EventHint";
import { explanationSideOf } from "./explanationSideOf";
import { ignoreHeldKey } from "./ignoreHeldKey";
import styles from "./TileButtons.module.css";
import type { TilePlace } from "./TilePlace";
import { useExplanation } from "./useExplanation";

type Props = {
  readonly tile: TilePlace;
  readonly style: CSSProperties;
  readonly sidePadding: string | undefined;
  readonly look: string;
  readonly name: string;
  readonly hint: EventHint | null;
  readonly isRaised: boolean;
  readonly buttonRef: Ref<HTMLButtonElement>;
  readonly onFocus: () => void;
  readonly onClick: () => void;
  readonly children: ReactNode;
};

const EVENT_LOOKS = {
  Inhospitable: undefined,
  "Easy going": styles["easyGoing"],
  Plenty: styles["plenty"],
} as const;

export function MapLabel(props: Props): ReactElement {
  const { tile, style, sidePadding, look, name, hint, isRaised, buttonRef } = props;
  const { id, isExplained, explain, stopExplaining } = useExplanation();
  const isHintShown = hint !== null && isExplained;
  const unexplained = isRaised ? "raisedPlace" : "place";
  const eventLook = hint === null ? undefined : EVENT_LOOKS[hint.event];
  return (
    <li className={styles[isHintShown ? "explainedPlace" : unexplained]} style={style}>
      <button
        ref={buttonRef}
        type="button"
        className={`${look} ${eventLook ?? ""}`}
        style={{ paddingInline: sidePadding }}
        aria-label={name}
        aria-describedby={hint === null ? undefined : id}
        onMouseEnter={explain}
        onMouseLeave={stopExplaining}
        onFocus={() => {
          explain();
          props.onFocus();
        }}
        onBlur={stopExplaining}
        onKeyDown={ignoreHeldKey}
        onClick={props.onClick}
      >
        {props.children}
      </button>
      {hint === null ? null : (
        <EventExplanation
          id={id}
          event={hint.event}
          text={hint.text}
          side={explanationSideOf(tile)}
          isShown={isHintShown}
        />
      )}
    </li>
  );
}
