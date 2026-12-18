import type { ReactElement } from "react";
import { PLAYER_COLOURS } from "../shared/PLAYER_COLOURS";
import type { PlayerView } from "../shared/PlayerView";
import type { Seat } from "../shared/Seat";
import styles from "./GameScreen.module.css";
import { playerColourToken } from "./playerColourToken";
import { playerName } from "./playerName";

type Props = {
  readonly view: PlayerView;
  readonly players: ReadonlyArray<string>;
  readonly shownSeat: Seat;
  readonly onShowBoard: (seat: Seat) => void;
};

export function TribesList({ view, players, shownSeat, onShowBoard }: Props): ReactElement {
  return (
    <ol className={styles["tribes"]} aria-label="Tribes">
      {view.tribes.map(({ seat, influenceCount, strength, victoryPoints, endPoints, age }) => (
        <li key={seat} className={styles["tribe"]}>
          <span
            className={styles["swatch"]}
            style={{ background: `var(${playerColourToken(seat)})` }}
            aria-hidden="true"
          />
          <button
            type="button"
            className={styles["choice"]}
            aria-pressed={seat === shownSeat}
            onClick={() => {
              onShowBoard(seat);
            }}
          >
            {playerName(players, seat)}
            {seat === view.seat ? " (you)" : ""}, {PLAYER_COLOURS[seat]}
          </button>
          <span className={styles["tribeCounts"]}>
            Influence {influenceCount}, Strength {strength}, {victoryPoints} victory points and{" "}
            {endPoints} end points, age {age}
          </span>
        </li>
      ))}
    </ol>
  );
}
