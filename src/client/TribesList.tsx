import type { ReactElement } from "react";
import type { PlayerView } from "../shared/PlayerView";
import styles from "./GameScreen.module.css";
import { PLAYER_COLOURS } from "../shared/PLAYER_COLOURS";
import { playerColourToken } from "./playerColourToken";
import { playerName } from "./playerName";

type Props = {
  readonly view: PlayerView;
  readonly players: ReadonlyArray<string>;
};

export function TribesList({ view, players }: Props): ReactElement {
  return (
    <ol className={styles["tribes"]} aria-label="Turn order">
      {view.tribes.map(({ seat, action }) => (
        <li key={seat} className={styles["tribe"]}>
          <span
            className={styles["swatch"]}
            style={{ background: `var(${playerColourToken(seat)})` }}
            aria-hidden="true"
          />
          <span>
            {playerName(players, seat)}
            {seat === view.seat ? " (you)" : ""}, {PLAYER_COLOURS[seat]}
          </span>
          <span className={styles["action"]}>Action {action}</span>
        </li>
      ))}
    </ol>
  );
}
