import { useState, type ReactElement } from "react";
import type { RoomSize } from "../shared/RoomSize";
import type { SiteView } from "../shared/SiteView";
import { AccountLinks } from "./AccountLinks";
import { CreateRoomForm } from "./CreateRoomForm";
import { JoinRoomForm } from "./JoinRoomForm";
import styles from "./Lobby.module.css";
import { LobbyPlayer } from "./LobbyPlayer";
import { RULES_PAGE_PATH } from "./RULES_PAGE_PATH";
import site from "./site.module.css";

type Props = {
  readonly view: SiteView | null;
  readonly suggestedUsername: string;
  readonly isSending: boolean;
  readonly onCreateRoom: (username: string, size: RoomSize) => void;
  readonly onJoinRoom: (username: string, code: string) => void;
};

export function Lobby({
  view,
  suggestedUsername,
  isSending,
  onCreateRoom,
  onJoinRoom,
}: Props): ReactElement {
  const [chosenUsername, setChosenUsername] = useState<string | null>(null);
  const username = view?.username ?? null;
  const usernameInField = chosenUsername ?? suggestedUsername;
  const usernameToSend = username ?? usernameInField;
  return (
    <section className={site["panel"]} aria-labelledby="lobby-heading">
      <div className={site["header"]}>
        <h2 id="lobby-heading" className={site["title"]}>
          Lobby
        </h2>
        <nav className={styles["links"]} aria-label="Site">
          <AccountLinks view={view} />
          <a className={site["link"]} href={RULES_PAGE_PATH} target="_blank" rel="noreferrer">
            Rules
          </a>
        </nav>
      </div>
      <LobbyPlayer
        username={username}
        usernameInField={usernameInField}
        onChooseUsername={setChosenUsername}
      />
      <div className={styles["choices"]}>
        <CreateRoomForm
          isSending={isSending}
          onCreateRoom={(size) => {
            onCreateRoom(usernameToSend, size);
          }}
        />
        <JoinRoomForm
          isSending={isSending}
          onJoinRoom={(code) => {
            onJoinRoom(usernameToSend, code);
          }}
        />
      </div>
    </section>
  );
}
