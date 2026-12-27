import { useRef, useState, type ReactElement } from "react";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import { hexCentre } from "./hexCentre";
import styles from "./TileButtons.module.css";
import { tileName } from "./tileName";
import type { TilePlace } from "./TilePlace";

type Props = {
  readonly view: PlayerView;
  readonly selected: HexKey | null;
  readonly glowing: ReadonlyArray<HexKey>;
  readonly placeOf: (at: HexKey) => TilePlace;
  readonly onFocusTile: (at: HexKey) => void;
  readonly onChooseHex: (at: HexKey) => void;
};

const RING_SIZE = 1.4;

function inReadingOrder(one: HexKey, other: HexKey): number {
  const [oneX, oneZ] = hexCentre(one);
  const [otherX, otherZ] = hexCentre(other);
  return oneZ - otherZ || oneX - otherX;
}

function otherDiscoveredTiles(
  view: PlayerView,
  glowing: ReadonlyArray<HexKey>,
): ReadonlyArray<HexKey> {
  return view.hexes
    .filter((hex) => hex.kind === "face_up" && !glowing.includes(hex.at))
    .map(({ at }) => at)
    .sort(inReadingOrder);
}

export function TileStepButtons(props: Props): ReactElement {
  const { view, selected, glowing, placeOf, onFocusTile, onChooseHex } = props;
  const [isStepping, setIsStepping] = useState(false);
  const stepper = useRef<HTMLButtonElement>(null);
  function stopStepping(): void {
    stepper.current?.focus();
    setIsStepping(false);
  }
  return (
    <>
      <button
        ref={stepper}
        type="button"
        className={styles["stepper"]}
        aria-expanded={isStepping}
        onClick={() => {
          setIsStepping(!isStepping);
        }}
      >
        Step through the discovered tiles
      </button>
      {isStepping ? (
        <ul className={styles["tiles"]} aria-label="Discovered tiles">
          {otherDiscoveredTiles(view, glowing).map((at) => {
            const { x, y, hexRadius } = placeOf(at);
            const size = hexRadius * RING_SIZE;
            return (
              <li key={at}>
                <button
                  type="button"
                  className={styles["tile"]}
                  style={{
                    left: `calc(50% + ${String(x)}px)`,
                    top: `calc(50% + ${String(y)}px)`,
                    width: size,
                    height: size,
                  }}
                  aria-label={tileName(view, at)}
                  aria-pressed={at === selected}
                  onFocus={() => {
                    onFocusTile(at);
                  }}
                  onKeyDown={(event) => {
                    if (event.key === "Escape" && !event.defaultPrevented) {
                      event.preventDefault();
                      stopStepping();
                    }
                  }}
                  onClick={() => {
                    onChooseHex(at);
                  }}
                />
              </li>
            );
          })}
        </ul>
      ) : null}
    </>
  );
}
