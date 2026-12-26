import type { ReactElement } from "react";
import controls from "./controls.module.css";
import styles from "./GameScreen.module.css";
import { TileChoiceSentence } from "./TileChoiceSentence";
import type { TileChoosing } from "./TileChoosing";

type Props = {
  readonly tileChoosing: TileChoosing;
  readonly onCancel: (() => void) | null;
};

export function TileChoiceCard({ tileChoosing, onCancel }: Props): ReactElement | null {
  if (tileChoosing.choice === null) {
    return null;
  }
  return (
    <div className={styles["tileSentence"]}>
      <TileChoiceSentence tileChoosing={tileChoosing} className={undefined} />
      {onCancel === null ? null : (
        <button type="button" className={controls["button"]} onClick={onCancel}>
          Cancel
        </button>
      )}
    </div>
  );
}
