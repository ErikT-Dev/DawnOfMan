import type { ReactElement, ReactNode } from "react";
import styles from "./GameScreen.module.css";
import { TileChoiceSentence } from "./TileChoiceSentence";
import type { TileChoosing } from "./TileChoosing";
import { useScreenScale } from "./useScreenScale";

type Props = {
  readonly tileChoosing: TileChoosing;
  readonly children: ReactNode;
};

export function GameHud({ tileChoosing, children }: Props): ReactElement {
  const scale = useScreenScale();
  return (
    <div
      className={styles["hud"]}
      style={{ zoom: scale }}
      onClickCapture={() => {
        tileChoosing.letGo();
      }}
    >
      <TileChoiceSentence tileChoosing={tileChoosing} />
      {children}
    </div>
  );
}
