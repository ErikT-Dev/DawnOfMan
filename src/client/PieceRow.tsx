import type { ReactElement } from "react";
import type { HexKey } from "../shared/HexKey";
import styles from "./GameScreen.module.css";
import { PieceList } from "./PieceList";
import type { TileList } from "./TileList";

type Props = {
  readonly label: string;
  readonly pieces: ReadonlyArray<{ readonly at: HexKey; readonly text: string }>;
  readonly tileList: TileList;
};

export function PieceRow({ label, pieces, tileList }: Props): ReactElement | null {
  if (pieces.length === 0) {
    return null;
  }
  return (
    <div className={styles["pieceRow"]}>
      <h3 className={styles["panelHeading"]}>{label}</h3>
      <PieceList
        label={label}
        pieces={pieces}
        tileList={tileList}
        className={styles["choices"]}
        pieceClassName={styles["pieceChoice"]}
      />
    </div>
  );
}
