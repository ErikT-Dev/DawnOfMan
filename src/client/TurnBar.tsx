import type { ReactElement } from "react";
import { EVENT_SPOT_NAMES } from "../shared/EVENT_SPOT_NAMES";
import type { PlayerView } from "../shared/PlayerView";
import { EventSpotCard } from "./EventSpotCard";
import styles from "./GameScreen.module.css";
import type { GameWindow } from "./GameWindow";
import { playerName } from "./playerName";
import { TurnClock } from "./TurnClock";

type Props = {
  readonly view: PlayerView;
  readonly players: ReadonlyArray<string>;
  readonly clockOffsetMs: number;
  readonly openWindow: GameWindow | null;
  readonly onToggleWindow: (window: GameWindow) => void;
};

function turnText({ winners, turn, seat }: PlayerView, players: ReadonlyArray<string>): string {
  if (winners !== null) {
    return "The match is over";
  }
  return turn === seat ? "Your turn" : `${playerName(players, turn)}'s turn`;
}

export function TurnBar(props: Props): ReactElement {
  const { view, players, clockOffsetMs, openWindow, onToggleWindow } = props;
  return (
    <header className={styles["topBar"]}>
      <div className={styles["turnStatus"]}>
        <div className={styles["roundLine"]}>
          <h2 className={styles["round"]}>Round {view.round}</h2>
          <p className={styles["season"]}>{view.season === "summer" ? "Summer" : "Winter"}</p>
        </div>
        <p className={styles["turn"]}>{turnText(view, players)}</p>
      </div>
      <ol className={styles["events"]} aria-label="Event spots">
        {EVENT_SPOT_NAMES.map((spot, index) => {
          const card = view.events[index];
          return card === undefined ? null : (
            <EventSpotCard
              key={spot}
              spot={spot}
              card={card}
              isOpen={openWindow === spot}
              onOpen={() => {
                onToggleWindow(spot);
              }}
            />
          );
        })}
      </ol>
      <div className={styles["clock"]}>
        <TurnClock view={view} clockOffsetMs={clockOffsetMs} />
        <button
          type="button"
          className={styles["barButton"]}
          aria-haspopup="dialog"
          aria-expanded={openWindow === "menu"}
          onClick={() => {
            onToggleWindow("menu");
          }}
        >
          Menu
        </button>
      </div>
    </header>
  );
}
