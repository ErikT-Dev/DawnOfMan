import type { ReactElement } from "react";
import { Lobby } from "./Lobby";
import { GameScreen } from "./GameScreen";
import type { GameScreenParts } from "./GameScreenParts";
import type { SiteStore } from "./SiteStore";
import type { SiteStoreState } from "./SiteStoreState";
import styles from "./SiteScreens.module.css";
import { WaitingRoom } from "./WaitingRoom";

type Props = {
  readonly store: SiteStore;
  readonly state: SiteStoreState;
  readonly gameParts: GameScreenParts;
  readonly onReload: () => void;
};

export function SiteScreen({ store, state, gameParts, onReload }: Props): ReactElement {
  const { view, token, suggestedUsername, isOpening, isSending } = state;
  if (isOpening) {
    return <p className={styles["opening"]}>Opening Dawn of Man.</p>;
  }
  if (view?.room?.state === "running" && token !== null) {
    return (
      <GameScreen
        roomCode={view.room.code}
        token={token}
        players={view.room.players}
        parts={gameParts}
        onReload={onReload}
      />
    );
  }
  if (view?.room?.state === "waiting") {
    return (
      <WaitingRoom
        room={view.room}
        username={view.username}
        isSending={isSending}
        onAccept={() => void store.acceptStart()}
      />
    );
  }
  return (
    <Lobby
      username={view?.username ?? null}
      suggestedUsername={suggestedUsername ?? ""}
      isSending={isSending}
      onCreateRoom={(username, size) => void store.createRoom(username, size)}
      onJoinRoom={(username, code) => void store.joinRoom(username, code)}
    />
  );
}
