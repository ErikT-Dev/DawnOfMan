import type { ReactElement } from "react";
import type { PlayerView } from "../shared/PlayerView";
import styles from "./GameScreen.module.css";
import { mySettlements } from "./mySettlements";
import { PieceButton } from "./PieceButton";
import { settlementText } from "./settlementText";
import type { TileList } from "./TileList";

type Props = {
  readonly view: PlayerView;
  readonly tileList: TileList;
};

export function SettlementChoiceList({ view, tileList }: Props): ReactElement | null {
  const settlements = mySettlements(view);
  if (settlements.length === 0) {
    return null;
  }
  return (
    <>
      <h3 className={styles["panelHeading"]}>Your settlements</h3>
      <ul className={styles["choices"]} aria-label="Your settlements">
        {settlements.map((settlement) => (
          <li key={settlement.at}>
            <PieceButton
              at={settlement.at}
              text={settlementText(view, settlement)}
              tileList={tileList}
              className={styles["choice"]}
            />
          </li>
        ))}
      </ul>
    </>
  );
}
