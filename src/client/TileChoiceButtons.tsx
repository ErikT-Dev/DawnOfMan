import { useEffect, useRef, type CSSProperties, type ReactElement } from "react";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import styles from "./TileButtons.module.css";
import { tileName } from "./tileName";
import type { TileChoice } from "./TileChoice";
import type { TileChoosing } from "./TileChoosing";
import type { TilePlace } from "./TilePlace";

type Props = {
  readonly view: PlayerView;
  readonly choice: TileChoice;
  readonly choosing: TileChoosing;
  readonly placeOf: (at: HexKey) => TilePlace;
  readonly onFocusTile: (at: HexKey) => void;
};

const LABEL_ABOVE_THE_MIDDLE = 0.55;
const SMALLEST_RADIUS_WITH_TEXT = 40;
const TEXT_SIZE = { perRadius: 0.175, least: 13, most: 22 };
const KEYBOARD_FOCUS = "button:focus-visible";

function labelStyle({ x, y, hexRadius }: TilePlace): CSSProperties {
  const { perRadius, least, most } = TEXT_SIZE;
  return {
    left: `calc(50% + ${String(x)}px)`,
    top: `calc(50% + ${String(y - hexRadius * LABEL_ABOVE_THE_MIDDLE)}px)`,
    fontSize: Math.min(most, Math.max(least, hexRadius * perRadius)),
  };
}

export function TileChoiceButtons(props: Props): ReactElement {
  const { view, choice, choosing, placeOf, onFocusTile } = props;
  const { picked, pick, take } = choosing;
  const firstTile = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (document.activeElement?.matches(KEYBOARD_FOCUS) === true) {
      firstTile.current?.focus();
    }
  }, [choice.id]);
  return (
    <ul className={styles["tiles"]} aria-label="Tiles to choose">
      {choice.tiles.map(({ at, label, action }, index) => {
        const place = placeOf(at);
        const isPicked = picked?.at === at;
        const isMark = !isPicked && place.hexRadius < SMALLEST_RADIUS_WITH_TEXT;
        const text = isPicked ? action : label;
        const look = isPicked ? styles["action"] : styles["label"];
        return (
          <li key={at}>
            <button
              ref={index === 0 ? firstTile : null}
              type="button"
              className={`${look ?? ""} ${isMark ? (styles["mark"] ?? "") : ""}`}
              style={labelStyle(place)}
              aria-label={`${text}: ${tileName(view, at)}`}
              onFocus={() => {
                onFocusTile(at);
              }}
              onClick={() => {
                if (isPicked) {
                  take();
                } else {
                  pick(at);
                }
              }}
            >
              {isMark ? null : text}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
