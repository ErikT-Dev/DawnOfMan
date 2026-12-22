import type { ReactElement } from "react";
import type { PlayerView } from "../shared/PlayerView";
import type { TribeView } from "../shared/TribeView";
import styles from "./GameScreen.module.css";
import { hexNameAt } from "./hexNameAt";
import stats from "./StatsPanel.module.css";

type Props = {
  readonly view: PlayerView;
  readonly tribe: TribeView;
};

function listOrNone(items: ReadonlyArray<string>): ReadonlyArray<string> {
  return items.length === 0 ? ["None"] : items;
}

export function SettlementHoldings({ view, tribe }: Props): ReactElement {
  const lists = [
    ["Settlements", tribe.settlements.map(({ level, at }) => `${level} on ${hexNameAt(view, at)}`)],
    ["Lost settlements", tribe.lostSettlements],
    ["Domesticated", tribe.domesticated.map(({ kind }) => kind)],
  ] as const;
  return (
    <>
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
