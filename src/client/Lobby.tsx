import { useState, type ReactElement } from "react";
import type { RoomSize } from "../shared/RoomSize";
import controls from "./controls.module.css";
import { CreateRoomForm } from "./CreateRoomForm";
import { JoinRoomForm } from "./JoinRoomForm";
import styles from "./Lobby.module.css";

type Props = {
  readonly username: string | null;
  readonly isSending: boolean;
  readonly onCreateRoom: (username: string, size: RoomSize) => void;
  readonly onJoinRoom: (username: string, code: string) => void;
};

const USERNAME_MAX_LENGTH = 20;

export function Lobby({ username, isSending, onCreateRoom, onJoinRoom }: Props): ReactElement {
  const [chosenUsername, setChosenUsername] = useState("");
  const usernameToSend = username ?? chosenUsername;
  return (
    <section className={styles["lobby"]} aria-labelledby="lobby-heading">
      <h2 id="lobby-heading" className={styles["heading"]}>
        Lobby
      </h2>
      {username === null ? (
        <label className={controls["field"]}>
          <span className={controls["label"]}>Username</span>
          <input
            className={controls["input"]}
            value={chosenUsername}
            maxLength={USERNAME_MAX_LENGTH}
            autoComplete="nickname"
            onChange={(event) => {
              setChosenUsername(event.target.value);
            }}
          />
        </label>
      ) : (
        <p className={styles["identity"]}>
          Playing as <strong>{username}</strong>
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
