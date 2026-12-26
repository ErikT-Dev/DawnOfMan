import type { ReactElement, ReactNode } from "react";
import type { GameChoices } from "./GameChoices";
import styles from "./GameScreen.module.css";
import { ScoutingSteps } from "./ScoutingSteps";
import { TileChoiceSentence } from "./TileChoiceSentence";
import { useScreenScale } from "./useScreenScale";

type Props = {
  readonly choices: Pick<GameChoices, "scouting" | "tileChoosing" | "cancelScout">;
  readonly children: ReactNode;
};

export function GameHud({ choices, children }: Props): ReactElement {
  const { scouting, tileChoosing, cancelScout } = choices;
  const scale = useScreenScale();
  return (
    <div
      className={styles["hud"]}
      style={{ zoom: scale }}
      onClickCapture={() => {
        tileChoosing.letGo();
      }}
    >
      {scouting === null ? (
        <TileChoiceSentence tileChoosing={tileChoosing} className={styles["tileSentence"]} />
      ) : (
        <ScoutingSteps scouting={scouting} tileChoosing={tileChoosing} onCancel={cancelScout} />
      )}
      {children}
    </div>
  );
}
