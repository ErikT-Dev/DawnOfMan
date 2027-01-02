import type { ReactElement } from "react";
import type { PlayerView } from "../shared/PlayerView";
import { DiscoveriesButton } from "./DiscoveriesButton";
import { EndTurnButton } from "./EndTurnButton";
import type { GameChoices } from "./GameChoices";
import styles from "./GameScreen.module.css";
import type { GameStore } from "./GameStore";
import type { GameStoreState } from "./GameStoreState";
import type { GameWindow } from "./GameWindow";
import { isAnswerAwaited } from "./isAnswerAwaited";
import { isStillPlaying } from "./isStillPlaying";
import { tribeOrderOf } from "./tribeOrderOf";
import { TurnControls } from "./TurnControls";
import { UndoButton } from "./UndoButton";

type Props = {
  readonly view: PlayerView;
  readonly players: ReadonlyArray<string>;
  readonly choices: GameChoices;
  readonly store: GameStore;
  readonly state: GameStoreState;
  readonly clockOffsetMs: number;
  readonly openWindow: GameWindow | null;
  readonly onToggleWindow: (window: GameWindow) => void;
};

export function BottomBar(props: Props): ReactElement {
  const { view, players, choices, clockOffsetMs, openWindow, onToggleWindow } = props;
  const isPlaying = isStillPlaying(view);
  return (
    <section className={styles["bottomBar"]} aria-label="Selected unit and turn">
      <div className={styles["barActions"]}>
        {isPlaying ? (
          <TurnControls
            view={view}
            players={players}
            choices={choices}
            tribeOrder={tribeOrderOf(props.store, props.state)}
            clockOffsetMs={clockOffsetMs}
          />
        ) : null}
      </div>
      <DiscoveriesButton
        view={view}
        isOpen={openWindow === "discoveries"}
        onToggle={() => {
          onToggleWindow("discoveries");
        }}
      />
      <div className={styles["barPair"]}>
        <button
          type="button"
          className={styles["barButton"]}
          aria-expanded={openWindow === "traditions"}
          onClick={() => {
            onToggleWindow("traditions");
          }}
        >
          Traditions
        </button>
        {isPlaying ? (
          <UndoButton
            view={view}
            onUndo={() => {
              if (!isAnswerAwaited(props.state)) {
                choices.send({ type: "undo" });
              }
            }}
          />
        ) : null}
      </div>
      {isPlaying ? (
        <EndTurnButton
          view={view}
          onEndTurn={() => {
            choices.send({ type: "end_turn" });
          }}
        />
      ) : null}
    </section>
  );
}
