import type { ReactElement } from "react";
import { ROOM_SIZES } from "../shared/ROOM_SIZES";
import type { RoomSize } from "../shared/RoomSize";
import site from "./site.module.css";

type Props = {
  readonly size: RoomSize;
  readonly onChange: (size: RoomSize) => void;
};

export function RoomSizeField({ size, onChange }: Props): ReactElement {
  return (
    <label className={site["field"]}>
      <span className={site["label"]}>Players</span>
      <select
        className={site["input"]}
        value={size}
        onChange={(event) => {
          onChange(ROOM_SIZES.find((option) => String(option) === event.target.value) ?? size);
        }}
      >
        {ROOM_SIZES.map((option) => (
          <option key={option} value={option}>
            {option} players
          </option>
        ))}
      </select>
    </label>
  );
}
