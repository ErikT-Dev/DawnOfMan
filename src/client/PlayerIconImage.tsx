import { useId, type ReactElement } from "react";
import { PLAYER_ICON_PICTURES } from "../shared/PLAYER_ICON_PICTURES";
import type { PlayerIcon } from "../shared/PlayerIcon";
import styles from "./PlayerIconImage.module.css";
import { shownIconColours } from "./shownIconColours";
import { StoneFilter } from "./StoneFilter";

type Props = {
  readonly icon: PlayerIcon;
  readonly size: "small" | "medium" | "large";
};

export function PlayerIconImage({ icon, size }: Props): ReactElement {
  const filterId = useId();
  const { picture } = icon;
  const { color, background } = shownIconColours(icon);
  return (
    <span className={`${styles["icon"] ?? ""} ${styles[size] ?? ""}`} aria-hidden="true">
      <StoneFilter id={filterId} size={size} seed={PLAYER_ICON_PICTURES.indexOf(picture)} />
      <span
        className={styles["stone"]}
        style={{ color, background, filter: `url("#${filterId}")` }}
      >
        <span
          className={styles["picture"]}
          style={{ maskImage: `url("/player-icons/${picture}.svg")` }}
        />
      </span>
    </span>
  );
}
