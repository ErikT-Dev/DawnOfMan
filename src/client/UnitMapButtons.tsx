import type { ReactElement } from "react";
import type { HexKey } from "../shared/HexKey";
import { StatText } from "./icons/StatText";
import { ignoreHeldKey } from "./ignoreHeldKey";
import { SMALLEST_RADIUS_WITH_TEXT } from "./SMALLEST_RADIUS_WITH_TEXT";
import styles from "./TileButtons.module.css";
import type { TilePlace } from "./TilePlace";
import { unitButtonStyle } from "./unitButtonStyle";
import type { UnitMapButton } from "./UnitMapButton";

type Props = {
  readonly buttons: ReadonlyArray<UnitMapButton>;
  readonly placeOf: (at: HexKey) => TilePlace;
  readonly onFocusTile: (at: HexKey) => void;
  readonly onTake: (button: UnitMapButton) => void;
};

export function UnitMapButtons(props: Props): ReactElement | null {
  const { placeOf, onFocusTile, onTake } = props;
  const readable = props.buttons.filter(
    ({ at }) => placeOf(at).hexRadius >= SMALLEST_RADIUS_WITH_TEXT,
  );
  return readable.length === 0 ? null : (
    <ul className={styles["tiles"]} aria-label="Unit actions on the map">
      {readable.map((button) => {
        const { action, unit, at, label, name, price } = button;
        const isLeftOfUnit = placeOf(at).x < placeOf(unit).x;
        return (
          <li key={`${action} ${at}`}>
            <button
              type="button"
              className={styles["unitAction"]}
              style={unitButtonStyle(placeOf(at), action)}
              aria-label={name}
              onFocus={() => {
                onFocusTile(at);
              }}
              onKeyDown={ignoreHeldKey}
              onClick={() => {
                onTake(button);
              }}
            >
              {label}
              {price === null ? null : (
                <span className={styles[isLeftOfUnit ? "priceToTheLeft" : "price"]}>
                  <StatText text={price} tone="own-light" />
                </span>
              )}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
