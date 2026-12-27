import type { ReactElement, ReactNode } from "react";
import type { GameChoices } from "./GameChoices";
import styles from "./GameScreen.module.css";
import { ScoutingSteps } from "./ScoutingSteps";
import { TileChoiceCard } from "./TileChoiceCard";
import { useScreenScale } from "./useScreenScale";

type Props = {
  readonly choices: Pick<
    GameChoices,
    "scouting" | "tileChoosing" | "isChoosingForAction" | "cancelScout" | "chooseTileFor"
  >;
  readonly children: ReactNode;
};

export function GameHud({ choices, children }: Props): ReactElement {
  const { scouting, tileChoosing, isChoosingForAction, cancelScout, chooseTileFor } = choices;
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
        <TileChoiceCard
          tileChoosing={tileChoosing}
          onCancel={
            isChoosingForAction
              ? () => {
                  chooseTileFor(null);
                }
              : null
          }
        />
      ) : (
        <ScoutingSteps scouting={scouting} tileChoosing={tileChoosing} onCancel={cancelScout} />
      )}
      {children}
    </div>
  );
}
