import type { ReactElement } from "react";
import type { TileChoosing } from "./TileChoosing";

type Props = {
  readonly tileChoosing: TileChoosing;
  readonly className: string | undefined;
};

export function TileChoiceSentence({ tileChoosing, className }: Props): ReactElement | null {
  const { choice, picked } = tileChoosing;
  if (choice === null) {
    return null;
  }
  return (
    <p className={className} role="status" aria-label="Choosing a tile">
      {picked === null
        ? choice.sentence
        : `Click “${picked.action}” on the tile, or choose another glowing tile.`}
    </p>
  );
}
