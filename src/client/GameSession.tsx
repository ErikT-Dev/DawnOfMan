import { useCallback, useState, type ReactElement } from "react";
import type { PlayerIcon } from "../shared/PlayerIcon";
import type { RoomPlayerView } from "../shared/RoomPlayerView";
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
  readonly players: ReadonlyArray<string>;
  readonly playerIcons: ReadonlyArray<PlayerIcon>;
  readonly chatPlayers: ReadonlyArray<RoomPlayerView>;
  readonly parts: GameScreenParts;
  readonly onReload: () => void;
};

export function GameSession({ store, chatPlayers, onReload, ...game }: Props): ReactElement {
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
      isChatOpen={isChatOpen}
      chat={
        <GameChat
          chat={store.chat}
          players={chatPlayers}
          isOpen={isChatOpen}
          onOpen={openChat}
          onClose={closeChat}
        />
      }
      {...game}
    />
  );
}
