import { useCallback, useState, type ReactElement, type ReactNode } from "react";
import type { RoomView } from "../shared/RoomView";
import { connectionNoticeText } from "./connectionNoticeText";
import { GameBoard } from "./GameBoard";
import styles from "./GameScreen.module.css";
import type { GameRoomSteps } from "./GameRoomSteps";
import type { GameScreenParts } from "./GameScreenParts";
import type { GameStore } from "./GameStore";
import { GameChat } from "./GameChat";
import { hasLeftMatch } from "./hasLeftMatch";
import { ReloadRequest } from "./ReloadRequest";
import { useGameStoreState } from "./useGameStoreState";

type Props = {
  readonly store: GameStore;
  readonly isGuest: boolean;
  readonly room: RoomView;
  readonly steps: GameRoomSteps;
  readonly parts: GameScreenParts;
  readonly matchRecord: ReactNode;
  readonly onReload: () => void;
};

export function GameSession({ store, room, onReload, ...game }: Props): ReactElement {
  const state = useGameStoreState(store);
  const [wasChatOpened, setWasChatOpened] = useState<boolean | null>(null);
  const openChat = useCallback(() => {
    setWasChatOpened(true);
  }, []);
  const closeChat = useCallback(() => {
    setWasChatOpened(false);
  }, []);
  if (state.connection === "outdated") {
    return <ReloadRequest onReload={onReload} />;
  }
  if (state.view === null) {
    return <p className={styles["notice"]}>{connectionNoticeText(state.connection)}</p>;
  }
  const isChatOpen = wasChatOpened ?? hasLeftMatch(state.view);
  return (
    <GameBoard
      key={state.matchNumber}
      store={store}
      view={state.view}
      state={state}
      room={room}
      players={room.matchPlayers.map(({ username }) => username)}
      playerIcons={room.matchPlayers.map(({ icon }) => icon)}
      isChatOpen={isChatOpen}
      onCloseChat={closeChat}
      chat={
        <GameChat
          chat={store.chat}
          players={room.players}
          isOpen={isChatOpen}
          onOpen={openChat}
          onClose={closeChat}
        />
      }
      {...game}
    />
  );
}
