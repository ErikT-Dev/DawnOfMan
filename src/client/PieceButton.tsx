import type { ReactElement } from "react";
import type { HexKey } from "../shared/HexKey";
import type { TileList } from "./TileList";

type Props = {
  readonly at: HexKey;
  readonly text: string;
  readonly tileList: TileList;
  readonly className: string | undefined;
};

export function PieceButton({ at, text, tileList, className }: Props): ReactElement {
  const { selected, onPoint, onSelect } = tileList;
  function lightUp(): void {
    onPoint(at);
  }
  function goDark(): void {
    onPoint(null);
  }
  return (
    <button
      type="button"
      className={className}
      aria-pressed={at === selected}
      onMouseEnter={lightUp}
      onMouseLeave={goDark}
      onFocus={lightUp}
      onBlur={goDark}
      onClick={() => {
        onSelect(at);
      }}
    >
      {text}
    </button>
  );
}
