import type { ReactElement } from "react";
import type { PlayerView } from "../shared/PlayerView";
import controls from "./controls.module.css";
import styles from "./GameScreen.module.css";
import { faceDownNeighbours } from "./faceDownNeighbours";
import type { GameChoices } from "./GameChoices";
import { isFreeToAct } from "./isFreeToAct";
import { mySettlements } from "./mySettlements";
import { myUnits } from "./myUnits";
import { PieceRow } from "./PieceRow";
import { SelectedUnitSummary } from "./SelectedUnitSummary";
import { settlementText } from "./settlementText";
import { unitText } from "./unitText";

type Props = {
  readonly view: PlayerView;
  readonly choices: GameChoices;
};

export function UnitControls({ view, choices }: Props): ReactElement {
  const { selected, scouting, tileList, startScout } = choices;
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
      <div className={styles["selection"]}>
        <SelectedUnitSummary view={view} selected={selected} />
        {canScout ? (
          <button type="button" className={controls["button"]} onClick={startScout}>
            Scout
          </button>
        ) : null}
      </div>
      <div className={styles["pieceRows"]}>
        <PieceRow
          label="Your units"
          pieces={myUnits(view).map((unit) => ({ at: unit.at, text: unitText(view, unit) }))}
          tileList={tileList}
        />
        <PieceRow
          label="Your settlements"
          pieces={mySettlements(view).map((settlement) => ({
            at: settlement.at,
            text: settlementText(view, settlement),
          }))}
          tileList={tileList}
        />
      </div>
    </div>
  );
}
