import { useEffect, useRef, type KeyboardEvent, type ReactElement, type RefObject } from "react";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import { StatText } from "./icons/StatText";
import { isDiscoveredHex } from "./isDiscoveredHex";
import styles from "./TileButtons.module.css";
import { tileLabelStyle } from "./tileLabelStyle";
import { tileName } from "./tileName";
import type { TileChoice } from "./TileChoice";
import type { TileChoosing } from "./TileChoosing";
import type { TilePlace } from "./TilePlace";
import type { TileToChoose } from "./TileToChoose";

type Props = {
  readonly view: PlayerView;
  readonly choice: TileChoice;
  readonly choosing: TileChoosing;
  readonly placeOf: (at: HexKey) => TilePlace;
  readonly isKeyboardInUse: RefObject<boolean>;
  readonly onFocusTile: (at: HexKey) => void;
};

const SMALLEST_RADIUS_WITH_TEXT = 40;
const PRESSING_KEYS: ReadonlyArray<string> = ["Enter", " "];
const KEYBOARD_FOCUS = "button:focus-visible";

function lookOf({ tone }: TileToChoose, isPicked: boolean, isMark: boolean): string {
  const look = isPicked ? "action" : "label";
  return [look, isPicked ? "" : tone, isMark ? "mark" : ""]
    .map((name) => styles[name] ?? "")
    .join(" ");
}

function ignoreHeldKey(event: KeyboardEvent): void {
  if (event.repeat && PRESSING_KEYS.includes(event.key)) {
    event.preventDefault();
  }
}

export function TileChoiceButtons(props: Props): ReactElement {
  const { view, choice, choosing, placeOf, isKeyboardInUse, onFocusTile } = props;
  const { picked, pick, take } = choosing;
  const firstTile = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const focused = document.activeElement;
    const hasLostFocus = focused === document.body && isKeyboardInUse.current;
    if (hasLostFocus || focused?.matches(KEYBOARD_FOCUS) === true) {
      firstTile.current?.focus();
    }
  }, [choice.id, isKeyboardInUse]);
  return (
    <ul className={styles["tiles"]} aria-label="Tiles to choose">
      {choice.tiles.map((tile, index) => {
        const { at, label, action } = tile;
        const place = placeOf(at);
        const isPicked = picked?.at === at;
        const isMark = !isPicked && place.hexRadius < SMALLEST_RADIUS_WITH_TEXT;
        const text = isPicked ? action : label;
        return (
          <li key={at}>
            <button
              ref={index === 0 ? firstTile : null}
              type="button"
              className={lookOf(tile, isPicked, isMark)}
              style={tileLabelStyle(place, isDiscoveredHex(view, at) ? "above_board" : "middle")}
              aria-label={`${text ?? label}: ${tileName(view, at)}`}
              onFocus={() => {
                onFocusTile(at);
              }}
              onKeyDown={ignoreHeldKey}
              onClick={() => {
                if (isPicked) {
                  take();
                } else {
                  pick(at);
                }
              }}
            >
              {isMark || text === null ? null : <StatText text={text} tone="own-dark" />}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
