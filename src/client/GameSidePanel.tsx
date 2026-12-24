import type { ReactElement, ReactNode } from "react";
import type { GameIntent } from "../shared/GameIntent";
import type { PlayerIcon } from "../shared/PlayerIcon";
import type { PlayerView } from "../shared/PlayerView";
import type { RoomView } from "../shared/RoomView";
import type { Seat } from "../shared/Seat";
import { EndOfMatch } from "./EndOfMatch";
import styles from "./GameScreen.module.css";
import type { GameStore } from "./GameStore";
import type { GameStoreState } from "./GameStoreState";
import { LeaveEndedRoom } from "./LeaveEndedRoom";
import { Rematch } from "./Rematch";
import { TribeBoard } from "./TribeBoard";

type Props = {
  readonly store: GameStore;
  readonly view: PlayerView;
  readonly state: GameStoreState;
  readonly room: RoomView;
  readonly players: ReadonlyArray<string>;
  readonly playerIcons: ReadonlyArray<PlayerIcon>;
  readonly shownSeat: Seat;
  readonly isWindowOpen: boolean;
  readonly isLeaving: boolean;
  readonly messages: ReactNode;
  readonly onSend: (intent: GameIntent) => void;
  readonly onLeave: () => void;
};

export function GameSidePanel(props: Props): ReactElement {
  const { store, view, state, room, players, playerIcons, shownSeat, isWindowOpen } = props;
  const { isLeaving, onSend, onLeave } = props;
  const messages = isWindowOpen ? null : props.messages;
  return (
    <aside className={styles["panel"]} aria-label="Tribes and actions" tabIndex={0}>
      {view.winners === null ? null : (
        <EndOfMatch
          winners={view.winners}
          players={players}
          playerIcons={playerIcons}
          ownSeat={view.seat}
        >
          {messages}
          {room.state === "ended" ? (
            <>
              {isWindowOpen ? null : <Rematch room={room} store={store} state={state} />}
              <LeaveEndedRoom isLeaving={isLeaving} onLeave={onLeave} />
            </>
          ) : null}
        </EndOfMatch>
      )}
      <TribeBoard view={view} seat={shownSeat} players={players} onSend={onSend} />
      {view.winners === null ? messages : null}
    </aside>
  );
}
