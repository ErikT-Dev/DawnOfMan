import type { ReactElement } from "react";
import { Lobby } from "./Lobby";
import type { RoomSteps } from "./RoomSteps";
import { SavedGameList } from "./SavedGameList";
import type { SiteStore } from "./SiteStore";
import type { SiteStoreState } from "./SiteStoreState";

type Props = {
  readonly store: SiteStore;
  readonly state: SiteStoreState;
  readonly steps: RoomSteps;
};

export function SiteLobby({ store, state, steps }: Props): ReactElement {
  const { view, suggestedUsername, playersOnline, publicRooms, isSending, rejection } = state;
  return (
    <Lobby
      view={view}
      suggestedUsername={suggestedUsername ?? ""}
      playersOnline={playersOnline}
      publicRooms={publicRooms}
      savedGames={
        <SavedGameList
          games={view?.savedGames ?? []}
          isLeavingOffered={rejection === "too_many_unfinished_matches"}
          isSending={isSending}
          onContinue={(code) => void steps.continueGame(code)}
          onLeave={(code) => void steps.leaveMatch(code)}
        />
      }
      isSending={isSending}
      onCreateRoom={(username, newRoom) => void store.createRoom(username, newRoom)}
      onJoinRoom={(username, code) => void store.joinRoom(username, code)}
    />
  );
}
