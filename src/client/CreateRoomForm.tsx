import { useState, type ReactElement } from "react";
import type { RoomSize } from "../shared/RoomSize";
import { RoomSizeField } from "./RoomSizeField";
import site from "./site.module.css";

type Props = {
  readonly isSending: boolean;
  readonly onCreateRoom: (size: RoomSize) => void;
};

export function CreateRoomForm({ isSending, onCreateRoom }: Props): ReactElement {
  const [size, setSize] = useState<RoomSize>(2);
  return (
    <form
      className={site["card"]}
      aria-labelledby="create-room-heading"
      onSubmit={(event) => {
        event.preventDefault();
        onCreateRoom(size);
      }}
    >
      <h3 id="create-room-heading" className={site["subtitle"]}>
        Create a room
      </h3>
      <p className={site["muted"]}>A private room, joined with its code.</p>
      <RoomSizeField size={size} onChange={setSize} />
      <button type="submit" className={site["primaryButton"]} disabled={isSending}>
        Create room
      </button>
    </form>
  );
}
