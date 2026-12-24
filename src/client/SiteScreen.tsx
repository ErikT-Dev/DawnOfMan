import type { ReactElement } from "react";
import { AccountLinks } from "./AccountLinks";
import { Lobby } from "./Lobby";
import { GameScreen } from "./GameScreen";
import type { GameScreenParts } from "./GameScreenParts";
import type { GameStore } from "./GameStore";
import { PausedRoom } from "./PausedRoom";
import { RoomConnectionNotice } from "./RoomConnectionNotice";
import type { SiteStore } from "./SiteStore";
import type { SiteStoreState } from "./SiteStoreState";
import styles from "./SiteScreens.module.css";
import { WaitingRoom } from "./WaitingRoom";

type Props = {
  readonly store: SiteStore;
  readonly state: SiteStoreState;
  readonly gameStore: GameStore | null;
  readonly gameParts: GameScreenParts;
  readonly onReload: () => void;
};

export function SiteScreen(props: Props): ReactElement {
  const { store, state, gameStore, gameParts, onReload } = props;
  const { view, suggestedUsername, playersOnline, publicRooms, roomPause, isOpening, isSending } =
    state;
  if (isOpening) {
    return <p className={styles["opening"]}>Opening Dawn of Man.</p>;
  }
  if (roomPause !== null) {
    return <PausedRoom pause={roomPause} onReopen={() => void store.reopenRoom()} />;
  }
  if (view?.room?.state === "running") {
    return (
      <GameScreen
        store={gameStore}
        isGuest={!view.isRegistered}
        players={view.room.players.map(({ username }) => username)}
        playerIcons={view.room.players.map(({ icon }) => icon)}
        parts={gameParts}
        onReload={onReload}
      />
    );
  }
  if (view?.room?.state === "waiting") {
    return (
      <>
        {gameStore === null ? null : <RoomConnectionNotice store={gameStore} onReload={onReload} />}
        <WaitingRoom
          room={view.room}
          accountLinks={<AccountLinks view={view} />}
          isSending={isSending}
          onAccept={() => void store.acceptStart()}
        />
      </>
    );
  }
  return (
    <Lobby
      view={view}
      suggestedUsername={suggestedUsername ?? ""}
      playersOnline={playersOnline}
      publicRooms={publicRooms}
      isSending={isSending}
      onCreateRoom={(username, size) => void store.createRoom(username, size)}
      onJoinRoom={(username, code) => void store.joinRoom(username, code)}
    />
  );
}
