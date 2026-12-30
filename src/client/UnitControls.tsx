import type { ReactElement } from "react";
import type { PlayerView } from "../shared/PlayerView";
import styles from "./GameScreen.module.css";
import type { GameChoices } from "./GameChoices";
import { mySettlements } from "./mySettlements";
import { myUnits } from "./myUnits";
import { PieceRow } from "./PieceRow";
import { ScoutButton } from "./ScoutButton";
import { SelectedUnitSummary } from "./SelectedUnitSummary";
import { settlementText } from "./settlementText";
import { unitText } from "./unitText";

type Props = {
  readonly view: PlayerView;
  readonly choices: GameChoices;
};

export function UnitControls({ view, choices }: Props): ReactElement {
  const { selected, scouting, tileList, startScout } = choices;
  return (
    <div className={styles["unitControls"]}>
      <div className={styles["selection"]}>
        <SelectedUnitSummary view={view} selected={selected} />
        <ScoutButton view={view} selected={selected} onStart={startScout} />
      </div>
      {scouting === null ? (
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
      ) : null}
    </div>
  );
}
