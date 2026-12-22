import { useState, type ReactElement } from "react";
import styles from "./Lobby.module.css";
import site from "./site.module.css";

type Props = {
  readonly isSending: boolean;
  readonly onJoinRoom: (code: string) => void;
};

const ROOM_CODE_LENGTH = 6;

export function JoinRoomForm({ isSending, onJoinRoom }: Props): ReactElement {
  const [code, setCode] = useState("");
  return (
    <form
      className={site["card"]}
      aria-labelledby="join-room-heading"
      onSubmit={(event) => {
        event.preventDefault();
        onJoinRoom(code.trim());
      }}
    >
      <h3 id="join-room-heading" className={site["subtitle"]}>
        Join a room
      </h3>
      <p className={site["muted"]}>A room another player made, with the code they gave you.</p>
      <label className={site["field"]}>
        <span className={site["label"]}>Room code</span>
        <input
          className={`${site["input"] ?? ""} ${styles["code"] ?? ""}`}
          value={code}
          maxLength={ROOM_CODE_LENGTH}
          autoComplete="off"
          spellCheck={false}
          onChange={(event) => {
            setCode(event.target.value.toUpperCase());
          }}
        />
      </label>
      <button type="submit" className={site["primaryButton"]} disabled={isSending}>
        Join room
      </button>
    </form>
  );
}
