import type { ReactElement } from "react";
import type { PlayerView } from "../shared/PlayerView";
import type { Seat } from "../shared/Seat";
import styles from "./GameScreen.module.css";
import { TribeCard } from "./TribeCard";

type Props = {
  readonly view: PlayerView;
  readonly players: ReadonlyArray<string>;
  readonly shownSeat: Seat;
  readonly clockOffsetMs: number;
  readonly onShowBoard: (seat: Seat) => void;
};

export function TribesList(props: Props): ReactElement {
  const { view, players, shownSeat, clockOffsetMs, onShowBoard } = props;
  return (
    <ol className={styles["tribes"]} aria-label="Tribes">
      {view.tribes.map((tribe) => (
        <TribeCard
          key={tribe.seat}
          tribe={tribe}
          players={players}
          clock={view.clock}
          clockOffsetMs={clockOffsetMs}
          isOwn={tribe.seat === view.seat}
          isPlaying={tribe.seat === view.turn}
          isShown={tribe.seat === shownSeat}
          onShowBoard={onShowBoard}
        />
      ))}
    </ol>
  );
}
