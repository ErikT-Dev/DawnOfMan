import type { ReactElement } from "react";
import styles from "./GameScreen.module.css";
import type { TileChoosing } from "./TileChoosing";

type Props = {
  readonly tileChoosing: TileChoosing;
};

export function TileChoiceSentence({ tileChoosing }: Props): ReactElement | null {
  const { choice, picked } = tileChoosing;
  if (choice === null) {
    return null;
  }
  return (
    <p className={styles["tileSentence"]} role="status" aria-label="Choosing a tile">
      {picked === null
        ? choice.sentence
        : `Click “${picked.action}” on the tile, or choose another glowing tile.`}
    </p>
  );
}
