import type { ReactElement } from "react";
import type { HexKey } from "../shared/HexKey";
import type { LabelledTile } from "./LabelledTile";
import styles from "./TileButtons.module.css";
import { tileLabelStyle } from "./tileLabelStyle";
import type { TilePlace } from "./TilePlace";

type Props = {
  readonly tiles: ReadonlyArray<LabelledTile>;
  readonly placeOf: (at: HexKey) => TilePlace;
};

export function ClosedTileLabels({ tiles, placeOf }: Props): ReactElement | null {
  return tiles.length === 0 ? null : (
    <ul className={styles["tiles"]} aria-label="Tiles that cannot be entered">
      {tiles.map(({ at, label }) => (
        <li
          key={at}
          className={styles["closed"]}
          style={tileLabelStyle(placeOf(at), "above_board")}
        >
          {label}
        </li>
      ))}
    </ul>
  );
}
