import type { ReactElement } from "react";
import type { PlayerView } from "../shared/PlayerView";
import type { PublicRoomPlayerView } from "../shared/PublicRoomPlayerView";
import type { Seat } from "../shared/Seat";
import styles from "./GameScreen.module.css";
import { TribeCard } from "./TribeCard";
import { tribeStatusOf } from "./tribeStatusOf";

type Props = {
  readonly view: PlayerView;
  readonly players: ReadonlyArray<string>;
  readonly matchPlayers: ReadonlyArray<PublicRoomPlayerView>;
  readonly shownSeat: Seat;
  readonly clockOffsetMs: number;
  readonly onShowBoard: (seat: Seat) => void;
};

export function TribesList(props: Props): ReactElement {
  const { view, players, matchPlayers, shownSeat, clockOffsetMs, onShowBoard } = props;
  return (
    <ol className={styles["tribes"]} aria-label="Tribes">
      {view.tribes.map((tribe) => (
        <TribeCard
          key={tribe.seat}
          tribe={tribe}
          players={players}
          matchPlayer={matchPlayers[tribe.seat - 1] ?? null}
          hasTurn={view.winners === null && tribe.seat === view.turn}
          takenBackCount={view.takenBackCount}
          isMatchOver={view.winners !== null}
          clock={view.clock}
          clockOffsetMs={clockOffsetMs}
          isOwn={tribe.seat === view.seat}
          status={tribeStatusOf(view, tribe)}
          isShown={tribe.seat === shownSeat}
          onShowBoard={onShowBoard}
        />
      ))}
    </ol>
  );
}
