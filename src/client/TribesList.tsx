import type { ReactElement } from "react";
import type { PlayerView } from "../shared/PlayerView";
import type { Seat } from "../shared/Seat";
import styles from "./GameScreen.module.css";
import { TribeCard } from "./TribeCard";

type Props = {
  readonly view: PlayerView;
  readonly players: ReadonlyArray<string>;
  readonly shownSeat: Seat;
  readonly onShowBoard: (seat: Seat) => void;
};

export function TribesList({ view, players, shownSeat, onShowBoard }: Props): ReactElement {
  return (
    <ol className={styles["tribes"]} aria-label="Tribes">
      {view.tribes.map((tribe) => (
        <TribeCard
          key={tribe.seat}
          tribe={tribe}
          players={players}
          isOwn={tribe.seat === view.seat}
          isPlaying={tribe.seat === view.turn}
          isShown={tribe.seat === shownSeat}
          onShowBoard={onShowBoard}
        />
      ))}
    </ol>
  );
}
