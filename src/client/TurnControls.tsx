import type { ReactElement } from "react";
import type { PlayerView } from "../shared/PlayerView";
import type { GameChoices } from "./GameChoices";
import styles from "./GameScreen.module.css";
import { UnitControls } from "./UnitControls";
import { WaitingChoiceControls } from "./WaitingChoiceControls";
import { waitingChoiceNotice } from "./waitingChoiceNotice";

type Props = {
  readonly view: PlayerView;
  readonly players: ReadonlyArray<string>;
  readonly choices: GameChoices;
  readonly clockOffsetMs: number;
};

export function TurnControls({ view, players, choices, clockOffsetMs }: Props): ReactElement {
  const choice = view.waitingChoice;
  if (choice?.by === view.seat) {
    return (
      <WaitingChoiceControls
        view={view}
        choice={choice}
        clockOffsetMs={clockOffsetMs}
        onSend={choices.send}
      />
    );
  }
  return (
    <>
      {choice === null ? null : (
        <p className={styles["notice"]}>{waitingChoiceNotice(choice, players)}</p>
      )}
      <UnitControls view={view} choices={choices} />
    </>
  );
}
