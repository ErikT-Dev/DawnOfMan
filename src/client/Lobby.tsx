import { useState, type ReactElement, type ReactNode } from "react";
import type { OnlinePlayerView } from "../shared/OnlinePlayerView";
import type { PublicRoomView } from "../shared/PublicRoomView";
import type { SiteView } from "../shared/SiteView";
import { AccountLinks } from "./AccountLinks";
import { CreateRoomForm } from "./CreateRoomForm";
import { JoinRoomForm } from "./JoinRoomForm";
import styles from "./Lobby.module.css";
import { LobbyPlayer } from "./LobbyPlayer";
import type { NewRoom } from "./NewRoom";
import { PlayersOnlineList } from "./PlayersOnlineList";
import { PublicRoomList } from "./PublicRoomList";
import { RULES_PAGE_PATH } from "./RULES_PAGE_PATH";
import site from "./site.module.css";

type Props = {
  readonly view: SiteView | null;
  readonly suggestedUsername: string;
  readonly playersOnline: ReadonlyArray<OnlinePlayerView> | null;
  readonly publicRooms: ReadonlyArray<PublicRoomView> | null;
  readonly savedGames: ReactNode;
  readonly isSending: boolean;
  readonly onCreateRoom: (username: string, newRoom: NewRoom) => void;
  readonly onJoinRoom: (username: string, code: string) => void;
};

export function Lobby({
  view,
  suggestedUsername,
  playersOnline,
  publicRooms,
  savedGames,
  isSending,
  onCreateRoom,
  onJoinRoom,
}: Props): ReactElement {
  const [chosenUsername, setChosenUsername] = useState<string | null>(null);
  const usernameInField = chosenUsername ?? suggestedUsername;
  const usernameToSend = view?.username ?? usernameInField;
  function joinRoom(code: string): void {
    onJoinRoom(usernameToSend, code);
  }
  return (
    <div className={styles["lobby"]}>
      <section
        className={`${site["panel"] ?? ""} ${styles["main"] ?? ""}`}
        aria-labelledby="lobby-heading"
      >
        <div className={site["header"]}>
          <h2 id="lobby-heading" className={site["title"]}>
            Lobby
          </h2>
          <LobbyPlayer
            view={view}
            usernameInField={usernameInField}
            onChooseUsername={setChosenUsername}
          />
          <nav className={styles["links"]} aria-label="Site">
            <AccountLinks view={view} />
            <a className={site["link"]} href={RULES_PAGE_PATH} target="_blank" rel="noreferrer">
              Rules
            </a>
          </nav>
        </div>
        <div className={styles["columns"]}>
          <div className={styles["forms"]}>
            <CreateRoomForm
              isSending={isSending}
              onCreateRoom={(newRoom) => {
                onCreateRoom(usernameToSend, newRoom);
              }}
            />
            <JoinRoomForm isSending={isSending} onJoinRoom={joinRoom} />
          </div>
          <div className={styles["rooms"]}>
            {savedGames}
            <PublicRoomList rooms={publicRooms} isSending={isSending} onJoinRoom={joinRoom} />
          </div>
        </div>
      </section>
      <PlayersOnlineList players={playersOnline} />
    </div>
  );
}
