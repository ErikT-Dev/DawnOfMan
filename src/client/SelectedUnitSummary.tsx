import type { ReactElement } from "react";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import styles from "./GameScreen.module.css";
import { myUnits } from "./myUnits";
import { mySettlements } from "./mySettlements";
import { settlementText } from "./settlementText";
import { unitText } from "./unitText";

type Props = {
  readonly view: PlayerView;
  readonly selected: HexKey | null;
};

function selectedText(view: PlayerView, selected: HexKey | null): string {
  const unit = myUnits(view).find((candidate) => candidate.at === selected);
  if (unit !== undefined) {
    return unitText(view, unit);
  }
  const settlement = mySettlements(view).find((candidate) => candidate.at === selected);
  return settlement === undefined ? "Nothing" : settlementText(view, settlement);
}

export function SelectedUnitSummary({ view, selected }: Props): ReactElement {
  return (
    <p className={styles["selectedSummary"]}>
      <span className={styles["selectedLabel"]}>Selected</span>
      <span className={styles["selectedName"]}>{selectedText(view, selected)}</span>
    </p>
  );
}
