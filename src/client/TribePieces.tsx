import type { ReactElement } from "react";
import type { PlayerView } from "../shared/PlayerView";
import type { TribeView } from "../shared/TribeView";
import styles from "./GameScreen.module.css";
import { PieceList } from "./PieceList";
import { settlementText } from "./settlementText";
import stats from "./StatsPanel.module.css";
import type { TileList } from "./TileList";
import { unitText } from "./unitText";

type Props = {
  readonly view: PlayerView;
  readonly tribe: TribeView;
  readonly tileList: TileList;
};

export function TribePieces({ view, tribe, tileList }: Props): ReactElement {
  const lists = [
    {
      label: "Units",
      pieces: tribe.units.map((unit) => ({ at: unit.at, text: unitText(view, unit) })),
    },
    {
      label: "Settlements",
      pieces: tribe.settlements.map((settlement) => ({
        at: settlement.at,
        text: settlementText(view, settlement),
      })),
    },
  ].filter(({ pieces }) => pieces.length > 0);
  return (
    <>
      {lists.map(({ label, pieces }) => (
        <div key={label}>
          <h4 className={styles["panelHeading"]}>{label}</h4>
          <PieceList
            label={label}
            pieces={pieces}
            tileList={tileList}
            className={stats["chips"]}
            pieceClassName={stats["piece"]}
          />
        </div>
      ))}
    </>
  );
}
