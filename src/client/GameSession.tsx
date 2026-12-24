import { useCallback, useState, type ReactElement } from "react";
import type { RoomView } from "../shared/RoomView";
import { connectionNoticeText } from "./connectionNoticeText";
import { GameBoard } from "./GameBoard";
import styles from "./GameScreen.module.css";
import type { GameScreenParts } from "./GameScreenParts";
import type { GameStore } from "./GameStore";
import { GameChat } from "./GameChat";
import { ReloadRequest } from "./ReloadRequest";
import { useGameStoreState } from "./useGameStoreState";

type Props = {
  readonly store: GameStore;
  readonly isGuest: boolean;
  readonly room: RoomView;
  readonly isLeaving: boolean;
  readonly parts: GameScreenParts;
  readonly onLeave: () => void;
  readonly onReload: () => void;
};

export function GameSession({ store, room, onReload, ...game }: Props): ReactElement {
  const state = useGameStoreState(store);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const openChat = useCallback(() => {
    setIsChatOpen(true);
  }, []);
  const closeChat = useCallback(() => {
    setIsChatOpen(false);
  }, []);
  if (state.connection === "outdated") {
    return <ReloadRequest onReload={onReload} />;
  }
  if (state.view === null) {
    return <p className={styles["notice"]}>{connectionNoticeText(state.connection)}</p>;
  }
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
