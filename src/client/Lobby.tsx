import { useState, type ReactElement } from "react";
import type { RoomSize } from "../shared/RoomSize";
import { CreateRoomForm } from "./CreateRoomForm";
import { GameIcon } from "./icons/GameIcon";
import { JoinRoomForm } from "./JoinRoomForm";
import styles from "./Lobby.module.css";
import { RULES_PAGE_PATH } from "./RULES_PAGE_PATH";
import site from "./site.module.css";

type Props = {
  readonly username: string | null;
  readonly suggestedUsername: string;
  readonly isSending: boolean;
  readonly onCreateRoom: (username: string, size: RoomSize) => void;
  readonly onJoinRoom: (username: string, code: string) => void;
};

const USERNAME_MAX_LENGTH = 20;

export function Lobby({
  username,
  suggestedUsername,
  isSending,
  onCreateRoom,
  onJoinRoom,
}: Props): ReactElement {
  const [chosenUsername, setChosenUsername] = useState<string | null>(null);
  const usernameInField = chosenUsername ?? suggestedUsername;
  const usernameToSend = username ?? usernameInField;
  return (
    <section className={site["panel"]} aria-labelledby="lobby-heading">
      <div className={site["header"]}>
        <h2 id="lobby-heading" className={site["title"]}>
          Lobby
        </h2>
        <a className={site["link"]} href={RULES_PAGE_PATH} target="_blank" rel="noreferrer">
          Rules
        </a>
      </div>
      {username === null ? (
        <label className={`${site["field"] ?? ""} ${styles["usernameField"] ?? ""}`}>
          <span className={site["label"]}>Username</span>
          <input
            className={site["input"]}
            value={usernameInField}
            maxLength={USERNAME_MAX_LENGTH}
            autoComplete="nickname"
            onChange={(event) => {
              setChosenUsername(event.target.value);
            }}
          />
        </label>
      ) : (
        <p className={`${site["text"] ?? ""} ${styles["identity"] ?? ""}`}>
          <GameIcon name="Human" label={null} tone="current" />
          <span>
            Playing as <strong className={styles["username"]}>{username}</strong>
          </span>
        </p>
      )}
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
