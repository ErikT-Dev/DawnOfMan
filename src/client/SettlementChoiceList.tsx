import type { ReactElement } from "react";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import styles from "./GameScreen.module.css";
import { mySettlements } from "./mySettlements";
import { settlementText } from "./settlementText";

type Props = {
  readonly view: PlayerView;
  readonly selected: HexKey | null;
  readonly onChooseHex: (at: HexKey) => void;
};

export function SettlementChoiceList({ view, selected, onChooseHex }: Props): ReactElement | null {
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
            <button
              type="button"
              className={styles["choice"]}
              aria-pressed={settlement.at === selected}
              onClick={() => {
                onChooseHex(settlement.at);
              }}
            >
              {settlementText(view, settlement)}
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
