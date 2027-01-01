import type { ReactElement } from "react";
import type { HexKey } from "../shared/HexKey";
import { StatText } from "./icons/StatText";
import { labelSidePadding } from "./labelSidePadding";
import { MapLabel } from "./MapLabel";
import { SMALLEST_RADIUS_WITH_TEXT } from "./SMALLEST_RADIUS_WITH_TEXT";
import styles from "./TileButtons.module.css";
import type { TilePlace } from "./TilePlace";
import { unitButtonLayoutOf } from "./unitButtonLayoutOf";
import { unitButtonStyle } from "./unitButtonStyle";
import type { UnitMapButton } from "./UnitMapButton";

type Props = {
  readonly buttons: ReadonlyArray<UnitMapButton>;
  readonly markedTiles: ReadonlyArray<HexKey>;
  readonly placeOf: (at: HexKey) => TilePlace;
  readonly onFocusTile: (at: HexKey) => void;
  readonly onTake: (button: UnitMapButton) => void;
};

export function UnitMapButtons(props: Props): ReactElement | null {
  const { placeOf, onFocusTile, onTake } = props;
  const readable = props.buttons.filter(
    ({ at }) => placeOf(at).hexRadius >= SMALLEST_RADIUS_WITH_TEXT,
  );
  const layout = unitButtonLayoutOf(readable, props.markedTiles, placeOf);
  return readable.length === 0 ? null : (
    <ul className={styles["tiles"]} aria-label="Unit actions on the map">
      {readable.map((button) => {
        const { action, unit, at, label, name, price, hint } = button;
        const tile = placeOf(at);
        const isLeftOfUnit = tile.x < placeOf(unit).x;
        return (
          <MapLabel
            key={`${action} ${at}`}
            buttonRef={null}
            tile={tile}
            look={styles["unitAction"] ?? ""}
            style={unitButtonStyle(tile, action, layout)}
            sidePadding={labelSidePadding(tile.hexRadius, "0.95em")}
            name={name}
            hint={hint}
            isRaised={false}
            onFocus={() => {
              onFocusTile(at);
            }}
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
          </MapLabel>
        );
      })}
    </ul>
  );
}
