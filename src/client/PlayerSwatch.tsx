import type { ReactElement } from "react";
import type { Seat } from "../shared/Seat";
import styles from "./GameScreen.module.css";
import { playerColourToken } from "./playerColourToken";

type Props = {
  readonly seat: Seat;
  readonly size: "small" | "large";
};

export function PlayerSwatch({ seat, size }: Props): ReactElement {
  return (
    <span
      className={styles[size === "small" ? "swatch" : "largeSwatch"]}
      style={{ background: `var(${playerColourToken(seat)})` }}
      aria-hidden="true"
    />
  );
}
