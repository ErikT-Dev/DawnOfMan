import type { ReactElement } from "react";
import { ROOM_SIZES } from "../shared/ROOM_SIZES";
import type { RoomSize } from "../shared/RoomSize";
import buttons from "./Buttons.module.css";
import site from "./site.module.css";
import styles from "./WaitingRoom.module.css";

type Props = {
  readonly size: RoomSize;
  readonly playerCount: number;
  readonly onChange: (size: RoomSize) => void;
};

export function RoomSizeControl({ size, playerCount, onChange }: Props): ReactElement {
  return (
    <div className={site["field"]} role="group" aria-labelledby="room-size-label">
      <span id="room-size-label" className={site["label"]}>
        Room size
      </span>
      <div className={styles["sizes"]}>
        {ROOM_SIZES.map((option) => (
          <button
            key={option}
            type="button"
            className={styles["size"]}
            aria-pressed={option === size}
            disabled={option < playerCount}
            onClick={() => {
              onChange(option);
            }}
          >
            <span className={buttons["figures"]}>{option}</span> players
          </button>
        ))}
      </div>
    </div>
  );
}
