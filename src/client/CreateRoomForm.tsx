import { useState, type ReactElement } from "react";
import { ROOM_SIZES } from "../shared/ROOM_SIZES";
import type { RoomSize } from "../shared/RoomSize";
import controls from "./controls.module.css";
import styles from "./Lobby.module.css";

type Props = {
  readonly isSending: boolean;
  readonly onCreateRoom: (size: RoomSize) => void;
};

const FIRST_ROOM_SIZE: RoomSize = 2;

function roomSizeOf(value: string): RoomSize {
  return ROOM_SIZES.find((size) => String(size) === value) ?? FIRST_ROOM_SIZE;
}

export function CreateRoomForm({ isSending, onCreateRoom }: Props): ReactElement {
  const [size, setSize] = useState<RoomSize>(FIRST_ROOM_SIZE);
  return (
    <form
      className={styles["choice"]}
      aria-labelledby="create-room-heading"
      onSubmit={(event) => {
        event.preventDefault();
        onCreateRoom(size);
      }}
    >
      <h3 id="create-room-heading" className={styles["choiceHeading"]}>
        Create a room
      </h3>
      <p className={styles["text"]}>A private room, joined with its code.</p>
      <label className={controls["field"]}>
        <span className={controls["label"]}>Players</span>
        <select
          className={controls["input"]}
          value={size}
          onChange={(event) => {
            setSize(roomSizeOf(event.target.value));
          }}
        >
          {ROOM_SIZES.map((roomSize) => (
            <option key={roomSize} value={roomSize}>
              {roomSize} players
            </option>
          ))}
        </select>
      </label>
      <button type="submit" className={controls["button"]} disabled={isSending}>
        Create room
      </button>
    </form>
  );
}
