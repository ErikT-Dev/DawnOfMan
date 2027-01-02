import type { ReactElement } from "react";
import type { PlayerView } from "../shared/PlayerView";
import { ActionButton } from "./ActionButton";
import styles from "./GameScreen.module.css";
import { whyNotText } from "./whyNotText";

type Props = {
  readonly view: PlayerView;
  readonly onUndo: () => void;
};

export function UndoButton({ view, onUndo }: Props): ReactElement {
  return (
    <ActionButton
      whyNot={whyNotText(view.own.actionChecks.undo)}
      className={styles["barButton"]}
      onClick={onUndo}
    >
      Undo
    </ActionButton>
  );
}
