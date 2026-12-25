import type { ComponentProps, ReactElement } from "react";
import type { GameChoices } from "./GameChoices";
import styles from "./GameScreen.module.css";
import { SelectedHexPanel } from "./SelectedHexPanel";
import { TribesPanel } from "./TribesPanel";

type Props = ComponentProps<typeof TribesPanel> & {
  readonly hexAt: GameChoices["selected"];
  readonly onSend: GameChoices["send"];
};

export function GameLeftColumn({ hexAt, onSend, ...tribes }: Props): ReactElement {
  return (
    <div className={styles["leftColumn"]}>
      <TribesPanel {...tribes} />
      {hexAt === null ? null : (
        <SelectedHexPanel view={tribes.view} at={hexAt} players={tribes.players} onSend={onSend} />
      )}
    </div>
  );
}
