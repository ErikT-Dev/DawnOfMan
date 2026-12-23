import type { ReactElement } from "react";
import type { PlayerIcon } from "../shared/PlayerIcon";
import styles from "./PlayerIconImage.module.css";

type Props = {
  readonly icon: PlayerIcon;
  readonly size: "small" | "medium" | "large";
};

export function PlayerIconImage({ icon, size }: Props): ReactElement {
  const { picture, color, background } = icon;
  return (
    <span
      className={`${styles["icon"] ?? ""} ${styles[size] ?? ""}`}
      style={{ color, background }}
      aria-hidden="true"
    >
      <span
        className={styles["picture"]}
        style={{ maskImage: `url("/player-icons/${picture}.svg")` }}
      />
    </span>
  );
}
