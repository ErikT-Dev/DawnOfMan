import type { ReactElement } from "react";
import type { PlayerView } from "../shared/PlayerView";
import { ActionButton } from "./ActionButton";
import type { GameChoices } from "./GameChoices";
import styles from "./GameScreen.module.css";
import type { GameStore } from "./GameStore";
import type { GameStoreState } from "./GameStoreState";
import type { GameWindow } from "./GameWindow";
import { isStillPlaying } from "./isStillPlaying";
import { tribeOrderOf } from "./tribeOrderOf";
import { TurnControls } from "./TurnControls";
import { whyNotText } from "./whyNotText";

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

function holdingPlacesText(view: PlayerView): string {
  const tribe = view.tribes.find((candidate) => candidate.seat === view.seat);
  return tribe === undefined ? "" : `${String(tribe.cards.length)}/${String(tribe.holdingPlaces)}`;
}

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
      <button
        type="button"
        className={styles["barButton"]}
        aria-expanded={openWindow === "discoveries"}
        onClick={() => {
          onToggleWindow("discoveries");
        }}
      >
        Discoveries <span className={styles["barCount"]}>{holdingPlacesText(view)}</span>
      </button>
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
        <ActionButton
          whyNot={whyNotText(view.own.actionChecks.endTurn)}
          className={styles["endTurn"]}
          onClick={() => {
            choices.send({ type: "end_turn" });
          }}
        >
          End turn
        </ActionButton>
      ) : null}
    </section>
  );
}
