import type { ReactElement } from "react";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import { InhospitableMark } from "./InhospitableMark";
import styles from "./TileButtons.module.css";
import { tileName } from "./tileName";
import type { TilePlace } from "./TilePlace";

type Props = {
  readonly view: PlayerView;
  readonly placeOf: (at: HexKey) => TilePlace;
  readonly onFocusTile: (at: HexKey) => void;
};

export function InhospitableMarks({ view, placeOf, onFocusTile }: Props): ReactElement | null {
  const { onInhospitable } = view.own.eventHints;
  return onInhospitable.length === 0 ? null : (
    <ul className={styles["tiles"]} aria-label="Your units on Inhospitable tiles">
      {onInhospitable.map((at) => (
        <InhospitableMark
          key={at}
          tile={tileName(view, at)}
          place={placeOf(at)}
          onFocus={() => {
            onFocusTile(at);
          }}
        />
      ))}
    </ul>
  );
}
