import type { ReactElement } from "react";
import type { PlayerView } from "../shared/PlayerView";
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
      <h2 className={styles["round"]}>Round {view.round}</h2>
      <p className={styles["turn"]}>{view.season === "summer" ? "Summer" : "Winter"}</p>
      <p className={styles["turn"]}>{turnText}</p>
      <ol className={styles["events"]} aria-label="Event spots">
        {view.events.map((event, index) => (
          <li key={`${String(index)}-${event}`} className={styles["card"]}>
            {event}
          </li>
        ))}
      </ol>
    </header>
  );
}
