import type { ReactElement, ReactNode } from "react";
import type { GameIntent } from "../shared/GameIntent";
import type { PlayerIcon } from "../shared/PlayerIcon";
import type { PlayerView } from "../shared/PlayerView";
import type { RoomView } from "../shared/RoomView";
import type { Seat } from "../shared/Seat";
import { EndOfMatch } from "./EndOfMatch";
import styles from "./GameScreen.module.css";
import type { GameRoomSteps } from "./GameRoomSteps";
import type { GameStore } from "./GameStore";
import type { GameWindow } from "./GameWindow";
import type { GameStoreState } from "./GameStoreState";
import { LeaveEndedRoom } from "./LeaveEndedRoom";
import { hasLeftMatch } from "./hasLeftMatch";
import { LeftMatch } from "./LeftMatch";
import { Rematch } from "./Rematch";
import type { TileAction } from "./TileAction";
import type { TileBonusChoice } from "./TileBonusChoice";
import type { TileList } from "./TileList";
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
  readonly steps: GameRoomSteps;
  readonly vote: ReactNode;
  readonly messages: ReactNode;
  readonly matchRecord: ReactNode;
  readonly tileList: TileList;
  readonly tileBonusChoice: TileBonusChoice;
  readonly onSend: (intent: GameIntent) => void;
  readonly onChooseTile: (action: TileAction | null) => void;
  readonly onOpenWindow: (window: GameWindow) => void;
};

export function GameSidePanel(props: Props): ReactElement {
  const { store, view, state, room, players, playerIcons, shownSeat, isWindowOpen } = props;
  const { steps, vote, matchRecord, onSend, onChooseTile, onOpenWindow } = props;
  const messages = isWindowOpen ? null : props.messages;
  return (
    <aside className={styles["panel"]} aria-label="Tribes and actions" tabIndex={0}>
      {isWindowOpen ? null : vote}
      {view.winners === null && hasLeftMatch(view) ? (
        <LeftMatch isSending={steps.isSending} onLeaveRoom={steps.leaveRoom} />
      ) : null}
      {view.winners === null ? null : (
        <EndOfMatch
          view={view}
          winners={view.winners}
          players={players}
          playerIcons={playerIcons}
          hasRecord={matchRecord !== null}
          onOpenRecord={() => {
            onOpenWindow("match_record");
          }}
        >
          {messages}
          {room.state === "ended" ? (
            <>
              {isWindowOpen ? null : <Rematch room={room} store={store} state={state} />}
              <LeaveEndedRoom isLeaving={steps.isSending} onLeave={steps.leaveRoom} />
            </>
          ) : null}
        </EndOfMatch>
      )}
      <TribeBoard
        view={view}
        seat={shownSeat}
        players={players}
        tileList={props.tileList}
        tileBonusChoice={props.tileBonusChoice}
        onSend={onSend}
        onChooseTile={onChooseTile}
        onOpenUpkeep={() => {
          onOpenWindow("upkeep");
        }}
      />
      {view.winners === null ? messages : null}
    </aside>
  );
}
