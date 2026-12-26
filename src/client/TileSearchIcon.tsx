import type { ReactElement } from "react";
import { EXTRA_TYPES } from "../shared/EXTRA_TYPES";
import { countText } from "./countText";
import styles from "./FindPanel.module.css";
import { GameIcon } from "./icons/GameIcon";
import type { TileSearchName } from "./TileSearchName";

type Props = {
  readonly name: TileSearchName;
  readonly tileCount: number;
  readonly isWanted: boolean;
  readonly onToggle: (name: TileSearchName) => void;
};

export function TileSearchIcon({ name, tileCount, isWanted, onToggle }: Props): ReactElement {
  const isOnPaper = EXTRA_TYPES.some((extra) => extra === name);
  const label = `${name}, ${countText(tileCount, "tile", "tiles")}`;
  return (
    <button
      type="button"
      className={`${styles["icon"] ?? ""} ${isOnPaper ? (styles["onPaper"] ?? "") : ""}`}
      title={label}
      aria-label={label}
      aria-pressed={isWanted}
      data-is-empty={tileCount === 0}
      onClick={() => {
        onToggle(name);
      }}
    >
      <span className={styles["drawing"]}>
        <GameIcon name={name} label={null} tone="own-light" />
      </span>
      <span className={styles["count"]}>{tileCount}</span>
    </button>
  );
}
