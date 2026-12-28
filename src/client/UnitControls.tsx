import type { ReactElement } from "react";
import type { PlayerView } from "../shared/PlayerView";
import controls from "./controls.module.css";
import styles from "./GameScreen.module.css";
import type { GameChoices } from "./GameChoices";
import { StatText } from "./icons/StatText";
import { mySettlements } from "./mySettlements";
import { myUnits } from "./myUnits";
import { PieceRow } from "./PieceRow";
import { SelectedUnitSummary } from "./SelectedUnitSummary";
import { settlementText } from "./settlementText";
import { unitTilesAt } from "./unitTilesAt";
import { unitText } from "./unitText";
import { withMissingFoodPrice } from "./withMissingFoodPrice";

type Props = {
  readonly view: PlayerView;
  readonly choices: GameChoices;
};

export function UnitControls({ view, choices }: Props): ReactElement {
  const { selected, scouting, tileList, startScout } = choices;
  if (scouting !== null) {
    return <SelectedUnitSummary view={view} selected={selected} />;
  }
  const canScout = selected !== null && (unitTilesAt(view, selected)?.scout.length ?? 0) > 0;
  return (
    <div className={styles["unitControls"]}>
      <div className={styles["selection"]}>
        <SelectedUnitSummary view={view} selected={selected} />
        {canScout ? (
          <button type="button" className={controls["button"]} onClick={startScout}>
            <StatText
              text={withMissingFoodPrice(view, "Scout", { type: "scout" })}
              tone="own-light"
            />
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
