import type { ReactElement } from "react";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import controls from "./controls.module.css";
import styles from "./GameScreen.module.css";
import { faceDownNeighbours } from "./faceDownNeighbours";
import { myUnits } from "./myUnits";
import { SelectedUnitSummary } from "./SelectedUnitSummary";
import { SettlementChoiceList } from "./SettlementChoiceList";
import { unitText } from "./unitText";

type Props = {
  readonly view: PlayerView;
  readonly selected: HexKey | null;
  readonly onSelectHex: (at: HexKey) => void;
  readonly onStartScout: () => void;
};

export function UnitControls(props: Props): ReactElement {
  const { view, selected, onSelectHex, onStartScout } = props;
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
                  onSelectHex(unit.at);
                }}
              >
                {unitText(view, unit)}
              </button>
            </li>
          ))}
        </ul>
        <SettlementChoiceList view={view} selected={selected} onSelectHex={onSelectHex} />
        {selectedUnit === null || faceDownNeighbours(view, selectedUnit).length === 0 ? null : (
          <button type="button" className={controls["button"]} onClick={onStartScout}>
            Scout
          </button>
        )}
      </div>
    </div>
  );
}
