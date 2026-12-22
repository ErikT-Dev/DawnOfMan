import type { ReactElement } from "react";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import styles from "./GameScreen.module.css";
import { myUnits } from "./myUnits";
import { unitText } from "./unitText";

type Props = {
  readonly view: PlayerView;
  readonly selected: HexKey | null;
};

export function SelectedUnitSummary({ view, selected }: Props): ReactElement {
  const unit = myUnits(view).find((candidate) => candidate.at === selected);
  return (
    <p className={styles["selectedSummary"]}>
      <span className={styles["selectedLabel"]}>Selected</span>
      <span className={styles["selectedName"]}>
        {unit === undefined ? "No unit" : unitText(view, unit)}
      </span>
    </p>
  );
}
