import type { ReactElement } from "react";
import type { GameIntent } from "../shared/GameIntent";
import type { PlayerView } from "../shared/PlayerView";
import type { Tradition } from "../shared/Tradition";
import { TRADITION_TIMES } from "../shared/TRADITION_TIMES";
import type { TribeView } from "../shared/TribeView";
import { adoptButtonsOf } from "./adoptButtonsOf";
import dialog from "./GameDialog.module.css";
import { traditionText } from "./traditionText";
import styles from "./TraditionsWindow.module.css";

type Props = {
  readonly view: PlayerView;
  readonly tribe: TribeView;
  readonly tradition: Tradition;
  readonly canAct: boolean;
  readonly onSend: (intent: GameIntent) => void;
};

export function TraditionItem({ view, tribe, tradition, canAct, onSend }: Props): ReactElement {
  const times = tribe.traditions[tradition];
  const canAdopt = canAct && times < TRADITION_TIMES[tradition];
  const buttons = canAdopt ? adoptButtonsOf(view, tribe, tradition) : [];
  return (
    <li className={styles["tradition"]}>
      <div className={styles["traditionText"]}>
        <h4 className={styles["traditionName"]}>{tradition}</h4>
        <span className={dialog["note"]}>{traditionText(tradition)}</span>
        {tradition === "Choose home terrain" && tribe.homeTerrain !== null ? (
          <span className={dialog["note"]}>Home terrain: {tribe.homeTerrain}</span>
        ) : null}
      </div>
      <span className={styles["times"]}>
        {times} of {TRADITION_TIMES[tradition]}
      </span>
      {buttons.length === 0 ? (
        <button
          type="button"
          className={dialog["button"]}
          aria-label={`Adopt ${tradition}`}
          disabled
        >
          Adopt
        </button>
      ) : (
        <div className={styles["adoptButtons"]}>
          {buttons.map(({ name, intent }) => (
            <button
              key={name}
              type="button"
              className={dialog["button"]}
              aria-label={name === "Adopt" ? `Adopt ${tradition}` : name}
              onClick={() => {
                onSend(intent);
              }}
            >
              {name}
            </button>
          ))}
        </div>
      )}
    </li>
  );
}
