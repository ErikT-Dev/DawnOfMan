import type { ReactElement } from "react";
import type { PlayerView } from "../shared/PlayerView";
import type { TribeView } from "../shared/TribeView";
import styles from "./GameScreen.module.css";
import { PieceButton } from "./PieceButton";
import { settlementText } from "./settlementText";
import stats from "./StatsPanel.module.css";
import type { TileList } from "./TileList";

type Props = {
  readonly view: PlayerView;
  readonly tribe: TribeView;
  readonly tileList: TileList;
};

function listOrNone(items: ReadonlyArray<string>): ReadonlyArray<string> {
  return items.length === 0 ? ["None"] : items;
}

export function SettlementHoldings({ view, tribe, tileList }: Props): ReactElement {
  const lists = [
    ["Lost settlements", tribe.lostSettlements],
    ["Domesticated", tribe.domesticated.map(({ kind }) => kind)],
  ] as const;
  return (
    <>
      <div className={stats["holding"]}>
        <h4 className={styles["panelHeading"]}>Settlements</h4>
        <ul className={styles["boardList"]} aria-label="Settlements">
          {tribe.settlements.length === 0 ? <li>None</li> : null}
          {tribe.settlements.map((settlement) => (
            <li key={settlement.at}>
              <PieceButton
                at={settlement.at}
                text={settlementText(view, settlement)}
                tileList={tileList}
                className={stats["piece"]}
              />
            </li>
          ))}
        </ul>
      </div>
      {lists.map(([name, items]) => (
        <div key={name} className={stats["holding"]}>
          <h4 className={styles["panelHeading"]}>{name}</h4>
          <ul className={styles["boardList"]} aria-label={name}>
            {listOrNone(items).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </>
  );
}
