import type { ReactElement } from "react";
import type { PlayerView } from "../shared/PlayerView";
import type { GameChoices } from "./GameChoices";
import styles from "./GameScreen.module.css";
import type { GameWindow } from "./GameWindow";
import { isStillPlaying } from "./isStillPlaying";
import { TurnControls } from "./TurnControls";

type Props = {
  readonly view: PlayerView;
  readonly players: ReadonlyArray<string>;
  readonly choices: GameChoices;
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
  const canEndTurn =
    isPlaying && view.waitingChoice?.by !== view.seat && choices.scoutPlan === null;
  return (
    <section className={styles["bottomBar"]} aria-label="Selected unit and turn">
      <div className={styles["barActions"]}>
        {isPlaying ? (
          <TurnControls
            view={view}
            players={players}
            choices={choices}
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
      {canEndTurn ? (
        <button
          type="button"
          className={styles["endTurn"]}
          onClick={() => {
            choices.send({ type: "end_turn" });
          }}
        >
          End turn
        </button>
      ) : null}
    </section>
  );
}
