import type { ReactElement } from "react";
import type { GameIntent } from "../shared/GameIntent";
import type { PlayerView } from "../shared/PlayerView";
import type { Tradition } from "../shared/Tradition";
import { TRADITION_TIMES } from "../shared/TRADITION_TIMES";
import type { TribeView } from "../shared/TribeView";
import dialog from "./GameDialog.module.css";
import { StatText } from "./icons/StatText";
import type { TileAction } from "./TileAction";
import { traditionText } from "./traditionText";
import styles from "./TraditionsWindow.module.css";

type Props = {
  readonly view: PlayerView;
  readonly tribe: TribeView;
  readonly tradition: Tradition;
  readonly canAct: boolean;
  readonly onSend: (intent: GameIntent) => void;
  readonly onChooseTile: (action: TileAction) => void;
};

export function TraditionItem(props: Props): ReactElement {
  const { view, tribe, tradition, canAct, onSend, onChooseTile } = props;
  const times = tribe.traditions[tradition];
  const isHomeTerrain = tradition === "Choose home terrain";
  const hasTile = !isHomeTerrain || view.own.tileChoices.homeTerrain.length > 0;
  return (
    <li className={styles["tradition"]}>
      <div className={styles["traditionText"]}>
        <h4 className={styles["traditionName"]}>{tradition}</h4>
        <span className={dialog["note"]}>
          <StatText text={traditionText(tradition)} tone="own-light" />
        </span>
        {isHomeTerrain && tribe.homeTerrain !== null ? (
          <span className={dialog["note"]}>Home terrain: {tribe.homeTerrain}</span>
        ) : null}
      </div>
      <span className={styles["times"]}>
        {times} of {TRADITION_TIMES[tradition]}
      </span>
      <button
        type="button"
        className={dialog["button"]}
        aria-label={`Adopt ${tradition}`}
        disabled={!canAct || !hasTile || times >= TRADITION_TIMES[tradition]}
        onClick={() => {
          if (isHomeTerrain) {
            onChooseTile({ type: "home_terrain" });
          } else {
            onSend({ type: "adopt_tradition", tradition });
          }
        }}
      >
        Adopt
      </button>
    </li>
  );
}
