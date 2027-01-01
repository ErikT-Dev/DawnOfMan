import type { ReactElement } from "react";
import type { PlayerView } from "../shared/PlayerView";
import styles from "./GameScreen.module.css";
import type { GameChoices } from "./GameChoices";
import { ScoutButton } from "./ScoutButton";
import { SelectedUnitSummary } from "./SelectedUnitSummary";
import { TribeList } from "./TribeList";
import type { TribeOrder } from "./TribeOrder";

type Props = {
  readonly view: PlayerView;
  readonly choices: GameChoices;
  readonly tribeOrder: TribeOrder;
};

export function UnitControls({ view, choices, tribeOrder }: Props): ReactElement {
  const { selected, scouting, tileList, startScout } = choices;
  return (
    <div className={styles["unitControls"]}>
      <div className={styles["selection"]}>
        <SelectedUnitSummary view={view} selected={selected} />
        <ScoutButton view={view} selected={selected} onStart={startScout} />
      </div>
      {scouting === null ? (
        <TribeList view={view} tileList={tileList} tribeOrder={tribeOrder} />
      ) : null}
    </div>
  );
}
