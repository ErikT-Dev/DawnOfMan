import type { ComponentProps, ReactElement, Ref } from "react";
import type { GameChoices } from "./GameChoices";
import styles from "./GameScreen.module.css";
import { SelectedHexPanel } from "./SelectedHexPanel";
import { TribesPanel } from "./TribesPanel";

type Props = ComponentProps<typeof TribesPanel> & {
  readonly hexAt: GameChoices["selected"];
  readonly hexPictureRef: Ref<HTMLCanvasElement>;
  readonly onSend: GameChoices["send"];
  readonly onChooseTile: GameChoices["chooseTileFor"];
};

export function GameLeftColumn(props: Props): ReactElement {
  const { hexAt, hexPictureRef, onSend, onChooseTile, ...tribes } = props;
  return (
    <div className={styles["leftColumn"]}>
      <TribesPanel {...tribes} />
      {hexAt === null ? null : (
        <SelectedHexPanel
          view={tribes.view}
          at={hexAt}
          players={tribes.players}
          pictureRef={hexPictureRef}
          onSend={onSend}
          onChooseTile={onChooseTile}
        />
      )}
    </div>
  );
}
