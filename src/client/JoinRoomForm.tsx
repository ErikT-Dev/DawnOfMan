import { useState, type ReactElement } from "react";
import controls from "./controls.module.css";
import styles from "./Lobby.module.css";

type Props = {
  readonly isSending: boolean;
  readonly onJoinRoom: (code: string) => void;
};

const ROOM_CODE_LENGTH = 6;

export function JoinRoomForm({ isSending, onJoinRoom }: Props): ReactElement {
  const [code, setCode] = useState("");
  return (
    <form
      className={styles["choice"]}
      aria-labelledby="join-room-heading"
      onSubmit={(event) => {
        event.preventDefault();
        onJoinRoom(code.trim());
      }}
    >
      <h3 id="join-room-heading" className={styles["choiceHeading"]}>
        Join a room
      </h3>
      <label className={controls["field"]}>
        <span className={controls["label"]}>Room code</span>
        <input
          className={`${controls["input"] ?? ""} ${styles["code"] ?? ""}`}
          value={code}
          maxLength={ROOM_CODE_LENGTH}
          autoComplete="off"
          spellCheck={false}
          onChange={(event) => {
            setCode(event.target.value.toUpperCase());
          }}
        />
      </label>
      <button type="submit" className={controls["button"]} disabled={isSending}>
        Join room
      </button>
    </form>
  );
}
