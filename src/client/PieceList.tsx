import type { ReactElement } from "react";
import type { HexKey } from "../shared/HexKey";
import { PieceButton } from "./PieceButton";
import type { TileList } from "./TileList";

type Props = {
  readonly label: string;
  readonly pieces: ReadonlyArray<{ readonly at: HexKey; readonly text: string }>;
  readonly tileList: TileList;
  readonly className: string | undefined;
  readonly pieceClassName: string | undefined;
};

export function PieceList(props: Props): ReactElement {
  const { label, pieces, tileList, className, pieceClassName } = props;
  return (
    <ul className={className} aria-label={label}>
      {pieces.map(({ at, text }) => (
        <li key={at}>
          <PieceButton at={at} text={text} tileList={tileList} className={pieceClassName} />
        </li>
      ))}
    </ul>
  );
}
