import type { ReactElement } from "react";
import { EVENT_SPOT_NAMES } from "../shared/EVENT_SPOT_NAMES";
import type { PlayerView } from "../shared/PlayerView";
import { EventSpotCard } from "./EventSpotCard";
import styles from "./GameScreen.module.css";
import { playerName } from "./playerName";

type Props = {
  readonly view: PlayerView;
  readonly players: ReadonlyArray<string>;
};

export function TurnBar({ view, players }: Props): ReactElement {
  const turnText =
    view.turn === view.seat ? "Your turn" : `${playerName(players, view.turn)}'s turn`;
  return (
    <header className={styles["topBar"]}>
      <div className={styles["turnStatus"]}>
        <div className={styles["roundLine"]}>
          <h2 className={styles["round"]}>Round {view.round}</h2>
          <p className={styles["season"]}>{view.season === "summer" ? "Summer" : "Winter"}</p>
        </div>
        <p className={styles["turn"]}>{turnText}</p>
      </div>
      <ol className={styles["events"]} aria-label="Event spots">
        {EVENT_SPOT_NAMES.map((spot, index) => {
          const card = view.events[index];
          return card === undefined ? null : <EventSpotCard key={spot} spot={spot} card={card} />;
        })}
      </ol>
      <div className={styles["clock"]} />
    </header>
  );
}
