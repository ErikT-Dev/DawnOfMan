import type { ReactElement } from "react";
import type { PlayerView } from "../../shared/PlayerView";
import type { HexBoard } from "./HexBoard";
import { hexBoardText } from "./hexBoardText";
import styles from "./MapBoardList.module.css";

type Props = {
  readonly view: PlayerView;
  readonly boards: ReadonlyArray<HexBoard>;
};

export function MapBoardList({ view, boards }: Props): ReactElement {
  return (
    <ul className={styles["list"]} aria-label="Boards on the map">
      {boards.map((board) => (
        <li key={board.at}>{hexBoardText(view, board)}</li>
      ))}
    </ul>
  );
}
