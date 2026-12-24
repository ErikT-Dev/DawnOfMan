import { useState, type ReactElement } from "react";
import type { RoomSize } from "../shared/RoomSize";
import styles from "./Lobby.module.css";
import type { NewRoom } from "./NewRoom";
import { RoomAccessField } from "./RoomAccessField";
import { RoomSizeField } from "./RoomSizeField";
import site from "./site.module.css";

type Props = {
  readonly isSending: boolean;
  readonly onCreateRoom: (newRoom: NewRoom) => void;
};

export function CreateRoomForm({ isSending, onCreateRoom }: Props): ReactElement {
  const [isPublic, setIsPublic] = useState(false);
  const [size, setSize] = useState<RoomSize>(2);
  return (
    <form
      className={site["card"]}
      aria-labelledby="create-room-heading"
      onSubmit={(event) => {
        event.preventDefault();
        onCreateRoom({ isPublic, size });
      }}
    >
      <h3 id="create-room-heading" className={site["subtitle"]}>
        Create a room
      </h3>
      <RoomAccessField isPublic={isPublic} onChange={setIsPublic} />
      <div className={styles["fieldAndButton"]}>
        <RoomSizeField size={size} onChange={setSize} />
        <button type="submit" className={site["primaryButton"]} disabled={isSending}>
          Create room
        </button>
      </div>
    </form>
  );
}
