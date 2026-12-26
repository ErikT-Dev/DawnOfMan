import type { ReactElement } from "react";
import type { PlayerView } from "../shared/PlayerView";
import controls from "./controls.module.css";
import styles from "./GameScreen.module.css";
import { faceDownNeighbours } from "./faceDownNeighbours";
import type { GameChoices } from "./GameChoices";
import { isFreeToAct } from "./isFreeToAct";
import { myUnits } from "./myUnits";
import { SelectedUnitSummary } from "./SelectedUnitSummary";
import { SettlementChoiceList } from "./SettlementChoiceList";
import { unitText } from "./unitText";

type Props = {
  readonly view: PlayerView;
  readonly choices: GameChoices;
};

export function UnitControls({ view, choices }: Props): ReactElement {
  const { selected, scouting, selectHex, startScout } = choices;
  if (scouting !== null) {
    return <SelectedUnitSummary view={view} selected={selected} />;
  }
  const canScout =
    isFreeToAct(view) &&
    myUnits(view).some((unit) => unit.at === selected) &&
    selected !== null &&
    faceDownNeighbours(view, selected).length > 0;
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
                  selectHex(unit.at);
                }}
              >
                {unitText(view, unit)}
              </button>
            </li>
          ))}
        </ul>
        <SettlementChoiceList view={view} selected={selected} onSelectHex={selectHex} />
        {canScout ? (
          <button type="button" className={controls["button"]} onClick={startScout}>
            Scout
          </button>
        ) : null}
      </div>
    </div>
  );
}
