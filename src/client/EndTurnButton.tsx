import { useId, type ReactElement } from "react";
import type { PlayerView } from "../shared/PlayerView";
import { ActionButton } from "./ActionButton";
import styles from "./GameScreen.module.css";
import { isTurnDone } from "./isTurnDone";
import { whyNotText } from "./whyNotText";

type Props = {
  readonly view: PlayerView;
  readonly onEndTurn: () => void;
};

export function EndTurnButton({ view, onEndTurn }: Props): ReactElement {
  const doneId = useId();
  const isDone = isTurnDone(view);
  return (
    <>
      <ActionButton
        whyNot={whyNotText(view.own.actionChecks.endTurn)}
        className={styles[isDone ? "endTurnWhenDone" : "endTurn"]}
        {...(isDone ? { explainedBy: doneId } : {})}
        onClick={onEndTurn}
      >
        End turn
      </ActionButton>
      {isDone ? (
        <span id={doneId} hidden>
          All your units are tapped and you have no Idea left.
        </span>
      ) : null}
    </>
  );
}
