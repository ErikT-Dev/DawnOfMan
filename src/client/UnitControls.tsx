import type { ReactElement } from "react";
import type { GameIntent } from "../shared/GameIntent";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import controls from "./controls.module.css";
import styles from "./GameScreen.module.css";
import { faceDownNeighbours } from "./faceDownNeighbours";
import { faceUpNeighbours } from "./faceUpNeighbours";
import { myUnits } from "./myUnits";
import { placeName } from "./placeName";
import { SelectedUnitSummary } from "./SelectedUnitSummary";
import { SettlementChoiceList } from "./SettlementChoiceList";
import { unitText } from "./unitText";

type Props = {
  readonly view: PlayerView;
  readonly selected: HexKey | null;
  readonly onChooseHex: (at: HexKey) => void;
  readonly onSend: (intent: GameIntent) => void;
  readonly onStartScout: () => void;
};

export function UnitControls(props: Props): ReactElement {
  const { view, selected, onChooseHex, onSend, onStartScout } = props;
  const selectedUnit = myUnits(view).some((unit) => unit.at === selected) ? selected : null;
  return (
    <div className={styles["unitControls"]}>
      <SelectedUnitSummary view={view} selected={selected} />
      <div className={styles["unitChoices"]}>
        <h3 className={styles["panelHeading"]}>Your units</h3>
        <ul className={styles["choices"]} aria-label="Your units">
          {myUnits(view).map((unit) => (
            <li key={unit.at}>
              <button
                type="button"
                className={styles["choice"]}
                aria-pressed={unit.at === selected}
                onClick={() => {
                  onChooseHex(unit.at);
                }}
              >
                {unitText(view, unit)}
              </button>
            </li>
          ))}
        </ul>
        <SettlementChoiceList view={view} selected={selected} onChooseHex={onChooseHex} />
        {selectedUnit === null ? null : (
          <>
            <h3 className={styles["panelHeading"]}>Move to</h3>
            <ul className={styles["choices"]} aria-label="Move to">
              {faceUpNeighbours(view, selectedUnit).map((at) => (
                <li key={at}>
                  <button
                    type="button"
                    className={styles["choice"]}
                    onClick={() => {
                      onSend({ type: "move", from: selectedUnit, to: at });
                    }}
                  >
                    {placeName(view, at)}
                  </button>
                </li>
              ))}
            </ul>
            {faceDownNeighbours(view, selectedUnit).length === 0 ? null : (
              <button type="button" className={controls["button"]} onClick={onStartScout}>
                Scout
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}
