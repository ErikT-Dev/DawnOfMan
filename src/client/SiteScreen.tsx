import type { ReactElement } from "react";
import { Lobby } from "./Lobby";
import { MatchStarted } from "./MatchStarted";
import type { SiteStore } from "./SiteStore";
import type { SiteStoreState } from "./SiteStoreState";
import styles from "./SiteScreens.module.css";
import { WaitingRoom } from "./WaitingRoom";

type Props = {
  readonly store: SiteStore;
  readonly state: SiteStoreState;
};

export function SiteScreen({ store, state }: Props): ReactElement {
  const { view, isOpening, isSending } = state;
  if (isOpening) {
    return <p className={styles["opening"]}>Opening Dawn of Man.</p>;
  }
  if (view?.room?.state === "running") {
    return <MatchStarted room={view.room} />;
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
      isSending={isSending}
      onCreateRoom={(username) => void store.createRoom(username)}
      onJoinRoom={(username, code) => void store.joinRoom(username, code)}
    />
  );
}
